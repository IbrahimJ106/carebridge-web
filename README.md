# CareBridge Web

**CareBridge Web** is an open-source, zero-server, browser-native **Open Agentic Website** built for the **Open Agentic Web Challenge** (Cognizant AI Lab, MIT Media Lab NANDA, Mozilla Otari, and AWS).

It helps visitors discover free and low-cost community health clinics, pharmacies, maternal & child wellness hubs, and halal food aid pantries, organize a **Personal Care Plan** and visit checklist, and submit simulated demo appointment requests with explicit browser confirmation—all running 100% client-side in the visitor's browser with Bring Your Own LLM Key (BYOK).

## Open Agentic Web Conformance (MVP Profile 0.3)

- **Manifest:** [`agent-manifest.json`](./agent-manifest.json)
- **Published Network:** [`carebridge_web.network.json`](./carebridge_web.network.json) (built from [`carebridge_web.hocon`](./carebridge_web.hocon))
- **Discovery Files:** [`agent-mcp.json`](./agent-mcp.json), [`.well-known/nsdeploy.json`](./.well-known/nsdeploy.json), [`.well-known/nsdeploy-agent.json`](./.well-known/nsdeploy-agent.json)
- **Browser Runtime:** [`runtime/`](./runtime/) (official Open Agentic Web browser runtime)
- **Peer Action Bridge:** [`bridge/action-bridge.html`](./bridge/action-bridge.html) + [`bridge/bridge-actions.js`](./bridge/bridge-actions.js) — exposes `get_directory_state` read-only (`callerOrigins: ["*"]`) so other open agentic websites can query CareBridge Web's public community directory.

## Multi-Agent Architecture

| Agent | Role | Website Tools |
|---|---|---|
| `carebridge_coordinator` *(front_man)* | Searches/compares centers, manages Personal Care Plan & checklist, delegates bookings | `website_get_directory_state`, `website_add_to_care_plan`, `website_update_care_plan`, `appointment_specialist` |
| `appointment_specialist` | Validates dates/hours & submits simulated demo appointment requests | `website_get_directory_state`, `website_request_demo_appointment` |

## Registered Website Actions

| Action | Effect | Description |
|---|---|---|
| `get_directory_state` | `read` | Reads all community centers, care plan state & version, latest demo appointment, today's date, and site policies |
| `add_to_care_plan` | `write` | Adds a center to the visitor's visible Personal Care Plan |
| `update_care_plan` | `write` | Removes centers or checks/unchecks Visit Preparation Checklist items |
| `request_demo_appointment` | `irreversible` | Submits a simulated demo appointment after showing a custom browser confirmation dialog |

## Run Locally

Requires Node.js 22+.

```bash
# Serve locally with CORS headers (using serve_site.mjs from cognizant-ai-labs/agentic-web)
node ../agentic-web-ref/skills/agentify-website/scripts/serve_site.mjs . --port 8080

# Run unit tests
node --test "tests/*.test.mjs"
```

Open `http://127.0.0.1:8080/`, scroll to **Ask CareBridge Web**, expand **AI model settings**, and connect with Mozilla Otari, OpenRouter, or any CORS-enabled OpenAI-compatible API key.

## Deploy to Netlify

This folder includes a [`_headers`](./_headers) file that automatically sets `Access-Control-Allow-Origin: *` on all public agentic files.

1. Drag and drop this folder into [Netlify Drop](https://app.netlify.com/drop) (or connect your GitHub repo to Netlify with publish directory `.`).
2. Verify your live site with the official Stage 1 conformance checker:

```bash
node conformance/check_site.mjs https://your-site.netlify.app/
```

## License

MIT License — see [`LICENSE`](./LICENSE).
