# Portfolio chat

The homepage and /chat-index.json are prerendered from the same validated, published content. To hide the launcher and empty the index, set chatEnabled to false in content/settings.json and rebuild.

## Local preview

Use the ignored .env.local file in the project root. Set GROQ_API_KEY privately and restart the preview. Leave it empty to use excerpts and paper search. For a local production build only, set CHAT_LOCAL=true before building and starting. Bind the preview to 127.0.0.1. Never set CHAT_LOCAL on a public deployment.

The local adapter handles POST /api/chat on localhost or 127.0.0.1. It uses a shared in-memory limit. Run pnpm test:chat for the mocked service tests.

## Public setup

No deployment is required for local use. On Cloudflare, use worker/index.ts as the Worker entry point. Set SITE_ORIGIN to the exact HTTPS portfolio origin without a trailing slash. Bind CHAT_LIMIT to the ChatLimit Durable Object and include ChatLimit in a new_sqlite_classes migration. Set GROQ_API_KEY and TURNSTILE_SECRET_KEY with Wrangler secrets. Configure Turnstile for the site hostname.

For the public Next build set NEXT_PUBLIC_CHAT_URL to the full HTTPS Worker URL ending in /chat and NEXT_PUBLIC_TURNSTILE_SITE_KEY to the public widget key. Keep all private keys off the frontend. Verify Turnstile, allowed origins and quota handling on staging before launch.

## Data and limits

Questions and up to two previous exchanges can go to Groq with public excerpts. The assistant uses openai/gpt-oss-20b. Generated replies cite only known records. Paper requests use preset topics with the Crossref works API. Search titles and DOI links are metadata, not endorsements or evidence of authorship.

The public first-person profile lives in content/chat-profile.json. For a public web topic, try “Look up green computing”. Only the explicit topic goes to Wikipedia. For papers, try “Find papers on agent security”. Chat history is kept in page memory until cleared or reloaded. The Worker holds visitor counts in memory by minute and persists only a daily total. The limits are five messages per IP per minute and 90 Groq attempts daily across the site. Greetings, cached replies and research lookups use no Groq allowance. Common first-turn replies are cached in memory for one hour per warm instance and checked against current public records. No personalized conversation is shared. Once the AI allowance runs out the guide uses published material. Provider limits can also apply.
