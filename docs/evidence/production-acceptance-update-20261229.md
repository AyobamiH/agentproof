# AgentProof production acceptance update — 29 December 2026

This record supplements the [earlier engineering reconciliation](engineering-closeout-20261229.md).
Its observations remain distinct from subsequent source preparation, deployment,
independent adoption and publication. The latest provider readback below is
03:30 UTC; the durable run snapshot was retrieved at 03:25 UTC.

## Public distribution and protected correction

| Subject | Verified identity or outcome |
| --- | --- |
| Public package | `@oneclicksystems/agentproof@0.1.0-rc.6` |
| Recorded release source | `a0ee17a70d05bc3c339c0c15be6bb38b4517771a` |
| npm tarball SHA-256 | `f9dd7eb65f5809c69584624272c0c7dc13a84209c4a2daee338dfee43f5050ca` |
| Distribution tags observed | `next=0.1.0-rc.6`, `latest=0.1.0-rc.5` |
| Protected corrective head | `4407d4f0114051651170eb180b8db63356d7ed6a` |
| PR #32 merge | `ee6e46e7270e0052bd0b061092b6bfb336c61665` |
| Merge tree | `5c337e65b01c1a70b0297b4399e79cb17abcc4e6`, identical to the reviewed head tree |
| Required statuses | Linux Node 22, Linux Node 24, Linux provider and genuine macOS Node 24 all passed on the exact reviewed head |

[PR #32](https://github.com/AyobamiH/agentproof/pull/32) merged normally at
approximately 02:44 UTC. No branch rule, required context or review was bypassed.
It integrates the demonstrated SQLite timeout-ordering correction and narrower
Node engine range, plus the documented public-package journeys. Public RC6 bytes
and tags remain unchanged. RC7 is a separate unpublished preparation; an internal
tarball is not a released package or npm approval.

## Native Windows developer acceptance

The [complete redacted report](native-windows-public-consumer-20261229.json) records
a fresh private consumer prefix/cache, empty npm and Git configuration, the
public RC6 tarball's exact byte identity, and **38 commands with expected exits**.
The native environment was Windows x64, Node 24.9.0, Git 2.51.0.windows.1,
npm 11.6.0 and PowerShell 5.1.26100.9818. No WSL execution, global installation,
source build or package-code edit was used.

Both CLI and unchanged SDK completed prepare, inspection, development approval,
execution, direct repository readback, receipt verification, same-transaction
retry, new-process status/reconciliation, compensation and successor-chain
verification. The SDK passed twelve checks. A separate verifier rejected an
orphan successor, and development approval was rejected by production policy.
Fresh Git readback at 02:44:55 UTC found both disposable repositories clean,
with their original branch/HEAD and restored `before\n` bytes.

Installation took 6.455 seconds of command time; the first CLI trusted receipt
arrived after 14.826 seconds from harness start. SDK receipt time was 2.235
seconds after installation. These exclude human learning and review. The CLI
sequence required maintainer PowerShell translation; the SDK and offline-verifier
examples ran unchanged. The [native PowerShell guide](../adoption/NATIVE-WINDOWS.md)
now exposes that route. Its displayed command blocks also parse under native
PowerShell 5.1; this syntax check is not a new end-to-end or independent-user run.

The earlier partial native Windows run on another machine without Git is retained
in the predecessor evidence. The new run establishes this one native environment,
not a complete OS/runtime matrix. A fresh public RC6 registry consumer on macOS
remains unobserved; genuine macOS source CI is a separate passing result.

## Hosted repository-patch evidence

The original [17/17 hosted canary](https://github.com/AyobamiH/agentproof/actions/runs/39124046639)
belongs to source `74c12b4e42c8109d34e4764fa0e4864513cab4a9` and artifact
`12135451397`. On 29 December, the unchanged initial receipt and compensation
chain passed the public RC6 offline verifier. A separate connected OpsTruth
verification interface also returned cryptographically valid and trusted for
both original receipts; see the [retained results](historical-hosted-opstruth-reverification-20261229.json).

The trusted signer pin came from the historical public-trust file at that exact
source, blob `439b449777a6fc040e7f69107412cd393db15245`, rather than from a receipt:
`sha256:1a0e9ff45192afbce25e695bbb0a7d6443f72ee194bf0353f8ea7f03e3f79c2b`.
The initial payload digest is
`93a10c0f697add09ea89c0b437326d0f3b75c4d8cc3509405ad8e0ab12d56407`;
the successor is
`5e29714e9c4b5dc0d601346210dbb410e65d8107e3f87e67ee87ce26d94544ee`.
These checks validate historical signed evidence, not current repository state.

The existing patch approval/signing Workers returned healthy responses and remain
pinned to `d599bf512613cfa71a8ed95cc718937d63b5080a`, with their original namespaces.
Their provider code, lock, workflow and public trust files are unchanged between
that source and PR #32's merge. The coordinator SQLite correction warrants a new
exact-source canary before claiming current-main operational acceptance.

Fresh authenticated annotations for main runs
[52435404724](https://github.com/AyobamiH/agentproof/actions/runs/52435404724) and
[52435404743](https://github.com/AyobamiH/agentproof/actions/runs/52435404743)
state that jobs did not start because the account is locked for billing.
The observation was made at approximately 02:46 UTC. Preserve the accepted
provider pins while this required GitHub-hosted OIDC route cannot start.
Existing Cloudflare hosting and passing owner-estate source CI do not themselves
produce that canary identity. No billing change, runner-identity substitution,
new provider or source-pin relaxation was performed.

## Existing release recovery: genuine live state

The separate disposable [release 416342082](https://github.com/AyobamiH/agentproof-release-canary/releases/tag/v0.0.0-rc.2026101801)
was published on **18 October 2026 at 11:43:37 UTC**. It is not the npm RC6 release.
An authenticated maintenance GET at 03:13 UTC again observed the same published
release and tag commit `1231076c12485a02fae3c38b0b850a25274985d5`.
Its metadata retains package asset `653036082`, digest
`sha256:064f989c25b86269004401959b1e2aa68cc0b3acbf310ba647b892aa5e28b186`,
and provenance asset `653046879`, digest
`sha256:fa76d7de87ba327ccd81943563af7daed1c87775e049e52a047df59c5b1475b4`.
That maintenance read is not an AgentProof signature or independent OpsTruth
production decision.

The accepted deterministic recovery is deployed through the existing four private
services. A fresh [provider deployment readback](recovery-20261229/recovery-deployment-0330.json)
at 03:30 UTC records the exact source, fully deployed version, original namespaces,
public execution disabled and private recovery enabled:

| Service | Deployed source | Cloudflare version |
| --- | --- | --- |
| AgentProof approval | `0824836cb1774be9568246735cbb0473608134f1` | `3cd28ac1-8ce9-4885-8a59-3dadd4322c2d` |
| AgentProof receipt signer | `0824836cb1774be9568246735cbb0473608134f1` | `b6545a43-edd9-4af0-b10b-ed621501b92f` |
| OpsTruth verifier | `66e8b2d1d579d49ee1cb958c40866d871d2493fa` | `90acb3b3-0da0-4fe7-b9be-9c5718d38d3c` |
| DoneState controller | `cbbfee63341c37965ef8774fa6c7fc0b3a90e178` | `2bf9d3ec-5be5-4887-9240-d2b714492639` |

All preserve the original producing workflow
`d74a0d6c6b712d3ecfb428997f24d264175c20c1`. The
[durable snapshot](recovery-20261229/controller-live-0325.json), retrieved through
the normal private status interface at 03:25 UTC, records:

- Original DoneState run `12741172-631f-47b4-88c2-a63eeb1f9574` and transaction
  `38cec4aa-b4d9-43fe-9712-e5eaec86cf21`.
- Run status `AUTHORISED`; recovery `SCHEDULED`, stage `OBSERVE`.
- Seven attempts and failures. The latest actual attempt was 03:18:15 UTC.
- Repository metadata GET refused with HTTP 403, remaining quota zero, reset
  epoch `1798516530` (03:55:30 UTC).
- Existing next alarm at 04:18:15.353 UTC. Original recovery start remains
  02:15:13.372 UTC on 29 December; deadline remains 02:15:13.372 UTC on 1 January.
- No signing intent, receipt, independent decision or terminal settlement.
  The seventeen-entry chain retains the original audit prefix.

The snapshot SHA-256 is
`b81aaa6b643c234f53f74d756dbc0c5b1861294810a2f4974dd4e7b1a3208339`.
An independent read-only contract check at 03:33 UTC validated the immutable
original identities, archived signed-authority hashes, historical authority
signatures and complete audit chain. Its honest outcome was **PENDING**, exit 2;
it issued no authority, receipt or OpsTruth production verdict.

The observed state demonstrates durable retry identity and audit retention.
Provider availability still prevents completion. Preserve the original publication
fence, completion timestamps, signing roles, deadline and attempt budget.
**This closeout has made zero additional publication requests.** A snapshot alone
cannot count all historical external requests, and no such stronger claim is made.

## Corrections, authority and remaining acceptance

The owner approved preparation of a fixed-canary, read-only authentication path
if anonymous quota remains exhausted. Separate AP/DoneState/OpsTruth source work
is under review: private metadata authentication only, exact repository/release
binding, bounded use, no redirected credential forwarding, independent verifier
reads and retained durable retry budgets. Typed pre-signing refusals and unknown
signer acknowledgements require different recovery transitions. Controlled
three-service validation preserves one actual signing operation, one lookup after
a lost response and zero additional publication requests.

These candidates are not the deployed versions in the table. No suitable actual
per-service canary read grant has yet been established. The broad owner CLI token
and OpsTruth's existing DoneState-only App cannot be substituted. A token prefix
or application cutoff cannot prove actual provider permissions or expiry.
Provisioning and protected integration must retain independent verification and
all existing release checks.

The CI candidate addresses the concrete RC6 tarball/workflow assumptions in the
existing A5 policy. It retains the legacy workflow while admitting the exact
reviewed RC7 workflow and preserves the normal owner signature, host admission,
queue and protected status paths. Prepared source is not installed CI acceptance.
The alternative Cloudflare CI proposal and PiHarness are not new blockers or
replacement architectures.

Independent adoption remains **0/10 qualifying records**. Internal Linux,
Windows, macOS and repeated acceptance runs contribute zero participants.
The first-use examples, native guide and existing collection schema make external
observation practical; public outreach follows its separate owner authority.
Stable promotion remains **HOLD**. Corrective publication, bounded hosted
revalidation, original-release settlement and independently evidenced adoption
remain separately assessable decisions.
