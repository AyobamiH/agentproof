import test from "node:test";
import assert from "node:assert/strict";
import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { RepositoryPatchStore } from "../repository-patch-store.js";

const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as typeof import("node:sqlite");

// A different process owns the lock; a synchronous busy wait in the store cannot
// prevent its timer from releasing the lock, unlike an in-process test fixture.
async function holdExclusiveLock(databasePath: string, durationMs: number) {
  const script = `
    const { DatabaseSync } = require("node:sqlite");
    const database = new DatabaseSync(process.argv[1]);
    database.exec("BEGIN EXCLUSIVE");
    process.stdout.write("LOCKED\\n");
    setTimeout(() => { database.exec("ROLLBACK"); database.close(); }, Number(process.argv[2]));
  `;
  const child: ChildProcessWithoutNullStreams = spawn(process.execPath, ["-e", script, databasePath, String(durationMs)]);
  let exited = false;
  const exit = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve, reject) => {
    child.on("error", reject);
    child.on("close", (code, signal) => { exited = true; resolve({ code, signal }); });
  });
  child.stderr.on("data", () => {});
  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("lock_holder_start_timeout")), 5000);
      let text = "";
      child.stdout.on("data", chunk => {
        text = (text + String(chunk)).slice(-1000);
        if (text.includes("LOCKED\n")) { clearTimeout(timer); resolve(); }
      });
      child.once("error", error => { clearTimeout(timer); reject(error); });
      child.once("close", () => { clearTimeout(timer); reject(new Error("lock_holder_exited_before_ready")); });
    });
  } catch (error) {
    if (!exited) child.kill("SIGKILL");
    await exit.catch(() => {});
    throw error;
  }
  return {
    exit,
    async stop() { if (!exited) child.kill("SIGKILL"); await exit; },
  };
}

async function fixture() {
  const directory = await mkdtemp(path.join(tmpdir(), "agentproof-store-lock-"));
  const databasePath = path.join(directory, "state.sqlite");
  const database = new DatabaseSync(databasePath);
  // Exercise the first WAL transition, not a preconfigured in-memory database.
  database.exec("CREATE TABLE preserved_fixture (value TEXT); INSERT INTO preserved_fixture VALUES ('retained');");
  database.close();
  return { directory, databasePath };
}

test("repository store waits for another process before enabling WAL and installing schema", { timeout: 15_000 }, async () => {
  const { directory, databasePath } = await fixture();
  const holder = await holdExclusiveLock(databasePath, 400);
  try {
    await new RepositoryPatchStore(databasePath).initialize();
    assert.equal((await holder.exit).code, 0);
    const database = new DatabaseSync(databasePath);
    try {
      assert.equal(database.prepare("PRAGMA journal_mode").get()!.journal_mode, "wal");
      assert.equal(database.prepare("SELECT value FROM preserved_fixture").get()!.value, "retained");
      assert.ok(database.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='agentproof_repository_patch_transactions'").get());
    } finally { database.close(); }
  } finally {
    await holder.stop();
    await rm(directory, { recursive: true, force: true });
  }
});

test("repository store keeps its five-second bound when another process retains the lock", { timeout: 15_000 }, async () => {
  const { directory, databasePath } = await fixture();
  const holder = await holdExclusiveLock(databasePath, 12_000);
  try {
    const started = performance.now();
    await assert.rejects(new RepositoryPatchStore(databasePath).initialize(), error => {
      assert.equal((error as { code?: string }).code, "ERR_SQLITE_ERROR");
      assert.equal((error as { errcode?: number }).errcode, 5);
      return true;
    });
    const elapsed = performance.now() - started;
    assert.ok(elapsed >= 4500, `busy handling returned before its configured wait: ${elapsed}ms`);
    assert.ok(elapsed < 10_000, `busy handling exceeded its bounded wait: ${elapsed}ms`);
  } finally {
    await holder.stop();
    await rm(directory, { recursive: true, force: true });
  }
});
