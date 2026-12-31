import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";

test("the types hold, with React and without", () => {
  const root = path.join(import.meta.dirname, "..");
  const { status, stdout } = spawnSync(process.execPath, [path.join(root, "node_modules/typescript/bin/tsc"), "-p", root], { encoding: "utf8" });
  assert.equal(status, 0, stdout);
});
