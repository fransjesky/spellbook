# Concurrency

Concurrency lets a program make progress on more than one task during the
same period of time. Parallelism is the narrower case where tasks run at the
same instant, typically on separate processor cores. A concurrent program
may use parallel execution, but it can also interleave tasks on one core.

Concurrent code can improve responsiveness or throughput, but it introduces
coordination problems: threads may finish in an unexpected order, shared
data may be accessed simultaneously, and work may fail independently. Rust
uses ownership and types to prevent many unsafe data races at compile time,
while providing standard-library tools for communicating and coordinating
between threads.

## Threads

A thread is an independent path of execution within a process. The main
thread begins at the program entry point; additional threads can be created
with `std::thread::spawn`:

```rust
use std::thread;

let handle = thread::spawn(|| {
    2 + 3
});

let result = handle.join().unwrap();
assert_eq!(result, 5);
```

`spawn` returns a `JoinHandle`. Calling `join` waits for the spawned thread
to finish and returns its result. If the thread panicked, `join` returns an
error containing the panic payload. Dropping the handle without joining
detaches the thread, so the caller loses the ability to wait for or inspect
its completion. When the main thread exits, the process ends even if detached
threads are still running.

Thread scheduling is nondeterministic. The operating system decides when
threads run, so code should not rely on one thread always finishing before
another unless it uses explicit synchronization.

#### Moving data into a thread

The closure passed to `thread::spawn` must be able to outlive the current
stack frame. Its captured values and return value therefore need to satisfy
the required `'static` lifetime and `Send` bounds. A `move` closure commonly
transfers ownership of values into the new thread:

```rust
use std::thread;

let message = String::from("work complete");
let handle = thread::spawn(move || message);

let returned_message = handle.join().unwrap();
assert_eq!(returned_message, "work complete");
```

The closure takes ownership of `message`, and its returned `String` is sent
back through the `JoinHandle`. This ownership transfer avoids a dangling
reference if the original scope ends before the new thread does. The
`'static` bound does not require leaking data; it means the closure cannot
contain non-static borrows that might expire too early.

#### Scoped threads

When a thread only needs to borrow data temporarily, `thread::scope` allows
threads to borrow from the calling stack. The scope waits for its spawned
threads to finish before returning, so those borrows cannot outlive their
owners:

```rust
use std::thread;

let numbers = [1, 2, 3];
let mut total = 0;

thread::scope(|scope| {
    scope.spawn(|| {
        total += numbers[0];
    });
    scope.spawn(|| {
        total += numbers[1] + numbers[2];
    });
});

assert_eq!(total, 6);
```

If two scoped threads both tried to mutate `total`, the program would be
rejected because they would hold conflicting mutable borrows at the same
time. Scoping makes borrowed data live long enough, but it does not relax
Rust's aliasing rules. A safe approach is to have each thread return a
partial result and combine the results after joining:

```rust
use std::thread;

let numbers = [1, 2, 3];
let total = thread::scope(|scope| {
    let first = scope.spawn(|| numbers[0]);
    let rest = scope.spawn(|| numbers[1] + numbers[2]);

    first.join().unwrap() + rest.join().unwrap()
});

assert_eq!(total, 6);
```

Returning independent results avoids shared mutation and keeps the threads'
coordination explicit.

## Message Passing with Channels

Message passing lets threads communicate by sending values through a
channel. A channel has a **transmitter** and a **receiver**. In Rust's
`std::sync::mpsc` module, `mpsc` stands for multiple producer, single
consumer: several transmitter handles can send values to one receiver.

```rust
use std::sync::mpsc;
use std::thread;

let (sender, receiver) = mpsc::channel();

thread::spawn(move || {
    sender.send(String::from("hello from a thread")).unwrap();
});

let message = receiver.recv().unwrap();
assert_eq!(message, "hello from a thread");
```

Sending transfers ownership of the `String` to the receiver, so the sender
cannot continue using that value after a successful send. `recv` blocks until
a value arrives or all senders are dropped. `try_recv` checks without
blocking and reports whether a message is available.

The receiver can also be used as an iterator. Iteration continues as
messages arrive and ends when every sender has been dropped:

```rust
use std::sync::mpsc;
use std::thread;

let (sender, receiver) = mpsc::channel();
let worker = thread::spawn(move || {
    for value in [2, 4, 6] {
        sender.send(value).unwrap();
    }
});

let values: Vec<_> = receiver.iter().collect();
worker.join().unwrap();
assert_eq!(values, vec![2, 4, 6]);
```

To create multiple producers, clone the transmitter. The receiver still
consumes from one channel, and messages from different senders may arrive in
an order that depends on scheduling:

```rust
use std::sync::mpsc;
use std::thread;

let (sender, receiver) = mpsc::channel();
let second_sender = sender.clone();

let first = thread::spawn(move || sender.send("first worker").unwrap());
let second = thread::spawn(move || second_sender.send("second worker").unwrap());

let mut messages: Vec<_> = receiver.iter().collect();
first.join().unwrap();
second.join().unwrap();
messages.sort_unstable();

assert_eq!(messages, vec!["first worker", "second worker"]);
```

Sorting in the example makes the assertion independent of which worker sends
first. Use a channel when threads can communicate by exchanging owned
messages, especially when that makes shared mutable state unnecessary.

## Shared-State Concurrency

Sometimes threads need access to the same data rather than passing ownership
of messages. A `Mutex<T>` (mutual exclusion lock) allows only one thread at a
time to access the protected value through a lock guard. The guard unlocks
the mutex when it is dropped.

```rust
use std::sync::{Arc, Mutex};
use std::thread;

let total = Arc::new(Mutex::new(0));
let mut workers = Vec::new();

for _ in 0..4 {
    let total = Arc::clone(&total);
    workers.push(thread::spawn(move || {
        let mut value = total.lock().unwrap();
        *value += 1;
    }));
}

for worker in workers {
    worker.join().unwrap();
}

assert_eq!(*total.lock().unwrap(), 4);
```

`Arc<T>` provides thread-safe shared ownership of the mutex. Each thread gets
an `Arc` clone referring to the same allocation. `Mutex<T>` serializes access
to the integer, preventing unsynchronized simultaneous mutation. The guard
stays alive until the end of its scope, so keeping that scope small can avoid
blocking other threads longer than necessary.

`Mutex::lock` returns a `LockResult` because a thread may panic while holding
the lock. This is called **poisoning**: later lock attempts report that the
protected data may have been left in an inconsistent state. Calling
`unwrap()` treats poisoning as a panic in this example. Applications can
instead inspect the error and decide whether the data is safe to recover.

#### Deadlocks and lock discipline

A deadlock occurs when threads wait indefinitely for resources held by one
another. For example, thread A could hold mutex X while waiting for Y, as
thread B holds Y while waiting for X. Keep critical sections short, avoid
unnecessary nested locks, and use a consistent lock acquisition order when
multiple locks are required. A mutex prevents data races but does not
automatically prevent deadlocks or guarantee fairness.

`RwLock<T>` is an alternative when many readers can safely access the data
at once and writes are less frequent. It permits multiple read guards or one
write guard at a time. The choice between `Mutex` and `RwLock` should follow
the access pattern and measured needs; read-write locks can have additional
coordination costs.

## `Send` and `Sync`

Rust uses two marker traits to describe whether types are safe to use across
thread boundaries:

| Trait | Meaning |
| --- | --- |
| `Send` | Ownership of a value can be transferred to another thread safely. |
| `Sync` | Shared references to a value can be used from multiple threads safely. |

Most types implement these traits automatically when their contained types
do. For example, `i32` is both `Send` and `Sync`. `Rc<T>` is neither because
its non-atomic reference count is not safe to update across threads.
`Arc<T>` uses atomic reference counting, but `Arc<T>` is only `Send` and
`Sync` when `T` also satisfies the necessary thread-safety bounds. An
`Arc<RefCell<T>>`, for example, does not become safe for concurrent mutation
just because it is wrapped in `Arc`.

The compiler uses these traits to reject unsafe transfers and sharing in
safe Rust. Most developers do not need to implement `Send` or `Sync` by
hand. They are unsafe marker traits, and manually asserting them without
proving the required guarantees can make a program unsound.

## Choosing a Concurrency Approach

Use message passing when tasks can communicate through owned values and
clear handoffs. Use shared state when multiple tasks need coordinated access
to the same state. Use scoped threads when workers need to borrow local data
and their work can finish within a known scope. In each case, minimize the
amount of shared mutable state and make the points of coordination easy to
identify.

Concurrency has costs: creating threads, switching between them, and
synchronizing access can take more time than doing small tasks sequentially.
Parallel work is most useful when tasks can be divided with manageable
coordination overhead. Measure the actual program rather than assuming that
more threads always make it faster.

## Chapter Summary

- Concurrency coordinates multiple tasks; parallelism runs tasks at the same
  time on different execution resources.
- `thread::spawn` creates a thread and returns a `JoinHandle`; joining waits
  for completion and reports a panic.
- `thread::scope` allows borrowing local data because the scope waits for its
  threads to finish.
- Channels transfer owned messages between threads; Rust's standard channel
  supports multiple senders and one receiver.
- `Mutex<T>` provides exclusive access, while `Arc<T>` shares ownership
  safely across threads when its contents meet the required bounds.
- `Send` describes safe ownership transfer; `Sync` describes safe sharing
  through references.
- Rust's concurrency tools prevent many data races, but programs still need
  to consider deadlocks, poisoning, scheduling, and coordination costs.

## Review Questions

1. How do concurrency and parallelism differ?
2. What does calling `join` on a `JoinHandle` do?
3. Why does `thread::spawn` generally require a `move` closure when it uses
   data from its caller?
4. What guarantee does `thread::scope` provide about borrowed data?
5. What happens to ownership when a value is successfully sent through a
   channel?
6. What does a mutex guard represent, and when is the lock released?
7. Why are `Arc<Mutex<T>>` often used together?
8. What are the meanings of `Send` and `Sync`?
9. Does using a mutex guarantee that a program cannot deadlock?
10. Why might adding threads make a small task slower?

## Answer Key

1. Concurrency is coordinating multiple tasks during overlapping periods;
   parallelism is executing tasks at the same instant.
2. It waits for the thread to finish and returns its result or a panic error.
3. The spawned thread may outlive the caller's stack frame, so it must own
   captured values or use data with a suitable lifetime.
4. The scope does not return until its threads finish, so their borrows
   cannot outlive the borrowed local data.
5. The sender gives up ownership, and the receiver becomes the owner of the
   sent value.
6. A guard represents the exclusive lock on the protected value. Dropping
   the guard releases the lock.
7. `Arc` provides shared ownership across threads, and `Mutex` protects
   mutable access to the shared value.
8. `Send` means ownership can be transferred across threads safely; `Sync`
   means shared references can be used across threads safely.
9. No. A mutex prevents simultaneous access to its protected value, but
   lock-order mistakes can still create deadlocks.
10. Thread creation, scheduling, and synchronization introduce overhead that
    may exceed the work being parallelized.

## Sources

- [The Rust Programming Language: Fearless Concurrency](https://doc.rust-lang.org/book/ch16-00-concurrency.html)
- [The Rust Programming Language: Using Threads to Run Code Simultaneously](https://doc.rust-lang.org/book/ch16-01-threads.html)
- [The Rust Programming Language: Using Message Passing to Transfer Data Between Threads](https://doc.rust-lang.org/book/ch16-02-message-passing.html)
- [The Rust Programming Language: Shared-State Concurrency](https://doc.rust-lang.org/book/ch16-03-shared-state.html)
- [The Rust Programming Language: Extensible Concurrency with `Send` and `Sync`](https://doc.rust-lang.org/book/ch16-04-extensible-concurrency.html)
- [The Rust Standard Library: `std::thread`](https://doc.rust-lang.org/std/thread/)
- [The Rust Standard Library: `std::sync::mpsc`](https://doc.rust-lang.org/std/sync/mpsc/)
- [The Rust Standard Library: `std::sync`](https://doc.rust-lang.org/std/sync/)
