# First use with published AgentProof RC6

This guide uses only `@oneclicksystems/agentproof@0.1.0-rc.6` and its public CLI, SDK and schemas. No AgentProof source checkout or hosted account is needed.

RC6 protects one action, `agentproof.repository_patch.v1`: an exact allowlisted change to a clean local Git repository. It does not commit, push, tag, deploy or publish a release. The example creates a disposable repository, obtains a development-only approval, independently checks its resulting state, verifies a signed receipt and restores the original bytes through compensation.

## Release and requirements

- Published version: `0.1.0-rc.6`; pin it explicitly. Registry observation on 29 December 2026 found `next=0.1.0-rc.6` and `latest=0.1.0-rc.5`.
- Recorded release source: `a0ee17a70d05bc3c339c0c15be6bb38b4517771a`.
- Recorded tarball SHA-256: `f9dd7eb65f5809c69584624272c0c7dc13a84209c4a2daee338dfee43f5050ca`.
- ESM, Git and a local filesystem. The shell example uses POSIX commands and was exercised on Linux/WSL2. The separate [PowerShell guide](NATIVE-WINDOWS.md) covers the unchanged public SDK on native Windows. A fresh public RC6 macOS consumer is not established.
- Use a maintained Node 24 release. The public package's plain CLI help and SDK import fail on Node 22.5.0 because `node:sqlite` is unavailable without the experimental flag. Node 22.13.0 passed both probes and the full SDK lifecycle; Node 24.22.2 passed the full CLI and SDK examples. The prerequisite probe below catches an unavailable SQLite module before transaction creation.

The public tarball was retrieved and matched the recorded SHA-256 during the 29 December 2026 engineering run. Maintainers can reproduce distribution checks with the existing [acceptance runner](README.md#engineering-acceptance). The immutable tarball contains older publication-stage documentation and declares Node `>=22.5.0`; the observed flag-free failure narrows that advertised runtime claim. This guide consumes the same RC6 bytes without republishing them.

## Five roles in this development exercise

The proposer describes the patch. A separate development authority key signs the exact request. The executor mutates the allowlisted file. A different receipt key signs the observed result. The offline verifier requires an explicitly selected signer fingerprint.

This demonstration runs those roles under one operating-system account, and its operator controls both development keys. It demonstrates the protocol boundaries, not independent production key custody. A fingerprint read from your own generated key is appropriate for this development exercise; a real verifier must obtain its trust pin through a trusted route, not from an arbitrary receipt.

## CLI lifecycle

Review the requested operation before the development decision. All files, keys and SQLite state remain inside the fresh temporary directory. The only intended repository change is `protected.txt: before\\n → after\\n`, followed by compensation back to `before\\n`.

This is an owner-controlled engineering measurement. The timing output deliberately assigns zero independent-adoption credit. Participants should record actual failures, assistance and familiarity separately using the [adoption observation schema](install-record.schema.json).

```sh
set -eu
umask 077
FIRST_USE_STARTED_AT="$(node -p 'new Date().toISOString()')"
node -e 'require("node:sqlite")'
LAB="$(mktemp -d)"
printf '' > "$LAB/empty.gitconfig"
export GIT_CONFIG_GLOBAL="$LAB/empty.gitconfig"
export GIT_CONFIG_NOSYSTEM=1
export GIT_TERMINAL_PROMPT=0
REPO="$LAB/repository"
STATE="$LAB/state"
mkdir -p "$REPO"
git -C "$REPO" init -b main
git -C "$REPO" config user.email agentproof@example.invalid
git -C "$REPO" config user.name "AgentProof Quickstart"
printf 'before\n' > "$REPO/protected.txt"
git -C "$REPO" add protected.txt
git -C "$REPO" -c commit.gpgsign=false commit -m baseline
BASE_COMMIT="$(git -C "$REPO" rev-parse HEAD)"

mkdir -p "$LAB/consumer"
cd "$LAB/consumer"
npm init -y
printf '' > "$LAB/empty.npmrc"
printf '' > "$LAB/global.npmrc"
npm install --save-exact --ignore-scripts --no-audit --no-fund \
  --userconfig "$LAB/empty.npmrc" --globalconfig "$LAB/global.npmrc" \
  --cache "$LAB/fresh-npm-cache" --registry=https://registry.npmjs.org \
  @oneclicksystems/agentproof@0.1.0-rc.6
INSTALL_COMPLETED_AT="$(node -p 'new Date().toISOString()')"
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
# Inspect the requested bytes and exact authority binding before approving.
node - "$LAB/request.json" "$LAB/approval-request.json" <<'NODE'
const fs = require("node:fs");
const [requestPath, approvalPath] = process.argv.slice(2);
const request = JSON.parse(fs.readFileSync(requestPath, "utf8"));
const approval = JSON.parse(fs.readFileSync(approvalPath, "utf8"));
console.log(JSON.stringify({
  intent: request.intent,
  operations: request.action.operations.map(operation => ({
    ...operation, proposedText: Buffer.from(operation.contentBase64, "base64").toString("utf8")
  })),
  transactionId: approval.transactionId,
  preparedDigest: approval.preparedDigest,
  expiresAt: approval.expiresAt,
  binding: approval.binding
}, null, 2));
NODE
# The following decision grants development authority only for this disposable fixture.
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
"$AP" verify-receipt --input "$LAB/receipt.json" --trust-fingerprint "$RECEIPT_FP" --required-authority-environment development > "$LAB/initial-verification.json"
node - "$REPO/protected.txt" "$LAB/initial-verification.json" <<'NODE'
const assert = require("node:assert/strict"), fs = require("node:fs");
assert.equal(fs.readFileSync(process.argv[2], "utf8"), "after\n");
const result = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
assert.equal(result.trusted, true);
assert.equal(result.cryptographicallyValid, true);
console.log("Approved bytes observed; development receipt trusted.");
NODE
FIRST_TRUSTED_RECEIPT_AT="$(node -p 'new Date().toISOString()')"
test "$(git -C "$REPO" rev-parse HEAD)" = "$BASE_COMMIT"
test "$(git -C "$REPO" branch --show-current)" = "main"
test "$(git -C "$REPO" diff --name-only)" = "protected.txt"
test "$(git -C "$REPO" ls-files --others --exclude-standard)" = ""

# Exactly-once retry returns the original signed receipt.
"$AP" execute --input "$LAB/execution.json" --receipt-key "$LAB/receipt.pem" > "$LAB/receipt-retry.json"
node -e 'const fs=require("fs"),c=require("crypto");for(const f of process.argv.slice(1))console.log(c.createHash("sha256").update(fs.readFileSync(f)).digest("hex"));' "$LAB/receipt.json" "$LAB/receipt-retry.json"
node - "$LAB/receipt.json" "$LAB/receipt-retry.json" <<'NODE'
const assert = require("node:assert/strict"), fs = require("node:fs");
assert.equal(fs.readFileSync(process.argv[2], "utf8"), fs.readFileSync(process.argv[3], "utf8"));
NODE

node - "$LAB/prepared.json" > "$LAB/status-query.json" <<'NODE'
const p = require(process.argv[2]);
process.stdout.write(JSON.stringify({
  stateDirectory: p.stateDirectory,
  transactionId: p.transactionId,
  correlationId: p.correlationId
}, null, 2));
NODE

# Status is durable. Reconciliation uses the same transaction and does not execute again.
"$AP" status --input "$LAB/status-query.json" > "$LAB/status-before-compensation.json"
node - "$LAB/status-query.json" > "$LAB/reconciliation-query.json" <<'NODE'
const fs = require("node:fs");
const query = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
process.stdout.write(JSON.stringify({ ...query, authorityEnvironment: "development" }));
NODE
"$AP" reconcile --input "$LAB/reconciliation-query.json" --receipt-key "$LAB/receipt.pem" > "$LAB/reconciled-receipt.json"
node - "$LAB/receipt.json" "$LAB/reconciled-receipt.json" <<'NODE'
const assert = require("node:assert/strict"), fs = require("node:fs");
const load = file => JSON.parse(fs.readFileSync(file, "utf8"));
assert.deepEqual(load(process.argv[2]), load(process.argv[3]));
NODE

# Compensation requires a trusted predecessor and emits a signed successor.
"$AP" compensate --input "$LAB/status-query.json" --receipt-key "$LAB/receipt.pem" --trust-fingerprint "$RECEIPT_FP" --authority-environment development > "$LAB/compensation-receipt.json"
test "$(git -C "$REPO" status --porcelain)" = ""
printf 'repository clean after compensation\n'

# The public RC6 SDK accepts the authenticated predecessor chain.
# The RC6 verify-receipt CLI has no predecessor-chain option.
node --input-type=module - "$LAB/receipt.json" "$LAB/compensation-receipt.json" "$RECEIPT_FP" > "$LAB/successor-verification.json" <<'NODE'
import assert from "node:assert/strict";
import fs from "node:fs";
import { verifyReceipt } from "@oneclicksystems/agentproof";
const [originalPath, successorPath, fingerprint] = process.argv.slice(2);
const original = JSON.parse(fs.readFileSync(originalPath, "utf8"));
const successor = JSON.parse(fs.readFileSync(successorPath, "utf8"));
const policy = { trustedSignerFingerprints: [fingerprint], requiredAuthorityEnvironment: "development" };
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

node - "$FIRST_USE_STARTED_AT" "$INSTALL_COMPLETED_AT" "$FIRST_TRUSTED_RECEIPT_AT" > "$LAB/timing.json" <<'NODE'
const [startedAt, installedAt, firstTrustedReceiptAt] = process.argv.slice(2);
console.log(JSON.stringify({
  evidenceKind: "maintainer_engineering", independentAdoptionCredit: 0,
  startedAt, installedAt, firstTrustedReceiptAt, completedAt: new Date().toISOString(),
  installMs: Date.parse(installedAt) - Date.parse(startedAt),
  firstTrustedReceiptMs: Date.parse(firstTrustedReceiptAt) - Date.parse(startedAt),
  productionAuthorityProven: false
}, null, 2));
NODE
printf 'Private disposable evidence retained in %s\n' "$LAB"
```

Success means all commands complete, the initial receipt verifies under the chosen development signer, the retry and reconciliation return the original receipt, the compensation successor verifies with its predecessor, and the repository ends with its original bytes and clean Git status.

The signed receipt attests to its recorded state at issuance. Offline verification validates its signature, binding, signer policy and predecessor chain. It does not freshly inspect a repository that may have changed later; that is why this guide also performs independent file and Git readback.

## Resume after an interruption

Keep `$LAB`, especially `state/`, the original request/approval/execution documents, receipt key and any received receipts. Do not delete state or prepare a replacement transaction because a process stopped or a response was lost.

Restore the absolute directory in a new shell:

```sh
LAB=/absolute/path/printed/by/the/original/run
cd "$LAB/consumer"
AP=./node_modules/.bin/agentproof
```

Create those query files from the retained `prepared.json` if the interruption preceded their creation:

```sh
node - "$LAB/prepared.json" "$LAB" <<'NODE'
const fs = require("node:fs"), path = require("node:path");
const prepared = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const directory = process.argv[3];
const query = { stateDirectory: prepared.stateDirectory, transactionId: prepared.transactionId, correlationId: prepared.correlationId };
for (const [name, value] of [
  ["status-query.json", query],
  ["reconciliation-query.json", { ...query, authorityEnvironment: "development" }]
]) {
  const target = path.join(directory, name), expected = JSON.stringify(value);
  try { fs.writeFileSync(target, expected, { flag: "wx", mode: 0o600 }); }
  catch (error) {
    if (error.code !== "EEXIST") throw error;
    const existing = JSON.parse(fs.readFileSync(target, "utf8"));
    require("node:assert/strict").deepEqual(existing, value);
  }
}
NODE
```

Inspect current durable status before reconciliation:

```sh
"$AP" status --input "$LAB/status-query.json"
```

Reconciliation is appropriate after execution has consumed approval. If status is `escalation_required`, preserve the evidence and inspect the repository before taking any further action. For a transaction awaiting receipt recovery, call:

```sh
"$AP" reconcile --input "$LAB/reconciliation-query.json" \
  --receipt-key "$LAB/receipt.pem" > "$LAB/recovery-result.json"
"$AP" status --input "$LAB/status-query.json"
```

If reconciliation reports an authority-environment mismatch, establish whether execution began instead of changing authority or the database.

The recovery result may be a signed receipt or an `agentproof.protocol.transaction-status` document. Check which one you received. A status or non-zero exit is not a verified receipt. Verify a returned receipt with the original trusted fingerprint; a compensation successor additionally needs its predecessor chain.

RC6 reconciliation can return the original, still-valid signed receipt after a later compensation attempt failed. That receipt establishes the earlier execution fact; it does not establish that compensation succeeded or that the repository still has the earlier state. In the reproduced failure, the approved file had been restored but an unrelated untracked file caused clean-tree verification to fail. Status correctly remained `escalation_required`, and no compensation-success receipt was issued. Read current status and repository state together with the historical receipt.

| Observation | Next supported step |
| --- | --- |
| Original request succeeded but its response was lost | Preserve transaction identity and use status/reconciliation. |
| Preparation or approval was rejected before execution | Correct the reported input or policy; inspect whether the original transaction consumed authority before preparing anything new. |
| Approval expired | Do not edit its expiry. For an already executed transaction, reconcile its recorded result. An unexecuted action requires a legitimate fresh approval. |
| Repository changed after preparation | Reconcile the actual state; the previous prepared approval does not authorise the changed target. |
| Verification is failed or uncertain | Preserve that result and readback. Do not treat successful process exit or mutation alone as success. |
| Signing is unavailable after a verified change | Retain state and restore the intended signer, then reconcile. Do not execute the patch again. |
| Compensation failed | Inspect current status and actual files. Partial restoration is possible. Preserve `escalation_required` and the original receipt; a valid historical receipt is not a successful compensation claim. |
| A concurrent caller receives `execution_failed` while another attempt is executing | Keep the same transaction identity. Wait for the active owner, then use status/reconciliation rather than preparing another action. |
| RC6 reports `ERR_SQLITE_ERROR: database is locked` | Preserve state and check the active owner. A transient SQLite initialisation defect was reproduced in RC6; a source correction requires its own validated successor release. Do not delete the database to retry. |
| State directory or trust pin is missing | Recover the original evidence/configuration. Do not invent replacement identity or trust. |

Separate isolated engineering fixtures on 29 December exercised expired/missing approval, prepared-state drift, failed or unavailable verification, concurrent submission, process termination before signing, restart reconciliation and failed compensation. The happy-path example itself does not simulate these failures. They remain development evidence, with no additional production or independent-adoption claim.

## Full SDK lifecycle

Use a second disposable output directory. Copy [rc6-sdk-first-use.mjs](../../examples/rc6-sdk-first-use.mjs) and [rc6-verify-receipts.mjs](../../examples/rc6-verify-receipts.mjs) into the same isolated consumer directory used for the pinned npm installation. The example imports only public RC6 SDK exports; no source build or provider adapter is used.

```sh
cd "$LAB/consumer"
SDK_OUTPUT="$LAB/sdk-evidence"
node ./rc6-sdk-first-use.mjs --development --output "$SDK_OUTPUT"
SDK_FP="$(node -p 'JSON.parse(require("node:fs").readFileSync(process.argv[1],"utf8")).signerFingerprint' "$SDK_OUTPUT/development-trust.json")"
node ./rc6-verify-receipts.mjs "$SDK_OUTPUT/receipt.json" "$SDK_FP" development
node ./rc6-verify-receipts.mjs "$SDK_OUTPUT/compensation-receipt.json" "$SDK_FP" development "$SDK_OUTPUT/receipt.json"
```

The SDK example prepares, inspects and obtains a separate development decision, executes through `executeApprovedTransaction`, independently reads back the repository, verifies the receipt, retries the same transaction, checks status, reconciles without reexecution, compensates and authenticates the successor chain. The final two commands verify the retained receipts in separate processes.

It rejects an existing output directory, retains private evidence and writes a redacted `summary.json`. Its receipt timing begins when the SDK example starts, after installation. Do not compare that directly with the CLI's install-to-first-receipt timing.

## Measured engineering use

On 29 December 2026, the exact public RC6 bytes completed this CLI journey on Linux/WSL2 with Node 24.22.2: installation took 1,029 ms and the first trusted receipt arrived 2,147 ms after the run started. The SDK example passed all 12 checks on Node 24.22.2, with its first trusted receipt after 511 ms; a separate process verified the original receipt and compensation chain and rejected the orphan successor. The same full SDK journey passed on Node 22.13.0.

These are warm-machine automated measurements under maintainer control. They exclude human reading and review time, and the SDK timing excludes installation. The operator supplied engineering assistance and understood the trust model. These observations contribute **zero** independent installations to the ten-participant adoption milestone.

A separate native Windows x64 run passed the full CLI and the unchanged SDK example on Node 24.9.0 with Git 2.51.0.windows.1. The CLI first trusted receipt arrived after 14.826 seconds from harness start; the SDK took 2.235 seconds after installation. The 38 command records and fresh restored-repository readback are retained in the [Windows acceptance evidence](../evidence/native-windows-public-consumer-20261229.json). These remain automated engineering measurements, not independent adoption.

## Preserve and share evidence accurately

The example output contains development private keys, SQLite state and signed receipts with local repository paths. Keep that directory private. Review any artifact before sharing.

Never redact a signed receipt in place and then present it as the same verifiable receipt: changing its payload invalidates its signature. Share the unchanged harmless fixture receipt after privacy review, or share a clearly labelled redacted projection with its original payload digest and verification result. A projection is explanatory, not a substitute for the signed document.

Record actual setup time, assistance, unclear terms and failed steps. The example's automated report measures engineering behaviour only. Genuine unfamiliar, independent participants may submit their own sanitised observation through the [public intake](https://github.com/AyobamiH/agentproof/issues/new?template=adoption.yml). A maintainer must corroborate independence, evidence and duplicate records before counting them.

Engineering acceptance, external adoption and marketing publication remain distinct. The existing Portfolio GTM owner can use verified demonstrations and bounded claims from the acceptance record; recruitment or publication follows its existing authority.
