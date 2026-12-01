import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { saveLosslessImageDedup } from "../lib/store.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

test("Wave2 P1: saveLosslessImageDedup reuses identical PNG by SHA-256", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "drop-dedup-"));
  const b64 = Buffer.from("fake-png-binary-payload-123").toString("base64");
  try {
    const first = saveLosslessImageDedup({ base64: b64, targetDir: tmp });
    const second = saveLosslessImageDedup({ base64: b64, targetDir: tmp });
    assert.equal(first.deduped, false);
    assert.equal(second.deduped, true);
    assert.equal(first.filePath, second.filePath);
    assert.equal(fs.readdirSync(tmp).length, 1);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("Wave2 P1: lightbox includes zero-dependency Canvas annotator hook", () => {
  const src = fs.readFileSync(path.join(ROOT, "lib/page-script.mjs"), "utf8");
  assert.ok(src.includes("startLightboxCanvasAnnotator"));
  assert.ok(src.includes("azdrop-lb-annot-canvas"));
});
