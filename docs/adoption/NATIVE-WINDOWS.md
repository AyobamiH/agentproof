# First trusted receipt on native Windows

Use PowerShell, a maintained Node 24 release and Git for Windows. Run `node --version`,
`git --version` and `node -e 'require("node:sqlite")'` first. This example uses the
published `@oneclicksystems/agentproof@0.1.0-rc.6` package without a source checkout.

The example approves one disposable development patch, checks the actual file,
verifies the receipt, repeats the same transaction, reconciles it and compensates
the change. Its two development keys belong to the same operator. This is a way
to learn the public SDK, not production approval or independent customer adoption.

## Install and inspect the public example

The directory below is new and private to your Windows account and the existing
system administrators. It retains development keys and transaction state. Review
the downloaded example before running its explicit `--development` operation.

```powershell
$ErrorActionPreference = 'Stop'
$agentproofLab = Join-Path $env:TEMP ('agentproof-first-use-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $agentproofLab | Out-Null
$agentproofUser = [Security.Principal.WindowsIdentity]::GetCurrent().Name
& icacls.exe $agentproofLab /inheritance:r /grant:r "${agentproofUser}:(OI)(CI)F" '*S-1-5-18:(OI)(CI)F' '*S-1-5-32-544:(OI)(CI)F' | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Cannot establish private directory permissions' }
Set-Location $agentproofLab
[IO.File]::WriteAllText((Join-Path $agentproofLab 'empty.npmrc'), '')
[IO.File]::WriteAllText((Join-Path $agentproofLab 'global.npmrc'), '')
& npm.cmd init -y
if ($LASTEXITCODE -ne 0) { throw 'npm initialisation failed' }
& npm.cmd install --save-exact --ignore-scripts --no-audit --no-fund `
  --userconfig "$agentproofLab\empty.npmrc" --globalconfig "$agentproofLab\global.npmrc" `
  --cache "$agentproofLab\fresh-npm-cache" --registry=https://registry.npmjs.org `
  '@oneclicksystems/agentproof@0.1.0-rc.6'
if ($LASTEXITCODE -ne 0) { throw 'Pinned package installation failed' }

$agentproofExamples = 'https://raw.githubusercontent.com/AyobamiH/agentproof/ee6e46e7270e0052bd0b061092b6bfb336c61665/examples'
$agentproofHashes = @{
  'rc6-sdk-first-use.mjs' = '68c2374b62d403b2e7db8d2b73f96202ffa7199f3aa547c9a40a4ff2b76e7daa'
  'rc6-verify-receipts.mjs' = '618848c9d049b36cf41fe75d3eaae31108493ec67ade3e229ad6d3b931ff6978'
}
foreach ($agentproofFile in $agentproofHashes.Keys) {
  Invoke-WebRequest -UseBasicParsing -Uri "$agentproofExamples/$agentproofFile" -OutFile $agentproofFile
  if ((Get-FileHash -Algorithm SHA256 $agentproofFile).Hash.ToLowerInvariant() -ne $agentproofHashes[$agentproofFile]) {
    throw "Example hash mismatch: $agentproofFile"
  }
}
Get-Content .\rc6-sdk-first-use.mjs
```

The source revision pins these two public examples. The installed package remains
the immutable RC6 distribution from `a0ee17a70d05bc3c339c0c15be6bb38b4517771a`.
Example-file hashes do not establish the npm tarball's identity; the independent
[Windows acceptance record](../evidence/native-windows-public-consumer-20261229.json)
records that separate byte comparison.

## Execute, inspect and verify independently

```powershell
$agentproofOutput = Join-Path $agentproofLab 'evidence'
& node .\rc6-sdk-first-use.mjs --development --output $agentproofOutput
if ($LASTEXITCODE -ne 0) { throw 'Development example failed; retain its evidence' }

$agentproofTrust = Get-Content "$agentproofOutput\development-trust.json" -Raw | ConvertFrom-Json
$agentproofFingerprint = $agentproofTrust.signerFingerprint
& node .\rc6-verify-receipts.mjs "$agentproofOutput\receipt.json" $agentproofFingerprint development
if ($LASTEXITCODE -ne 0) { throw 'Initial receipt was not trusted' }
& node .\rc6-verify-receipts.mjs "$agentproofOutput\compensation-receipt.json" $agentproofFingerprint development "$agentproofOutput\receipt.json"
if ($LASTEXITCODE -ne 0) { throw 'Compensation chain was not trusted' }

Get-Content "$agentproofOutput\summary.json"
Get-Content "$agentproofOutput\repository\protected.txt"
& git -C "$agentproofOutput\repository" status --porcelain
if ($LASTEXITCODE -ne 0) { throw 'Repository readback failed' }
Write-Host "Private transaction evidence: $agentproofOutput"
```

Expect `summary.json` to report `PASS` for twelve SDK checks, the two independent
verification processes to return `trusted: true`, `protected.txt` to contain
`before` followed by a newline, and the Git status to be empty. The compensated
receipt needs its predecessor. Removing that argument must refuse trust rather
than silently treating the successor as a standalone receipt.

The native CLI is also available as `./node_modules/.bin/agentproof.cmd`. Use that
shim in PowerShell and quote absolute paths. The `.cmd` shim avoids requiring a
PowerShell execution-policy change. RC6's CLI verifies an initial receipt; use
the public SDK verifier above for a compensation predecessor chain.

## Recovery and evidence

Keep the printed directory, `state/`, original request and approval, keys and
received receipts after interruption. Do not rerun this example with a new output
directory to recover an interrupted transaction. Follow the
[existing transaction recovery instructions](RC6-FIRST-USE.md#resume-after-an-interruption)
using the original absolute paths and native `.cmd` shim. A historical valid
receipt does not establish the current repository state or successful compensation.

The 29 December engineering acceptance used native Windows x64, Node 24.9.0,
Git 2.51.0.windows.1 and PowerShell 5.1. It passed the CLI and unchanged SDK
journeys, separate-process verification, retry, reconciliation and compensation.
The CLI first trusted receipt arrived after 14.826 seconds from harness start;
the SDK took 2.235 seconds after installation. These automated timings exclude
human learning and review. This is one tested environment, not an exhaustive
Windows/runtime matrix or evidence of an unaided independent participant.

Share only reviewed, sanitised evidence. Do not publish the keys or private local
paths. Do not edit a signed receipt and present the edited copy as the original.
Use the [adoption collection workflow](README.md) to record genuine independent
use; repeated internal tests receive zero installation credit.
