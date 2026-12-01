import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

test("Wave1 P0: openImageInSystem avoids cmd.exe injection", () => {
  const src = fs.readFileSync(path.join(ROOT, "lib/store.mjs"), "utf8");
  assert.ok(!src.includes('spawn("cmd.exe"'));
  assert.ok(src.includes('spawn("explorer.exe"'));
});

test("Wave1 P0: cdp-injector removes previous startup script before re-registering", () => {
  const src = fs.readFileSync(path.join(ROOT, "lib/cdp-injector.mjs"), "utf8");
  assert.ok(src.includes("Page.removeScriptToEvaluateOnNewDocument"));
});

test("Wave1 P0: drop sidecar streams gallery images and handles EADDRINUSE", () => {
  const src = fs.readFileSync(path.join(ROOT, "sidecars/drop/server.mjs"), "utf8");
  assert.ok(src.includes("EADDRINUSE"));
  assert.ok(!src.includes("const buf = fs.readFileSync(full)"));
});
