#!/usr/bin/env node
// Published RC6 example: copy into an isolated consumer with RC6 installed.
// This exercises public SDK exports. It is not an approval service or adoption record.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import {
  compensateRepositoryPatchWithReceipt,
  createApprovalRequest,
  executeApprovedTransaction,
  getTransactionStatus,
  prepareRepositoryPatch,
  reconcileRepositoryPatch,
  signingProviderFromPrivateKeyPem,
  verifyReceipt,
} from "@oneclicksystems/agentproof";
import {
  createDevelopmentApprovalDecision,
  createDevelopmentKeyPair,
} from "@oneclicksystems/agentproof/development-authority";

const args = process.argv.slice(2);
if (args.length !== 3 || args[0] !== "--development" || args[1] !== "--output" || !path.isAbsolute(args[2])) {
  console.error("Usage: node rc6-sdk-first-use.mjs --development --output <new-absolute-directory>");
  process.exit(2);
}
// Refuse existing directories. Never overwrite evidence or reuse a transaction silently.
await mkdir(args[2], { mode: 0o700 });
const output = await realpath(args[2]);
const repo = path.join(output, "repository");
const stateDirectory = path.join(output, "state");
const exec = promisify(execFile);
const began = performance.now();
const report = {
  schema: "agentproof.rc6-sdk-example.v1",
  evidenceKind: "maintainer_engineering",
  independentAdoptionCredit: 0,
  productionAuthorityProven: false,
  startedAt: new Date().toISOString(),
  completedAt: null,
  platform: process.platform,
  architecture: process.arch,
  node: process.version,
  package: null,
  artifactByteIdentity: "NOT_CHECKED_BY_EXAMPLE",
  checks: [],
  firstTrustedReceiptMs: null,
  status: "FAIL",
  limitations: [
    "Disposable local development authority; the operator controls both development keys.",
    "Independent repository readback is not independent customer adoption or an OpsTruth decision.",
    "This example does not simulate process termination, concurrency or a hosted provider.",
    "State and raw receipts are retained privately; the directory is not automatically removed.",
  ],
};
const encode = value => JSON.stringify(value, null, 2) + "\n";
const digest = value => createHash("sha256").update(value).digest("hex");
const save = (name, value) => writeFile(path.join(output, name), encode(value), { flag: "wx", mode: 0o600 });
let step = "initialise";
async function check(name, fn) {
  step = name;
  const start = performance.now();
  const result = await fn();
  report.checks.push({ name, status: "PASS", durationMs: Math.round(performance.now() - start) });
  return result;
}
try {
  const metadata = JSON.parse(await readFile(new URL("../package.json", import.meta.resolve("@oneclicksystems/agentproof")), "utf8"));
  assert.equal(metadata.name, "@oneclicksystems/agentproof");
  assert.equal(metadata.version, "0.1.0-rc.6");
  report.package = { name: metadata.name, version: metadata.version };
  // No shell, inherited Git hooks/configuration, npm credentials or network operations.
  const emptyGitConfig = path.join(output, "empty.gitconfig");
  await writeFile(emptyGitConfig, "", { flag: "wx", mode: 0o600 });
  const gitEnv = {
    PATH: process.env.PATH,
    LANG: "C.UTF-8",
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: emptyGitConfig,
    GIT_TERMINAL_PROMPT: "0",
  };
  const git = async arguments_ => (await exec("git", arguments_, {
    env: gitEnv, timeout: 15_000, maxBuffer: 256 * 1024,
  })).stdout;
  await check("disposable_clean_repository", async () => {
    await git(["init", "-b", "main", repo]);
    await git(["-C", repo, "config", "user.email", "agentproof@example.invalid"]);
    await git(["-C", repo, "config", "user.name", "AgentProof RC6 SDK example"]);
    await writeFile(path.join(repo, "protected.txt"), "before\n", { flag: "wx" });
    await git(["-C", repo, "add", "protected.txt"]);
    await git(["-C", repo, "-c", "commit.gpgsign=false", "commit", "-m", "disposable baseline"]);
    assert.equal((await git(["-C", repo, "status", "--porcelain"])).trim(), "");
  });
  const baseCommit = (await git(["-C", repo, "rev-parse", "HEAD"])).trim();
  const request = {
    schema: "agentproof.protocol.repository-patch-request", schemaVersion: "1.0.0",
    actionType: "agentproof.repository_patch.v1", correlationId: "rc6-sdk-" + randomUUID(),
    stateDirectory,
    action: { type: "agentproof.repository_patch.v1", repositoryRoot: repo,
      operations: [{ kind: "write", path: "protected.txt", contentBase64: Buffer.from("after\n").toString("base64") }] },
    intent: { summary: "Change one disposable file and verify its exact bytes", requestedBy: "rc6-sdk-example",
      acceptanceCriteria: ["protected.txt contains after followed by a newline", "HEAD and branch are unchanged"] },
    policy: { allowedRepositoryRoot: repo, allowedTrackedPaths: ["protected.txt"], allowedNewPaths: [], maxPatchBytes: 1024, maxFiles: 1 },
  };
  await save("request.json", request);
  const prepared = await check("sdk_prepare", () => prepareRepositoryPatch(request));
  await save("prepared.json", prepared);
  const approvalRequest = await check("sdk_approval_request", () => createApprovalRequest(prepared, {
    expiresAt: new Date(Date.now() + 600_000).toISOString(), nonce: randomUUID(),
  }));
  await save("approval-request.json", approvalRequest);
  // An explicit development test policy approves only this fixture's exact request.
  // Real approvers must independently inspect intent, bytes, target, hashes and policy.
  await check("inspect_exact_development_request", async () => {
    assert.equal(approvalRequest.transactionId, prepared.transactionId);
    assert.equal(approvalRequest.preparedDigest, prepared.preparedDigest);
    assert.equal(request.action.operations.length, 1);
    assert.equal(request.action.operations[0].path, "protected.txt");
    assert.equal(Buffer.from(request.action.operations[0].contentBase64, "base64").toString(), "after\n");
    assert.equal(await readFile(path.join(repo, "protected.txt"), "utf8"), "before\n");
    assert.equal((await git(["-C", repo, "rev-parse", "HEAD"])).trim(), baseCommit);
  });
  const authority = createDevelopmentKeyPair();
  const signerKey = createDevelopmentKeyPair();
  await writeFile(path.join(output, "development-authority.pem"), authority.privateKeyPem, { flag: "wx", mode: 0o600 });
  await writeFile(path.join(output, "development-receipt.pem"), signerKey.privateKeyPem, { flag: "wx", mode: 0o600 });
  await save("development-trust.json", { authorityFingerprint: authority.fingerprint, signerFingerprint: signerKey.fingerprint });
  const approvalDecision = await check("separate_development_approval", async () => createDevelopmentApprovalDecision({
    request: approvalRequest, decision: "approved", issuer: "rc6-sdk-development-authority",
    privateKeyPem: authority.privateKeyPem, developmentMode: true,
  }));
  await save("approval.json", approvalDecision);
  const execution = {
    schema: "agentproof.protocol.execution-request", schemaVersion: "1.0.0", actionType: "agentproof.repository_patch.v1",
    correlationId: prepared.correlationId, transactionId: prepared.transactionId, stateDirectory,
    idempotencyKey: randomUUID(), requiredAuthorityEnvironment: "development",
    trustedAuthorityFingerprints: [authority.fingerprint], approvalDecision,
  };
  await save("execution.json", execution);
  const options = { receiptSigner: signingProviderFromPrivateKeyPem("rc6-development-receipt", signerKey.privateKeyPem) };
  await check("development_authority_rejected_by_production_policy", async () => {
    await assert.rejects(executeApprovedTransaction({ ...execution, requiredAuthorityEnvironment: "production" }, options), { code: "approval_scope_mismatch" });
    assert.equal(await readFile(path.join(repo, "protected.txt"), "utf8"), "before\n");
  });
  const receipt = await check("sdk_execute", () => executeApprovedTransaction(execution, options));
  await save("receipt.json", receipt);
  const trust = { trustedSignerFingerprints: [signerKey.fingerprint], requiredAuthorityEnvironment: "development" };
  const verified = await check("sdk_receipt_verification_and_repository_readback", async () => {
    const result = verifyReceipt({ document: receipt, ...trust });
    assert.equal(result.trusted, true);
    assert.equal(result.cryptographicallyValid, true);
    assert.equal(result.verifiedClaims.verificationState, "verified");
    assert.equal(await readFile(path.join(repo, "protected.txt"), "utf8"), "after\n");
    assert.equal((await git(["-C", repo, "rev-parse", "HEAD"])).trim(), baseCommit);
    assert.equal((await git(["-C", repo, "branch", "--show-current"])).trim(), "main");
    assert.equal((await git(["-C", repo, "diff", "--name-only"])).trim(), "protected.txt");
    report.firstTrustedReceiptMs = Math.round(performance.now() - began);
    return result;
  });
  await save("receipt-verification.json", verified);
  await check("same_transaction_retry_returns_identical_receipt", async () => {
    const retry = await executeApprovedTransaction(execution, options);
    assert.deepEqual(retry, receipt);
    await save("receipt-retry.json", retry);
  });
  const query = { stateDirectory, transactionId: prepared.transactionId, correlationId: prepared.correlationId };
  await save("status-query.json", query);
  await save("reconciliation-query.json", { ...query, authorityEnvironment: "development" });
  await check("sdk_status_and_read_only_reconciliation", async () => {
    const status = await getTransactionStatus(query);
    assert.equal(status.state, "verified");
    await save("status-before-compensation.json", status);
    assert.deepEqual(await reconcileRepositoryPatch({ ...query, authorityEnvironment: "development" }, options), receipt);
  });
  const successor = await check("sdk_compensation", () => compensateRepositoryPatchWithReceipt(
    { ...query, authorityEnvironment: "development" }, { ...options, trustedSignerFingerprints: [signerKey.fingerprint] },
  ));
  await save("compensation-receipt.json", successor);
  await check("sdk_authenticated_successor_and_restored_repository", async () => {
    assert.equal(successor.payload.predecessorPayloadDigest, receipt.proof.payloadDigest);
    const result = verifyReceipt({ document: successor, predecessorChain: [receipt], ...trust });
    assert.equal(result.trusted, true);
    assert.equal(result.verifiedClaims.compensationState, "compensated");
    assert.equal(verifyReceipt({ document: successor, ...trust }).trusted, false);
    assert.equal(await readFile(path.join(repo, "protected.txt"), "utf8"), "before\n");
    assert.equal((await git(["-C", repo, "status", "--porcelain"])).trim(), "");
    assert.equal((await git(["-C", repo, "rev-parse", "HEAD"])).trim(), baseCommit);
    await save("compensation-verification.json", result);
    await save("status-after-compensation.json", await getTransactionStatus(query));
  });
  report.receipts = {
    initialPayloadDigest: receipt.proof.payloadDigest,
    successorPayloadDigest: successor.proof.payloadDigest,
    predecessorPayloadDigest: successor.payload.predecessorPayloadDigest,
    signerFingerprint: signerKey.fingerprint,
    initialFileSha256: digest(encode(receipt)),
    successorFileSha256: digest(encode(successor)),
  };
  report.status = "PASS";
} catch (error) {
  report.checks.push({ name: step, status: "FAIL" });
  // Do not expose arbitrary process output, filesystem paths, requests or key material.
  report.failureCode = typeof error?.code === "string" && /^[A-Za-z0-9_]{1,100}$/.test(error.code) ? error.code : "example_step_failed";
  process.exitCode = 1;
} finally {
  report.completedAt = new Date().toISOString();
  await save("summary.json", report);
  console.log(encode(report));
}
