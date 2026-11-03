import assert from "node:assert/strict";
import { test } from "node:test";
import { holdReason, needsLine } from "../src/blocked.js";

const comment = (body, day) => ({ body, createdAt: `2026-10-${day}T00:00:00Z` });

test("hold reason: the latest **Held:** line wins", () => {
  assert.equal(holdReason([
    comment("**Held:** waiting on the schema decision", "02"),
    comment("Context\n**Held:** check the copy before it ships", "05"),
    comment("ordinary comment", "06"),
  ]), "check the copy before it ships");
  assert.equal(holdReason([comment("no hold here", "01")]), null);
});

test("needs: the latest comment with a **Needs:** line; text on the line, or the next line when it stands alone", () => {
  assert.equal(needsLine([comment("**Needs:** plug in the pixel and run the probe", "01")]), "plug in the pixel and run the probe");
  assert.equal(needsLine([comment("**Needs:** first ask", "01"), comment("Context first\n**Needs:**\n\nrotate the staging key", "03"), comment("thanks", "04")]), "rotate the staging key");
  assert.equal(needsLine([comment("No marker here", "01"), comment("Needs: not bold, not the marker", "02")]), null);
  assert.equal(needsLine([]), null);
});
