import test from "node:test";
import assert from "node:assert/strict";
import { buildSelectorHealthSummary, DROP_SELECTORS } from "../lib/selector-health.mjs";

test("Wave3: drop selector-health exposes DOM probe registry and status summary", () => {
  const sum = buildSelectorHealthSummary({ connectedCount: 2, lastError: "" });
  assert.equal(sum.connectedTargets, 2);
  assert.equal(sum.selectors.userMessageBubble, DROP_SELECTORS.userMessageBubble);
});
