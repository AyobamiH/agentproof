# Private canary metadata reader

Deploy the reviewed module twice under separate administrative custody. Each
role owns a private GitHub App named exactly as its Worker, installed only on
AyobamiH/agentproof-release-canary with Contents and Metadata read permissions.
Disable webhooks and public routes. Set APP_ID, INSTALLATION_ID and APP_PRIVATE_KEY
via protected Worker secrets independently for each role. Never reuse a publisher,
signing or DoneState credential. Verify the GitHub installation selection separately.
The App registration and installation must precede activation.

Run node --test worker.test.mjs and Wrangler dry runs for both configs. Bind
RECOVERY_APP_READER only after verifying the three allowed GETs against the
original pins in each private deployment. AgentProof approval and receipt Workers
use agentproof-canary-reader. The independent release verifier uses
opstruth-canary-reader. No credential leaves the reader for another Worker.
Tokens renew on demand within one minute of expiry. The only POST is to
GitHub's installation token endpoint. Revoke access on retirement. Preserve
the original controller alarm, budgets, target, ledger and trust configuration.
Rollback by restoring the previously verified consumer versions and bindings.
