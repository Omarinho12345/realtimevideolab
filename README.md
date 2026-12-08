# realtimevideolab

A small browser benchmark for real time video pipelines. It generates synthetic frames, applies a configurable CPU workload, and reports latency percentiles, jitter, and dropped frames for a target frame rate.

## Why

Real time media systems fail on budgets, not averages. This lab makes the budget visible: frame interval, processing time, queueing delay, jitter, and drops. It is a browser-side companion to GPU accelerated pipelines: measure the client and scheduling constraints first, then decide what belongs on the GPU.

## What it measures

- Processing time per synthetic frame
- End to end simulated latency from scheduled time to finish time
- `p50`, `p95`, and `p99` latency
- Mean absolute jitter between consecutive frame latencies
- Frames that exceed twice the frame interval as dropped

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Then press **Run benchmark**. Results can be downloaded as JSON.

## Tests

```bash
npm test
```

## Limits

- Synthetic frames only. No camera, microphone, CUDA, TensorRT, or network stream.
- The workload is a CPU busy loop plus canvas pixel manipulation, so numbers are machine specific.
- The point is relative comparison of schedules and workloads, not absolute hardware performance.

## Stack

No dependencies. Plain HTML, CSS, and ES modules.
