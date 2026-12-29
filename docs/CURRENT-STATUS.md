# Current status

## Production acceptance closeout — 29 December 2026

This synopsis supersedes historical pending-publication, pending-merge and
future-provider statements below. Preserve every historical checkpoint, signed
receipt and release identity. See the [engineering reconciliation](evidence/engineering-closeout-20261229.md)
and [subsequent acceptance update](evidence/production-acceptance-update-20261229.md).

Published `@oneclicksystems/agentproof@0.1.0-rc.6` remains immutable at source
`a0ee17a70d05bc3c339c0c15be6bb38b4517771a`. Fresh registry retrieval matched
the recorded SHA-256 and SHA-512; `next` resolves to RC6 and `latest` to RC5.
The corrected source is separate: [PR #32](https://github.com/AyobamiH/agentproof/pull/32)
merged through all four required checks at
`ee6e46e7270e0052bd0b061092b6bfb336c61665`. This includes the earlier
26 December AgentProof #23/#24 recovery integration. DoneState #201 is also merged.
These changes are not inside the published RC6 tarball.

| Acceptance decision | Evidence and present disposition |
| --- | --- |
| A. Public package | The pinned package passed 23/23 clean-consumer checks. The complete CLI journey passed on Linux/WSL2 Node 24.22.2 and native Windows Node 24.9.0. The SDK passed 12/12 on Linux Node 22.13.0/24.22.2 and Windows Node 24.9.0. Runtime and contention qualifications remain below. |
| B. Repository patch | Authorised execution, independent file/receipt checks, retry, process-kill/restart recovery and compensation passed in isolated consumers. PR #32's focused SQLite correction is merged and regression-tested; public RC6 still contains the reproduced contention defect. A separately approved successor remains necessary to distribute the correction. |
| C. Hosted production | Historical bounded canary PASS, 17/17 at `74c12b4e42c8109d34e4764fa0e4864513cab4a9`. Fresh public-SDK and separate OpsTruth checks trusted its unchanged receipts. Existing provider health was observed; fresh current-source canary remains blocked by GitHub's observed account billing lock. Historical receipt checks are not current runtime acceptance. |
| D. Cross-product release recovery | PENDING live disposition. The original release `416342082` remains published once. The accepted private Durable Object recovery is deployed and scheduled against its original identity; the last retained provider read was quota-limited. No new publication request or terminal VERIFIED claim. See the dated update for exact observations. |
| E. Independent adoption | 0 qualifying independently evidenced installations out of 10. Automated engineering runs receive zero adoption credit. This count does not establish that no unreported users exist. |
| F. Stable release readiness | HOLD. Preserve prerelease status while corrective distribution, outstanding operational acceptance and independent adoption remain open. |

The demonstrated runtime boundary is Node 22.13+ on the 22.x line or Node 24+.
The merged engine range is `^22.13.0 || >=24.0.0`; plain Node 22.5.0 fails to
load `node:sqlite`. RC6's published `>=22.5.0` metadata remains immutable.
Existing genuine macOS CI validates the source candidate; a fresh public RC6
registry consumer on macOS is not established.

A separate native Windows acceptance passed 38 commands with their expected exits,
the complete unchanged SDK example and independent Git/receipt readback.
See [Windows evidence](evidence/native-windows-public-consumer-20261229.json)
and the [PowerShell first-use guide](adoption/NATIVE-WINDOWS.md).
The earlier partial Windows observation, on a machine without native Git,
remains historical evidence and is superseded only by this separate full run.

Public RC6's deterministic exclusive-lock reproduction failed after 34 ms without
mutation. SQLite's existing 5,000 ms `busy_timeout` was configured after
WAL/schema work. PR #32 moves it before initialisation and closes a failed
database handle without changing the schema, transaction identity or interfaces.
The corrected candidate waited 936 ms and completed with a trusted receipt.
Two focused regressions passed on both test runtimes. The correction is merged
but has not been published to npm.

All required statuses passed on the exact reviewed PR #32 head
`4407d4f0114051651170eb180b8db63356d7ed6a`:
`local-ci/linux-node22`, `local-ci/linux-node24`,
`local-ci/linux-node24-provider` and `ci/circleci: genuine-macos-node24`.
PR #25's proposed Cloudflare required-CI migration is operationally superseded
by the established protected Linux and genuine macOS gate. Research #27 and
repository foundations #31 remain optional work. Cloudflare hosts the existing
production services and the accepted durable release recovery.

Use the [published-package guide](adoption/RC6-FIRST-USE.md),
[Windows guide](adoption/NATIVE-WINDOWS.md) and
[adoption collection workflow](adoption/README.md). RC7 preparation is an
unpublished candidate; source and protected-CI compatibility checks do not grant
npm publication approval. Do not republish RC6 or move its tags.

## Historical checkpoints

The following dated entries record the evidence and decisions available at their
stated dates. Their unfinished stages must be reconciled against the current
acceptance record rather than reopened automatically.

## Private receipt reconciliation candidate (26 December 2026)

AgentProof PR #24 adds a private read-only receipt lookup for DoneState PR #201.
If signing succeeds but its response is lost, DoneState can retrieve the existing
receipt against the original request and completion. The controlled three-service
fixture exercised a transient provider outage and a lost signer response across
restarts. It recorded one signing call, one receipt lookup and zero additional
publication requests. No live receipt or independent production verdict follows
from that fixture. Preserve release 416342082 and its original execution fence.
The release-provider development dependency on Wrangler is pinned to 4.177.0
to clear the dependency audit without changing service activation settings.

## Historical release recovery checkpoint — 20 October 2026

The last retained live evidence is one publication of disposable release `416342082` by run [39124373253](https://github.com/AyobamiH/agentproof-release-canary/actions/runs/39124373253) at `2026-10-18T11:43:37Z`. Receipt readback failed; attempts 2 and 3 made zero publication requests. Original completion freshness expired at `2026-10-18T11:53:38.649Z`. No release receipt, independent OpsTruth release decision or DoneState terminal VERIFIED is established. The 18 October checkpoint records all four temporary services disabled with the same keys and namespaces; it is historical closure evidence, not a new health observation.

The accepted next step is deterministic Durable Object recovery with persisted alarms/retry state and a fresh authority-signed readback sidecar bound to the original completion. Pi Durable / PiHarness remains deferred. See the [20 October decision](DECISION-LOG.md), [canonical AGENTPROOF-001 ledger](https://github.com/AyobamiH/donestate/blob/main/docs/PROJECT-STATE.md) and [hash-bound recovery checkpoint](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-recovery-checkpoint-20261020.json). The local implementation passed the AgentProof root checks (76 core tests and 20 script tests), 21 isolated provider tests and an actual Workers-runtime private-entrypoint check. These are local engineering results; protected source review, deployment and an independently verified live outcome remain pending. The source/check evidence is retained in the [local validation checkpoint](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-recovery-source-checkpoint-20261020.json).

Published npm RC6 remains immutable and supports the repository-patch capability. Later release-service work is not inside that tarball. Independent adoption remains a separate gate with zero qualifying observations in the retained checkpoint. Dated entries below describe their historical stage; this current synopsis supersedes their earlier pending-publication statements.

Lifecycle-contract implementation merge: `2ec72f15a50881104ad03d92cde133d7a2351685`

## Release history

- **RC1:** validation exposed a signed-receipt trust defect: important identities and authority claims were not all cryptographically bound. RC1 receipts are legacy unbound evidence and can never verify as trusted.
- **RC2:** Receipt V2 repaired the trust boundary, but independent validation was incomplete and compensation returned the transaction ID where correlation was required.
- **RC3:** correlation semantics and validation passed, but public-package preflight failed because licensing and prerelease packaging were not ready.
- **RC4:** Apache-2.0, public metadata, executable packaging, 46/46 AgentProof tests, 395/395 Operator tests, deterministic packing, and Developers A–D passed. Its publication request was unconsumed and superseded before publication by standalone productisation.
- **RC5 (`0.1.0-rc.5`):** standalone source, tag, GitHub prerelease, and packaged tarball are published at `github.com/AyobamiH/agentproof`. Fresh registry readback on 7 October 2026 also confirms RC5 npm publication. The registry tarball is byte-for-byte identical to the GitHub RC5 asset, its registry signature verifies, and a clean consumer completed the development repository-patch lifecycle. This correction records existing publication; it does not perform a new publication or change the RC5 tag.
- **RC6 (`0.1.0-rc.6`):** published on GitHub and npm from source commit `a0ee17a70d05bc3c339c0c15be6bb38b4517771a`. The GitHub, staged, and registry tarballs are byte-for-byte identical with SHA-256 `f9dd7eb65f5809c69584624272c0c7dc13a84209c4a2daee338dfee43f5050ca`; npm records integrity `sha512-+PoO/Q2su6AreygVjMzmeVQEA/+H2/LXVHqNw+ttVh/n+7m0tl52j3JiEm3tj2fo36sJq20mzEhEsnvub8tRFA==`. A fresh registry installation passed the CLI, SDK, development-authority export, schema, and registry-signature checks. `next` points to RC6 while `latest` remains RC5. See [RC6 registry reconciliation](evidence/npm-rc6-registry-reconciliation.md).

## Published RC6 supported capability

Only `agentproof.repository_patch.v1`: an allowlisted patch against an exact clean local Git repository. It does not commit, push, tag, deploy, migrate, or access remotes.

## Known limitations

The package is ESM-only and requires Git and a local filesystem. Use Node 22.13+ on the 22.x line or Node 24+; the immutable RC6 engine declaration of `>=22.5.0` overstates flag-free support, as corrected in the 29 December synopsis. Linux/WSL2 and native Windows consumer results are recorded above; genuine macOS source CI is separate from a fresh public RC6 registry installation. Published RC6 state/signing are local. The current source adds optional external-provider clients, and a narrowly scoped hosted provider canary. No general-purpose authority, KMS/HSM custody, OS-enforced executor sandbox, hosted coordinator product, or distributed atomic commit is established. Explicit signer pinning is required. Development authority is not production authority.

## Distribution gate and historical integration baseline

RC6's distribution gate is complete. GitHub created the exact release artifact,
an authenticated publisher staged those bytes, the maintainer approved the stage
with 2FA, npm published RC6 under `next`, and a clean registry consumer passed.
The package now trusts `AyobamiH/agentproof` workflow `release-prerelease.yml`
for `stage publish` only. The workflow has no direct publication authority, and
every future stage still requires maintainer inspection and 2FA approval.

At this historical integration stage, the gates were measured independent
adoption and a production authority/signing provider. The bounded provider
acceptance and current remaining gates are reconciled above. DoneState has
named merge, deployment, and release receipts as future lifecycle candidates.
AgentProof has not enabled those runtime actions: production authority/signing,
action-specific threat models, deterministic provider reconciliation, OpsTruth
verification fixtures, and exact canaries remain gates. The candidate adapter
boundary is documented in `docs/protocols/donestate-lifecycle-adapter.md`.

## Adoption tooling — 13 October 2026

Source-maintainer tooling now provides a pinned RC6 clean-install acceptance runner,
a structured installation-observation schema and a fail-closed aggregation command.
The runner labels automated evidence explicitly and gives it zero independent-adoption
credit. See [collection instructions](adoption/README.md). These tools are not in the
already-published RC6 tarball; this change does not republish or move npm tags.

The existing injected signing-provider boundary now has outage/reconciliation/retry
coverage. [Production provider readiness](protocols/production-provider-readiness.md)
records the required external custody, policy, trust and canary evidence. There is
still no activated production provider or additional runtime action.

## External provider clients — 13 October 2026

The unreleased source now provides a separate `production-providers` SDK subpath:
a version-pinned Vault Transit Ed25519 signer and an external production-approval
client. Each requires explicit HTTPS configuration, short-lived credential callbacks
and independently provisioned trust pins. Returned signatures and exact request
bindings are validated locally; no approval is minted by the client.

Conformance fixtures cover trust, malformed/oversized responses, redacted failures,
deadlines, credential races and key rotation. The real signer adapter also passes
durable outage/reconciliation/idempotency coverage against a disposable mock service.
These are engineering observations, not production deployment or adoption evidence.
See [provider contract and threat boundaries](protocols/production-provider-adapters.md).

No live provider endpoint, key, service IAM or production canary is configured.
The authenticated repository inspection found no Actions secret or variable names;
the terminal had no Vault/AWS/GCP/Azure provider CLI available. Those observations
describe this task's access, not an exhaustive inventory of the owner's accounts.
RC6 publication and its immutable artifact remain unchanged. A future package version
must use the guarded staging/maintainer-2FA procedure.

## Hosted provider bootstrap — 15 October 2026

Two isolated Cloudflare Workers were originally provisioned disabled, with separate encrypted signing secrets and reviewed public pins. They were later deliberately activated for a successful exact-source production canary; the committed default configurations remain disabled and new main commits require a fresh source pin. The production-provider workflow exercises a single disposable repository patch, lost-response reconciliation, retry protection and signed compensation. See [policy, custody, deployment and rollback](protocols/hosted-production-canary.md). Live acceptance evidence will be appended after activation; bootstrap is not a successful canary. A public independent-installation issue form now accepts real observations; no participant is inferred or counted from these engineering runs. DoneState consequence actions remain separate candidates.

Two live attempts on 17 October 2026 failed before mutation because the authenticated GitHub account issues **immutable** OIDC subjects, while the initial Worker expected the legacy name-only subject. Reports, hashes, rollback status and the exact denial are preserved in [immutable-subject canary failure evidence](evidence/hosted-production-oidc-refusals-20261017.md). The immutable subject was corrected without loosening the remaining identity checks. The earlier failures remain historical evidence rather than successful live acceptance.

**Bounded live acceptance completed, 17 October 2026:** [workflow 39008214371](https://github.com/AyobamiH/agentproof/actions/runs/39008214371) passed all 17 production service checks on exact source `47587087565ac312b56909cf7a5d32a4d371d7c4`. A separate offline readback validated the initial receipt, successor chain and orphan rejection. [Acceptance evidence and exact scope](evidence/hosted-production-canary-acceptance-20261017.md). This replaces the previous "live unproven" state **only for the single disposable repository-patch canary**; arbitrary provider policy, independent external adoption and DoneState consequence actions remain unproven. Any subsequent main commit requires a deliberate service source-pin update and fresh canary.


## Release v1 source-only candidate — 17 October 2026

The [GitHub draft-prerelease transaction candidate](actions/release-v1-candidate.md) has a fixed owner/repository/release/tag/artifact/provenance subject, Ed25519-signed production-only approval, a durable SQLite effect-intent ledger, a **single** publisher PATCH, read-only reconciliation after ambiguous responses and an independently pinned release-specific Receipt V2 verifier. Source and generated schema fixtures are tested; the package version remains RC6 and the public package/CLI do not export this candidate. The source **does not** activate another Cloudflare signer, publish a real GitHub release, grant DoneState consequences or prove an OpsTruth verdict. Ten genuine independent installations remain an external-adoption gate. The existing hosted repository-patch provider remains pinned to `afaa79663e59cc55fb0213eed0f570549b5e0875`; new main source is not automatically deployed or given broader credentials.

## Permanent-release-fence source candidate — 17 October 2026

A [disabled, release-only Cloudflare provider](../services/release-provider/README.md) now implements separate OIDC-bound approval and receipt-signing Workers. A durable, target-addressed SQLite-backed Durable Object records one permanent release identity and commits the attempted state before the single permitted GitHub publication PATCH. Ambiguous or lost responses are reconciled read-only. Unlike the repository-patch signer, the new release receipt signer rejects a release-write credential and independently reads public GitHub release state. The new service has its own tests, pinned cloud build and no impact on the existing patch provider. This is not a production release or a general-purpose approval service; the committed configuration is disabled with no signing key or live target.

The selected disposable public test repository is AyobamiH/agentproof-release-canary (ID 1423718326), with main protected. It contains only a README and locally staged public test artifact bytes. The platform refused creation of the draft release and writing the workflow orchestrator; no GitHub release publication, separate production key provisioning, independent production-signed OpsTruth release decision or DoneState live transition is claimed. The live repository-patch canary remains a separate accepted capability, last 17/17 on source 2ed24b95ec90f36d52132cc3f98fc9d937ade4da.

## Public read-only release authority readiness — 17 October 2026

A separate [read-only readiness protocol](protocols/read-only-release-readiness.md) now contains an explicit public-GitHub/Cloudflare source-pin and disabled release-authority observation command, with a minimal-permission GitHub Actions workflow on main pushes and daily. The local live readback reported `PATCH_SOURCE_PIN_DRIFT`: AgentProof main `b6724b1927e26aa7284371ec7fdd974aeefcbf42` versus still-enabled existing repository-patch Workers at `2ed24b95ec90f36d52132cc3f98fc9d937ade4da`. The three separate release approval, signing and independent verifier Workers remain disabled, zero-pinned and without active release authority. The disposable GitHub repository contains no release. OpsTruth's original MCP remains read-only.

The check makes only ten allowlisted public HTTP **GET** calls, never requests tokens or changes any deployment, source pin, approval, release or signer. Public read failures are `UNPROVEN`, not success. The scheduled observation cannot publish or verify release outcomes; `AgentProof #17` remains the explicit permitted source-repin and fresh 17/17 canary gate, and `DoneState #193` remains the genuine release-to-VERIFIED gate. No independent external first-install users are inferred. This source addition does not republish RC6 or enable `release.v1`.

## GitHub release timestamp compatibility — 18 October 2026

Actual GitHub release readback (RC6 release 405381381) returns published_at as
2026-10-07T04:34:23Z. The release adapter and the independent receipt signer's
public reader now canonicalise valid GitHub seconds/milliseconds UTC values to
the protocol's millisecond UTC representation, while rejecting invalid dates,
offsets and non-string values. The signed timestamp schema is unchanged.
Regression fixtures cover this real provider format; they are not a real
release publication or OpsTruth/DoneState terminal acceptance. Existing
current-main patch acceptance is workflow 39113765551 on 39d4ea7; merging this
necessary compatibility correction requires a new exact-source re-pin and canary.

The same candidate preserves the bounded raw, validated HTTP 200 GitHub publication-response body, status and request ID in the release Durable Object and returns it during read-only reconciliation. Network loss remains explicit null evidence; it never causes a second publication attempt. Provider tests cover exact response persistence, canonical seconds-precision readback and lost-response recovery.

PR #19 independent review identified the existing no-error-body-retention contract. The follow-up records only validated HTTP 200 publication responses; failed/malformed response bodies remain unretained, with explicit null recovery evidence and a regression test.

Canary workflow PR #1 independent review identified that service build revisions and permitted caller-workflow revisions must be checked separately. The follow-up release-only health metadata exposes both, preserving the legacy sourceCommit field for guarded monitoring. Production activation remains pending; a new AgentProof merge requires another unchanged-key patch re-pin and real 17-check canary before closeout.


### 18 October: pre-publication refusal and guarded recovery candidate

Protected release run [39118530819](https://github.com/AyobamiH/agentproof-release-canary/actions/runs/39118530819)
authorised DoneState run `12741172-631f-47b4-88c2-a63eeb1f9574`, but GitHub observation in preparation
was refused before any execution request. Release `416342082` remains an unpublished draft.
The adapter omitted GitHub's mandatory User-Agent header; a read-only request without it reproduced HTTP 403.
This change supplies the application identity and signs an immutable reservation when an exact seed
first wins the existing permanent fence. A reservation is not a receipt or verified outcome.
Attempted/verified targets never expose a reusable reservation; changing a claimed seed remains forbidden.
The separately reviewed DoneState recovery must preserve the old authorisation and all five trust keys,
accept only a fresh exact-run reservation, and require execution after recovery. No target fence is reset.
Current-main patch acceptance must be re-pinned after this source merge. Real release acceptance remains open.

Independent PR #21 review required run-attempt binding in the reservation. The signed payload now includes the authenticated numeric attempt, and DoneState checks the exact run/attempt pair. Retrieving an existing reservation never relabels its producing attempt.

Recovery now uses a causal signature gate: DoneState commits the preserved-authority transition before signing a domain-separated grant with its existing handoff key. AgentProof requires that exact grant to activate the same permanent reserved fence before execution. The signed completion records its digest. Timestamp checks remain additional freshness bounds, never the sole ordering proof. Withheld, forged, stale or wrong-attempt grants cannot execute; disabling recovery configuration cannot clear the stored gate.

The release recovery read lane now verifies the persisted causal grant against its
original producing attempt before settling or returning attempted/verified evidence.
A later authenticated attempt of the same pinned workflow run may reconcile using
GET only; it never receives new publication authority. The original signed grant
and its digest remain unchanged. Regression coverage exercises a lost settlement,
a later-attempt readback, tampered stored grants and read-only recovery after grant
expiry, with the publication count fixed at one. This remains source validation,
not a real publication or DoneState terminal outcome.


## Workers redirect compatibility repair — 18 October 2026

Protected release canary [39122966755](https://github.com/AyobamiH/agentproof-release-canary/actions/runs/39122966755)
passed authorisation but stopped at preparation with `release_policy_rejected`.
Its publication artifact SHA-256 is
`de151fc8a32090fb6916803de230d37b56a2e99aa2657c3193ad15471f49fdca`.
The existing exact release remained a draft; no reservation or publication evidence
was returned and the verifier job did not run.

A GET-only reproduction using the Workers runtime identified the cause:
`redirect: "error"` is rejected before the GitHub request is sent. Node-only
fixtures had incorrectly required this mode. Both the release provider and separate
receipt signer's metadata reader now use `redirect: "manual"`; their existing
exact HTTP 200 checks continue to refuse redirects. Regression cases cover all
five redirect statuses, zero durable reservation and no redirected follow-up.

This is a source correction awaiting exact-source deployment and live acceptance.
Existing target fences, signing identities, source/OIDC pins and the single-PATCH
policy are unchanged. The independently verified repository-patch run
[39121692291](https://github.com/AyobamiH/agentproof/actions/runs/39121692291)
remains evidence for `d89f6d54709830ff49373ab7c2797c927ced8ac9`.
RC6 npm publication is unchanged; independent-installation credit remains zero.


## Published consequence; independent receipt pending — 18 October 2026

The current-main repository-patch canary [39124046639](https://github.com/AyobamiH/agentproof/actions/runs/39124046639)
passed all 17 checks at `74c12b4e42c8109d34e4764fa0e4864513cab4a9`.
Protected release run [39124373253](https://github.com/AyobamiH/agentproof-release-canary/actions/runs/39124373253)
then published the existing disposable release `416342082` once at `2026-10-18T11:43:37Z`.
The exact successful GitHub response and signed execution completion are retained.
Attempts 2 and 3 made zero publication requests and returned the identical completion.

The separate receipt signer refused its public GitHub readback on all three attempts.
No AgentProof receipt, independent OpsTruth verdict, or DoneState VERIFIED outcome is
claimed. This change adds only bounded endpoint/status/rate-limit metadata to that
refusal. Upstream bodies, URLs, arbitrary headers and credentials are never returned.
The permanent fence, keys, original workflow identity and historical evidence remain
unchanged. Further recovery must diagnose the upstream refusal and may only observe
and sign the existing consequence; it must never publish again.

## Native Cloudflare CI continuation — 21 October 2026

Three isolated Pages projects are provisioned and their identity/configuration readback passed: `proof-state-ci-agentproof`, `proof-state-ci-donestate`, and `proof-state-ci-opstruth`. The inspected projects have zero deployments and automatic production/preview builds disabled. The previous session's administrative scripts and provisioning receipts survived on the owner host, but its runner was not present on the recovery branches. The portable runner, explicit manifests and failure tests are now preserved alongside source rather than treated as an already-delivered result.

The selected route is native Pages build execution with a static, exact-source engineering receipt and the native Cloudflare GitHub check. No GitHub runner or owner-machine process is required to execute an accepted build. No Container, plan upgrade, production binding or secret is supplied to fixture execution. Node 22.23.3 and 24.22.0 archives are SHA-256 pinned. Real native execution, trusted check-provider policy migration and release recovery acceptance remain distinct pending gates. The separate AgentProof macOS requirement is preserved. Original release publication remains one; no release workflow is rerun.

See `ci/cloudflare/README.md` and `ci/cloudflare/manifest.json`. The owner authorised implementation and the Cloudflare CI integration on 20 October and continuation on 21 October. Provider-policy changes require genuine exact-head native results before replacing the old check source; no green status is copied or fabricated. PiHarness remains deferred.
