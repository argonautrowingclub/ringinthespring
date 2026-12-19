# Ring in the Spring

One-page website for Ring in the Spring, an indoor rowing relay at Argonaut Rowing Club, Toronto, on February 27, 2027. Built with [Astro](https://astro.build) as plain static files.

## Run it on your computer

You need Node.js 22.23 or newer.

```bash
npm install
npm run dev        # live-reloading preview at http://localhost:4321
npm run build      # builds the finished site into dist/
npm run preview    # serves the built site at http://localhost:4321
```

## Change the event details

Dates, venue, price, email address, races, schedule and questions all live in **`src/data/event.ts`**. Change them there and the page updates everywhere.

The page title and description are in **`src/config.ts`**.

## Mailing list

The sign-up forms, `/confirm/` and `/unsubscribe/` talk to Supabase Edge Functions. How it all works, where the data lives and what every list email needs: **`docs/mailing-list.md`**.

The privacy notice is **`src/pages/privacy/index.astro`**. Change its "Last updated" date when you change the text.

## Search engines (noindex)

The site tells search engines not to index it until launch. To turn that off, set this in **`src/config.ts`**:

```ts
export const NOINDEX = false;
```

## Publishing

Every push to `main` builds the site and publishes it with GitHub Pages (see `.github/workflows/deploy.yml`).

The site lives at **https://ringinthespring.com**. That address is set in three places:

- `site` in `astro.config.mjs`
- `public/CNAME`
- the repository's **Settings → Pages → Custom domain**

### One-time GitHub set-up

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Under **Custom domain**, enter `ringinthespring.com` and save.
4. Once the DNS check passes, tick **Enforce HTTPS**.

### DNS for ringinthespring.com

At the domain's DNS provider, add these records:

| Type  | Name  | Value                     |
|-------|-------|---------------------------|
| A     | `@`   | `185.199.108.153`         |
| A     | `@`   | `185.199.109.153`         |
| A     | `@`   | `185.199.110.153`         |
| A     | `@`   | `185.199.111.153`         |
| AAAA  | `@`   | `2606:50c0:8000::153`     |
| AAAA  | `@`   | `2606:50c0:8001::153`     |
| AAAA  | `@`   | `2606:50c0:8002::153`     |
| AAAA  | `@`   | `2606:50c0:8003::153`     |
| CNAME | `www` | `argonautrowingclub.github.io` |

Remove any other A, AAAA or CNAME records for `@` and `www` first. If the DNS is on Cloudflare, set these records to **DNS only** (grey cloud) so GitHub can issue the HTTPS certificate.

### Switching to the github.io address instead

To serve the site from `https://argonautrowingclub.github.io/ringinthespring/` without the custom domain, change `astro.config.mjs` to:

```js
site: 'https://argonautrowingclub.github.io',
base: '/ringinthespring',
```

then delete `public/CNAME` and clear the custom domain in Settings → Pages. All links, images and fonts follow `base` automatically.
