# Project direction

AgentProof is a framework-neutral action transaction and proof-of-outcome layer for coding agents, autonomous operators, and the organisations authorising their work.

Its first commercial wedge is a verified local repository patch: an agent prepares an exact change, receives transaction-bound authority, executes within a durable idempotency contract, independently verifies repository state, compensates where possible, and issues a signed receipt. Developers adopt the portable CLI/SDK; agent platforms and enterprises are the expected buyers of production authority, shared policy, verification, and evidence retention. Those expected buyers are a product hypothesis, not established adoption.

## What is proven

Published `@oneclicksystems/agentproof@0.1.0-rc.6` supports one public action,
`agentproof.repository_patch.v1`. Its exact source is
`a0ee17a70d05bc3c339c0c15be6bb38b4517771a`. Fresh 29 December registry retrieval,
artifact comparison and clean installation confirmed the existing distribution.
The CLI and SDK completed the development lifecycle independently of a source
checkout. This is automated engineering evidence with zero independent-adoption
credit. The measured runtime and concurrency limitations are recorded in
[Current status](CURRENT-STATUS.md).

The bounded hosted repository-patch canary passed 17/17 checks at source
`74c12b4e42c8109d34e4764fa0e4864513cab4a9`. Its original receipt and compensation
successor were freshly verified offline using the public RC6 SDK on 29 December;
a separate connected OpsTruth receipt-verification interface also trusted both
under the independently selected historical signer pin.
That establishes the historical signed evidence under the selected trust policy,
not general provider readiness or current deployment health.

A separate experimental release workload published one disposable GitHub release
on 18 October and stalled during receipt readback. The deterministic recovery
architecture and December corrections are merged; isolated cross-service and
persisted Workers-runtime recovery checks pass. Its actual release receipt,
independent OpsTruth outcome and DoneState settlement are separate live acceptance
decisions in the [dated reconciliation](evidence/engineering-closeout-20261229.md).
Release-service work is outside RC6's public CLI/SDK.

## Non-negotiable boundaries

- The proposer cannot grant approval.
- Approval binds the exact transaction, intent, action, target, prepared hashes, policy, issuer, expiry, and single-use nonce.
- Execution is idempotent and occurs outside the verifier/signer boundary.
- Verification observes resulting state rather than trusting executor output.
- Receipt trust requires an explicitly trusted signer fingerprint.
- Signed receipts are immutable; compensation creates a successor.
- Development authority never satisfies production policy.
- An unknown outcome remains unknown until supported evidence resolves it; a historical receipt does not establish later repository state.
- AgentProof provides the transaction and evidence mechanism, DoneState orchestrates authorised work, and OpsTruth independently verifies the result.

## Now and next

The public RC6 distribution is complete and remains immutable. The demonstrated Node engine and SQLite initialisation corrections merged through
protected PR #32 at `ee6e46e7270e0052bd0b061092b6bfb336c61665`.
Validate the exact successor candidate and retain human npm publication approval.
The corrective source/docs branch can keep the RC6 version while being clearly
labelled unpublished; it must not overwrite or republish RC6.

Complete current operational acceptance of the existing bounded provider workload
and reconcile the original release without another publication request. Preserve
the accepted Durable Object recovery design, original transaction/fence and
service responsibilities. A new agent harness, speculative research or an
alternative CI platform is not required to complete those existing contracts.

Measure ten genuine independent installations and their first trusted receipts
using the [published-package first-use guide](adoption/RC6-FIRST-USE.md) and
[adoption validation tools](adoption/README.md). The 29 December collection has
0 qualifying independently evidenced installations out of 10. Record actual
setup time, failures, assistance, trust comprehension, retries, recovery and
integration intent. Keep automated runs separate. Stable promotion remains
unsupported while these readiness gaps remain.

Do not build a dashboard, payments, marketplace, broad agent operating system,
connector catalogue, MCP directory, or speculative action set yet. Add one more
public action only when usage evidence demands it. OpenClaw remains an adapter
and dogfood environment, not the product boundary.

Evidence changes the roadmap: record observed adoption, failures, security
findings, and decision consequences in [Adoption validation](ADOPTION-VALIDATION.md),
[Current status](CURRENT-STATUS.md), and the [Decision log](DECISION-LOG.md), then
adjust [Roadmap](ROADMAP.md). Preserve dated historical evidence. Supply verified
demonstrations and bounded claims to the existing Portfolio GTM owner;
engineering acceptance, adoption and marketing publication remain distinct.

Further authority: [Product north star](PRODUCT-NORTH-STAR.md),
[Architecture](ARCHITECTURE.md), [Trust model](TRUST-MODEL.md),
[Security](../SECURITY.md), [research rationale](research/ai-agent-market-research-2026.md),
and [RC1–RC4 evidence](evidence/rc1-to-rc4-validation-summary.md).
