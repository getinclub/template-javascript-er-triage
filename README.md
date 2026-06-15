# Challenge: Fix the ER Triage Queue (Min-Heap)

Welcome to your GetIn Club Sandbox!

## System Alert: `TRIAGE_QUEUE_BOTTLENECK`

The Emergency Room is experiencing high patient volume. The current First-In-First-Out (FIFO) queue is failing: patients with minor sprains are being treated before patients with chest pains.

**Fix:** Upgrade the queue to a Priority Triage System using a Min-Heap. Lower severity numbers (e.g., 1 = Critical) must be treated first, regardless of arrival time.

## The Task

Complete the `TriageQueue` class in `triage.js`.

### Rules

1. `enqueue(patient)` must add a patient and maintain the heap property in **O(log N)** time.
2. `dequeue()` must remove and return the most critical patient (lowest severity number) in **O(log N)** time.
3. Use the provided index helpers (`_getParentIndex`, `_getLeftChildIndex`, `_getRightChildIndex`, `_swap`).
4. Do **not** use `.sort()` on the array — implement `_bubbleUp` and `_bubbleDown` yourself.

### Provided for you

- `Patient` class (`id`, `name`, `severity`)
- Index math helpers and `_swap`
- `enqueue` / `dequeue` skeleton with empty `_bubbleUp` / `_bubbleDown` stubs

### Example

```
enqueue("John, Sev 4") → enqueue("Sarah, Sev 5") → enqueue("Mike, Sev 1 (Heart Attack)")
dequeue() → Mike (Severity 1) — FIFO bypassed, critical patient treated first
```

## Your Workflow

1. Open `triage.js` and implement `_bubbleUp` and `_bubbleDown`.
2. Run tests locally: `npm install && npm test`
3. Commit, push to a branch, and open a Pull Request against `main`.

Our automated CI pipeline will grade your Pull Request instantly!
