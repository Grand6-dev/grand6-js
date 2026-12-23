import type { Paths } from './schema.ts';

export type * from './schema.ts';

export type Path = keyof Paths;
export type Params<P extends Path> = Paths[P]['params'];
export type Result<P extends Path> = Paths[P]['result'];
/** The addresses that answer page by page. */
export type ListPath = { [P in Path]: 'cursor' extends keyof Params<P> ? P : never }[Path];
export type Item<P extends ListPath> = Result<P> extends { data: Array<infer T> } ? T : never;

type Lang = 'en' | 'es' | 'pt' | 'de' | 'fr' | 'ru';
/** Parameters may only be left out where none is required. */
type Args<P extends Path> = Record<never, never> extends Params<P> ? [params?: Params<P>, options?: CallOptions] : [params: Params<P>, options?: CallOptions];

export interface CallOptions {
  signal?: AbortSignal;
}

export interface Options {
  /** Your API key. Never put it into code that runs in a browser. */
  key?: string;
  /** Language of names and texts where the endpoint has one. English by default. */
  lang?: Lang;
  /** How often a request is sent again after a 429. 2 by default, 0 switches it off. */
  retries?: number;
  /** The longest wait before a retry in seconds, 60 by default. A longer one throws at once. */
  maxWait?: number;
  baseUrl?: string;
  fetch?: typeof fetch;
}

/** An answer of the API that is not a success. `code` is one of the codes on https://developers.grand6.dev/errors */
export class Grand6Error extends Error {
  readonly status: number;
  readonly code: string;
  /** Seconds until the next try makes sense. Only set after a 429. */
  readonly retryAfter: number | null;

  constructor(status: number, code: string, message: string, retryAfter: number | null = null) {
    super(message);
    this.name = 'Grand6Error';
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

const NO_LANG = /^\/v1\/(changes|status)$/;

function wait(seconds: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const stop = () => { clearTimeout(timer); reject(signal!.reason); };
    const timer = setTimeout(() => { signal?.removeEventListener('abort', stop); resolve(); }, seconds * 1000);
    if (signal?.aborted) stop();
    else signal?.addEventListener('abort', stop, { once: true });
  });
}

/** The header holds seconds or a date. */
function secondsOf(header: string | null): number {
  if (header === null || header.trim() === '') return 1;
  const seconds = Number(header);
  const value = Number.isFinite(seconds) ? seconds : (Date.parse(header) - Date.now()) / 1000;
  return Number.isFinite(value) ? Math.max(0, value) : 1;
}

export class Grand6 {
  readonly #options: Options;
  readonly #base: string;

  constructor(options: Options = {}) {
    this.#options = options;
    this.#base = (options.baseUrl ?? 'https://api.grand6.dev').replace(/\/+$/, '');
  }

  /** The full address of a call. */
  url<P extends Path>(path: P, ...[params]: Args<P>): string {
    const values: Record<string, unknown> = { ...(this.#options.lang && !NO_LANG.test(path) ? { lang: this.#options.lang } : {}), ...params };
    const address = path.replace(/\{(\w+)\}/g, (_, name: string) => {
      const value = values[name];
      delete values[name];
      // "." and ".." would lead to another address.
      if (value === undefined || value === null || /^\.{0,2}$/.test(String(value))) throw new TypeError(`${path} needs a value for ${name}.`);
      return encodeURIComponent(String(value));
    });
    const query = new URLSearchParams();
    for (const [name, value] of Object.entries(values)) if (value !== undefined && value !== null) query.set(name, String(value));
    const text = query.toString();
    return `${this.#base}${address}${text ? `?${text}` : ''}`;
  }

  /** Reads one address, for example `get('/v1/places/{slug}', { slug: 'blazed-burgers' })`. */
  async get<P extends Path>(path: P, ...args: Args<P>): Promise<Result<P>> {
    const { key, retries = 2, maxWait = 60, fetch: send = fetch } = this.#options;
    const signal = args[1]?.signal;
    const url = this.url(path, ...args);
    for (let tries = 0; ; tries++) {
      const response = await send(url, { headers: { accept: 'application/json', ...(key ? { 'x-api-key': key } : {}) }, ...(signal ? { signal } : {}) });
      if (response.ok) return (await response.json()) as Result<P>;
      const body = (await response.json().catch(() => null)) as { error?: { code?: string; message?: string } } | null;
      const pause = response.status === 429 ? secondsOf(response.headers.get('retry-after')) : null;
      if (pause === null || tries >= retries || pause > maxWait) {
        throw new Grand6Error(response.status, body?.error?.code ?? 'unknown', body?.error?.message ?? `The API answered with status ${response.status}.`, pause);
      }
      await wait(pause, signal);
    }
  }

  /** Goes through all entries of a list, page by page. Each page is one request. */
  async *all<P extends ListPath>(path: P, ...args: Args<P>): AsyncGenerator<Item<P>, void, undefined> {
    const [params, options] = args;
    let cursor = (params as { cursor?: string } | undefined)?.cursor;
    do {
      const page = (await this.get(path, ...([{ ...params, ...(cursor ? { cursor } : {}) }, options] as unknown as Args<P>))) as unknown as { data: Item<P>[]; meta: { next_cursor: string | null } };
      yield* page.data;
      cursor = page.meta.next_cursor ?? undefined;
    } while (cursor);
  }
}
