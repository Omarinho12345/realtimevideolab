import assert from "node:assert/strict";
import test from "node:test";
import { jitter, percentile, summarize } from "../src/stats.js";
import { simulatePipeline } from "../src/pipeline.js";

test("percentile interpolates between sorted values", () => {
  assert.equal(percentile([4, 1, 3, 2], 0.5), 2.5);
  assert.equal(percentile([10], 0.95), 10);
});

test("summarize returns stable latency statistics", () => {
  const summary = summarize([10, 20, 30, 40]);
  assert.equal(summary.count, 4);
  assert.equal(summary.mean, 25);
  assert.equal(summary.p50, 25);
  assert.equal(summary.max, 40);
});

test("jitter measures frame to frame latency variation", () => {
  assert.equal(jitter([10, 12, 11]), 1.5);
});

test("pipeline flags frames that miss the latency budget", () => {
  const result = simulatePipeline({ frameCount: 120, targetFps: 30, processDurationsMs: [80] });
  assert.ok(result.droppedFrames > 0);
  assert.ok(result.frames[0].latencyMs >= 80);
});

test("pipeline handles a fast workload without drops", () => {
  const result = simulatePipeline({ frameCount: 60, targetFps: 60, processDurationsMs: [2] });
  assert.equal(result.droppedFrames, 0);
});
