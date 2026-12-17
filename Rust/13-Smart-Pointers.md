# Smart Pointers

Rust references borrow values without taking ownership. Smart pointers are
types that provide pointer-like access while adding ownership or storage
behavior. They are usually implemented as structs, and many implement the
`Deref` and `Drop` traits so they can act like references and clean up
resources when they leave scope.

Smart pointers are not a replacement for ordinary references. Use a reference
when borrowing is enough. Choose a smart pointer when the program needs a
specific ownership model, such as a value with a known heap allocation,
shared ownership, or mutation checked at runtime.

## `Box<T>`: Owned Heap Allocation

`Box<T>` owns a value stored on the heap. The `Box` value itself is a
pointer-sized owner, and when it is dropped, its contained value is dropped
and the allocation is released. A box does not provide shared ownership; it
has one owner, just like an ordinary `T`.

```rust
let boxed_number = Box::new(42);

assert_eq!(*boxed_number, 42);
```

Moving a `Box<T>` moves the owner, not the heap allocation's contents. This
can be useful when a large value should move between owners without moving
all its bytes, though the allocation itself has a cost.

#### Recursive types

A recursive type contains another value of its own type. Directly embedding
that value would make the type's size depend on itself, so Rust cannot
determine a finite size. A `Box<T>` provides a fixed-size indirection point:

```rust
enum List<T> {
    Cons(T, Box<List<T>>),
    Nil,
}

let values = List::Cons(
    1,
    Box::new(List::Cons(2, Box::new(List::Nil))),
);
```

The `Box` makes each `Cons` variant a known size: it stores one `T` and one
box pointer. Similar indirection is useful for tree nodes and other recursive
structures. It is not necessary for every recursive relationship; enums
whose variants have different shapes and other representations may provide
different options.

#### Trait objects and dynamic size

`Box<T>` is also commonly used when a value's concrete type is known only at
runtime. For example, a `Box<dyn Trait>` owns a value implementing `Trait`
behind a pointer. This enables dynamic dispatch and is covered further in the
chapter on traits and generics. Boxing a value does not automatically make
every type dynamic; the unsized trait object type is what enables that use.

## `Deref` and Deref Coercion

The `Deref` trait lets a type define what reference its dereference operator
`*` produces. `Box<T>` implements `Deref<Target = T>`, so `*boxed_number`
accesses the contained value. The compiler also applies **deref coercion**
in certain reference contexts, converting a reference to a dereferenceable
type into a reference to its target type.

```rust
fn byte_length(text: &str) -> usize {
    text.len()
}

let owned_text = String::from("Rust");
let boxed_text = Box::new(owned_text);

assert_eq!(byte_length(&boxed_text), 4);
```

Here, `&boxed_text` is a reference to a `Box<String>`. Deref coercion lets it
be used where `&str` is expected by following the reference-like behavior of
`Box` and `String`. The conversion does not transfer ownership of the text.

`DerefMut` provides mutable dereferencing when the smart pointer can safely
provide mutable access. Implementing `Deref` or `DerefMut` for a custom type
affects how method calls and coercions behave, so it is best reserved for
types that genuinely act like transparent pointer wrappers. Otherwise, an
explicit method is often easier for callers to understand.

## `Drop`: Cleanup at the End of a Value's Lifetime

The `Drop` trait lets a type define cleanup code that runs when a value is
dropped. Rust also drops local values automatically when they go out of
scope. Smart pointers use this mechanism to release resources or update
ownership bookkeeping.

```rust
struct LogOnDrop(&'static str);

impl Drop for LogOnDrop {
    fn drop(&mut self) {
        // Cleanup would run here.
    }
}

let resource = LogOnDrop("temporary resource");
drop(resource);
```

Calling `drop(resource)` moves the value into the standard `drop` function,
which ends its lifetime at that point and runs its destructor. `Drop::drop`
itself is not called directly; explicit early cleanup uses `std::mem::drop`.
Local variables are generally dropped in reverse order of their creation,
subject to ownership and borrowing rules.

Destructors are useful for releasing resources, but should not be used as a
general substitute for error handling or explicit control flow. A destructor
cannot return an error to the caller, so resource-management APIs should
provide explicit operations when cleanup can fail and that failure matters.

## `Rc<T>`: Shared Ownership in One Thread

`Rc<T>` is a reference-counted pointer for single-threaded programs. Cloning
an `Rc` creates another owner of the same allocation and increments its
strong reference count; it does not clone the inner `T`. The value is dropped
when the last strong `Rc` is dropped.

```rust
use std::rc::Rc;

let first_owner = Rc::new(String::from("shared data"));
let second_owner = Rc::clone(&first_owner);

assert_eq!(Rc::strong_count(&first_owner), 2);
assert!(Rc::ptr_eq(&first_owner, &second_owner));
```

`Rc::clone` is explicit to make shared ownership visible. Cloning an `Rc`
does not clone the underlying string; both pointers refer to the same value.
`Rc<T>` is not thread-safe and cannot be transferred across threads. For
shared ownership across threads, Rust provides `Arc<T>`, whose reference
counting is atomic. `Arc<T>` alone does not make a mutable value safe to
share; synchronization is still required for mutation.

Shared ownership should be chosen only when the ownership graph calls for it.
It can make lifetimes easier to express, but reference counting has runtime
cost and can keep values alive longer than expected.

## `Cell<T>` and `RefCell<T>`: Interior Mutability

Interior mutability lets a type update part of its state through a shared
reference while preserving Rust's aliasing guarantees. The standard library
provides two common tools for single-threaded interior mutability: `Cell<T>` and
`RefCell<T>`. They are not replacements for ordinary mutable references;
they are useful when an API must expose shared access while controlling
mutation internally.

`Cell<T>` replaces or retrieves its contained value through shared access,
without creating a reference to that value. Its `get` method copies the
value and therefore requires `T: Copy`; `set` and `replace` also work with
non-`Copy` values by moving values in or out. This makes `Cell` a simple
choice for small values when callers do not need to borrow the inner value:

```rust
use std::cell::Cell;

let visits = Cell::new(0);
visits.set(visits.get() + 1);

assert_eq!(visits.get(), 1);
```

Use `RefCell<T>` when code needs to borrow the contained value, especially
when it needs mutable access to a non-`Copy` value through a shared
reference. It enforces the borrowing rules at runtime rather than compile
time.

`RefCell<T>` provides interior mutability: code can mutate its contained
value through a shared reference to the `RefCell`. Unlike ordinary Rust
borrowing, which is checked at compile time, `RefCell` checks its borrowing
rules at runtime. The returned guards track the active borrow and release it
when dropped, so their lifetimes determine how long a borrow conflict lasts.

At any one time, a `RefCell<T>` permits either multiple immutable borrows or
one mutable borrow, but not both. The methods `borrow` and `borrow_mut`
return guard values (`Ref<T>` and `RefMut<T>`) that represent those borrows.
If code requests an incompatible borrow while another guard is active,
`borrow` or `borrow_mut` panics. The `try_borrow` and `try_borrow_mut`
variants report a `Result` instead, which is useful when a conflict should be
handled rather than panic.

```rust
use std::cell::RefCell;

let score = RefCell::new(10);
*score.borrow_mut() += 5;

assert_eq!(*score.borrow(), 15);
```

The mutable borrow guard ends at the end of its statement, so the later
immutable borrow is permitted. Holding a `Ref` or `RefMut` for longer keeps
that runtime borrow active. As with compile-time borrowing, scope guards
carefully to avoid overlapping access.

`Cell<T>` and `RefCell<T>` do not implement `Sync`, so they cannot be used
for concurrent shared access across threads. They can be moved between
threads when their contents meet the relevant `Send` bounds, but moving a
value is different from sharing it concurrently. For shared mutation across
threads, use synchronization types such as `Mutex<T>` or `RwLock<T>` as
appropriate.

## Combining `Rc<T>` and `RefCell<T>`

`Rc<RefCell<T>>` combines shared ownership with runtime-checked mutation.
Each `Rc` clone refers to the same `RefCell`, and any owner can borrow its
inner value mutably when no conflicting borrow is active:

```rust
use std::cell::RefCell;
use std::rc::Rc;

let first = Rc::new(RefCell::new(vec![1, 2]));
let second = Rc::clone(&first);

second.borrow_mut().push(3);
assert_eq!(&*first.borrow(), &[1, 2, 3]);
```

This combination can represent shared mutable state in a single-threaded
program, such as a graph where several nodes refer to shared data. It also
moves some errors from compile time to runtime and can panic if borrow rules
are violated. Use it when the ownership structure requires shared mutation,
not merely to work around a borrow-checker error without understanding it.

## Reference Cycles and `Weak<T>`

Reference counting cannot reclaim an allocation if its strong owners form a
cycle. If value A strongly owns B and B strongly owns A, each count remains
nonzero even after all external owners are dropped. The values then remain
allocated for the rest of the program.

`Weak<T>` creates a non-owning reference to an `Rc<T>` allocation. It does
not keep the value alive. Calling `upgrade` attempts to create an `Rc<T>` and
returns `None` if the value has already been dropped. Weak references are
useful for back-links in tree or graph structures, where child nodes can
refer to parents without keeping the parent alive.

When the last strong `Rc<T>` is dropped, the inner value is dropped even if
`Weak<T>` handles remain. Those weak handles keep the allocation's bookkeeping
storage alive until they too are dropped; they do not make the inner value
available again.

```rust
use std::rc::{Rc, Weak};

let owner = Rc::new(String::from("parent"));
let observer: Weak<String> = Rc::downgrade(&owner);

assert_eq!(observer.upgrade().as_deref().map(String::as_str), Some("parent"));
drop(owner);
assert!(observer.upgrade().is_none());
```

Use a strong `Rc` when the relationship means “this value owns or keeps the
other value alive.” Use `Weak` when the relationship is observational or
backward-pointing and should not control the other value's lifetime.

## Choosing a Pointer Type

| Type | Ownership and access | Thread use |
| --- | --- | --- |
| `Box<T>` | One owner; heap allocation and indirection | Can be sent across threads when `T: Send` |
| `Rc<T>` | Multiple owners; shared immutable access by default | Single-threaded only |
| `Cell<T>` | One owner; replaces or retrieves values through shared access | Not `Sync`; no concurrent shared access |
| `RefCell<T>` | One owner; borrowing checked at runtime | Not `Sync`; no concurrent shared access |
| `Rc<RefCell<T>>` | Shared ownership with runtime-checked mutation | Single-threaded only |
| `Arc<T>` | Multiple owners with atomic reference counting | Thread-safe ownership when `T: Send + Sync` |

These types solve different problems and can be composed when necessary.
`Box<T>` handles indirection, `Rc<T>` and `Arc<T>` handle shared ownership,
and `RefCell<T>` handles single-threaded interior mutability. For
thread-safe shared mutation, `Arc<Mutex<T>>` or `Arc<RwLock<T>>` combines
thread-safe ownership with synchronization.

## Chapter Summary

- Smart pointers add ownership, storage, or access behavior to pointer-like
  values.
- `Box<T>` owns a heap allocation and provides fixed-size indirection useful
  for recursive types.
- `Deref` and deref coercion let pointer-like types work naturally with
  references; `Drop` runs cleanup when a value is dropped.
- `Rc<T>` enables multiple owners in one thread, while `Arc<T>` supports
  thread-safe reference counting.
- `RefCell<T>` enforces borrowing rules at runtime and can panic on a
  conflicting borrow; `try_borrow` methods return errors instead.
- `Cell<T>` provides simpler interior mutability when values can be replaced
  or copied without borrowing them.
- `Rc<RefCell<T>>` allows shared mutable state in single-threaded code.
- `Weak<T>` avoids making a strong ownership cycle and can be upgraded while
  the value is still alive.

## Review Questions

1. What problem does `Box<T>` solve for a recursive data type?
2. How does a `Box<T>` differ from a reference in ownership?
3. What does deref coercion allow the compiler to do?
4. When does a type's `Drop` implementation run, and how can a value be
   dropped early?
5. Does cloning an `Rc<T>` clone its inner value?
6. How does `RefCell<T>` enforce borrowing rules differently from ordinary
   references?
7. Why can a strong reference cycle made from `Rc<T>` leak memory?
8. What does `Weak<T>::upgrade` return if the allocation has been dropped?
9. Why is `Rc<RefCell<T>>` not suitable for shared mutable state across
   threads?
10. When is `Cell<T>` a better fit than `RefCell<T>`?

## Answer Key

1. It adds fixed-size indirection, allowing the recursive value to have a
   finite known size.
2. A `Box<T>` owns its value; a reference only borrows a value owned
   elsewhere.
3. In reference contexts, it can convert a reference to a dereferenceable
   type into a reference to that type's target.
4. It runs when the value is dropped, usually at the end of its scope. Passing
   it to `std::mem::drop` drops it earlier.
5. No. Cloning an `Rc<T>` creates another owner of the same allocation and
   increments its strong count.
6. `RefCell<T>` checks borrowing at runtime rather than compile time; an
   incompatible borrow panics or can be handled with `try_borrow` methods.
7. Each allocation retains at least one strong owner from within the cycle,
   so its strong count never reaches zero.
8. `None`; it returns `Some(Rc<T>)` only while the value remains alive.
9. `Rc` is not thread-safe, and `RefCell` does not synchronize concurrent
   access; `Rc<RefCell<T>>` therefore cannot be shared safely across threads.
10. When the value can be copied or replaced without borrowing it; `Cell`
    avoids runtime borrow tracking and borrow guards.

## Sources

- [The Rust Programming Language: Smart Pointers](https://doc.rust-lang.org/book/ch15-00-smart-pointers.html)
- [The Rust Programming Language: Using `Box<T>` to Point to Data on the Heap](https://doc.rust-lang.org/book/ch15-01-box.html)
- [The Rust Programming Language: Treating Smart Pointers Like Regular References with `Deref`](https://doc.rust-lang.org/book/ch15-02-deref.html)
- [The Rust Programming Language: Running Code on Cleanup with the `Drop` Trait](https://doc.rust-lang.org/book/ch15-03-drop.html)
- [The Rust Programming Language: `Rc<T>`, the Reference Counted Smart Pointer](https://doc.rust-lang.org/book/ch15-04-rc.html)
- [The Rust Programming Language: `RefCell<T>` and the Interior Mutability Pattern](https://doc.rust-lang.org/book/ch15-05-interior-mutability.html)
- [The Rust Programming Language: Reference Cycles Can Leak Memory](https://doc.rust-lang.org/book/ch15-06-reference-cycles.html)
- [The Rust Standard Library: `Box<T>`](https://doc.rust-lang.org/std/boxed/)
- [The Rust Standard Library: `Rc<T>`](https://doc.rust-lang.org/std/rc/)
- [The Rust Standard Library: `RefCell<T>`](https://doc.rust-lang.org/std/cell/struct.RefCell.html)
- [The Rust Standard Library: `Cell<T>`](https://doc.rust-lang.org/std/cell/struct.Cell.html)
