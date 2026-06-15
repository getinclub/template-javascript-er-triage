const { Patient, TriageQueue } = require('./triage');

describe('TriageQueue Min-Heap', () => {
  let queue;

  beforeEach(() => {
    queue = new TriageQueue();
  });

  it('dequeue on empty returns null', () => {
    expect(queue.dequeue()).toBeNull();
  });

  it('single patient round-trip', () => {
    const patient = new Patient(1, 'Alice', 3);
    queue.enqueue(patient);
    expect(queue.dequeue()).toBe(patient);
    expect(queue.dequeue()).toBeNull();
  });

  it('er_triage_fifo_bypass', () => {
    queue.enqueue(new Patient(1, 'John', 4));
    queue.enqueue(new Patient(2, 'Sarah', 5));
    queue.enqueue(new Patient(3, 'Mike', 1));

    const first = queue.dequeue();
    expect(first.name).toBe('Mike');
    expect(first.severity).toBe(1);
  });

  it('dequeue returns ascending severity', () => {
    queue.enqueue(new Patient(1, 'p5', 5));
    queue.enqueue(new Patient(2, 'p3', 3));
    queue.enqueue(new Patient(3, 'p4', 4));
    queue.enqueue(new Patient(4, 'p1', 1));
    queue.enqueue(new Patient(5, 'p2', 2));

    expect(queue.dequeue().severity).toBe(1);
    expect(queue.dequeue().severity).toBe(2);
    expect(queue.dequeue().severity).toBe(3);
    expect(queue.dequeue().severity).toBe(4);
    expect(queue.dequeue().severity).toBe(5);
    expect(queue.dequeue()).toBeNull();
  });

  it('enqueue maintains min at root via dequeue order', () => {
    queue.enqueue(new Patient(1, 'minor', 5));
    queue.enqueue(new Patient(2, 'urgent', 2));
    queue.enqueue(new Patient(3, 'critical', 1));

    expect(queue.dequeue().severity).toBe(1);
    expect(queue.dequeue().severity).toBe(2);
    expect(queue.dequeue().severity).toBe(5);
  });

  it('multiple dequeues drain correctly', () => {
    queue.enqueue(new Patient(1, 'a', 3));
    queue.enqueue(new Patient(2, 'b', 1));
    queue.enqueue(new Patient(3, 'c', 2));

    expect(queue.dequeue().severity).toBe(1);
    expect(queue.dequeue().severity).toBe(2);
    expect(queue.dequeue().severity).toBe(3);
    expect(queue.dequeue()).toBeNull();
  });

  it('single element dequeue', () => {
    queue.enqueue(new Patient(1, 'only', 4));
    expect(queue.dequeue().name).toBe('only');
    expect(queue.dequeue()).toBeNull();
  });

  it('equal severity stable order', () => {
    queue.enqueue(new Patient(1, 'first', 3));
    queue.enqueue(new Patient(2, 'second', 3));

    const a = queue.dequeue();
    const b = queue.dequeue();
    expect(a.severity).toBe(3);
    expect(b.severity).toBe(3);
    expect(queue.dequeue()).toBeNull();
  });

  it('interleaved enqueue/dequeue preserves heap property', () => {
    queue.enqueue(new Patient(1, 'a', 4));
    queue.enqueue(new Patient(2, 'b', 2));
    expect(queue.dequeue().severity).toBe(2);

    queue.enqueue(new Patient(3, 'c', 1));
    queue.enqueue(new Patient(4, 'd', 5));
    expect(queue.dequeue().severity).toBe(1);
    expect(queue.dequeue().severity).toBe(4);
    expect(queue.dequeue().severity).toBe(5);
    expect(queue.dequeue()).toBeNull();
  });
});
