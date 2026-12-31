# AgentProof

AgentProof lets an authorised developer or agent make an exact repository change and produce independently verifiable evidence of the request, approval, execution and observed result. Durable transaction identity, idempotent execution and deterministic recovery preserve that evidence across retries and interruption within the supported contract.

The `0.1.0-rc.6` prerelease protects one action: `agentproof.repository_patch.v1`. It prepares an exact allowlisted patch against a clean local Git repository, binds approval to that prepared state, mutates in a separate executor process, independently verifies repository state, compensates when possible, and emits a signed Receipt V2.

Start with [Project direction](docs/PROJECT-DIRECTION.md). Security decisions live in [SECURITY.md](SECURITY.md), the trust roles in [Trust model](docs/TRUST-MODEL.md), and evidence-led priorities in the [Roadmap](docs/ROADMAP.md). The npm prerelease procedure and human 2FA publication boundary are documented in [npm release procedure](docs/NPM-RELEASE.md).

## Evidence-led technical discussion

The [17-check hosted production canary case study](https://aiworkaccountability.com/writing/what-seventeen-production-checks-proved-for-agentproof/) records the exact repository-patch workload, the rejected OIDC identity, successful signed-receipt/compensation checks, and limitations. It does **not** claim general merge/deploy/release authority or independent adoption.

For critical review of when a signed execution record becomes independently observable proof of an external effect, see [Proof & State Discussion #44](https://github.com/AyobamiH/proof-and-state/discussions/44). This is an open request for counterexamples and simpler alternatives, not a decision to combine separate products or expand AgentProof's security scope.

## Requirements

- Node.js 22.13 or newer on the 22.x line, or Node.js 24 or newer (`^22.13.0 || >=24.0.0`)
- ESM
- Git and a local filesystem
- Linux/WSL2 and native Windows consumer evidence; genuine macOS source CI. See [tested environments](docs/CURRENT-STATUS.md) and the [PowerShell guide](docs/adoption/NATIVE-WINDOWS.md).

Use a maintained Node 24 release for the first-use guide. The immutable RC6 package
advertises `>=22.5.0`, but its plain CLI and SDK import fail on Node 22.5.0 with
`ERR_UNKNOWN_BUILTIN_MODULE` for `node:sqlite`. Fresh Linux/WSL2 validation passed
the complete SDK journey on Node 22.13.0 and the CLI and SDK journeys on Node
24.22.2. The corrected source engine range above excludes Node 23; it does not
change RC6's published metadata or assert that every intermediate runtime was
tested. See the [29 December acceptance record](docs/evidence/engineering-closeout-20261229.md).

## Install the published prerelease

RC6 is published on npm under `next`; `latest` remains RC5. Pin the exact version
for reproducibility:

```sh
npm install --save-exact @oneclicksystems/agentproof@0.1.0-rc.6
```

Follow [First use with published RC6](docs/adoption/RC6-FIRST-USE.md) for the complete
CLI and SDK journey, inspection of the exact change, development approval,
independent receipt verification, restart recovery and authenticated compensation.
It uses the public package without an AgentProof source checkout. RC6's bundled
README contains older publication-stage instructions; the current guide corrects
those instructions while preserving the published bytes.

Release digests and registry evidence are recorded in
[RC6 reconciliation](docs/evidence/npm-rc6-registry-reconciliation.md). Maintainers
can repeat the clean-install lifecycle with the source-only
[acceptance runner](docs/adoption/README.md).

After a real first installation, developers can [submit an independent installation observation](https://github.com/AyobamiH/agentproof/issues/new?template=adoption.yml) using the [sanitised evidence guide](docs/adoption/README.md). Automated tests, maintainer dogfooding and GitHub issue submissions by themselves do not count as independently verified adoption.

## Reproducible source consumption

Consumers may alternatively pin the package to an exact repository commit. The `prepare` script builds the public `dist/`
exports during Git dependency installation, so a clean consumer does not
depend on an unpublished registry tarball or a maintainer's local cache.

Use an immutable commit SHA rather than a moving branch:

```sh
npm install "github:AyobamiH/agentproof#<exact-commit-sha>"
```

This is a source-consumption path, not evidence that an npm package has been
published.

## CLI quickstart

This complete development-only example uses a disposable Git repository. It installs the exact published RC6 package. All state, keys, and evidence stay under the temporary directory.

```sh
LAB="$(mktemp -d)"
REPO="$LAB/repository"
STATE="$LAB/state"
mkdir -p "$REPO"
git -C "$REPO" init -b main
git -C "$REPO" config user.email agentproof@example.invalid
git -C "$REPO" config user.name "AgentProof Quickstart"
printf 'before\n' > "$REPO/protected.txt"
git -C "$REPO" add protected.txt
git -C "$REPO" -c commit.gpgsign=false commit -m baseline

mkdir -p "$LAB/consumer"
cd "$LAB/consumer"
npm init -y
npm install --save-exact @oneclicksystems/agentproof@0.1.0-rc.6
AP=./node_modules/.bin/agentproof
AUTH=./node_modules/.bin/agentproof-dev-authority

node - "$STATE" "$REPO" > "$LAB/request.json" <<'NODE'
const [stateDirectory, repositoryRoot] = process.argv.slice(2);
process.stdout.write(JSON.stringify({
  schema: "agentproof.protocol.repository-patch-request",
  schemaVersion: "1.0.0",
  actionType: "agentproof.repository_patch.v1",
  correlationId: "readme-quickstart-001",
  stateDirectory,
  action: {
    type: "agentproof.repository_patch.v1",
    repositoryRoot,
    operations: [{
      kind: "write",
      path: "protected.txt",
      contentBase64: Buffer.from("after\n").toString("base64")
    }]
  },
  intent: {
    summary: "Replace one tracked file and verify the result",
    requestedBy: "readme-quickstart",
    acceptanceCriteria: ["protected.txt contains the approved bytes"]
  },
  policy: {
    allowedRepositoryRoot: repositoryRoot,
    allowedTrackedPaths: ["protected.txt"],
    allowedNewPaths: [],
    maxPatchBytes: 1024,
    maxFiles: 1
  }
}, null, 2));
NODE

"$AP" prepare repository-patch --input "$LAB/request.json" > "$LAB/prepared.json"
EXPIRES="$(node -e 'process.stdout.write(new Date(Date.now()+600000).toISOString())')"
"$AP" approval-request --input "$LAB/prepared.json" --expires-at "$EXPIRES" --nonce readme-nonce-001 > "$LAB/approval-request.json"
"$AUTH" --development keygen --private-key-output "$LAB/authority.pem" > "$LAB/authority-key.json"
"$AUTH" --development decide --input "$LAB/approval-request.json" --private-key "$LAB/authority.pem" --decision approved --issuer readme-development-authority > "$LAB/approval.json"
"$AUTH" --development keygen --private-key-output "$LAB/receipt.pem" > "$LAB/receipt-key.json"

node - "$LAB/prepared.json" "$LAB/approval.json" "$LAB/authority-key.json" > "$LAB/execution.json" <<'NODE'
const fs = require("fs");
const [preparedPath, approvalPath, authorityPath] = process.argv.slice(2);
const prepared = JSON.parse(fs.readFileSync(preparedPath, "utf8"));
const approvalDecision = JSON.parse(fs.readFileSync(approvalPath, "utf8"));
const authority = JSON.parse(fs.readFileSync(authorityPath, "utf8"));
process.stdout.write(JSON.stringify({
  schema: "agentproof.protocol.execution-request",
  schemaVersion: "1.0.0",
  actionType: "agentproof.repository_patch.v1",
  correlationId: prepared.correlationId,
  transactionId: prepared.transactionId,
  stateDirectory: prepared.stateDirectory,
  idempotencyKey: "readme-execution-001",
  requiredAuthorityEnvironment: "development",
  trustedAuthorityFingerprints: [authority.fingerprint],
  approvalDecision
}, null, 2));
NODE

"$AP" execute --input "$LAB/execution.json" --receipt-key "$LAB/receipt.pem" > "$LAB/receipt.json"
RECEIPT_FP="$(node -e 'const f=require(process.argv[1]);process.stdout.write(f.fingerprint)' "$LAB/receipt-key.json")"
"$AP" verify-receipt --input "$LAB/receipt.json" --trust-fingerprint "$RECEIPT_FP" --required-authority-environment development

# Exactly-once retry returns the original signed receipt.
"$AP" execute --input "$LAB/execution.json" --receipt-key "$LAB/receipt.pem" > "$LAB/receipt-retry.json"
node -e 'const fs=require("fs"),c=require("crypto");for(const f of process.argv.slice(1))console.log(c.createHash("sha256").update(fs.readFileSync(f)).digest("hex"));' "$LAB/receipt.json" "$LAB/receipt-retry.json"

node - "$LAB/prepared.json" > "$LAB/status-query.json" <<'NODE'
const p = require(process.argv[2]);
process.stdout.write(JSON.stringify({
  stateDirectory: p.stateDirectory,
  transactionId: p.transactionId,
  correlationId: p.correlationId
}, null, 2));
NODE

# Compensation requires a trusted predecessor and emits a signed successor.
"$AP" compensate --input "$LAB/status-query.json" --receipt-key "$LAB/receipt.pem" --trust-fingerprint "$RECEIPT_FP" --authority-environment development > "$LAB/compensation-receipt.json"
test "$(git -C "$REPO" status --porcelain)" = ""
printf 'repository clean after compensation\n'

# The RC6 CLI has no predecessor-chain option; use the public SDK.
node --input-type=module - "$LAB/receipt.json" "$LAB/compensation-receipt.json" "$RECEIPT_FP" <<'NODE'
import assert from "node:assert/strict";
import fs from "node:fs";
import { verifyReceipt } from "@oneclicksystems/agentproof";
const [originalPath, successorPath, fingerprint] = process.argv.slice(2);
const original = JSON.parse(fs.readFileSync(originalPath, "utf8"));
const successor = JSON.parse(fs.readFileSync(successorPath, "utf8"));
const policy = {
  trustedSignerFingerprints: [fingerprint],
  requiredAuthorityEnvironment: "development"
};
assert.equal(successor.payload.predecessorPayloadDigest, original.proof.payloadDigest);
const result = verifyReceipt({ document: successor, predecessorChain: [original], ...policy });
assert.equal(result.trusted, true);
assert.equal(result.verifiedClaims.compensationState, "compensated");
assert.equal(verifyReceipt({ document: successor, ...policy }).trusted, false);
console.log(JSON.stringify(result, null, 2));
NODE
node - "$REPO/protected.txt" <<'NODE'
const assert = require("node:assert/strict"), fs = require("node:fs");
assert.equal(fs.readFileSync(process.argv[2], "utf8"), "before\n");
NODE
```

Expected evidence:

- `verify-receipt` returns `cryptographicallyValid: true` and `trusted: true`;
- the two SHA-256 values are identical, proving the retry returned the original receipt;
- compensation returns a Receipt V2 whose `predecessorPayloadDigest` binds the original receipt;
- the final Git check prints `repository clean after compensation`, and the file has its original bytes;
- the compensation successor is trusted with its predecessor and rejected without it.

The primary CLI has no force, skip-approval, or auto-approval option. The separate development-authority binary requires explicit `--development`. Development evidence cannot satisfy production authority policy.

## SDK

Only public package exports are required:

```js
import {
  prepareRepositoryPatch,
  createApprovalRequest,
  executeApprovedTransaction,
  getTransactionStatus,
  reconcileRepositoryPatch,
  compensateRepositoryPatchWithReceipt,
  verifyReceipt,
} from "@oneclicksystems/agentproof";
```

Every operation receives an explicit absolute state directory. `reconcileRepositoryPatch` re-observes an interrupted execution and signs only after verified state; compensation after a receipt requires an authenticated successor receipt. Imports perform no network calls, filesystem discovery, environment scanning, or background startup. See [Verified repository patch v1](docs/actions/repository-patch-v1.md) and [Signed receipt V2](docs/protocols/signed-receipt-v2.md).

The [runnable RC6 SDK example](examples/rc6-sdk-first-use.mjs) completes the lifecycle
through installed public exports. Copy it into an isolated consumer containing the
pinned package and run it with `--development --output <new-absolute-directory>`.
Use the [separate offline verifier](examples/rc6-verify-receipts.mjs) for the initial
receipt or authenticated compensation chain in another process. The examples keep
private state and receipts locally and assign zero independent-adoption credit.
Same-account process separation does not establish production key isolation.

## Recover an interrupted transaction

Preserve the original state directory, transaction ID, correlation ID, idempotency
key and received evidence. Read `status` first, then follow the
[RC6 recovery instructions](docs/adoption/RC6-FIRST-USE.md#resume-after-an-interruption).
Reconciliation observes an execution whose approval was consumed; it does not
reapply the patch. Its result may be a receipt or a transaction-status document.
Verify a returned receipt under the original trust policy.

A valid receipt records a historical fact. After a failed compensation, RC6 can
return the original receipt while current status is `escalation_required` and the
approved file has been restored but the whole-repository postcondition failed. Read the current status and repository state before deciding what
succeeded. Preserve unknown outcomes and avoid deleting state or preparing a new
transaction to conceal them. A reproduced SQLite initialisation contention defect
in RC6 has a tested source correction; it is not fixed in the published tarball.

## Release v1 experimental source and service capability

The narrowly scoped [release v1 candidate](docs/actions/release-v1-candidate.md)
remains outside published RC6's public CLI/SDK. Its disposable GitHub release
`416342082` was published once on 18 October 2026; receipt readback then failed.
The original publication history and permanent execution fence are retained.
See [Current status](docs/CURRENT-STATUS.md) for the latest evidenced recovery
disposition. Recovery requires zero additional publication requests.

That separate workload uses its own exact-subject approval and release services.
It does not broaden the public `agentproof.repository_patch.v1` action or establish
general release authority. AgentProof supplies the transaction and evidence
mechanism, DoneState orchestrates authorised work, and OpsTruth independently
verifies the result.

The [independent-adoption tracker](https://github.com/AyobamiH/agentproof/issues/14) remains open for genuine outside installation observations. No synthetic canary counts as an external adopter.

## Optional production-provider clients

The unpublished RC7 candidate includes the explicit `production-providers` subpath; it is absent from immutable public RC6: a pinned
Vault Transit Ed25519 signer and a client for transaction-bound decisions from an
external approval service. See [configuration and trust boundaries](docs/protocols/production-provider-adapters.md).
These clients require separately provisioned services, credentials and trust pins.
They are not present in the published RC6 package and do not establish production
activation.

## Verify a receipt offline

```sh
./node_modules/.bin/agentproof verify-receipt --input ./receipt.json --trust-fingerprint sha256:<trusted-fingerprint>
```

A valid signature is not sufficient trust. The verifier must receive an acceptable signer fingerprint out of band. It returns verified identities only from the signed payload.

## Trust boundary

Five roles remain distinct: proposer, approval authority, executor, receipt signer, and offline verifier. The executor cannot approve or sign. Development authority cannot satisfy production policy. OpenClaw Operator is the first adapter and dogfood environment; it is not AgentProof’s source or runtime boundary.

## Development warning

The included development authority is for local testing only. Its approvals are marked `development` and fail closed for transactions requiring production authority. RC6 does not provide a production KMS/HSM signer, OS sandbox, hosted authority, or service activation.

## Reproduce the lost-acknowledgement boundary (research only)

The [eight-case, credential-free release-uncertainty reproduction](docs/research/repro-outcome-uncertainty/README.md) reuses the existing source-only `agentproof.release.v1` fixture tests. It demonstrates one-attempt safety, honest unknown states, exact-source pinning and the difference between a signed statement and an independently verified external effect. Read the [standards-first comparison](docs/research/repro-outcome-uncertainty/standards-comparison.md) and [unresolved acceptance gates](docs/research/repro-outcome-uncertainty/acceptance-and-open-questions.md) before treating this research as a product claim. No live release is re-published.

## Licence

AgentProof and the files distributed in this package are licensed under the Apache License 2.0. This package-scoped licence does not change the licensing of unrelated directories in the parent OpenClaw Operator repository.

## Agent contributors

Start with [AGENTS.md](AGENTS.md) for repository-owned skills, knowledge and required scope review.
