class Patient {
  constructor(id, name, severity) {
    this.id = id;
    this.name = name;
    this.severity = severity; // 1 = Critical, 5 = Minor
  }
}

class TriageQueue {
  constructor() {
    this.heap = [];
  }

  _getParentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  _getLeftChildIndex(i) {
    return 2 * i + 1;
  }

  _getRightChildIndex(i) {
    return 2 * i + 2;
  }

  _swap(i, j) {
    const temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }

  _bubbleUp(index) {
    // TODO: Compare with parent. If current severity < parent severity, swap.
  }

  _bubbleDown(index) {
    // TODO: Compare with left and right children. Swap with the child that has the LOWER severity.
  }

  enqueue(patient) {
    this.heap.push(patient);
    // TODO: Implement bubbleUp to move the new patient to the correct position
    this._bubbleUp(this.heap.length - 1);
  }

  dequeue() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const criticalPatient = this.heap[0];
    this.heap[0] = this.heap.pop();

    // TODO: Implement bubbleDown to restore heap property
    this._bubbleDown(0);

    return criticalPatient;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Patient, TriageQueue };
}
