![Grand6 TypeScript client with real output](.github/assets/banner.png)

# @grand6/client

[![CI](https://github.com/Grand6-dev/grand6-js/actions/workflows/ci.yml/badge.svg)](https://github.com/Grand6-dev/grand6-js/actions/workflows/ci.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-222c36)](LICENSE)

A small TypeScript client of the [Grand6 API](https://developers.grand6.dev): GTA 6 places, safe codes, vehicles, weapons, robberies, news and map data.

- Types for every address, parameter and answer, made from the OpenAPI document
- No dependencies, runs in Node.js 20 and newer, Deno, Bun and browsers
- Waits and tries again after a 429

## Use it for

- A website or app with safe codes, vehicles or places
- A Discord or Telegram bot
- A nightly job that copies the data into your own database

## Install

```sh
npm install https://github.com/Grand6-dev/grand6-js/releases/download/v1.0.0/grand6-client-1.0.0.tgz
```

## Use

```js
import { Grand6 } from '@grand6/client';

const grand6 = new Grand6({ key: process.env.GRAND6_KEY });

const { data } = await grand6.get('/v1/safes', { q: 'laundry' });
for (const safe of data) console.log(safe.name, safe.attrs?.code);
```

It works without a key for 60 requests an hour per IP address. [Make a free key](https://developers.grand6.dev/account/keys) for a limit of your own. Keep the key on your server. Everybody who opens your page can read a key in browser code.

### One entry

```js
const { data: place } = await grand6.get('/v1/places/{slug}', { slug: 'blazed-burgers' });
```

### All pages of a list

```js
for await (const vehicle of grand6.all('/v1/vehicles', { category: 'coupe', limit: 100 })) {
  console.log(vehicle.name, vehicle.attrs?.price);
}
```

Each page is one request.

### Errors

```js
import { Grand6Error } from '@grand6/client';

try {
  await grand6.get('/v1/places/{slug}', { slug: 'no-such-place' });
} catch (error) {
  if (error instanceof Grand6Error) console.log(error.status, error.code, error.message);
}
```

After a 429 the client waits as long as the API asks and tries again, at most twice. When the wait is longer than a minute it throws at once, with the seconds in `error.retryAfter`.

![Real output of the client](.github/assets/output.png)

Printed against the live API on 2026-12-23.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `key` | none | Your API key. |
| `lang` | `en` | Language of names and texts: `en`, `es`, `pt`, `de`, `fr` or `ru`. |
| `retries` | `2` | How often a request is sent again after a 429. |
| `maxWait` | `60` | The longest wait before a retry, in seconds. |
| `baseUrl` | `https://api.grand6.dev` | Another address, for example of a test server. |
| `fetch` | the global one | Your own `fetch`. |

`get` and `all` take `{ signal }` as the last argument, so you can cancel them.

## Licence

The code is under the [MIT licence](LICENSE). The data has its own licences. Show "Data by Grand6" with a link to <https://grand6.dev> where people see it. The [licence page](https://developers.grand6.dev/licence) has the details.

Grand6 is a fan project. It is not connected to Rockstar Games or Take-Two Interactive.

## Work on it

```sh
npm install
npm run types
npm run build
npm test
```

`npm run types` reads the OpenAPI document of the API and writes `src/schema.ts` again.
