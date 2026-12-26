# Erdenet QR Menu — Messenger super assistant (development)

- Separate from the existing QR Menu and Miners Villa production apps; **BOT_ENABLED=false** by default.
- 36 local tests: Mongolian/Latin intents, price, contextual questions, staged demo enquiry, pause/resume, duplicate/invalid event security, signed webhook disabled path, optional model intent constraints.
- Engine: deterministic verified facts; optional Workers AI classification (disabled; requires verified free plan, approved data-protection disclosure, binding/model and deliberate enabling). No hallucinated sales or payment confirmations.
- The Messenger sender only responds to inbound QR Page events and uses a dedicated Page token. No comments, outbound marketing, other Page credentials or existing Miners Villa services.
- Per-sender Durable Object stores only flow state and recent event IDs for deduplication, expires after 7 days. Never stores attachment URLs or message text. Meta Inbox retains its normal chat records. Human handoff pauses automated replies; nothing is forwarded to Telegram or other recipients unless separately authorized.
- A separate Messenger App creation is pending the user's Facebook password reauthentication. No app/page access token has been retrieved or stored.
- Deploy Worker on Cloudflare Workers Free with SQLite Durable Object. Configure dedicated secret variables META_APP_SECRET, META_PAGE_ACCESS_TOKEN, VERIFY_TOKEN only after approval; META_GRAPH_VERSION from current Meta dashboard. Keep disabled until signed webhook and test-user delivery are verified, and review/permissions permit public access. Never reuse another Page's credential. Review terms/privacy disclosure with the owner before publication.
- Existing native Page automations remain enabled. Prevent double replies at rollout by coordinating a deliberate switch only after the new bot is verified.
- App-review draft: respond to customer-initiated Page messages with service facts and FAQs, guided demo enquiry and handoff. No contact details or finance data required, no automated marketing. Reviewer's synthetic test instructions: send "pro hed ve"; send "демо"; provide example company name, table number, attach sample menu; choose "Ажилтан", then "БОТ". No real order or payment.
- Preview is entirely browser-local and does not contact Messenger or AI. It is not a real customer-facing Messenger bot.

Run: node --test worker.test.mjs
