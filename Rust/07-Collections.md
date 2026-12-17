# Collections

Arrays and tuples store a fixed number of values as part of their type.
Programs also need groups of values whose size can change or whose members are
looked up by key. Rust's standard library provides **collections** for these
jobs. A collection owns its elements, manages the storage it needs, and offers
operations suited to a particular way of organizing data.

This chapter focuses on three widely used collections: vectors for ordered
sequences, strings for owned UTF-8 text, and hash maps for key-value
associations. Each collection is a library type rather than a built-in
language form, and its values follow Rust's ownership and borrowing rules.

## Vectors: Ordered, Growable Sequences

A `Vec<T>` stores zero or more values of one type in order. Unlike an array,
its length can change while the program runs. A vector owns its elements and
stores them in a contiguous region of memory, which makes indexed access
convenient:

```rust
fn main() {
    let mut temperatures = Vec::new();
    temperatures.push(18);
    temperatures.push(21);
    temperatures.push(19);

    // Output: Temperatures: [18, 21, 19]
    println!("Temperatures: {temperatures:?}");
}
```

`Vec::new` creates an empty vector. The calls to `push` add values to its end.
The compiler infers the element type as `i32` from the inserted integer
literals. When the type cannot be inferred from later use, write it explicitly,
as in `let values: Vec<u32> = Vec::new();`.

#### The `vec!` macro

For a vector with initial values, the `vec!` macro is concise:

```rust
fn main() {
    let primes = vec![2, 3, 5, 7];

    // Output: First prime: 2
    println!("First prime: {}", primes[0]);
}
```

The macro creates a `Vec` and its element type is inferred from the values.
Like array literals, all elements must have the same type. The vector can be
mutable if the program will later add, remove, or replace elements.

#### Reading elements safely

There are two common ways to access an element. Indexing with `[index]`
produces a reference to the element, but panics if the index is out of range.
The `get` method returns an `Option` instead, allowing the caller to handle an
invalid index as an ordinary possibility:

```rust
fn main() {
    let levels = vec!["low", "medium", "high"];
    show_level(&levels, 2);
    show_level(&levels, 4);
}

fn show_level(levels: &[&str], index: usize) {
    match levels.get(index) {
        Some(level) => {
            // Output when the index exists: Level: high (for index 2)
            println!("Level: {level}");
        }
        None => {
            // Output when the index is missing: No level at that position
            println!("No level at that position");
        }
    }
}
```

The first call uses index `2` and produces `Some("high")`; the second uses
index `4` and produces `None`. Both outcomes are exercised. Use indexing when
the program's logic guarantees the index is valid and a violation should stop
execution; use `get` when the index may be outside the vector and the program
should decide what to do.

> **Watch out**
> A vector index is not automatically checked against its length at compile
> time. Indexing an absent element panics at runtime. Use `get` when an index
> comes from input or another value that may be out of range.

#### Borrowing elements and changing a vector

Borrowing an element keeps ownership with the vector. While a reference into a
vector is in use, operations that could reallocate or otherwise invalidate
that reference cannot occur. The borrow checker catches conflicting access:

```rust
fn main() {
    let mut tasks = vec![String::from("read"), String::from("write")];
    let first_task = &tasks[0];

    // Output: First task: read
    println!("First task: {first_task}");

    tasks.push(String::from("review"));
}
```

This program is valid because the last use of `first_task` occurs before the
`push`. Adding an element may require the vector to move its storage, so a
reference into it must not remain in use across that operation. Rust's
non-lexical lifetimes let the borrow end after its final use, rather than only
at the end of the surrounding block.

If code needs to retain an element after removing it from the vector, use
`remove(index)` or `pop()` and handle the returned value. `pop()` returns an
`Option<T>` because the vector may be empty. These methods transfer ownership
of the removed element to the caller.

#### Iterating over a vector

A `for` loop can borrow each element in order. This is usually preferable to
indexing when the position itself is not needed:

```rust
fn main() {
    let measurements = vec![12, 15, 13];

    for value in &measurements {
        // Output for each element: Measurement: 12, then 15, then 13
        println!("Measurement: {value}");
    }
}
```

The loop uses `&measurements`, so each `value` is a shared reference and the
vector remains available afterward. Iterating over `&mut measurements` gives
mutable references when elements need in-place updates. Iterating over
`measurements` by value consumes the vector and moves its elements into the
loop, unless the element type is copied.

## Strings: Owned UTF-8 Text

Rust's `String` is an owned, growable string encoded as UTF-8. String literals
such as `"hello"` have the type `&str`: they are borrowed string slices. A
`String` can own dynamically created text, while `&str` lets code borrow a
portion of text without taking ownership.

```rust
fn main() {
    let language = String::from("Rust");
    let greeting = format!("Learning {language}");

    // Output: Learning Rust
    println!("{greeting}");
}
```

`String::from` allocates an owned string from a string slice. The `format!`
macro builds a new `String` using formatting syntax, without printing it. The
original `language` remains available because formatting borrows its argument
for this use.

#### Appending text

`push_str` appends a borrowed string slice and leaves that slice's owner
available. `push` appends one `char`:

```rust
fn main() {
    let mut title = String::from("Rust");
    title.push(' ');
    title.push_str("collections");

    // Output: Rust collections
    println!("{title}");
}
```

The receiver must be mutable because appending changes the string. The string
may need to allocate more capacity as it grows; its capacity-management details
are handled by the collection implementation.

The `+` operator can concatenate strings, but it has ownership behavior worth
understanding. For a `String + &str` expression, the left-hand string is
consumed, while the right-hand slice is borrowed:

```rust
fn main() {
    let first = String::from("systems");
    let second = String::from(" programming");
    let combined = first + &second;

    // Output: systems programming
    println!("{combined}");
    // Output: The second string remains available: 12
    println!("The second string remains available: {}", second.len());
}
```

After concatenation, `first` has moved and cannot be used, but `second` remains
available. For a sequence of interpolated values, `format!` often makes
ownership easier to follow because it produces a new string without consuming
the input strings.

#### String slices and borrowing

A string slice (`&str`) is a view into UTF-8 text. It can refer to a string
literal or to part of an owned `String`. Functions that only need to read text
often accept `&str`, allowing callers to pass either kind of text:

```rust
fn announce(message: &str) {
    // Output: Notice: Keep learning
    println!("Notice: {message}");
}

fn main() {
    let owned = String::from("Keep learning");
    announce(&owned);
    announce("Practice carefully");
}
```

The function borrows its argument and does not need to know whether the text
came from a `String` or a string literal. This is a useful interface pattern:
accept a borrowed `&str` when ownership of the text is not required.

#### UTF-8 and why strings are not indexed by character

Rust strings store UTF-8 bytes. A character that appears as one symbol may
occupy multiple bytes, and a user-perceived character may consist of multiple
Unicode scalar values. For this reason, `text[0]` is not supported: an arbitrary
byte offset might fall in the middle of a character, and “character at an
index” can mean different things depending on whether the caller means bytes,
Unicode scalar values, or grapheme clusters.

For byte-level processing, `as_bytes()` exposes the UTF-8 bytes. For Unicode
scalar values, use `.chars()`. For user-perceived grapheme clusters, the
standard library does not provide full grapheme segmentation; a Unicode-aware
crate is generally needed. The correct choice depends on whether code is
processing a protocol, language characters, or text as seen by a reader.

```rust
fn main() {
    let word = "café";

    // Output: UTF-8 bytes: 5
    println!("UTF-8 bytes: {}", word.len());
    // Output: Unicode scalar values: 4
    println!("Unicode scalar values: {}", word.chars().count());
}
```

In UTF-8, the `é` in this example occupies two bytes but is one Unicode scalar
value. Therefore the byte length and scalar-value count differ. Neither count
necessarily equals the number of grapheme clusters that a user perceives.

> **Info**
> A `String` is UTF-8 text, not an array of characters. Choose byte iteration,
> `.chars()`, or a grapheme-aware library according to the operation's meaning.

#### Iterating over text

Use `.chars()` to iterate over Unicode scalar values or `.bytes()` to iterate
over the UTF-8 encoding:

```rust
fn main() {
    let symbol = "λ";

    for scalar in symbol.chars() {
        // Output: Character: λ
        println!("Character: {scalar}");
    }
}
```

String slices also support methods such as `trim`, `split`, `contains`, and
`replace`. Many of these return borrowed slices or newly owned strings; consult
the method's type signature to see whether data is borrowed or allocated.

## Hash Maps: Key-Value Associations

A `HashMap<K, V>` stores values of type `V` associated with keys of type `K`.
It is useful when data should be retrieved by a key rather than by position.
Hash maps are part of the standard library and must be brought into scope:

```rust
use std::collections::HashMap;

fn main() {
    let mut cities = HashMap::new();
    cities.insert(String::from("Japan"), String::from("Tokyo"));
    cities.insert(String::from("Canada"), String::from("Ottawa"));

    // Output: Capital of Japan: Tokyo
    println!("Capital of Japan: {}", cities["Japan"]);
}
```

The compiler infers `String` as both the key and value type. A hash map has one
key type and one value type throughout; it does not store unrelated shapes in
the same map unless a common type, such as an enum, represents those shapes.

#### Ownership of keys and values

When an owned value is inserted, the map takes ownership of it. If the key or
value is a `Copy` type, it is copied instead. Borrowed values can also be used
as keys when their types meet the map's trait requirements, but their
references must remain valid for as long as the map needs them.

```rust
use std::collections::HashMap;

fn main() {
    let field = String::from("networking");
    let mut notes = HashMap::new();
    notes.insert(field, 12);

    // Output: Pages: 12
    println!("Pages: {}", notes["networking"]);
}
```

The `String` key moves into `notes`, so `field` cannot be used afterward. The
map now owns the key and keeps it with the associated value.

#### Looking up a value

`get` returns an `Option<&V>` because a key may not exist. It borrows the value
from the map, so the caller can read it without taking it out:

```rust
use std::collections::HashMap;

fn main() {
    let mut visits = HashMap::new();
    visits.insert(String::from("Mira"), 3);

    match visits.get("Mira") {
        Some(count) => {
            // Output when the key exists: Mira visited 3 times
            println!("Mira visited {count} times");
        }
        None => {
            // Output when the key is missing: No visits recorded
            println!("No visits recorded");
        }
    }
}
```

The string slice `"Mira"` can be used for lookup even though the map owns
`String` keys. The lookup borrows the matching value. When a key may be absent,
handling the returned `Option` makes that possibility explicit.

#### Inserting and replacing values

Inserting a value for an existing key replaces the old value. `insert` returns
an `Option` containing the previous value if there was one:

```rust
use std::collections::HashMap;

fn main() {
    let mut settings = HashMap::new();
    settings.insert("theme", "light");
    settings.insert("theme", "dark");

    // Output: Theme: dark
    println!("Theme: {}", settings["theme"]);
}
```

If replacement is not desired, the `entry` API can insert a default only when
the key is vacant. This is a common pattern for counters:

```rust
use std::collections::HashMap;

fn main() {
    let words = ["rust", "safe", "rust", "fast"];
    let mut counts = HashMap::new();

    for word in words {
        let count = counts.entry(word).or_insert(0);
        *count += 1;
    }

    // Output: Count for rust: 2
    println!("Count for rust: {}", counts["rust"]);
}
```

`entry(word)` provides access to the slot for that key. `or_insert(0)` returns
a mutable reference to the existing value or inserts zero and returns a
mutable reference to the new value. Dereferencing that reference with `*`
allows the count to be incremented.

#### Hashing and iteration

Hash map keys must implement the `Eq` and `Hash` traits. Standard types such as
integers and strings already do. A custom key type generally needs compatible
implementations of both traits. Keys should not change their equality or hash
behavior while stored in a map.

Hash maps do not promise an iteration order. The order may vary between maps
and program runs. If a stable order matters, sort the entries before displaying
them or choose an ordered collection such as `BTreeMap`.

## Choosing a Collection

Choose the collection based on how the program uses the data:

| Need | Common choice | Reason |
| --- | --- | --- |
| Fixed number of same-typed values | Array `[T; N]` | Length is part of the type |
| Growable ordered sequence | `Vec<T>` | Append, remove, and iterate by position |
| Owned UTF-8 text | `String` | Growable text with clear ownership |
| Borrowed text | `&str` | Read text without owning an allocation |
| Lookup by key | `HashMap<K, V>` | Associate keys with values |
| Sorted key-value data | `BTreeMap<K, V>` | Iteration follows key order |

Collections are not interchangeable conveniences. A vector preserves sequence
order; a hash map answers key-based lookups; a string represents UTF-8 text.
Using the structure that matches the operation can make both the code and its
costs easier to reason about.

> **Tip**
> Prefer iteration over manual indexing when you need to process every
> element. Use `get` or map lookup when absence is a valid possibility, and
> choose a collection whose behavior matches the way the data is used.

## Chapter Summary

- `Vec<T>` is an owned, growable sequence whose elements all have type `T`.
- Indexing can panic when an index is invalid; `get` represents absence with
`Option`.
- Borrowing collection elements follows the same ownership and reference rules
as other Rust values.
- `String` owns growable UTF-8 text; `&str` is a borrowed string slice.
- Rust strings are not indexed by character because UTF-8 uses variable-width
encoding and character boundaries have different meanings.
- `HashMap<K, V>` associates keys with values, takes ownership of inserted
owned data, and does not guarantee iteration order.
- The `entry` API is useful for inserting defaults and updating counters.

## Review Questions

1. How does a `Vec<T>` differ from an array?
2. When should `get` be preferred to vector indexing?
3. What ownership behavior occurs when an owned key is inserted into a hash
map?
4. What is the difference between `String` and `&str`?
5. Why does Rust not allow indexing a string with an integer?
6. What does `HashMap::get` return when a key might be missing?
7. What problem does the hash map `entry` API help solve?
8. Does a `HashMap` provide a stable iteration order?

## Answer Key

1. An array has a fixed length encoded in its type; a vector can grow or shrink
while the program runs.
2. Prefer `get` when the index may be out of range and the program should
handle that possibility instead of panicking.
3. The map takes ownership of an inserted owned key (and value), unless the
type is `Copy`, in which case it is copied.
4. `String` owns growable UTF-8 text; `&str` borrows a view of UTF-8 text.
5. A byte index may fall inside a multi-byte UTF-8 encoding, and “character”
can refer to bytes, Unicode scalar values, or grapheme clusters.
6. It returns an `Option` containing a borrowed value when present, or `None`
when absent.
7. It lets code insert a value only for a vacant key and update that value
through a mutable reference, which is useful for counters.
8. No. Hash maps do not guarantee a stable iteration order.

## Sources

- [The Rust Programming Language: Common Collections](https://doc.rust-lang.org/book/ch08-00-common-collections.html)
- [The Rust Programming Language: Storing Lists of Values with Vectors](https://doc.rust-lang.org/book/ch08-01-vectors.html)
- [The Rust Programming Language: Storing UTF-8 Encoded Text with Strings](https://doc.rust-lang.org/book/ch08-02-strings.html)
- [The Rust Programming Language: Storing Keys with Associated Values in Hash Maps](https://doc.rust-lang.org/book/ch08-03-hash-maps.html)
- [Rust Standard Library: `Vec<T>`](https://doc.rust-lang.org/std/vec/struct.Vec.html)
- [Rust Standard Library: `String`](https://doc.rust-lang.org/std/string/struct.String.html)
- [Rust Standard Library: `HashMap<K, V>`](https://doc.rust-lang.org/std/collections/struct.HashMap.html)
- [Rust Standard Library: `str`](https://doc.rust-lang.org/std/primitive.str.html)
- [The Rust Reference: String Literals](https://doc.rust-lang.org/reference/expressions/literal-expr.html#string-literal-expressions)
