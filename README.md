# Puvinthar Stephen · Portfolio

[Live portfolio](https://puvinthar-stephen.vercel.app/)

A Next.js portfolio with scroll-driven illustrations, project notes and a Cloudflare Worker for the AI guide.

## Local development

Use Node.js 24 and the pnpm version in package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The guide can answer from published content without an API key. See the [chat setup guide](worker/README.md) for optional Groq configuration, Turnstile and Worker bindings.

## Verification

```sh
pnpm check:content
pnpm lint
pnpm typecheck
pnpm test:chat
pnpm build
```

## Deployment

Vercel builds the Next.js site. The chat Worker deploys separately with Wrangler. Keep private keys in the Worker secret store. Public chat settings must be configured before the Vercel build.

The previous Vite site remains in Git history. Its [attributions](ATTRIBUTIONS.md) are preserved here.
