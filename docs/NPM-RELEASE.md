# npm prerelease release procedure

AgentProof uses a two-step release boundary: GitHub creates the exact prerelease
artifact from reviewed source, then npm publishing is staged and a human maintainer
approves that exact package with 2FA.

## Current distribution boundary — 29 December 2026

`@oneclicksystems/agentproof@0.1.0-rc.6` is already published. Its source is
`a0ee17a70d05bc3c339c0c15be6bb38b4517771a`, release tag is `v0.1.0-rc.6`, and
tarball SHA-256 is
`f9dd7eb65f5809c69584624272c0c7dc13a84209c4a2daee338dfee43f5050ca`.
Fresh registry readback confirmed `next=0.1.0-rc.6` and
`latest=0.1.0-rc.5`. See [RC6 reconciliation](evidence/npm-rc6-registry-reconciliation.md)
and the [29 December consumer evidence](evidence/engineering-closeout-20261229.md).

**Do not republish, restage or reapprove RC6, replace its release asset, move its
GitHub tag, or change its npm distribution tags merely to demonstrate availability.**
Its completed publication procedure is preserved as historical evidence below.

The current Node engine and SQLite contention corrections are source changes.
The corrective source/docs branch keeps version `0.1.0-rc.6` until a separate,
exact successor release preparation is reviewable. A locally packed candidate with
that filename/version can contain different bytes; label it
`unpublished_source_candidate` and retain its digest, source base and complete
source delta. It is not the public RC6 artifact and must not be published as RC6.

## Preparing a successor prerelease

1. Finish the in-scope correction and protect its integration with the existing
   required Linux and genuine macOS CI checks. Run the repository's current
   `npm ci`, `npm run typecheck`, `npm test`, `npm run docs:check`,
   `npm run pack:audit` and `npm run check` requirements. Record the exact source
   identity and the resulting checks, including meaningful regressions.
2. Prepare one new prerelease version in an isolated release-preparation change.
   Update package and lockfile versions, exact-version release notes, supported
   runtime documentation and acceptance identity together. No successor version
   or stable promotion is authorised merely by retaining this procedure.
3. Inspect `.github/workflows/release-github-prerelease.yml` before integration.
   It is active on `main` pushes and can create a GitHub prerelease for a new
   package version. The existing RC6 release is skipped; a version bump is a
   concrete release-affecting change and must be reviewed with that consequence.
4. Build and pack the exact candidate, record its SHA-256 and integrity, and run
   clean consumer acceptance in isolated installation prefixes with fresh caches.
   Confirm the CLI, SDK, declared exports and schemas, development/production
   authority separation, recovery, duplicate prevention and compensation.
   Source CI success does not substitute for testing the distributed bytes.
5. Obtain and compare the exact GitHub prerelease asset created from the approved
   source. Preserve its tag, commit, asset identifier, digest and size. Never move
   an existing release tag or overwrite an existing version to repair drift.
6. Inspect the existing npm trusted-publisher configuration. Retain stage-only
   authority for `release-prerelease.yml`; do not recreate trust or add a
   long-lived write token unnecessarily. Stage only the approved, unpublished
   successor. The staged package must match the reviewed release artifact.
7. A human maintainer inspects the staged subject and approves it with npm 2FA.
   That human publication boundary remains separate from source merge, provider
   deployment and engineering acceptance.
8. Fetch the public successor from a fresh consumer, compare its bytes with the
   reviewed artifact and rerun the installed CLI/SDK acceptance. Record the new
   distribution tags and public documentation as observations; do not assume a
   successful stage or approval proves propagation or usability.

The stage-only workflow requires the requested version to match `package.json`,
the corresponding GitHub tag to resolve to current `main`, an unpublished npm
version and passing checks. If main has advanced after a release was cut, its
refusal is intentional. The authenticated exact-artifact route may be used only
for a legitimately approved **unpublished successor**. Preserve the original tag,
artifact and approval identity; this route is not an instruction to stage RC6
again or bypass the source-identity gate.

Stable promotion requires its own supported readiness decision, including the
independent-adoption evidence. Publishing a prerelease does not complete the
ten-installation milestone or grant production authority.

## Historical RC6 procedure — completed 9 October 2026

The following text and exact RC6 command examples record the completed procedure.
They are retained for audit and interpretation of historical evidence, **not as
current instructions to execute a second RC6 stage or publication**. References
to RC5-only registry availability and future RC6 creation describe that earlier
stage. Current distribution and successor instructions above take precedence.

AgentProof uses a two-step release boundary: GitHub creates the exact prerelease
artifact from the merged source, then npm publishing is staged and requires a
human maintainer to approve the exact package with 2FA.

### Historical release subject

- package: `@oneclicksystems/agentproof`
- version: `0.1.0-rc.6`
- npm tag: `next`
- canonical source: `AyobamiH/agentproof`
- GitHub release tag: `v0.1.0-rc.6`
- GitHub release workflow: `.github/workflows/release-github-prerelease.yml`
- later npm OIDC workflow: `.github/workflows/release-prerelease.yml`

RC6 completed this procedure on 9 October 2026. Its GitHub, staged, and registry
artifacts match byte-for-byte; `next` resolves to RC6; clean installation and
public exports passed; and the GitHub workflow now has stage-only trusted
publisher authority. See [RC6 registry reconciliation](evidence/npm-rc6-registry-reconciliation.md).

RC5 remains immutable historical prerelease evidence and is already available on
npm. Its registry tarball matches the GitHub asset exactly; see [RC5 registry
reconciliation](evidence/npm-rc5-registry-reconciliation.md). RC6 is a new release
subject because current main contains packaged and repository-level changes that
post-date the RC5 tag. RC5 availability does not establish RC6 publication.

### 1. Create the exact GitHub prerelease

Merging RC6 to `main` triggers **Publish AgentProof GitHub prerelease**. The
workflow:

1. reads the exact package version from the merged commit;
2. requires a prerelease semantic version and matching release notes;
3. runs `npm ci` and the complete `npm run check` release gate;
4. packs the exact merged source;
5. creates `v0.1.0-rc.6` at that exact commit and uploads the generated tarball;
6. does nothing if the release already exists.

The workflow has GitHub `contents: write` authority only. It has no npm
credential and cannot publish to npm.

### 2. Stage the exact RC6 artifact

`@oneclicksystems/agentproof` already exists on npm at RC5. An authenticated
publisher can stage the exact RC6 artifact without introducing a long-lived CI
write token. Existing publication does not prove that a trusted publisher is
configured or grant permission to publish a new version.

First confirm the publisher identity:

```sh
npm whoami --registry=https://registry.npmjs.org/
```

The expected publisher account is the account authorised for the
`@oneclicksystems` scope.

Download the exact GitHub release asset:

```sh
mkdir -p /tmp/agentproof-rc6
cd /tmp/agentproof-rc6

gh release download v0.1.0-rc.6 \
  --repo AyobamiH/agentproof \
  --pattern 'oneclicksystems-agentproof-0.1.0-rc.6.tgz'
```

Inspect the GitHub-recorded asset digest before staging:

```sh
gh api repos/AyobamiH/agentproof/releases/tags/v0.1.0-rc.6 \
  --jq '.assets[] | select(.name=="oneclicksystems-agentproof-0.1.0-rc.6.tgz") | {name,digest,size}'
sha256sum oneclicksystems-agentproof-0.1.0-rc.6.tgz
```

The local SHA-256 must match the `sha256:...` digest reported by GitHub.

Stage the exact tarball with the prerelease tag:

```sh
npm stage publish ./oneclicksystems-agentproof-0.1.0-rc.6.tgz \
  --tag next \
  --access public
```

Staging is not publication. Review the staged package:

```sh
npm stage list @oneclicksystems/agentproof
npm stage view <stage-id>
npm stage download <stage-id>
```

Only after the staged artifact matches the GitHub RC6 subject should the
maintainer approve it:

```sh
npm stage approve <stage-id>
```

npm requires 2FA for that approval.

### 3. Verify the public registry

After approval:

```sh
npm view @oneclicksystems/agentproof@0.1.0-rc.6 \
  version dist.integrity dist.tarball

LAB="$(mktemp -d)"
cd "$LAB"
npm init -y >/dev/null
npm install @oneclicksystems/agentproof@0.1.0-rc.6
./node_modules/.bin/agentproof --help
```

Retain the GitHub release URL, release asset digest, npm stage ID, registry
integrity/tarball metadata, and clean-install result as immutable release
evidence.

### 4. Configure stage-only OIDC

The package-existence prerequisite is satisfied by RC5. Inspect the existing
trusted-publisher configuration with `npm trust list @oneclicksystems/agentproof`
before creating one. When no trusted publisher exists, configure stage-only
authority:

```sh
npm trust github @oneclicksystems/agentproof \
  --file release-prerelease.yml \
  --repository AyobamiH/agentproof \
  --allow-stage-publish
```

The workflow filename is supplied without the `.github/workflows/` prefix.

For later prereleases, dispatch **Stage AgentProof prerelease to npm** on
`main` with the exact package version. The workflow fails closed unless:

- the package name and requested version match `package.json`;
- the matching `v<version>` GitHub release tag exists;
- that tag resolves to the exact current `main` commit;
- the version is not already public on npm;
- `npm ci` and `npm run check` pass.

If current main has advanced beyond the release tag, this workflow deliberately
refuses staging. Use the authenticated exact-artifact procedure above for the
already-cut release; do not move a release tag or bypass the identity check.

It then executes only:

```sh
npm stage publish --tag next --access public
```

There is no `npm publish` command and no long-lived npm write token in the
workflow. A maintainer still inspects and approves each staged package with 2FA.

### Product boundaries

Publishing RC6 does not add production authority, a KMS/HSM signer, an
OS-enforced executor sandbox, a hosted coordinator, a second action type,
DoneState consequence authority, or an OpsTruth production integration. Those
remain separate product gates.
