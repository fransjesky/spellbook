# Closures and Iterators

Closures and iterators let Rust code describe operations on values without
repeating low-level control flow. A closure is an anonymous function value
that can capture names from its surrounding scope. An iterator represents a
sequence of values that can be transformed, filtered, combined, or consumed.
Together, they support concise code while preserving Rust's ownership and
type checking.

These features are useful in small tasks such as transforming a collection,
and they also form the basis of many standard-library APIs. Understanding
when a closure borrows or moves captured values, and when an iterator
actually performs work, helps make this style predictable.

## Closures

A closure is written with vertical bars around its parameters, followed by
its body. Like a function, it can accept arguments and produce a value:

```rust
let add_one = |number: i32| number + 1;

assert_eq!(add_one(4), 5);
```

Closures can be stored in variables, passed to functions, and returned from
functions. Unlike a regular function, a closure can also use values from the
scope where it is defined. Rust infers closure parameter and return types
from how the closure is used, though parameter types can be written when
clarity or a type requirement calls for them.

Although parameter types are often inferred, each closure expression has
one concrete type for its parameters and return value. The compiler infers
those types from context or from the first use that requires them; the same
closure value cannot be called with unrelated argument types as if it were
a generic function. A generic function can express that behavior when it
needs to accept multiple types.

```rust
let multiply = |left: i32, right: i32| -> i32 { left * right };

assert_eq!(multiply(6, 7), 42);
```

#### Closures capture their environment

A closure can capture a value from its surrounding scope. Rust chooses a
capture mode that permits the closure's body to use that value: it may
immutably borrow, mutably borrow, or take ownership of it.

```rust
let greeting = String::from("Hello");
let say_hello = || greeting.as_str();

assert_eq!(say_hello(), "Hello");
assert_eq!(greeting, "Hello");
```

The closure only reads `greeting`, so it captures an immutable borrow. The
original `String` remains available after the closure call. If the closure
modifies a captured variable, it needs a mutable binding and captures that
variable mutably:

```rust
let mut count = 0;
let mut increment = || count += 1;

increment();
increment();
assert_eq!(count, 2);
```

Because calling `increment` changes its captured environment, the closure
binding itself must be `mut`. Rust's borrowing rules still apply: while the
closure holds a mutable borrow of `count`, code cannot independently use
`count` in a conflicting way.

The `move` keyword makes a closure capture the values it uses by value. This
is useful when the closure must outlive the scope that created it, such as
when it is moved to another thread. `move` controls how captures are taken;
it does not always mean that the closure owns newly allocated data. If a
captured value is a reference, the reference itself is moved.

```rust
let name = String::from("Rust");
let describe = move || format!("Learning {name}");

assert_eq!(describe(), "Learning Rust");
```

Here the closure takes ownership of `name`, so the outer scope cannot use
that `String` after the closure is created. A `move` closure can still
implement traits that only borrow its captured values when called; the
keyword describes capture behavior, not the closure's call trait.

#### The `Fn`, `FnMut`, and `FnOnce` traits

Closures have call traits that describe how they use captured values:

| Trait | What calling the closure may do |
| --- | --- |
| `Fn` | Borrow captured values immutably. |
| `FnMut` | Mutate captured values through a mutable borrow. |
| `FnOnce` | Consume captured values, so it may be called only once. |

Every closure implements `FnOnce`. A closure also implements `FnMut` if
calling it does not consume its captures, and implements `Fn` if calling it
neither mutates nor consumes them. This forms a compatibility hierarchy:
an API that requires `FnOnce` can accept any closure; an API that requires
`FnMut` can accept `FnMut` or `Fn`; and an API that requires `Fn` accepts
closures that only need immutable access.

Many iterator methods accept closures through these traits. For example,
`map` takes an `FnMut` because it may call the transformation repeatedly and
the transformation may update captured state.

## Iterators

An iterator produces a sequence of values, one at a time. The core of the
`Iterator` trait is its associated `Item` type and the `next` method, which
returns `Some(item)` while values remain and `None` when the iterator is
finished:

```rust
let values = [10, 20];
let mut values_iter = values.iter();

assert_eq!(values_iter.next(), Some(&10));
assert_eq!(values_iter.next(), Some(&20));
assert_eq!(values_iter.next(), None);
```

`next` takes `&mut self` because advancing an iterator changes its internal
state. Iterators are often consumed indirectly by a `for` loop or by
iterator methods, so most code does not need to call `next` manually.
An iterator is not required to remain finished after returning `None`:
unless it also implements `FusedIterator`, a later call could return
`Some` again. Most standard iterators do not resume after exhaustion, but
code that needs this guarantee can use the `FusedIterator` trait or stop
calling `next` after the first `None`.

#### Iterating over collections

Collections provide different ways to iterate, depending on whether the
values should be borrowed or moved:

| Method | Items yielded | Effect on the collection |
| --- | --- | --- |
| `iter()` | Shared references (`&T`) | Keeps the collection available for reading. |
| `iter_mut()` | Mutable references (`&mut T`) | Keeps the collection while allowing item mutation. |
| `into_iter()` | Owned values (`T`) | Consumes the collection, yielding its values. |

```rust
let mut numbers = vec![1, 2, 3];

for number in numbers.iter_mut() {
    *number *= 2;
}

assert_eq!(numbers, vec![2, 4, 6]);
```

In a `for` loop, the expression is converted into an iterator. When choosing
between borrowed and owned iteration, consider whether the original
collection is needed afterward and whether the loop needs to modify its
elements.

#### Adapters and consumers

Iterator methods fall into two useful groups. **Adapters** transform an
iterator into another iterator. **Consumers** drive iteration and produce a
final value or side effect. Adapters are lazy: constructing one does not
usually process any items. Work begins when a consumer requests values.

`map` applies a closure to each item when the resulting iterator is consumed.
`filter` keeps items for which its predicate returns `true`:

```rust
let values = [1, 2, 3, 4, 5, 6];
let doubled_evens: Vec<i32> = values
    .iter()
    .copied()
    .filter(|number| number % 2 == 0)
    .map(|number| number * 2)
    .collect();

assert_eq!(doubled_evens, vec![4, 8, 12]);
```

Here, `iter()` yields references to the array elements. `copied()` turns
references to `i32` values into copied `i32`s, after which the closure
passed to `filter` receives a shared reference to each item (`&i32`), because
`filter` checks items without taking them out of its input iterator. The
following `map` closure receives the retained `i32` values. `collect()`
consumes the iterator and builds a collection. The destination type is
specified so Rust knows which kind of collection to construct; it can also
be written as a type annotation on the variable.

Other common adapters include `filter_map`, which filters and transforms in
one step, `take`, which limits the number of values, and `enumerate`, which
pairs each value with its zero-based position. Common consumers include
`collect`, `sum`, `count`, `find`, `any`, `all`, and `fold`. Methods such as
`find`, `any`, and `all` can stop early once their result is known.

#### `for` loops and iterator chains

A `for` loop is often the clearest way to perform an action for every item:

```rust
let names = ["Mira", "Omar", "Lin"];
let mut uppercase = Vec::new();

for name in names.iter() {
    uppercase.push(name.to_uppercase());
}

assert_eq!(uppercase, vec!["MIRA", "OMAR", "LIN"]);
```

An iterator chain can express a transformation and collection directly:

```rust
let names = ["Mira", "Omar", "Lin"];
let uppercase: Vec<String> = names.iter().map(|name| name.to_uppercase()).collect();

assert_eq!(uppercase, vec!["MIRA", "OMAR", "LIN"]);
```

Both styles are useful. A loop can make complex branching or side effects
easier to follow. Iterator chains can make a sequence of transformations
clear and compact. Prefer the form that makes the behavior easiest to read.

## Implementing an Iterator

A custom type can implement `Iterator` by specifying its `Item` type and
writing `next`. The following counter yields values from one through a
configured limit:

```rust
struct Counter {
    current: u32,
    limit: u32,
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current < self.limit {
            self.current += 1;
            Some(self.current)
        } else {
            None
        }
    }
}

let total: u32 = Counter { current: 0, limit: 4 }.sum();
assert_eq!(total, 10);
```

The `sum` method is available because it is provided by `Iterator`; it calls
`next` until the iterator returns `None`. Implementing `next` correctly is
the essential requirement for a basic iterator. Additional iterator traits
can describe guarantees such as exact length or support for traversing from
both ends, but should only be implemented when their requirements are met.

## Performance and Readability

Iterator chains often compile to efficient code. Many iterator operations
are generic and can be optimized together, and using an iterator does not
inherently mean that an intermediate collection is allocated. Methods such
as `collect` do allocate when building an owned collection, while adapters
like `map` and `filter` generally represent deferred work.

Performance still depends on the operation and data involved. Prefer clear
code first, then measure when performance matters. A loop and an iterator
chain can both be efficient; the right choice is the one that clearly
expresses the task and meets the program's needs.

## Chapter Summary

- Closures are anonymous function values that can capture their environment.
- Captures can be borrowed immutably, borrowed mutably, or moved into a
  closure; `move` explicitly requests value capture.
- `Fn`, `FnMut`, and `FnOnce` describe how a closure can be called based on
  its use of captured values.
- Iterators yield items on demand through `next`, returning `None` when
  finished.
- `iter`, `iter_mut`, and `into_iter` differ in whether they borrow, mutably
  borrow, or consume collection items.
- Iterator adapters are lazy; consumers such as `collect` and `sum` drive
  the work.
- Custom iterators implement `Iterator` by defining `Item` and `next`.

## Review Questions

1. What makes a closure different from a regular function?
2. What does the `move` keyword change about a closure?
3. How do `Fn`, `FnMut`, and `FnOnce` differ?
4. What does an iterator's `next` method return when it has no next item?
5. How do `iter()`, `iter_mut()`, and `into_iter()` differ?
6. What is the difference between an iterator adapter and a consumer?
7. Why does an iterator chain containing `map` not necessarily perform work
   immediately?
8. Why might a call to `collect()` need an explicit destination type?
9. What is the minimum required method for implementing `Iterator`?

## Answer Key

1. A closure is an anonymous function value that can capture values from the
   scope where it is defined.
2. It makes the closure capture used values by value. If a captured value is
   a reference, the reference itself is moved.
3. `Fn` permits immutable access to captures, `FnMut` permits mutable access,
   and `FnOnce` may consume captures when called.
4. It returns `None`; while items remain, it returns `Some(item)`.
5. `iter()` yields shared references, `iter_mut()` yields mutable references,
   and `into_iter()` yields owned values by consuming the collection.
6. An adapter transforms an iterator into another iterator; a consumer drives
   iteration to produce a final result or effect.
7. Adapters are lazy and defer processing until a consumer requests items.
8. Several collection types can be built from the same iterator, so the
   destination type can be needed to resolve which collection is intended.
9. `next`, along with the associated `Item` type.

## Sources

- [The Rust Programming Language: Closures](https://doc.rust-lang.org/book/ch13-01-closures.html)
- [The Rust Programming Language: Processing a Series of Items with Iterators](https://doc.rust-lang.org/book/ch13-02-iterators.html)
- [The Rust Reference: Closure Expressions](https://doc.rust-lang.org/reference/expressions/closure-expr.html)
- [The Rust Standard Library: `Iterator`](https://doc.rust-lang.org/std/iter/trait.Iterator.html)
- [The Rust Standard Library: `std::iter`](https://doc.rust-lang.org/std/iter/)
