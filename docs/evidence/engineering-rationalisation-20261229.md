# Bounded engineering rationalisation review — 29 December 2026

Read-only review of main `0824836cb1774be9568246735cbb0473608134f1`, the admitted worktree's package changes and the two-file repository-store correction. No additional source edits, workflow dispatch, dependency changes or architecture replacement were performed.

## Decision

Retain the existing transaction architecture. The demonstrated public-path defect has a small owning-layer correction with meaningful regressions; the remaining observations below are bounded maintenance debt or existing compatibility requirements. No evidence from this review justifies a new recovery engine, shared store abstraction or removal of historical state/receipt formats.

## Findings and dispositions

| Finding | Evidence and consequence | Disposition |
| --- | --- | --- |
| Store setup configured the five-second busy timeout after WAL | Public RC6 `prepareRepositoryPatch` fails under a real transient SQLite lock; corrected installed candidate waits and succeeds. Both retained-lock and transient-lock regression cases pass on Node 24.22.2 and 22.13.0. | Integrate the already authorised correction. It changes setup ordering and closes failed connections; no schema, transaction identity, approval, receipt or signing format changes. |
| One unused mutation helper remains | `src/repository-patch-service.ts` declares non-exported `applyOperations` with no caller; `unlink` is used only by that helper. The active execution route uses `SubprocessRepositoryPatchExecutor` and `repository-patch-executor-child.ts`. | Confirmed dead helper, low-risk later cleanup. No removal was made during acceptance; it does not create a second active executor. |
| Historical source implementations remain intentionally exercised | Public exports route through `portable-sdk.ts` to the repository-patch service/store and Receipt V2. The older single-file `service.ts`/`store.ts`, `FileTransactionStore` alias and index exports remain used by source demos and durability tests. Repository-patch V1 receipt/reconciliation methods are also used by source tests; public portable calls persist V2 receipts separately. | Preserve these contracts and historical state. They are not evidence of duplicate execution in the public path. Removing or consolidating them requires a deliberate compatibility decision. |
| SQL reference files and runtime schema have drift | The standalone SQL files contain indexes and CHECK constraints not present in `RepositoryPatchStore`'s inline schema. Migration 003 is explicitly a prepared historical migration. Public runtime initialisation uses the inline schema; there is no automatic application of those SQL files. | Record schema-maintenance debt. Do not apply a historical migration to live state or claim a data-integrity failure without a reproducer. The store fix does not change either schema. |
| Older source-only stores use the same historical PRAGMA ordering | `SqliteTransactionStore` and experimental `ReleaseV1Store` configure busy timeout after WAL; neither is imported by the package's public repository-patch entry points. | Do not broaden this correction across separate source-only contracts without a demonstrated relevant failure. No newly discovered public acceptance blocker follows. |
| Runtime dependency footprint is already small | There are no production npm dependencies. TypeScript and Node types support build/typecheck; AJV and ajv-formats are imported by schema-conformance and release-schema tests. | No unused dependency removal is justified. |
| Portability claims need exact boundaries | Published RC6 declares Node >=22.5.0 but fails plain CLI/import probes on 22.5.0. The admitted package now declares `^22.13.0 || >=24.0.0` and includes both public MJS examples. Native source build still uses POSIX `chmod`; no native Windows build acceptance is claimed. | Keep observed Linux, historical macOS candidate and partial native Windows evidence distinct. Immutable RC6 is not corrected by changing source metadata. |

The public import graph has one transaction/execution route: CLI or package SDK → repository-patch service → repository-patch SQLite store and bounded child executor. Source-only release-v1 and the earlier single-file engine are outside that public graph. The unreleased `production-providers` export is present in current source but explicitly absent from immutable RC6; the README already states this correctly.

## Correction regression review

The new tests hold a real SQLite lock in a separate process, so the parent event loop's synchronous busy wait cannot prevent the lock owner from releasing it. One case proves a transient lock is waited out before WAL/schema installation while preserving existing table contents. The other proves failure remains bounded at approximately five seconds. Cleanup only terminates the fixture-owned child. The installed candidate additionally passed the public-SDK lock reproducer and all eight isolated reliability cases. No new regression was observed; final integrated-source checks and the protected macOS job remain the engineering owner's gate.

## Existing macOS evidence recovered

CircleCI job [16](https://circleci.com/gh/AyobamiH/agentproof/16), workflow `8d58b7df-131e-47ed-a87a-0ba91eb7dafb`, succeeded on **26 December 2026 at 01:38:06 UTC** for exact main `0824836cb1774be9568246735cbb0473608134f1`. Fresh public API and step-log readback found macOS **26.3**, build **25D125**, **arm64**, checksum-verified Node **24.22.2**, **76 compiled tests + 22 script tests passed**, documentation closure passed and locally packed installed-candidate acceptance **21 checks passed**.

That job validates a source-built candidate on Darwin, not the immutable npm RC6 tarball and not the new store correction. Its detailed acceptance JSON was deleted with the workflow's temporary directory; provider status and logs remain available. The exact retained readback is `production-acceptance-20261229/macos-main-0824836-readback-20261229.json`.

## Native Windows prerequisite and partial acceptance

A5 already had native Node **24.24.0** and npm. Native Git was absent from PATH, standard system/per-user installation locations and Git-for-Windows registry entries. A separate private Windows TEMP consumer downloaded the exact public RC6 tarball and matched its SHA-256. Installation, the native `agentproof.cmd --help` shim and public SDK/development-authority/schema imports passed. The unmodified SDK journey stopped at disposable Git repository creation with `ENOENT`; no transaction or trusted receipt was produced. No tooling was installed and no system configuration changed.

The first supplemental probe mistakenly requested the current-source-only `production-providers` subpath. Its `ERR_PACKAGE_PATH_NOT_EXPORTED` record is preserved as a probe error, not a Windows/package defect; the corrected public-export probe passed. The retained summary is `production-acceptance-20261229/native-windows-partial-acceptance-20261229.json`.

## Primary source references

- [Package exports, files and dependencies](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/package.json)
- [Public SDK lifecycle](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/src/portable-sdk.ts)
- [Repository-patch service](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/src/repository-patch-service.ts)
- [Runtime store schema](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/src/repository-patch-store.ts)
- [Historical SQL migration 002](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/migrations/002_agentproof_repository_patch.sql)
- [Historical SQL migration 003](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/migrations/003_agentproof_signed_receipt_v2.sql)
- [Darwin workflow definition](https://github.com/AyobamiH/agentproof/blob/0824836cb1774be9568246735cbb0473608134f1/.circleci/config.yml)
- [CircleCI job metadata and step records](https://circleci.com/api/v1.1/project/github/AyobamiH/agentproof/16)

This bounded review is not an exhaustive security or performance audit. It adds no independent-adoption or new hosted-production acceptance claim.
