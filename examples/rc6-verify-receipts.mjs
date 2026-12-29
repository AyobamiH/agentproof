#!/usr/bin/env node
// Offline consumer example. Run separately from the process that made the change.
import { readFile } from "node:fs/promises";
import { verifyReceipt } from "@oneclicksystems/agentproof";

const [receiptPath, trustedFingerprint, environment, ...predecessorPaths] = process.argv.slice(2);
if (!receiptPath || !/^sha256:[a-f0-9]{64}$/.test(trustedFingerprint ?? "") ||
    !["development", "production"].includes(environment) || predecessorPaths.length > 20) {
  console.error("Usage: node rc6-verify-receipts.mjs <receipt.json> <trusted-sha256-fingerprint> <development|production> [predecessors oldest first ...]");
  process.exit(2);
}
try {
  const document = JSON.parse(await readFile(receiptPath, "utf8"));
  const predecessorChain = [];
  for (const file of predecessorPaths) predecessorChain.push(JSON.parse(await readFile(file, "utf8")));
  const result = verifyReceipt({ document, predecessorChain,
    trustedSignerFingerprints: [trustedFingerprint], requiredAuthorityEnvironment: environment });
  console.log(JSON.stringify(result, null, 2));
  if (!result.cryptographicallyValid || !result.trusted) process.exitCode = 10;
} catch {
  console.error("receipt_input_or_verification_failed");
  process.exitCode = 2;
}
