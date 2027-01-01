import assert from "node:assert/strict";
import { test } from "node:test";
import { InvalidModelOutputError, runAnalysis } from "../lib/analyzer.ts";
import { sampleAnalysis } from "../lib/sample.ts";
import { analysisSchema, analyzeRequestSchema, MAX_AD_LENGTH } from "../lib/schema.ts";

test("sample analysis matches the schema", () => {
  assert.ok(analysisSchema.safeParse(sampleAnalysis).success);
});

test("rejects empty and oversized ads", () => {
  assert.equal(analyzeRequestSchema.safeParse({ ad: "   " }).success, false);
  assert.equal(analyzeRequestSchema.safeParse({ ad: "a".repeat(MAX_AD_LENGTH + 1) }).success, false);
});

test("retries once after invalid model output", async () => {
  let calls = 0;
  const result = await runAnalysis({ analyze: async () => (++calls === 1 ? {} : sampleAnalysis) }, "ad");
  assert.equal(calls, 2);
  assert.deepEqual(result, sampleAnalysis);
});

test("fails clearly when output stays invalid", async () => {
  await assert.rejects(runAnalysis({ analyze: async () => null }, "ad"), InvalidModelOutputError);
});
