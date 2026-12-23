import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Grand6, Grand6Error, type Options } from '../src/index.ts';

const page = (data: unknown[], next_cursor: string | null = null) => Response.json({ data, meta: { total: 3, limit: 2, next_cursor, credits: 'https://grand6.dev/credits' } });
const failure = (status: number, code: string, headers: Record<string, string> = {}) => Response.json({ error: { code, message: `It is ${code}.`, docs: 'https://x' } }, { status, headers });

function client(answers: Response[], options: Options = {}) {
  const calls: Array<{ url: string; headers: Record<string, string> }> = [];
  const send = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string> });
    return answers.shift()!;
  }) as unknown as typeof fetch;
  return { calls, grand6: new Grand6({ fetch: send, ...options }) };
}

test('sends the key as a header, the language and the filters', async () => {
  const { grand6, calls } = client([page([{ id: 'safe_a', kind: 'safe', attrs: { code: '1739' } }])], { key: 'k', lang: 'de' });
  const { data } = await grand6.get('/v1/safes', { status: ['verified', 'reported'], q: 'a&b', limit: 5, spoilers: true, region: undefined });
  assert.equal(data[0]?.attrs?.code satisfies string | undefined, '1739');
  assert.equal(calls[0]!.url, 'https://api.grand6.dev/v1/safes?lang=de&status=verified%2Creported&q=a%26b&limit=5&spoilers=true');
  assert.equal(calls[0]!.headers['x-api-key'], 'k');
});

test('fills in path values and refuses empty and dotted ones', () => {
  const { grand6 } = client([], { baseUrl: 'http://localhost:1/', lang: 'fr' });
  assert.equal(grand6.url('/v1/places/{slug}', { slug: 'a/b c' }), 'http://localhost:1/v1/places/a%2Fb%20c?lang=fr');
  assert.equal(grand6.url('/v1/status'), 'http://localhost:1/v1/status');
  for (const slug of ['', '.', '..']) assert.throws(() => grand6.url('/v1/places/{slug}', { slug }), TypeError);
  // @ts-expect-error the slug is required
  assert.throws(() => grand6.url('/v1/places/{slug}', {}), TypeError);
  // @ts-expect-error there is no such address
  grand6.url('/v1/nothing');
  // @ts-expect-error the search needs words
  grand6.url('/v1/search');
});

test('waits after a 429 and tries again', async () => {
  const { grand6, calls } = client([failure(429, 'rate_limited', { 'retry-after': '0.05' }), page([])]);
  const start = performance.now();
  await grand6.get('/v1/vehicles');
  assert.equal(calls.length, 2);
  assert.ok(performance.now() - start >= 40);
});

test('gives up after the retries, or at once when the wait is too long', async () => {
  const refused = () => failure(429, 'rate_limited', { 'retry-after': '0' });
  const few = client([refused(), refused(), refused(), refused()]);
  await assert.rejects(few.grand6.get('/v1/vehicles'), (e) => e instanceof Grand6Error && e.code === 'rate_limited' && e.retryAfter === 0);
  assert.equal(few.calls.length, 3);
  const long = client([failure(429, 'rate_limited', { 'retry-after': '3600' })]);
  await assert.rejects(long.grand6.get('/v1/vehicles'), (e) => e instanceof Grand6Error && e.retryAfter === 3600);
  assert.equal(long.calls.length, 1);
});

test('other errors are not repeated, also without JSON', async () => {
  const { grand6, calls } = client([failure(401, 'unauthorized'), new Response('<h1>Bad gateway</h1>', { status: 502 })]);
  await assert.rejects(grand6.get('/v1/vehicles'), { name: 'Grand6Error', status: 401, code: 'unauthorized', message: 'It is unauthorized.', retryAfter: null });
  await assert.rejects(grand6.get('/v1/vehicles'), { status: 502, code: 'unknown' });
  assert.equal(calls.length, 2);
});

test('a signal ends the wait', async () => {
  const { grand6 } = client([failure(429, 'rate_limited', { 'retry-after': '30' })]);
  await assert.rejects(grand6.get('/v1/vehicles', {}, { signal: AbortSignal.timeout(20) }), { name: 'TimeoutError' });
});

test('goes through all pages with the same filters', async () => {
  const { grand6, calls } = client([page([{ id: 'a' }, { id: 'b' }], 'next/1'), page([{ id: 'c' }])]);
  const ids = [];
  for await (const vehicle of grand6.all('/v1/vehicles', { category: 'coupe', limit: 2 })) ids.push(vehicle.id);
  assert.deepEqual(ids, ['a', 'b', 'c']);
  assert.equal(calls[1]!.url, 'https://api.grand6.dev/v1/vehicles?category=coupe&limit=2&cursor=next%2F1');
});
