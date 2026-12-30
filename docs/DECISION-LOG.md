# Decision log

## 2026-12-29 — Preserve protected integration and native Windows acceptance

- **Evidence:** PR #32 merged normally at `ee6e46e7270e0052bd0b061092b6bfb336c61665` after all four existing required statuses passed on exact head `4407d4f0114051651170eb180b8db63356d7ed6a`. A separate native Windows clean consumer passed 38 command observations, the public RC6 CLI/SDK lifecycle, identical-receipt retry, restart reconciliation, independent verification and compensation.
- **Decision:** Mark the engine/SQLite source correction integrated, keep public RC6 immutable, and qualify Windows support by its actual Node 24.9.0/Git 2.51.0 environment. Preserve the earlier partial Windows observation; publish a native PowerShell route to the already tested public SDK example. Do not turn these internal runs into independent adoption.
- **Operational boundary:** Historical 17/17 hosted evidence and fresh trusted historical receipts remain valid for their original scope. Current-source hosted revalidation is separately blocked by the freshly observed GitHub account billing lock. Keep the existing provider source pins until a genuine protected canary can run.
- **Recovery boundary:** The accepted deterministic Cloudflare recovery is active on the original release/run/fence and budget. Provider quota failure remains pending evidence, not a reason to publish again or manufacture a terminal decision. The owner approved an optional scoped read-only credential path if needed; any such configuration still needs an independently established actual grant, separate verifier credential and protected review.
- **Consequences:** Preserve six distinct acceptance decisions. Prepare the corrected successor and normal signed CI compatibility change without modifying installed policy ad hoc, bypassing host capacity guards or authorising npm publication. See the [acceptance update](evidence/production-acceptance-update-20261229.md).

## 2026-12-29 — Correct observed consumer defects without rewriting RC6

- **Context:** Fresh clean consumers retrieved the immutable RC6 tarball and completed the CLI and SDK journeys. Plain Node 22.5.0 could not import `node:sqlite`; the complete SDK lifecycle passed on Node 22.13.0 and 24.22.2. Concurrent consumers exposed a separate SQLite initialisation failure before the existing busy timeout was configured. The public release identity and its signed historical evidence remain valid records.
- **Decision:** Set the source engine range to `^22.13.0 || >=24.0.0`. This excludes unsupported early Node 22 and the Node 23 line; it is not an assertion that every version in the range was individually tested. Prefer maintained Node 24 for onboarding. Move the existing 5,000 ms `busy_timeout` before WAL/schema setup and close the database handle if initialisation fails. Preserve durable schema, transaction IDs, approval consumption, fencing and public interfaces.
- **Evidence:** Public CLI/SDK installation and lifecycle checks; 12/12 SDK checks on each of Node 22.13.0 and 24.22.2; a public RC6 exclusive-lock reproduction rejected preparation after 34 ms without mutation. The corrected candidate waited 936 ms and produced a trusted receipt. Two focused multi-process contention tests failed before the correction and passed afterwards on both test runtimes; eight candidate reliability fixtures passed. See the [29 December reconciliation](evidence/engineering-closeout-20261229.md).
- **Consequences:** Integrate the narrow correction through protected CI. The corrective source/docs branch retains package version `0.1.0-rc.6` until an exact successor preparation is reviewed; any new locally packed bytes are an unpublished source candidate, never public RC6. A successor needs a new version, release notes, source/tarball identities, clean-consumer acceptance and maintainer npm 2FA approval. Do not republish RC6 or move its tags.
- **Alternatives:** Requiring an experimental flag for Node 22.5 as the standard first-use path would retain an untested lifecycle boundary. Replacing the store, increasing the timeout or introducing another transaction mechanism is unnecessary for the demonstrated ordering defect.
- **Reconsider when:** A later runtime or storage change has independent compatibility evidence, or a reproduced failure requires a different bounded correction.

## 2026-12-29 — Preserve completed milestones and separate operational acceptance

- **Context:** October handoffs were overtaken by merged AgentProof PRs #23/#24 and DoneState PR #201 on 26 December. The npm distribution and original 17/17 hosted patch canary already passed. Original release `416342082` was published once; its readback recovery must preserve the expired historical completion and permanent publication fence.
- **Decision:** Continue the accepted deterministic Durable Object recovery through the normal private provider interfaces with zero additional publication requests. Record an actual receipt, fresh observation, independent OpsTruth decision and DoneState terminal disposition separately. A synthetic `VERIFIED` result or valid historical receipt alone cannot settle the live run. Keep Pi Durable/PiHarness deferred under the existing 20 October decision.
- **Evidence:** Exact PR/source reconciliation, historical hosted receipt re-verification and fresh three-service/workerd restart checks in the [29 December record](evidence/engineering-closeout-20261229.md). Existing protected Linux and genuine macOS CI supersedes PR #25's proposed required-provider migration.
- **Consequences:** PR #27 research and PR #31 repository foundations remain optional and cannot become unproved production prerequisites. Correct source/docs drift without deleting historical evidence or broadening the public action. Qualifying independent adoption remains 0/10; internal installations receive no adoption credit and stable promotion remains unsupported.
- **Reconsider when:** Fresh production evidence resolves the live disposition, genuine participant records change the adoption count, or usage demonstrates a need for a wider action/harness contract.

## 2026-10-13 — Implement explicit external-provider clients before activation

- **Context:** adoption/recovery tooling is merged. The user requested immediate remaining engineering work, while no production provider configuration or custody evidence is available in this repository.
- **Decision:** add an optional SDK subpath with a Vault Transit Ed25519 signing adapter and an external signed-approval client. Require fixed versions, explicit trust pins, bounded HTTPS calls and short-lived credentials supplied by the caller.
- **Evidence:** documented Vault API contract; positive and adversarial wire fixtures; actual adapter outage/reconciliation/idempotency coverage; packed export/import checks.
- **Consequences:** operators can integrate real services without putting a private signing key inside AgentProof or changing the existing action. The client cannot create an approval authority or prove custody, IAM, adoption or DoneState consequences. No release tag or npm version is reused.
- **Reconsider when:** a configured service supplies independent identity/policy evidence and passes the exact production canary, or demonstrated adoption requires a different provider.


## 2026-10-13 — Measure adoption without manufacturing product authority

- **Context:** RC6 distribution is complete, but README/source-direction text still described publication as pending. Ten independent installations and production provider evidence remain absent.
- **Decision:** correct consumption instructions; add source-only pinned release acceptance, a strict installation record schema, and an aggregator that separates engineering evidence and requires review of participant independence.
- **Evidence:** exact installed RC6 lifecycle and public-export checks; negative trust cases; focused record-validation tests; injected-signer outage/reconciliation/retry coverage.
- **Consequences:** maintainers can repeat acceptance and collect comparable observations. No runtime action, signing authority, hosted coordinator, npm tag or previously published artifact changes.
- **Reconsider when:** actual independent installations identify a repair, or an explicit external signing/approval provider supplies custody, policy, trust and canary evidence.


## 2026-08-28 — Record DoneState lifecycle candidates without claiming runtime support

- **Context:** Proof & State requires AgentProof evidence for future merge, deployment, and release actions.
- **Decision:** document three separate candidate contracts and their activation gates; do not widen the RC5 runtime or receipt constants before production authority and action-specific verification canaries exist.
- **Alternatives:** add speculative generic receipts; let DoneState self-attest lifecycle effects.
- **Evidence:** current RC5 tests prove only `agentproof.repository_patch.v1`; DoneState and OpsTruth already enforce separate execution and verification planes.
- **Consequences:** the portfolio direction is durable without creating a false capability claim or weakening receipt semantics.
- **Reconsider when:** the first candidate has a prepared-action schema, production authority provider, ambiguous-effect fixtures, DoneState adapter, OpsTruth verifier fixture, and live canary.

## 2026-07-23 — Incubate separately inside OpenClaw Operator

- **Context:** AgentProof needed Operator approval dogfooding while mutating authority had to remain separate from read-only evidence tooling.
- **Decision:** Build an inactive `agentproof/` package boundary inside Operator; leave `coding-agent-skills` unchanged and read-only.
- **Alternatives:** mutate through skills; activate directly in Operator.
- **Evidence:** local-file lifecycle and durable boundary tests.
- **Consequences:** rapid reuse, but temporary source ownership inside Operator.
- **Reconsider when:** portable action and trust boundary are independently validated. Trigger met by RC4.

## 2026-07-25 — Portable CLI and SDK boundary

- **Context:** Testers and agents must use AgentProof without Operator knowledge.
- **Decision:** expose stable ESM CLI/SDK, schemas, structured errors, explicit state roots, and a separate development-authority subpath/binary.
- **Alternatives:** Operator-only API; framework-specific adapter.
- **Evidence:** installed-consumer and Developer A/B validation.
- **Consequences:** package contracts become compatibility surface.
- **Reconsider when:** adoption evidence demonstrates a necessary compatible extension.

## 2026-07-26 — Receipt V2 redesign

- **Context:** RC1 transport fields could influence trust without being signed.
- **Decision:** strict `{ payload, proof }`, domain-separated canonical signing, payload-derived identities, explicit signer trust, and append-only successors. RC1 is permanently untrusted.
- **Alternatives:** patch individual RC1 fields; re-sign historical receipts.
- **Evidence:** adversarial matrix and RC2–RC4 tests.
- **Consequences:** incompatible but necessary trust boundary.
- **Reconsider when:** only through a new version with migration and adversarial proof.

## 2026-07-28 — Apache License 2.0

- **Context:** RC3 failed public-package readiness under a conflicting custom preview licence.
- **Decision:** licence AgentProof package-scoped source/distribution under unmodified Apache-2.0; do not license unrelated Operator directories.
- **Alternatives:** retain custom terms; repository-wide licence.
- **Evidence:** authoritative owner decision and RC4 licence validation.
- **Consequences:** clear public reuse terms without changing Operator licensing.
- **Reconsider when:** a verified legal requirement demands review.

## 2026-07-28 — Standalone repository

- **Context:** RC4 proved portability; Operator incubation had become an incorrect permanent source boundary.
- **Decision:** make `AyobamiH/agentproof` the intended canonical repository and keep npm name `@openclaw/agentproof` for RC5.
- **Alternatives:** publish from Operator monorepo; rename package during extraction.
- **Evidence:** history-preserving subtree extraction and package validation.
- **Consequences:** clearer product ownership and documentation; coordinated adapter extraction required.
- **Reconsider when:** not expected; integrations must consume public contracts.

## 2026-07-29 — Correct npm package ownership

- **Context:** publication preflight proved the authenticated publisher does not control the npm `openclaw` organization scope; a local scoped name does not confer registry ownership.
- **Decision:** reissue unpublished RC5 as `@oneclicksystems/agentproof`, the available scope owned by the authenticated npm user.
- **Alternatives:** create or join an unrelated `openclaw` npm organization; use the already-occupied unscoped `agentproof` name.
- **Evidence:** authenticated `npm whoami` as `oneclicksystems`, `403` for `openclaw` organization authority, and package-availability checks.
- **Consequences:** replace the local release commit, tarball, Operator dependency, validation kit, and hash-bound approval; preserve and invalidate the unpublished old identity.
- **Reconsider when:** package ownership moves through an explicit npm transfer or organization decision.

## 2026-07-28 — OpenClaw is an adapter and consumer

- **Context:** AgentProof must be framework-neutral without losing canonical Operator approval/replay integration.
- **Decision:** standalone owns portable core; Operator retains task/approval mapping and integration/service activation only.
- **Alternatives:** circular imports; duplicated cores.
- **Evidence:** exact-tarball package-consumer integration tests.
- **Consequences:** Operator-specific semantics remain outside the package.
- **Reconsider when:** never for framework-specific ownership; extend public interfaces deliberately.

## 2026-07-28 — Restrict new actions by adoption evidence

- **Context:** Market rationale supports a broad future layer, but RC evidence proves only repository patch.
- **Decision:** validate ten independent installations and measured changes before selecting one additional action.
- **Alternatives:** implement the original speculative multi-action list.
- **Evidence:** product research, RC limitations, and absence of external adoption data.
- **Consequences:** near-term work focuses on distribution, comprehension, and production authority.
- **Reconsider when:** repeated users request the same action with a deterministic verification contract.


## 2026-10-17 — One bounded release effect before wider consequence types

- **Context:** The prior 17/17 production canary proved only a local repository patch. The DoneState milestone explicitly selected a release candidate, but neither independent adoption nor real release authority was established.
- **Decision:** Implement `agentproof.release.v1` as source-only and narrower than general release creation: publish one existing GitHub draft prerelease with an exact numeric repository/release identity, tag commit, package asset and provenance digest. Preserve the already published RC6 runtime and do not repurpose the repository-patch signer or approval policy.
- **Alternatives:** grant the patch Worker general GitHub rights; create arbitrary tags/assets; publish npm automatically; treat an internal test as independent adoption.
- **Evidence:** repeatable local GitHub-provider fixtures, adversarial authority and recovery tests, generated strict candidate schemas; production release and OpsTruth-specific live canaries remain separate gates.
- **Consequences:** a testable action contract without premature production authority. The outcome is not atomic across GitHub/SQLite, is not automatically compensable, and requires separately scoped global fencing, signing, byte-level OpsTruth verification and a disposable live canary before any DoneState terminal VERIFIED result.
- **Reconsider when:** exact production release and independent verifier evidence justify a new published package version under the staged maintainer-2FA process.

## 2026-10-20 — Deterministic durable release recovery before PiHarness

- **Context:** Release `416342082` was published once in workflow `39124373253`; separate receipt readback failed and original completion freshness expired. The permanent fence and original execution proof exist, but an active chat turn cannot own durable proof recovery.
- **Decision:** Follow [DoneState ADR 002](https://github.com/AyobamiH/donestate/blob/main/docs/adr/002-deterministic-release-recovery.md). Keep deterministic Cloudflare Durable Object state, alarms, bounded retry/backoff and a private named `ReleaseRecovery` service entrypoint. `READBACK_RECOVERY_ENABLED` is separate from public execution activation. Use a fresh authority-signed readback sidecar bound to the original completion; preserve the Receipt V2 contract, original workflow/run/transaction, timestamps, target fence and five signing roles. Receipt signing and OpsTruth observation remain separate.
- **Alternatives:** Pi Durable / PiHarness is deferred; manual read-only recovery remains a diagnostic path. Neither a new harness nor a workflow rerun alone supplies missing independent evidence.
- **Evidence:** [Preserved publication checkpoint and E-134](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-publication-checkpoint-20261018.json); [canonical AGENTPROOF-001 state](https://github.com/AyobamiH/donestate/blob/main/docs/PROJECT-STATE.md); [decision/pending recovery checkpoint](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-recovery-checkpoint-20261020.json). Local implementation checks are recorded separately in the [source validation checkpoint](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-recovery-source-checkpoint-20261020.json); reviewed CI, deployment and live acceptance remain separate evidence stages.
- **Consequences:** Resume proof collection after request/process interruption without another GitHub publication. Persist stage, attempts, next wake-up, deadline and failure. Exhaustion is visible and cannot become VERIFIED. A signed receipt alone still awaits the independently signed OpsTruth outcome and durable DoneState settlement. RC6 is not republished by service work; external adoption remains separate.
- **Reconsider when:** A recorded work item requires broader persistent multi-step agent sessions beyond this bounded controller. A harness must preserve deterministic admission, fencing and verification separation.
