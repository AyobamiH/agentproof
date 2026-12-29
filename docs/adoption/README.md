# Running and recording adoption validation

## Start with the published package

An independent developer should use [First use with published RC6](RC6-FIRST-USE.md).
It needs the public npm package, Git and a disposable repository; an AgentProof
source checkout, maintainer account or production credentials are unnecessary.
The guide covers inspection, development approval, execution, independent file
readback, offline receipt verification, retry, interruption and compensation.
Runnable [SDK](../../examples/rc6-sdk-first-use.mjs) and
[offline-verifier](../../examples/rc6-verify-receipts.mjs) examples use public
package exports.

Use Node 22.13+ on the 22.x line or Node 24+; the corrected source engine range is
`^22.13.0 || >=24.0.0`. Prefer a maintained Node 24 release for the guide.
The immutable RC6 metadata advertises `>=22.5.0`, but plain CLI/SDK loading failed
on Node 22.5.0. The complete SDK journey passed on Node 22.13.0 and 24.22.2,
and the CLI journey passed on Node 24.22.2, on Linux/WSL2. Do not report those
runs as new native Windows or macOS public-package acceptance.

## Adoption position — 29 December 2026

The public collection has **0 qualifying independently evidenced installations
out of the ten-participant milestone**. No unreported users are inferred either
way. The [tracker](https://github.com/AyobamiH/agentproof/issues/14) remains open;
the engineering record reconciles the public intake and source milestones.

The latest automated CLI journey installed RC6 in 1,029 ms and obtained its first
trusted receipt 2,147 ms after the run started. The SDK's first trusted receipt
took 511 ms after its example started, excluding installation. These measurements
exclude human reading, review and setup decisions. Both are maintainer-controlled
engineering observations and contribute **zero independent-adoption credit**.

A first trusted receipt requires the documented verifier to accept the unchanged
signed receipt under the participant's selected trust policy. A generated key,
process exit, receipt-shaped JSON or valid signature alone does not demonstrate
that result. A compensation successor additionally requires its authenticated
predecessor chain. Participants must report whether they understand development
authority versus production trust and historical receipt evidence versus the
current repository state.

## Maintainer tooling

The remaining collection and acceptance tools run from a source checkout after
`npm ci`. They are not new runtime commands and are not included in the
already-published RC6 tarball. Preserve the participant's actual experience
before assisting; an assisted repair does not erase the original blocker.

## Engineering acceptance

Verify the immutable public RC6 distribution and exercise its installed CLI/SDK:

```sh
node scripts/acceptance.mjs --allow-network --output /absolute/new/rc6-acceptance.json
```

The runner checks the pinned source/release identity, SHA-256, SHA-512 integrity
and current npm registry signature. It uses a fresh cache and an empty consumer,
installs the verified tarball offline with lifecycle scripts disabled, then runs
the existing repository-patch lifecycle in a disposable repository. It checks
package exports, schemas, separate development approval, production-policy
rejection, independent offline receipt verification, tamper/untrusted-key
rejection, exactly-once retry, reconciliation and authenticated compensation.

Network access is confined to explicit unauthenticated npm registry reads. It
does not publish, log in, read npm credentials or change user configuration.
Temporary keys, SQLite state, consumer and Git repository are removed on normal
completion or failure. Reports retain digests and check results, not private keys,
raw receipts or machine paths. An interrupted/killed process may require removal
of its `agentproof-acceptance-*` temporary directory.

The report output must be a new file; existing evidence is never overwritten.
A failure exits 1 and reports its failing step. Invalid options exit 2.
Every run has `independentAdoptionCredit: 0`.

For CI or an unpublished source candidate, pack first and provide its source base:

```sh
npm pack --pack-destination /absolute/temporary-directory
node scripts/acceptance.mjs \
  --candidate-tarball /absolute/temporary-directory/oneclicksystems-agentproof-0.1.0-rc.6.tgz \
  --source-commit <exact-40-character-source-sha> \
  --output /absolute/new/candidate-acceptance.json
```

Candidate mode computes digests, performs no registry reads, and explicitly labels
the artifact `unpublished_source_candidate`. The supplied source commit is an
operator assertion; a local dirty checkout is not proof of commit equivalence.
It never claims those bytes are the published RC6 release. The corrective source
branch can retain the RC6 version before successor preparation, so the filename
alone must never be used to identify public release bytes.

## Independent installation observations

Keep one JSON record per actual attempt, using
[install-record.schema.json](install-record.schema.json). Preserve the underlying
raw evidence separately and include its reference and SHA-256. Use pseudonymous
participant IDs; do not include tokens, private keys or customer source. Review
records before sharing: observations can contain sensitive information.

Record these observations directly rather than inferring answers:

- Exact package name/version, source commit, tarball digest and npm integrity.
- Platform, Node version, agent identity, start/completion and first trusted receipt time.
- Commands attempted, first blocker, assistance and confusing terms.
- Comprehension of proposer, approval authority, executor, signer and offline verifier.
- Installation, lifecycle, receipt verification, retry and compensation outcomes.
- Critical ambiguity, integration intent, requested action, payment preference and one repair.

Use `NOT_OBSERVED`, `null` or `not_asked` where defined instead of inventing an
answer. Set `evidenceKind` to `maintainer_engineering` for automated or maintainer
tests. Independent installations must be actual unfamiliar participants, not ten
copies of one harness execution.

Aggregate only explicitly supplied records:

```sh
node scripts/adoption-report.mjs /absolute/record-a.json /absolute/record-b.json
```

No arguments reports an empty collection. Invalid records, impossible timing,
duplicate record IDs and shared evidence across different participants fail
closed. Repeated attempts by one participant count at most once. Successful
candidate installations require all lifecycle observations and five-role
comprehension with no critical ambiguity. The report still requires an
independence review even at ten; supplied JSON cannot prove participant identity.
It does not fetch evidence references or activate production authority or actions.

## Public intake

Submit an actual sanitised observation through the repository Independent installation observation issue form. The maintainer must preserve the issue URL, numeric GitHub author ID, observation bytes/hash and evidence references, check affiliation and duplication, and validate the record with the aggregation tool. Submission or an unfamiliar username alone does not establish independence. Automated workflow runs and repositories controlled by the maintainer remain engineering evidence. No credentials or private customer source should be submitted.

## Recovery observations and claims

Record the original transaction identity and durable status after an interruption,
whether a retry reused the original execution/receipt, and what evidence resolved
the outcome. If RC6 reports SQLite contention, preserve the state and active
owner information; do not delete the database to force another attempt. The
[29 December engineering record](../evidence/engineering-closeout-20261229.md)
documents the reproduced defect and the unpublished source correction.

A failed compensation may restore the approved file while another repository
condition still fails. RC6 can then return the original historical receipt during
reconciliation while current status remains `escalation_required`. Record both
facts and the actual files. Do not count that old receipt as successful
compensation or erase the failed attempt.

Use the existing schema, issue intake and aggregation command; no parallel
collection service is required. Retain first-attempt time, first trusted receipt,
blockers, assistance, five-role comprehension, retry/recovery results and intended
workflow integration. Recruitment and public outreach require the appropriate
existing authority.

Verified demonstrations and bounded engineering claims may be handed to the
existing Portfolio GTM owner. That handoff is separate from marketing publication,
independent-participant recruitment and engineering acceptance.
