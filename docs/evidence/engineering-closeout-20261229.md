# AgentProof engineering reconciliation — 29 December 2026

## Scope and attribution

This record separates public distribution, repository-patch behaviour, the
existing bounded hosted canary, the original cross-product release recovery,
independent adoption and stable readiness. It supersedes unfinished stages in
older conversation checkpoints only where fresh evidence establishes a change.

The observations are maintainer-controlled engineering work, public GitHub
readback and separate-process verification. They are not independent customer
installations. Production terminal decisions require the actual providers'
evidence. Pending operational fields below are deliberately unresolved; they must
be filled from retained readback before this record is used to claim closeout.

## Source and distribution identities

| Subject | Exact identity |
| --- | --- |
| Canonical repository | [AyobamiH/agentproof](https://github.com/AyobamiH/agentproof) |
| Public package | [@oneclicksystems/agentproof](https://www.npmjs.com/package/@oneclicksystems/agentproof), `0.1.0-rc.6` |
| Public release source | `a0ee17a70d05bc3c339c0c15be6bb38b4517771a` |
| Public GitHub release | [v0.1.0-rc.6](https://github.com/AyobamiH/agentproof/releases/tag/v0.1.0-rc.6), release `405381381`, package asset `617574733` |
| Public tarball SHA-256 | `f9dd7eb65f5809c69584624272c0c7dc13a84209c4a2daee338dfee43f5050ca` |
| Public integrity | `sha512-+PoO/Q2su6AreygVjMzmeVQEA/+H2/LXVHqNw+ttVh/n+7m0tl52j3JiEm3tj2fo36sJq20mzEhEsnvub8tRFA==` |
| Observed npm tags | `next=0.1.0-rc.6`; `latest=0.1.0-rc.5` |
| Reviewed AgentProof main baseline | `0824836cb1774be9568246735cbb0473608134f1`; tree `1dd0e1421c52abdc77891fdc532d18de3238fe6a`; GitHub commit verification reported valid |
| DoneState fixture baseline | `cbbfee63341c37965ef8774fa6c7fc0b3a90e178`; tree `84283ef63908b356d45a034a947048a58644152b` |
| OpsTruth fixture baseline | `af40835336f55ac2d3fab45e3304a27c7a18f9ca`; tree `bfbaf7ae75b6b75122270746a89211794876e516` |
| Corrective source integration | **PENDING_SOURCE_INTEGRATION** — record the final reviewed commit and protected checks; a dirty candidate or baseline SHA alone is not the new source identity |

RC6 remains immutable. Later provider code, documentation and the December SQLite
correction are not retroactively part of its tarball. Keep the package version
unchanged on the correction branch until a separate successor preparation defines
an exact new version and approval subject.

## Six independent acceptance decisions

| Decision | Evidenced result | Remaining requirement |
| --- | --- | --- |
| A. Public package | PASS for clean distribution identity, install, CLI and SDK in the tested Linux/WSL2 consumers. Fresh acceptance runner: 23/23. Installed SDK: 12/12 on Node 22.13.0 and 24.22.2. | Qualify the immutable Node metadata and contention defect; no new native Windows or public RC6 macOS run is claimed. See [the complete 23-check report](production-acceptance-20261229/public-rc6-acceptance.json). |
| B. Repository patch | Authorisation, exact-state checks, independent receipt/file verification, retry, process termination/restart and compensation evidence passed in isolated consumers. | Integrate the tested contention correction and validate its exact successor distribution. Failed compensation stays explicit; a prior valid receipt does not erase it. |
| C. Hosted production | Historical bounded workload PASS 17/17. Fresh offline re-verification of original and successor receipts PASS. | **PENDING_HOSTED_REVALIDATION** for current health, exact source/configuration pins and any targeted rerun required by the final correction. |
| D. Cross-product release recovery | Original publication retained; merged recovery and fresh isolated restart/interop fixtures pass. | **PENDING_LIVE_RECOVERY**: actual receipt, fresh observation, independent OpsTruth decision and durable DoneState terminal status with zero additional publication requests. |
| E. Independent adoption | 0 qualifying independently evidenced installations / 10. | Genuine unfamiliar participants, corroborated records and independence review. Internal runs have zero credit. |
| F. Stable readiness | HOLD: stable promotion is not supported. | Close demonstrated correction/operational gaps and the independent-adoption milestone, then make a separate release decision. |

## Reconciliation of engineering history

The complete inspected pull-request collection ended at #31. #30 is an issue,
not a missing pull request. Dates below are UTC and dispositions describe the
29 December inspection.

| Work | Disposition | Exact integrated or proposal identity |
| --- | --- | --- |
| [AgentProof #19](https://github.com/AyobamiH/agentproof/pull/19) | Merged 18 October. GitHub timestamp normalisation and bounded signed readback. | `b796abea33cc6867acb7fb87954591771971e681` |
| [#20](https://github.com/AyobamiH/agentproof/pull/20) | Merged 18 October. Separate service source and caller workflow identity. | `545a541d2be7818f80f586e0b6cb3d2f7b3c3c01` |
| [#21](https://github.com/AyobamiH/agentproof/pull/21) | Merged 18 October. Identified provider requests and durable reservation/attempt fencing. | `d89f6d54709830ff49373ab7c2797c927ced8ac9` |
| [#22](https://github.com/AyobamiH/agentproof/pull/22) | Merged 18 October. Workers-compatible redirect refusal. Also the accepted hosted patch source. | `74c12b4e42c8109d34e4764fa0e4864513cab4a9` |
| [#23](https://github.com/AyobamiH/agentproof/pull/23) | Merged 26 December through #24. Readback diagnostics are already integrated. | Head `7faddc13c99a6d3747f9f8005e9299640285caf6`; merge `0824836cb1774be9568246735cbb0473608134f1` |
| [#24](https://github.com/AyobamiH/agentproof/pull/24) | Merged 26 December. Deterministic readback recovery and private receipt lookup. Deployment/live disposition remain separate evidence. | Head `ddf9fa3f8eea9acb0c698f44d063110a4299f687`; merge `0824836cb1774be9568246735cbb0473608134f1` |
| [#25](https://github.com/AyobamiH/agentproof/pull/25) | Open proposal. Its required-CI migration is operationally superseded by existing local Linux and CircleCI macOS checks; useful native-runner code already reached main through #24. Not a production prerequisite. | Head `0e2fb3127d88ab7558c885ba7ce81877b3fe1c56` |
| [#26](https://github.com/AyobamiH/agentproof/pull/26) | Merged 29 October. Genuine macOS execution with zero-spend controls. | `d599bf512613cfa71a8ed95cc718937d63b5080a` |
| [#27](https://github.com/AyobamiH/agentproof/pull/27) | Open draft research. Outcome-assurance investigation is optional and does not replace accepted runtime contracts. | Head `fd34491e0f528928c6da8f2e171711fb96c7ea81` |
| [#28](https://github.com/AyobamiH/agentproof/pull/28) | Merged 2 November. Production-canary evidence and technical-discussion links. | `b001947ed6c78e2648817ebd4df1c8e565a0f481` |
| [#29](https://github.com/AyobamiH/agentproof/pull/29) | Merged 2 November. Eight-case lost-acknowledgement research fixture. Synthetic evidence, not independent adoption. | `2a5f254fe158370944f963dd4c09460a3336dc41` |
| [#31](https://github.com/AyobamiH/agentproof/pull/31) | Open draft repository-owned agent foundations. Optional, not a runtime or recovery blocker. | Head `b07a7728bfefeb7137312cc64a5dbfccc7042da9` |
| [DoneState #201](https://github.com/AyobamiH/donestate/pull/201) | Merged 26 December at 11:55:17Z. Its merged implementation must be distinguished from deployed provider state and the original run's settlement. | `23566726b13551c98f17390b300e75c455842472` |

Do not reopen #23, #24 or #201 because a historical conversation said they were
pending. Keep the accepted [deterministic recovery ADR](https://github.com/AyobamiH/donestate/blob/main/docs/adr/002-deterministic-release-recovery.md).
Pi Durable/PiHarness remains deferred unless a different, demonstrated workflow
requires it.

## Clean public-package and developer evidence

The [consumer observation](production-acceptance-20261229/consumer-closeout-observation.json)
records fresh npm retrieval with matching SHA-256/SHA-512, clean configuration,
fresh cache, disabled install scripts and isolated repositories on authorised
A5 Pro Linux/WSL2. The package was consumed outside its source checkout.

| Journey | Result | Measurement |
| --- | --- | --- |
| Published CLI, Node 24.22.2 | Complete development lifecycle PASS | Install 1,029 ms; first trusted receipt 2,147 ms from run start |
| Published SDK, Node 24.22.2 | 12/12 PASS | First trusted receipt 511 ms after example start, excluding installation |
| Published SDK, Node 22.13.0 | 12/12 PASS | First trusted receipt 444 ms after example start, excluding installation |
| Separate-process receipt verification | Initial and successor chain PASS; orphan successor rejected with exit 10 | Explicit signer pin and development policy |
| Node 22.5.0 | Plain help/import fail with `ERR_UNKNOWN_BUILTIN_MODULE` | Experimental-flag probes passed; no complete 22.5 lifecycle was established |

These automated measurements exclude human reading/review and do not measure a
genuine participant's unaided setup time. Official Node archives were checked
against their published SHASUMS before the portability probes.

The [first-use guide](../adoption/RC6-FIRST-USE.md) and runnable public SDK examples
repair the demonstrated gaps: the historical packaged publication wording,
unsupported unflagged Node minimum, missing successor-chain CLI explanation and
ambiguous interpretation after failed compensation. A signature authenticates the
recorded facts; it does not freshly observe a repository that later changed.

Representative [initial](production-acceptance-20261229/initial-receipt-projection.json)
and [compensation](production-acceptance-20261229/compensation_successor-receipt-projection.json)
documents are **redacted projections**, not independently verifiable replacement
receipts. Original payload digests and verification results are retained. Never
modify a signed payload and present the redacted copy as the same signed evidence.

## Reliability and narrow source correction

Eight isolated public-package safety cases passed: missing approval, expired
approval, state drift after preparation, failed postcondition, unavailable
verification dependency, concurrent submission, process kill/restart before
receipt recovery, and compensation failure. The concurrency case preserved one
transaction, one approval consumption and one receipt, while exposing an
availability defect in a competing process.

A deterministic public `prepareRepositoryPatch` call under an exclusive SQLite
lock failed after 34 ms with no mutation. The store configured its existing
5,000 ms busy timeout after WAL/schema setup. The candidate moves it before that
work and closes a handle whose setup fails. It waited 936 ms and completed with a
trusted receipt and independent file readback. No schema or transaction protocol
replacement is involved.

Two focused multi-process tests failed before the correction and passed on both
Node 24.22.2 and 22.13.0 afterwards. They cover a released transient lock and a
retained lock's bounded timeout. The packed unpublished correction
`90c41af49f03f994a6014baa58829bb9c7e3a2af4e3f00d63f59b822c32d5151`
passed eight offline installed-consumer reliability cases. This is a pre-integration
candidate digest, not the digest of the eventual complete correction or successor.

A failed compensation restored the approved file but an unrelated untracked file
prevented the clean-tree postcondition. Status remained `escalation_required`;
the original receipt stayed unchanged and reconciliation returned that historical
receipt. No compensation-success claim was made. Current status and repository
readback must accompany interpretation of a previous valid receipt.

## Hosted repository-patch evidence and present revalidation

Accepted [run 39124046639](https://github.com/AyobamiH/agentproof/actions/runs/39124046639)
passed 17/17 on 18 October at
`74c12b4e42c8109d34e4764fa0e4864513cab4a9`.

- Artifact `12135451397`, ZIP SHA-256:
  `29828fee8f7f91046391b0468a01572aae7e947cf079ef1d5f061270dcce5370`.
- Report SHA-256:
  `ad6f58bdd7bd3eeb41400c6260851daac17801c570c17ce45e3e79cd14e2c440`.
- Transaction: `ffb3dc5f-e991-41d6-9e82-7cf490d09d21`.
- Initial receipt payload:
  `93a10c0f697add09ea89c0b437326d0f3b75c4d8cc3509405ad8e0ab12d56407`.
- Compensation successor payload:
  `5e29714e9c4b5dc0d601346210dbb410e65d8107e3f87e67ee87ce26d94544ee`.

[Fresh offline verification](production-acceptance-20261229/historical-hosted-reverification.json)
at `2026-12-29T02:00:55.452Z` used the installed public RC6 verifier and the trust
pin fetched independently from accepted-source `public-trust.json`, Git blob
`439b449777a6fc040e7f69107412cd393db15245`. Both receipts were trusted under
production policy. The successor without its predecessor was rejected as
`broken_predecessor_chain`. This is fresh verification of historical signed bytes,
not a new production observation or an OpsTruth decision.

From the accepted source to baseline `0824836`, the core `src/`, hosted
`services/production-provider/`, canary workflow and public trust did not change.
The new SQLite correction does alter core source. For present acceptance, inspect
the two existing patch providers' health/settings and exact workflow/source pins;
after final protected integration, apply only the necessary source pin and targeted
bounded-canary revalidation. Preserve the exact GitHub OIDC identity and
`github-hosted` execution requirement. An A5 process cannot stand in for that
identity.

The workload remains one exact file change in a disposable repository, followed
by compensation. Its Workers use encrypted software secrets, not proved HSM
custody. Same-account executor separation is not an OS-enforced sandbox. The
receipt ledger tolerates bounded lost-response recovery; it does not promise
exactly one network request. No general merge, deploy or release authority follows.

## December recovery implementation revalidation

The [sanitised recovery engineering summary](recovery-engineering-revalidation-20261229.json)
binds the three exact repository baselines above to these fresh isolated results:

| Check | Result and retained identity |
| --- | --- |
| Three-service fixture | PASS at 01:48:41Z. One signing call, one receipt lookup, zero additional publications, 12 provider GETs, five alarm attempts; restart reconstruction and terminal duplicate no-op passed. Report SHA-256 `b37f71f863201cf632bd312af6ce53de8340f54e275bb88229fcc8ff62c2a55e`. |
| Actual workerd persistence | PASS. Disposed/reopened SQLite state, three native alarm stages, private bindings, public recovery route 404, preserved completion and no replayed signing after interruption. Report SHA-256 `0ba62542e7382b571032d63e5bb43809ed62b75d8c0d4940d4485b7c034fcfc8`. |
| AgentProof release-provider deployment gate | 24/24 checks, zero skipped; dependency audit reported zero vulnerabilities. |
| Worker compilation | Both services used pinned Wrangler 4.177.0. Credential-free dry runs only; no tracked configuration edits or provider calls in this validation. Build report SHA-256 `f704aa9a1c92b0e21586572e171a8679d07c03f15b34b2b0abe0972020101e52`. |

The fixture deliberately uses a 90-day-old synthetic publication and a fixture
clock in January 2027. It does not advance the real October completion freshness,
produce a real release receipt or establish live terminal `VERIFIED`.

## Original release recovery: immutable subject and live disposition

The existing [release 416342082](https://github.com/AyobamiH/agentproof-release-canary/releases/tag/v0.0.0-rc.2026101801)
was published at `2026-10-18T11:43:37Z`. It is not a release to recreate.

| Preserved field | Identity |
| --- | --- |
| Original publication workflow | [39124373253](https://github.com/AyobamiH/agentproof-release-canary/actions/runs/39124373253), source `d74a0d6c6b712d3ecfb428997f24d264175c20c1` |
| Release target commit | `1231076c12485a02fae3c38b0b850a25274985d5` |
| Original DoneState run | `12741172-631f-47b4-88c2-a63eeb1f9574` |
| Original AgentProof transaction | `38cec4aa-b4d9-43fe-9712-e5eaec86cf21` |
| Package asset | `653036082`, 240 bytes; SHA-256 `064f989c25b86269004401959b1e2aa68cc0b3acbf310ba647b892aa5e28b186` |
| Provenance asset | `653046879`, 729 bytes; SHA-256 `fa76d7de87ba327ccd81943563af7daed1c87775e049e52a047df59c5b1475b4` |
| Expired historical completion | `2026-10-18T11:53:38.649Z`; preserve it unchanged |

Follow [DoneState ADR 002](https://github.com/AyobamiH/donestate/blob/main/docs/adr/002-deterministic-release-recovery.md)
and the preserved [20 October checkpoint](https://github.com/AyobamiH/donestate/blob/main/docs/evidence/agentproof-release-recovery-checkpoint-20261020.json).
Use a genuine fresh observation/readback authority bound to that completion,
without inventing a new execution, changing the old timestamp or relaxing signer
policy. Exhausted or unprovable recovery requires its correct explicit terminal
disposition rather than an unsupported success claim.

The operational owner is continuing the existing private recovery path. Public
execution remains disabled. Local validation and deployments are not a terminal
outcome. Complete these fields from provider evidence:

| Live acceptance field | Recorded disposition |
| --- | --- |
| Latest release availability and package/provenance comparison | **PENDING_LIVE_RELEASE_OBSERVATION** |
| Active provider versions, source identities and trust settings | **PENDING_LIVE_DEPLOYMENT_RECORD** |
| Original execution record, permanent fence and namespaces preserved | **PENDING_FENCE_READBACK** |
| Signer lookup and actual receipt identity/digest, or exact unsupported reason | **PENDING_LIVE_RECEIPT** |
| Durable recovery stage, attempt bounds and restart evidence | **PENDING_DURABLE_RECOVERY_STATE** |
| Fresh observation identity/time and binding to original completion | **PENDING_FRESH_OBSERVATION** |
| Independent OpsTruth decision and evidence reference | **PENDING_OPSTRUTH_DECISION** |
| DoneState terminal result for original run | **PENDING_DONESTATE_TERMINAL** |
| Additional publication requests/effects during actual recovery | **PENDING_ZERO_PUBLICATION_PROOF**; required value is zero |
| Final health/public-execution/private-recovery disposition | **PENDING_FINAL_PROVIDER_STATE** |

## Protected integration and maintenance decisions

Ruleset `25292351` requires `local-ci/linux-node22`,
`local-ci/linux-node24`, `local-ci/linux-node24-provider` and
`ci/circleci: genuine-macos-node24`. All succeeded on the inspected baseline.
The old GitHub Actions CI workflow is manually disabled. The separate
`local-ci/release-authority-observer` is not one of those four required checks
and its historical disabled-state assumptions are not the live recovery verdict.
Preserve strict freshness, pull-request integration and existing protections.

The release-creation workflow remains active on main pushes and skips an existing
RC6 release. Do not bump the version in this correction: an exact successor
preparation must account for GitHub prerelease creation as well as the later
human npm staging/approval boundary. Existing A5/local CI and genuine macOS
capacity are reused without new paid infrastructure.

No speculative architecture replacement or deletion of historical paths is
justified by this work. Retain durable-state compatibility, signed historical
evidence and separate patch/release provider policies. The narrow SQLite ordering
repair addresses the reproduced defect without another store or controller.
Optional research and CI proposals remain separate from required closeout.

## Adoption and Portfolio GTM handoff

The public intake review found no qualifying independent installation records;
[issue #14](https://github.com/AyobamiH/agentproof/issues/14) remains the milestone
tracker, and [issue #30](https://github.com/AyobamiH/agentproof/issues/30) is a
research reproduction invitation. Neither owner-controlled fixtures nor an issue
submission alone proves adoption. Count 0/10 until records, evidence,
participant independence and duplication checks support a different number.

The existing guide, examples, install-record schema, public issue form and
aggregation tool now provide an accessible engineering path. Remaining adoption
work is genuine participant use, measurement and assistance review. External
outreach/recruitment follows the existing owner's authority.

The Portfolio GTM owner can use the verified public-package developer journey,
the recovery/compensation demonstrations and the accurately scoped 17-check
historical case study. Safe claims include an exact authorised local patch,
independently verifiable signed evidence, durable same-transaction recovery and
explicit compensation outcomes within the contract. Do not claim ten customers,
general autonomous production authority, HSM custody, native Windows validation,
stable readiness or a completed live release recovery without the corresponding
evidence above. No marketing publication follows automatically from this record.

## Additional platform and maintenance observations

Fresh [macOS provider readback](production-acceptance-20261229/macos-main-0824836-readback-20261229.json) confirms the existing successful Darwin source-candidate check on baseline `0824836`. The corrective revision requires its own protected check. [Native Windows partial acceptance](production-acceptance-20261229/native-windows-partial-acceptance-20261229.json) verified RC6 byte identity, installation, CLI help and public exports on Node 24.24.0; the complete SDK example stopped at Git repository creation because native Git is unavailable. This is a prerequisite gap, with no transaction or trusted receipt. See the [bounded rationalisation review](engineering-rationalisation-20261229.md) for retained compatibility contracts and documented maintenance debt.
