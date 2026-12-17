# Ownership and Borrowing

Every value in Rust has a clear owner: the part of the program responsible for that value. Ownership rules determine when values may be used, how they are passed between parts of a program, and when their resources are cleaned up. Borrowing lets code use a value without taking ownership of it.

These rules are a central part of Rust's memory-safety model. The compiler checks them while the program is being built, which helps prevent invalid memory access and data races in safe Rust. This chapter develops ownership, moves, copying, references, mutable access, slices, and the lifetime relationships that make references valid.

## Values, Scope, and Ownership

An owned value is associated with a binding. The binding's **scope** is the region of source code where that name is available. When an owner stops being used and goes out of scope, Rust cleans up the value and its resources.

```rust
fn main() {
    let message = String::from("hello");
    // Output: hello
    println!("{message}");
} // message goes out of scope here
```

`String` owns its text. When `message` leaves scope, Rust drops the `String`, releasing its allocated text. This automatic cleanup is deterministic: it happens when the owner is dropped, rather than at an unspecified future garbage-collection pause.

#### Scope and cleanup

A binding is available from its declaration to the end of its scope, subject to shadowing and moves. A nested scope can own a value temporarily:

```rust
fn main() {
    {
        let note = String::from("temporary");
        // Output: temporary
        println!("{note}");
    } // note is dropped when this scope ends

    // Output: The inner scope has ended
    println!("The inner scope has ended");
}
```

Rust runs a value's destructor when it is dropped. For types such as `String`, this cleanup releases resources owned by the value. Values can also be dropped explicitly with `drop(value)`, though ordinary code usually lets scope determine cleanup.

The exact physical placement of every value is an implementation detail. Stack and heap diagrams are useful models for understanding common types such as `String`, but they are not a promise about every value's layout or location.

#### Why ownership exists

Programs need to manage resources such as allocated memory, files, and network connections. If multiple parts of a program could independently decide to free the same resource, or if a reference could outlive its data, the program could behave incorrectly. Garbage-collected languages automate some memory cleanup at runtime; manually managed systems languages place more of that responsibility on the programmer.

Rust makes ownership part of the type system. Each value has one owner at a time, and the compiler checks how ownership is transferred and how references are used. This design aims to provide memory safety without requiring a tracing garbage collector for ordinary owned values. It does not prevent every logic error or automatically manage every external resource's semantics.

> **Analogy**
> Think of a library book with one current borrower recorded. The borrower is responsible for returning it. Another person may read the book while it remains available, but the library should not treat two people as independent owners who can both return and discard the same copy.

## Moving Values

When an owned, non-`Copy` value is assigned to another binding or passed to a function by value, ownership usually **moves**. The new binding becomes the owner, and the old binding can no longer be used.

```rust
fn main() {
    let first = String::from("Rust");
    let second = first;

    // Output: Rust
    // Output: none; the compiler rejects the program before it runs
    println!("{second}");
}
```

After `let second = first`, `second` owns the `String`. The old binding `first` is no longer valid. This prevents two bindings from both trying to clean up the same allocation.

```rust
fn main() {
    let first = String::from("Rust");
    let second = first;

    // Output: none; the compiler rejects this use after the move
    println!("{first}");
    // Output: none; the compiler rejects the program before it runs
    println!("{second}");
}
```

This example does not compile. The comment describes why the first `println!` cannot produce output; the compiler stops the program from being built.

#### Moves through function calls

Passing an owned value as an ordinary function argument moves it into the function. When the function returns, the value is dropped unless ownership is returned or transferred elsewhere.

```rust
fn display_and_drop(text: String) {
    // Output: Inside: hello
    println!("Inside: {text}");
}

fn main() {
    let message = String::from("hello");
    display_and_drop(message);
}
```

The call transfers ownership of `message` to the parameter `text`. After the call, the original binding cannot be used. The function owns the string while it runs and drops it when it returns.

When the caller needs to keep ownership, the function can return the value:

```rust
fn add_suffix(mut text: String) -> String {
    text.push_str("!");
    text
}

fn main() {
    let message = String::from("hello");
    let message = add_suffix(message);

    // Output: hello!
    println!("{message}");
}
```

Returning ownership is valid, but doing it repeatedly just to let functions inspect data can make APIs awkward. References provide a way to use a value without taking ownership.

## `Copy` and `Clone`

Not every assignment invalidates the old binding. Types that implement the `Copy` trait are copied by value in contexts where a move would otherwise occur. Simple scalar types such as integers and Booleans are `Copy`; tuples are `Copy` when all their elements are.

```rust
fn main() {
    let original = 12;
    let duplicate = original;

    // Output: original: 12, duplicate: 12
    println!("original: {original}, duplicate: {duplicate}");
}
```

Both integer bindings remain usable. `Copy` is appropriate for values that can be duplicated cheaply and have no cleanup behavior that would be invalidated by a bitwise copy. A type that implements `Drop` cannot also implement `Copy`.

For a type such as `String`, use `.clone()` to request a separate owned value with copied contents:

```rust
fn main() {
    let original = String::from("shared idea, separate text");
    let duplicate = original.clone();

    // Output: original: shared idea, separate text
    println!("original: {original}");
    // Output: duplicate: shared idea, separate text
    println!("duplicate: {duplicate}");
}
```

Cloning can allocate memory or perform other work, depending on the type. It is explicit so that a potentially meaningful copy is visible in the program. Prefer borrowing when a function only needs temporary access, and clone when an independent owned value is actually needed.

> **Watch out**
> `Copy` and `Clone` are different. `Copy` is an implicit, inexpensive duplication for eligible types; `clone()` is an explicit operation that may copy larger or more complex data.

## References and Borrowing

A **reference** gives access to a value owned elsewhere. Creating a reference is called **borrowing**. A reference does not take ownership, so the original owner remains responsible for cleanup.

Use `&` to create an immutable reference and `&T` to describe its type:

```rust
fn byte_count(text: &String) -> usize {
    text.len()
}

fn main() {
    let message = String::from("hello");
    let length = byte_count(&message);

    // Output: hello has 5 bytes
    println!("{message} has {length} bytes");
}
```

The call borrows `message`. `character_count` can read the string, but it does not own it. The caller can continue using `message` after the function returns. `String::len()` counts bytes; for this ASCII text, the byte count is also five.

#### Shared references

An immutable reference, written `&T`, permits reading through the reference but not changing the value through it. Multiple immutable references to the same value can be used at the same time:

```rust
fn main() {
    let book = String::from("Rust in Practice");
    let first_reader = &book;
    let second_reader = &book;

    // Output: Rust in Practice
    println!("{first_reader}");
    // Output: Rust in Practice
    println!("{second_reader}");
}
```

This allows several parts of a program to read a value without transferring ownership or making copies of its contents.

#### Mutable references

To change a borrowed value, use a mutable reference, written `&mut T`. The owner must be a mutable binding, and the function parameter must accept a mutable reference:

```rust
fn add_exclamation(text: &mut String) {
    text.push('!');
}

fn main() {
    let mut message = String::from("hello");
    add_exclamation(&mut message);

    // Output: hello!
    println!("{message}");
}
```

The function can modify the borrowed `String` without taking ownership of it. The caller still owns `message` after the function returns.

#### The borrowing rules

For a particular value, Rust enforces these core rules for safe references:

- At a time when references are being used, the value can have multiple shared references, or one mutable reference.
- A shared reference cannot be used to mutate its referent.
- References must not outlive the data they refer to.

These rules prevent conflicting access that could otherwise cause invalid behavior or a data race. They apply to overlapping borrows, not necessarily to every textual line in a lexical scope. The compiler tracks when a reference is last used, so a later mutable borrow can be allowed after earlier shared references are no longer used:

```rust
fn main() {
    let mut score = 10;
    let view = &score;

    // Output: Current score: 10
    println!("Current score: {view}");

    let editable = &mut score;
    *editable += 5;

    // Output: Updated score: 15
    println!("Updated score: {editable}");
}
```

The immutable borrow ends after its last use in the first `println!`, so the later mutable borrow does not overlap with it. The `*` operator follows the mutable reference to the value being changed.

> **Info**
> The borrowing rules are about which references can be used at the same time. They do not mean that a source file can contain only one `&mut` or that a reference always lasts until the closing brace.

#### Conflicting borrows are rejected

This example tries to use a shared reference after creating a mutable reference to the same value:

```rust
fn main() {
    let mut message = String::from("hello");
    let reader = &message;
    let writer = &mut message;

    // Output: none; the compiler rejects overlapping borrows
    println!("{reader} and {writer}");
}
```

The program is rejected because `reader` is used after `writer` is created. If the shared reference is no longer used before the mutable borrow begins, the borrows do not overlap and the code can be accepted. Likewise, two mutable references cannot be used simultaneously to access the same value.

#### References and function signatures

Functions should take the kind of access they need. If a function only reads a string, it should generally borrow it. If it must change the string, it can accept `&mut String`. If it needs to keep the value after the call, it should take ownership or return an owned value.

For read-only text, `&str` is usually more flexible than `&String` because it accepts string literals and string slices as well as borrowed `String` values:

```rust
fn first_word(text: &str) -> &str {
    match text.find(' ') {
        Some(space) => &text[..space],
        None => text,
    }
}

fn main() {
    let owned = String::from("learn Rust");
    let word = first_word(&owned);

    // Output: First word: learn
    println!("First word: {word}");
    // Output: Original text: learn Rust
    println!("Original text: {owned}");
}
```

The function returns a slice into the input text; it does not allocate a new `String`. The returned reference remains valid because it cannot outlive the borrowed input. The compiler can infer the lifetime relationship in this simple function signature; named lifetime annotations are introduced later in this chapter.

## Dangling References and Lifetimes

A reference is **dangling** if it points to data that no longer exists. Safe Rust prevents a reference from outliving its referent. A function cannot return a reference to a local value that will be dropped when the function returns.

```rust
fn invalid_reference<'a>() -> &'a String {
    let message = String::from("temporary");
    &message
}
```

This function does not compile: `message` is dropped at the end of the function, so the returned reference would have no valid value to refer to. Writing `'a` states a lifetime requirement but does not make the local value live longer. Return an owned `String` instead if the caller needs to keep the data:

```rust
fn make_message() -> String {
    String::from("owned by the caller")
}

fn main() {
    let message = make_message();
    // Output: owned by the caller
    println!("{message}");
}
```

#### What a lifetime describes

A **lifetime** describes the region of a program during which a reference is valid. Every reference has a lifetime, whether or not it is written explicitly. Rust infers most lifetimes from how values and references are used. Lifetime annotations describe relationships between references; they do not extend the life of a value or keep it allocated.

Most functions need no explicit lifetime syntax. An annotation becomes useful when a function returns a reference and the compiler needs the signature to state which input borrow the output is connected to:

```rust
fn longer<'a>(first: &'a str, second: &'a str) -> &'a str {
    if first.len() >= second.len() {
        first
    } else {
        second
    }
}

fn main() {
    let result = longer("Rust", "systems programming");
    // Output: Longer text: systems programming
    println!("Longer text: {result}");
}
```

The `'a` annotation says that the returned slice is valid for a region no longer than the shared lifetime of the input references. It does not require the two input strings to have identical origins or exact lifetimes; the compiler checks that the returned reference is valid wherever the result is used.

Lifetime syntax is introduced here to explain how returned references are constrained. More advanced lifetime parameters, structs that contain references, and lifetime elision rules belong in later material as those topics become necessary.

## Slices

A **slice** is a reference to a contiguous part of a sequence. A slice does not own the elements it refers to. String slices use `&str`; slices of other element types use `&[T]`.

#### String slices

A string slice refers to a portion of UTF-8 text. The range's start and end are byte offsets, and both must lie on valid UTF-8 character boundaries:

```rust
fn main() {
    let phrase = String::from("hello Rust");
    let greeting = &phrase[0..5];

    // Output: hello
    println!("{greeting}");
}
```

The range `0..5` includes bytes at positions 0 through 4. Rust's range syntax excludes the ending index. A slice such as `&phrase[..5]` starts at the beginning, while `&phrase[6..]` continues to the end. `&phrase[..]` borrows the whole string as a slice.

Because these are byte offsets, using a range that splits a multi-byte UTF-8 character can panic at runtime. Avoid assuming that a byte index corresponds to a visible character position. When a boundary may be uncertain, methods such as `str::get` return `None` instead of panicking for an invalid range:

```rust
fn main() {
    let phrase = "hello Rust";

    match phrase.get(0..5) {
        Some(greeting) => {
            // Output: hello
            println!("{greeting}");
        }
        None => {
            // Output if the range is invalid: Range is not valid text
            println!("Range is not valid text");
        }
    }
}
```

The result of `get` is an `Option<&str>`, which represents a slice that may or may not be available. Options and error handling are covered in a later chapter.

#### Array and collection slices

A slice can also borrow a contiguous sequence of array elements:

```rust
fn main() {
    let scores = [70, 80, 90, 100];
    let passing = &scores[1..3];

    // Output: [80, 90]
    println!("{passing:?}");
}
```

The type of `passing` is `&[i32]`: a reference to a slice of `i32` values. A slice can refer to arrays and other slice-compatible collections without taking ownership of the entire collection. This makes slices useful for functions that need to work with a portion of a sequence.

#### Borrowing a slice or a whole value

References to strings and slices work together through Rust's coercion rules. A function that accepts `&str` can be called with a string literal or a borrowed `String`; a function accepting `&[T]` can work with a borrowed array or vector.

```rust
fn report_length(text: &str) {
    // Output for each call below: Length in bytes: 4
    println!("Length in bytes: {}", text.len());
}

fn main() {
    let owned = String::from("Rust");
    report_length(&owned);
    report_length("safe");
}
```

The function does not need separate versions for `String` and string literals. Accepting a slice is often a flexible way to express that a function only needs to inspect part or all of some data.

## Putting the Rules Together

When deciding how a function should receive data, ask what it needs to do:

| Need | Typical parameter form | Effect |
| --- | --- | --- |
| Read a value temporarily | `&T` or a slice such as `&str` | Borrows without taking ownership |
| Modify a value temporarily | `&mut T` | Borrows with exclusive mutable access |
| Keep or consume the value | `T` | Takes ownership, unless `T: Copy` |
| Produce data for the caller to own | Return `T` | Transfers ownership to the caller |

These are common API patterns rather than rigid rules for every design. A function may need ownership for a specific reason, and shared interior-mutability types provide additional designs that are beyond this chapter. The important first step is to make the ownership and access required by an operation explicit.

> **Tip**
> When a function only needs to read data, start by considering a borrowed parameter such as `&str` or `&[T]`. This avoids unnecessary ownership transfers and often makes the function usable with more kinds of input.

## Chapter Summary

- Each owned value has one owner, and Rust drops the value when ownership ends.
- Assigning or passing a non-`Copy` value by value usually moves ownership and makes the old binding unusable.
- `Copy` duplicates eligible simple values implicitly; `clone()` explicitly creates a duplicate and may have a cost.
- References borrow values without taking ownership. Shared references allow reading; mutable references allow controlled modification.
- Safe code may use multiple shared references or one mutable reference to a value at a time when those borrows overlap.
- References must remain valid for every use. Lifetimes describe these validity relationships; annotations do not extend a value's lifetime.
- Slices borrow a contiguous portion of data. String slice offsets are bytes and must be UTF-8 character boundaries.
- Function signatures communicate whether code reads, modifies, takes ownership of, or returns a value.

## Review Questions

1. What happens to an owned `String` when its binding goes out of scope?
2. What does it mean when a `String` is moved to another binding?
3. Why can an integer remain usable after assignment to another binding while a `String` usually cannot?
4. How do `Copy` and `Clone` differ?
5. What is borrowing, and how does it differ from passing a value by ownership?
6. What is the difference between `&T` and `&mut T`?
7. State the basic borrowing rules for shared and mutable references.
8. Why does Rust reject a function that returns a reference to one of its local variables?
9. What does a lifetime annotation communicate, and what does it not do?
10. Why can a string slice range panic even when its numeric indexes are within the string's byte length?
11. What kinds of functions benefit from accepting `&str` rather than `&String`?

## Answer Key

1. Rust drops it when the binding's scope ends, running its cleanup behavior and releasing resources it owns.
2. Ownership transfers to the new binding. The previous binding is no longer valid for a non-`Copy` value.
3. Integers implement `Copy`, so assignment copies their value. `String` owns allocated text and is moved by default to avoid two owners cleaning up the same allocation.
4. `Copy` is an implicit, inexpensive duplication for types that qualify. `Clone` is an explicit operation that can perform more work, such as allocating and copying a string's contents.
5. Borrowing creates a reference to an owned value. The borrower can access it under the reference's rules, while the original owner remains responsible for it.
6. `&T` is a shared, read-only reference. `&mut T` grants mutable access under Rust's exclusive-borrow rules.
7. A value can have multiple shared references or one mutable reference while those borrows are active; references must be valid and shared references cannot be used to mutate their referent.
8. The local variable is dropped when the function returns, so the reference would point to data that no longer exists.
9. A lifetime annotation states a relationship that constrains how long references are valid relative to one another. It does not extend the storage duration of the referenced data.
10. String indexes are byte offsets. An in-range offset can still split a multi-byte UTF-8 character and therefore not be a valid string boundary.
11. Functions that only need to read text can accept `&str` to work with string literals, slices, and borrowed `String` values without taking ownership.

## Sources

- [The Rust Programming Language: What Is Ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)
- [The Rust Programming Language: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html)
- [The Rust Programming Language: The Slice Type](https://doc.rust-lang.org/book/ch04-03-slices.html)
- [The Rust Programming Language: Storing UTF-8 Encoded Text with Strings](https://doc.rust-lang.org/book/ch08-02-strings.html)
- [The Rust Reference: Destructors](https://doc.rust-lang.org/reference/destructors.html)
- [The Rust Reference: Lifetime elision](https://doc.rust-lang.org/reference/lifetime-elision.html)
- [The Rust Standard Library: `String`](https://doc.rust-lang.org/std/string/struct.String.html)
- [The Rust Standard Library: `str::get`](https://doc.rust-lang.org/std/primitive.str.html#method.get)
