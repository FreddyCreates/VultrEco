# Elliot — AI embodied

Elliot is a new first-party, private operator workspace over the existing CAPSULA controller. The product identity is Elliot; RAH remains the recursive authority/execution layer. This branch does not replace the existing CAPSULA home page or change server authority.

## Start
Run the existing controller from the repository root (see main README), then open `http://127.0.0.1:8080/static/elliot.html`. Enter the existing operator API key. The UI is single-operator, not multi-tenant SaaS. No model or worker credentials are bundled. Use HTTPS outside loopback. Do not expose the legacy controller as a public multi-tenant service.

Configure an allowed model with CAPSULA_MODEL_URL, CAPSULA_MODEL_HOST, CAPSULA_MODEL_ALLOWED_MODELS and the provider credential, or an existing Vultr inference configuration. Create/select an Elliot identity. Chat calls the real inference API; the current conversation history is held in page memory only. The Memory view persists selected owner notes via the existing encrypted memory API. Work mode requests structured model proposals, displays exact proposed step values and only submits/approves/executes after explicit operator authorization. Actual run results and receipt references come from the controller. No browser/network capability is granted to the default Elliot identity.

Recursive missions use the existing RAH grant API; select distinct agents with separately bound dedicated computers, specify a time and reserved children, inspect the full grant, and authorize it. The controller validates the pool and dispatches to the configured Dot host. Creating an Elliot identity does not provision a computer. The recursive UI does not claim a VM is running before the backend reports it. The grant request key is stable for retries while the proposal remains open. Inspect existing missions to reconcile ambiguous outcomes; do not blindly submit a new grant.

## Checks
`node --test tests/elliot-ui.test.mjs` checks JS parsing, DOM references, exact plan validation, approval and token storage. These checks are not live inference, browser automation, VM isolation or independent outcome verification.

## Remaining gates
- Run existing CAPSULA regression suite and real authenticated browser smoke against the controller.
- Connect a permitted live model, execute a reviewed plan on a separate worker, independently verify its output and collect receipts.
- Configure a distinct computer pool and test bounded recursion, cancellation, recovery and child limits.
- Add genuine MCP client/server adapters, sponsor discovery/compute integrations, durable chat, streaming events, artifact editing, and tenant identity before unrestricted public access.
- Confirm prior infrastructure reuse with organizers. Existing CAPSULA is a prior project; Elliot's new code is isolated on the competition branch. Do not represent prior work as newly created during the event.
