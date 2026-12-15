# JayBee AI preview
Two independent demos, not production. Static index.html works offline with no API key and no orders. Source: portfolio main 1b1def8; Miners Villa knowledge.json reviewed 2026-10-22. Only curated general project facts are used; no historical prices, availability, customer data or live Mina endpoints.
 
## Run local
`cd ai-chat-preview && python3 -B server.py`, open http://127.0.0.1:8765. No dependency install. Test: `python3 -B -m unittest -v test_server`. UI test requires locally installed Playwright and Chromium. No external calls in unit tests.

## Optional real Groq (owner only, Free plan confirmed manually)
Use a dedicated new preview API key in the JayBee project, not Mina or OpenCode's existing key. Confirm Free/no billing before enabling. Run:
```bash
read -rsp 'Dedicated Groq preview key: ' JAYBEE_PREVIEW_GROQ_KEY; echo
export JAYBEE_PREVIEW_GROQ_KEY
export JAYBEE_FREE_CONFIRMED=yes
python3 -B server.py
unset JAYBEE_PREVIEW_GROQ_KEY JAYBEE_FREE_CONFIRMED
```
Both bots share a local rolling 1 RPM / 5 RPD cap and conservative 4000 TPM estimate. Project 2 RPM / 20 RPD / 4000 TPM limits and organization limits still apply, including OpenCode traffic. No automatic retries, no paid/model fallback. Groq 429 and outages fall back offline. Data is sent only with checkbox opt-in; common PII patterns blocked, not a full DLP guarantee. No conversation logs, only quota timestamps and estimates. Groq model is fixed to openai/gpt-oss-120b. Live Mina and shared order worker are untouched.
 
Local-only server is intentionally not public-host-ready; never expose it directly to the internet. Public hosting requires separate approved free hosting with TLS, abuse protection, secret management, quota persistence, and confirmation of plan. No hosting provisioned. No production merge.
