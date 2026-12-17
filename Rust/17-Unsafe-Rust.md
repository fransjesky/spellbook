# Unsafe Rust

Rust's safe subset checks ownership, borrowing, and many other rules at
compile time. In some systems tasks, however, a program must interact with
raw memory, foreign code, hardware, or APIs whose requirements the compiler
cannot verify. Rust provides `unsafe` for these situations.

`unsafe` does not turn off the borrow checker or make every operation
unchecked. It permits a small set of operations that require additional
proof from the programmer. The responsibility is to uphold Rust's safety
invariants wherever the compiler cannot. A good design keeps that
responsibility in a small, documented boundary and exposes a safe interface
when the required conditions can be checked internally.

## What `unsafe` Means

An unsafe operation is one that may violate memory-safety guarantees if its
requirements are not met. Rust marks such operations so a reader can find
where additional reasoning is required. It does not mean that the code is
incorrect, and it does not automatically make code correct.

The language's unsafe features allow five categories of operations:

- Dereference a raw pointer.
- Call an `unsafe` function or method.
- Access or modify a mutable static variable.
- Implement an `unsafe` trait.
- Access a field of a `union`.

Some declarations have additional unsafe rules as well, such as foreign
function interfaces and certain attributes. The compiler still checks
ordinary types, lifetimes, and borrow rules inside an unsafe block. Only the
specific operations that require an unsafe context are permitted there.

## Raw Pointers

Raw pointers are written `*const T` and `*mut T`. Unlike references, they
can be null, may be dangling or misaligned, and are not checked by the
borrow checker for validity or aliasing. Creating a raw pointer is allowed
in safe code; dereferencing it is unsafe because the compiler cannot
establish that it points to a valid value.

```rust
let value = 27;
let pointer: *const i32 = &value;

let copied_value = unsafe { *pointer };
assert_eq!(copied_value, 27);
```

This dereference is valid because `pointer` was made from a live `i32` and
is read before `value` goes out of scope. The unsafe block is an assertion
that those conditions hold. If a pointer is invalid, dangling, misaligned,
or used in a way that violates aliasing rules, dereferencing it can cause
undefined behavior.

Raw pointers are useful at low-level boundaries, including foreign function
interfaces and data structures that need pointer manipulation. In ordinary
application code, references and standard smart pointers are usually safer
and more expressive.

## Unsafe Functions and Their Contracts

An `unsafe fn` declares that its caller must meet safety requirements that
the compiler cannot check. The requirements should be documented, commonly
in a `# Safety` section, so callers know what they must guarantee. Calling
an unsafe function requires an unsafe block:

```rust
/// Returns the first value referenced by `pointer`.
///
/// # Safety
///
/// `pointer` must be non-null, aligned for `i32`, and point to a valid,
/// initialized `i32` for the duration of the read.
unsafe fn read_first(pointer: *const i32) -> i32 {
    // SAFETY: The caller guarantees that `pointer` is valid to read.
    unsafe { *pointer }
}

let value = 14;
let pointer = &value as *const i32;
let result = unsafe { read_first(pointer) };

assert_eq!(result, 14);
```

The safety comment records why the operation is valid at this call site.
The caller upholds the function's contract by passing a pointer to a live,
initialized value. This example is intentionally low-level: a safe reference
would be preferable unless raw pointers are required by the surrounding API.

Inside an `unsafe fn`, unsafe operations should still be placed in explicit
`unsafe` blocks. This makes each operation's local justification visible
and helps distinguish the function's caller contract from the operations
performed in its implementation.

## Safe Abstractions Around Unsafe Code

Unsafe code is often most useful as an implementation detail. A function can
validate its inputs using safe Rust, perform a narrowly scoped unsafe
operation, and expose a safe API whose callers do not need to reason about
raw pointers.

```rust
fn value_at(values: &[i32], index: usize) -> Option<&i32> {
    if index < values.len() {
        // SAFETY: The check above proves `index` is within this slice.
        Some(unsafe { values.get_unchecked(index) })
    } else {
        None
    }
}

let values = [5, 10, 15];
assert_eq!(value_at(&values, 1), Some(&10));
assert_eq!(value_at(&values, 3), None);
```

Safe indexing would be simpler here, so this example is not a performance
recommendation. It demonstrates the shape of a safe abstraction: the
function checks the condition required by `get_unchecked` before calling it,
and callers use the function without an unsafe block. In production, use
unsafe only when a real requirement justifies it and benchmark the safe
alternative before assuming it is too slow.

An unsafe block should be as small as practical. Keeping unrelated logic
outside it makes the unchecked assumptions easier to review. A comment
beginning with `SAFETY:` is a useful convention for explaining the proof
behind each unsafe operation.

## Unsafe Traits

An unsafe trait has requirements that cannot be verified by the compiler
for every implementation. Implementing it is unsafe because the
implementation must uphold the trait's safety contract. For example,
`Send` and `Sync` are unsafe traits: incorrect implementations could allow
data races or other undefined behavior.

```rust
unsafe trait SafeToShare {
    // Implementors must uphold the trait's documented safety contract.
}

struct SharedHandle {
    raw: *const u8,
}

// Do not add an unsafe implementation without proving the contract.
```

This example declares the shape of an unsafe trait but intentionally does
not implement it. An unsafe trait should document exactly what every
implementation must guarantee. An `unsafe impl` is a promise that those
requirements are met; using it to silence a compiler error without a proof
can make otherwise safe code unsound.

Most application developers should use types that already implement the
needed concurrency or marker traits rather than implement unsafe traits
themselves. Unsafe trait implementations are appropriate for low-level
libraries when the implementation can establish and maintain the required
invariants.

## Mutable Static Variables

Static variables have a fixed address and live for the duration of the
program. Immutable statics can be read safely when their types permit it.
Mutable statics are unsafe to access because multiple parts of a program
could read or write them without synchronization. Concurrent unsynchronized
access can cause data races and undefined behavior.

For mutable global state, prefer synchronization primitives such as
`Mutex` or `RwLock`, or use thread-local storage when each thread should
have its own value. Some low-level interfaces require mutable statics, but
their accesses need a carefully designed synchronization strategy. Rust
2024 denies references to mutable statics by default through the
`static_mut_refs` lint, because creating such a reference without exclusive
access can itself violate Rust's aliasing requirements. Raw borrow operators
such as `&raw mut` can be used at low-level boundaries when a raw pointer is
required, but they do not remove the need to uphold pointer safety.

## Unions

A `union` stores multiple fields in the same memory location, unlike an
enum, which stores a discriminant identifying which variant is active.
Reading a union field is unsafe because Rust does not track which field was
most recently written or whether the chosen field is valid to read. The
programmer must ensure that the bytes are a valid value of the selected
field's type.

Unions are mainly used for low-level interoperability and representation
requirements. For ordinary alternatives where exactly one variant is
active, an enum is safer because it records which value is present.

## Foreign Function Interfaces

Rust can declare functions provided by another language using an `extern`
block. Rust cannot verify that a foreign function follows Rust's safety
rules, so calling a foreign function is generally unsafe unless a safe Rust
wrapper establishes its requirements. In Rust 2024, `extern` blocks are
written `unsafe extern` to make that boundary explicit:

```rust
unsafe extern "C" {
    fn foreign_operation(input: i32) -> i32;
}
```

This declaration is illustrative; it does not link to a real function.
An actual foreign call must match the function's ABI and signature, link to
the correct library, and satisfy that library's documented preconditions.
Foreign pointers, ownership conventions, and error reporting need special
care because Rust's type checker cannot validate the foreign implementation.

For a public Rust API, wrap foreign calls behind safe functions whenever
the wrapper can ensure all required conditions. Keep any unsafe call and
its contract close together so reviewers can verify that the wrapper is
sound.

## Undefined Behavior and Soundness

Undefined behavior (UB) occurs when a program violates requirements that
the language relies on, such as dereferencing an invalid pointer or creating
an invalid reference. Once a program has UB, Rust makes no guarantees about
its behavior. The visible failure may appear far from the code that caused
the violation, or the program may seem to work until optimization or a
different machine exposes the problem.

A safe abstraction is **sound** when safe callers cannot use it to trigger
undefined behavior, provided they satisfy its documented safe contract.
This is why unsafe code requires reasoning beyond whether a sample appears
to run correctly. Review all possible callers, aliasing, validity, alignment,
initialization, lifetimes, thread access, and cleanup requirements relevant
to the operation.

Tools such as Miri can detect some classes of undefined behavior in Rust
programs and tests, but no tool replaces a correct safety argument. Use
them as additional evidence when maintaining unsafe code.

## Chapter Summary

- `unsafe` permits specific operations whose safety conditions the compiler
  cannot prove; it does not disable Rust's ordinary checks.
- Raw pointers can be created safely, but dereferencing them requires an
  unsafe context and valid pointer assumptions.
- Unsafe functions impose documented obligations on callers; their
  implementations should use explicit unsafe blocks for unsafe operations.
- Safe abstractions can contain small unsafe sections while checking the
  required invariants for callers.
- Unsafe traits, mutable statics, unions, and foreign interfaces require
  additional guarantees from the programmer.
- Undefined behavior means Rust provides no guarantees about program
  behavior; unsafe code must be reviewed for soundness, not just apparent
  success.

## Review Questions

1. What does the `unsafe` keyword allow, and what does it leave checked?
2. How are raw pointers different from references?
3. Why does dereferencing a raw pointer require an unsafe block?
4. What information belongs in the safety contract of an `unsafe fn`?
5. What does it mean for a safe abstraction to be sound?
6. Why should unsafe blocks be kept small and documented?
7. Why is implementing an unsafe trait an unsafe operation?
8. Why are mutable statics difficult to use safely across threads?
9. Why does reading a union field require unsafe code?
10. What should a safe Rust wrapper around a foreign function establish?

## Answer Key

1. It permits operations such as raw pointer dereferencing and calling
   unsafe functions, while ordinary type checking and borrow checking
   continue to apply.
2. References are subject to Rust's validity, lifetime, and aliasing rules;
   raw pointers can be null or invalid and are not checked by the borrow
   checker.
3. The compiler cannot prove that the pointer is aligned, valid, initialized,
   live, or accessed without violating aliasing requirements.
4. It should explain every condition callers must uphold for the function to
   operate safely.
5. Safe callers cannot cause undefined behavior through the abstraction when
   they meet its documented safe requirements.
6. Small, documented unsafe regions make assumptions visible and easier to
   inspect and maintain.
7. The compiler cannot verify that the implementation upholds the trait's
   safety requirements; the implementor must guarantee them.
8. Concurrent unsynchronized reads and writes can create data races and
   undefined behavior.
9. The language does not track which field contains a valid initialized
   value, so the programmer must ensure the selected field is valid.
10. It should ensure that the ABI, pointer and ownership rules, and any
    preconditions required by the foreign function are satisfied.

## Sources

- [The Rust Programming Language: Unsafe Rust](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html)
- [The Rust Reference: Unsafety](https://doc.rust-lang.org/reference/unsafety.html)
- [The Rust Reference: The `unsafe` Keyword](https://doc.rust-lang.org/reference/unsafe-keyword.html)
- [The Rust Reference: Pointer Types](https://doc.rust-lang.org/reference/types/pointer.html)
- [The Rust 2024 Edition Guide: Disallow References to `static mut`](https://doc.rust-lang.org/edition-guide/rust-2024/static-mut-references.html)
- [The Rustonomicon: The Dark Arts of Unsafe Rust](https://doc.rust-lang.org/nomicon/)
- [The Rust 2024 Edition Guide: Unsafe Extern Blocks](https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-extern.html)
