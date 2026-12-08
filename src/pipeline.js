import { jitter, summarize } from "./stats.js";

export function simulatePipeline({ frameCount = 120, targetFps = 30, processDurationsMs } = {}) {
  if (!Number.isInteger(frameCount) || frameCount <= 0) {
    throw new RangeError("frameCount must be a positive integer");
  }
  if (!Number.isFinite(targetFps) || targetFps <= 0) {
    throw new RangeError("targetFps must be positive");
  }
  const durations = processDurationsMs ?? Array.from({ length: frameCount }, () => 8);
  if (!Array.isArray(durations) || durations.length === 0) {
    throw new RangeError("processDurationsMs must be a non-empty array");
  }
  const intervalMs = 1000 / targetFps;
  const frames = [];
  let previousDone = 0;
  for (let i = 0; i < frameCount; i += 1) {
    const duration = durations[i % durations.length];
    if (!Number.isFinite(duration) || duration < 0) {
      throw new RangeError("process durations must be finite and non-negative");
    }
    const scheduledAt = i * intervalMs;
    const startedAt = Math.max(scheduledAt, previousDone);
    const finishedAt = startedAt + duration;
    const latency = finishedAt - scheduledAt;
    frames.push({
      index: i,
      scheduledAt,
      startedAt,
      finishedAt,
      processingMs: duration,
      latencyMs: latency,
      dropped: latency > intervalMs * 2
    });
    previousDone = finishedAt;
  }
  const latencies = frames.map(frame => frame.latencyMs);
  return {
    targetFps,
    intervalMs,
    frames,
    droppedFrames: frames.filter(frame => frame.dropped).length,
    latency: summarize(latencies),
    jitterMs: jitter(latencies)
  };
}
