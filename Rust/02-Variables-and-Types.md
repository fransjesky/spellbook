# Variables, Types, and Values

Programs work with values: numbers, text, true-or-false states, and many other kinds of information. A Rust program gives those values names, combines them into larger structures, and uses operations appropriate to their types.

This chapter introduces Rust's bindings and mutability, constants, shadowing, type inference, scalar and compound types, basic text representation, numeric operations, and explicit conversions. The goal is to understand what these features mean and when to use them. Ownership and borrowing affect how some values, especially `String`, are used; those rules are developed in Chapter 4.

## Bindings and Variables

In Rust, `let` introduces a **binding**: a name associated with a value. It is common to call the name a variable, but thinking of it as a binding helps explain why Rust distinguishes between changing a value and introducing a new binding with the same name.

```rust
fn main() {
    let learner = "Mira";
    let completed_lessons = 3;

    // Output: Mira has completed 3 lessons.
    println!("{learner} has completed {completed_lessons} lessons.");
}
```

The first `let` binds `learner` to a string slice, and the second binds `completed_lessons` to an integer. Rust checks that each use of a name is valid and that operations make sense for the value's type.

#### Immutability by default

A binding introduced with `let` is immutable unless it is explicitly declared with `mut`. After initialization, an immutable binding cannot be assigned a different value.

```rust
fn main() {
    let temperature = 21;
    // Output: 21 °C
    println!("{temperature} °C");
}
```

Trying to assign another value to `temperature` is rejected:

```rust
fn main() {
    let temperature = 21;
    temperature = 22; // error: cannot assign to an immutable binding
}
```

Immutability makes changes visible in the source. When a reader sees an immutable binding used later, they can know that the name itself is not reassigned in between. It does not mean that every value is deeply immutable in every possible way; types with interior mutability provide controlled exceptions that are covered in later material.

#### Mutable bindings

Use `mut` when the same binding needs to be assigned new values:

```rust
fn main() {
    let mut score = 10;
    score += 5;

    // Output: Score: 15
    println!("Score: {score}");
}
```

The binding remains the same, but its value changes from `10` to `15`. Mutability does not allow changing the binding's type. For example, a mutable `i32` binding cannot later be assigned a string.

Prefer immutable bindings when a value does not need reassignment. Add `mut` when mutation is part of the operation, rather than preemptively making every binding mutable.

#### Initialization before use

A binding must be initialized before the program reads its value. Rust can track initialization across control flow:

```rust
fn main() {
    let reading: i32;

    reading = 24;
    // Output: Reading: 24
    println!("Reading: {reading}");
}
```

This compiles because the assignment occurs before the read. A path through the program that could reach the read without assigning a value is rejected. Although Rust permits this pattern, initializing a binding where it is declared is often easier to read and maintain.

## Constants and Fixed Values

A constant gives a name to a value that is fixed as part of the program's compiled definition. Declare one with `const`, an explicit type, and a value the compiler can evaluate at compile time:

```rust
const SECONDS_PER_HOUR: u32 = 60 * 60;

fn main() {
    let work_hours = 8;
    let work_seconds = SECONDS_PER_HOUR * work_hours;

    // Output: Seconds in a workday: 28800
    println!("Seconds in a workday: {work_seconds}");
}
```

Constants do not have `mut`, and their type annotation is required. Their values must be constant expressions; a value computed from runtime input cannot be used to define a constant.

Constants and immutable `let` bindings both prevent reassignment, but they serve different purposes. A `let` binding is created when execution reaches its declaration and can be based on runtime values. A `const` is a named compile-time value that can be used wherever that constant is in scope. Rust may substitute a constant's value at its use sites, so a constant is not a storage location with one address in the way a static item is.

Use `const` for values that are genuinely fixed by the program, such as a conversion factor or a protocol limit. Use `let` for ordinary values computed while the program runs. Constant names conventionally use `SCREAMING_SNAKE_CASE`.

## Shadowing and Scope

**Shadowing** introduces a new binding with the same name as an earlier binding. It uses `let` again, so the new binding can be immutable even if the previous binding was mutable, and it can have a different type.

```rust
fn main() {
    let input = "  42  ";
    let input = input.trim();
    let input: i32 = input.parse().expect("input should be a whole number");

    // Output: Next number: 43
    println!("Next number: {}", input + 1);
}
```

Each declaration creates a new binding. In this example the name successively refers to a string slice with spaces, a trimmed string slice, and then a parsed integer. This can make a short transformation sequence easy to follow.

Shadowing differs from reassignment. Reassignment updates a mutable binding and must keep its type; shadowing declares a new binding and may use a different type.

```rust
fn main() {
    let mut count = 4;
    count = count + 1; // reassignment: still an integer binding

    let count = count.to_string(); // shadowing: a new String binding
    // Output: Count as text: 5
    println!("Count as text: {count}");
}
```

Braces create a **scope**. A binding declared inside a nested scope is available there, and its name stops being available when that scope ends. An inner binding may shadow an outer one temporarily:

```rust
fn main() {
    let label = "outside";

    {
        let label = "inside";
        // Output: Inner label: inside
        println!("Inner label: {label}");
    }

    // Output: Outer label: outside
    println!("Outer label: {label}");
}
```

Use shadowing when each stage is a clear transformation of the same conceptual value. If the values represent different concepts, distinct names can communicate the distinction better.

> **Analogy**
> Shadowing is like reusing a label for a new container after transforming what it holds. The name stays familiar, but the new binding is a distinct step and may contain a different type of value.

## Types and Type Inference

A **type** describes what kind of value an expression produces and which operations are valid for it. Rust is statically typed: the compiler knows the types used by a program and checks them before the program runs. For example, adding two integers is valid, but adding an integer directly to a string slice is not.

Rust often determines a type from the initial value and surrounding context. This is **type inference**:

```rust
fn main() {
    let retries = 3;       // inferred as i32 by default
    let ratio = 0.75;      // inferred as f64 by default
    let is_ready = false;  // inferred as bool

    // Output: 3, 0.75, false
    println!("{retries}, {ratio}, {is_ready}");
}
```

An explicit **type annotation** writes the type after the binding name and a colon:

```rust
let retries: u8 = 3;
let ratio: f32 = 0.75;
```

Annotations are useful when an API requires a particular type, a numeric literal could have several types, or the intended representation would otherwise be unclear. They are also required in places where the compiler cannot infer enough information, such as the target type of some parsing operations.

```rust
let port: u16 = "8080".parse().expect("port must be a number");
```

Inference does not make Rust dynamically typed. The compiler resolves the type during compilation, then checks later uses against it. A binding does not change type as the program runs.

## Scalar Types

Scalar types represent individual values. Rust's four main scalar categories are integers, floating-point numbers, Booleans, and characters.

#### Integer types

Integer types represent whole numbers. The signed types can represent negative and positive values; unsigned types represent zero and positive values.

| Signed  | Unsigned | Width                |
| ------- | -------- | -------------------- |
| `i8`    | `u8`     | 8 bits               |
| `i16`   | `u16`    | 16 bits              |
| `i32`   | `u32`    | 32 bits              |
| `i64`   | `u64`    | 64 bits              |
| `i128`  | `u128`   | 128 bits             |
| `isize` | `usize`  | Target pointer width |

For an `n`-bit signed integer, the range is from −2^(n−1) through 2^(n−1)−1. An unsigned integer ranges from 0 through 2^n−1. For example, `i8` ranges from −128 to 127, while `u8` ranges from 0 to 255.

`isize` and `usize` are sized according to the target architecture. `usize` is commonly used for collection lengths and indexes because standard-library APIs use it for those purposes. This does not mean every nonnegative quantity should be `usize`; choose a type that matches the data's meaning and required range.

Integer literals can use separators and prefixes to make values easier to read:

```rust
let decimal = 1_000_000;
let hexadecimal = 0xff;
let octal = 0o77;
let binary = 0b1111_0000;
let byte = b'A';
```

The default integer type for an unconstrained integer literal is `i32`. A suffix can select a type directly, as in `let mask = 0xff_u8;`, though an annotation is often clearer for a named binding.

#### Floating-point types

Rust provides `f32` and `f64`, which represent floating-point values using 32 and 64 bits. The default is `f64`.

```rust
fn main() {
    let room_temperature = 21.5; // f64
    let sensor_value: f32 = 0.125;

    // Output: 21.5, 0.125
    println!("{room_temperature}, {sensor_value}");
}
```

Floating-point values are approximations based on binary representation. Many decimal fractions, including `0.1`, cannot be represented exactly. As a result, arithmetic can produce a nearby value instead of the exact decimal result a person expects. Compare floating-point results with an appropriate tolerance when exact equality is not suitable.

For currency or other quantities that require exact decimal behavior, do not assume binary floating-point will preserve decimal fractions exactly. Depending on the problem, use integer units such as cents or a decimal arithmetic type designed for that purpose.

> **Watch out**
> A `char` is one Unicode scalar value, and a string length is measured in bytes. Neither measure necessarily matches the number of characters a person sees on screen.

#### Boolean values

The `bool` type has exactly two values: `true` and `false`. Boolean expressions are used for decisions and logical operations.

```rust
fn main() {
    let has_account = true;
    let is_verified = false;
    let can_continue = has_account && is_verified;

    // Output: Can continue: false
    println!("Can continue: {can_continue}");
}
```

Rust does not treat integers as Booleans. A condition must evaluate to a Boolean value; a value such as `1` cannot be used as shorthand for `true`.

#### Characters

The `char` type represents a Unicode scalar value and is written with single quotes:

```rust
let initial = 'R';
let crab = '🦀';
let newline = '\n';
```

A Rust `char` occupies four bytes, but it represents one Unicode scalar value, not necessarily one byte or one user-perceived character. For instance, a displayed symbol can consist of multiple scalar values combined together. Text processing often requires a more precise choice of whether to work with bytes, scalar values, or grapheme clusters.

## Compound Types

Compound types group multiple values. Rust's built-in compound types include tuples and arrays. Standard-library collections such as `Vec<T>` provide growable collections and are introduced in the chapter on collections.

#### Tuples

A tuple groups a fixed number of values, which may have different types. Its type records the type of each position:

```rust
fn main() {
    let location: (&str, i32, i32) = ("library", 4, 12);

    // Output: library: row 4, seat 12
    println!("{}: row {}, seat {}", location.0, location.1, location.2);
}
```

Tuple positions are numbered from zero and can be accessed with a dot followed by the index. A tuple with no values is written `()` and is called the **unit type**. It is used where an expression has no meaningful value to return.

Tuples can also be destructured into separate bindings:

```rust
let (place, row, seat) = ("library", 4, 12);
```

Use tuples for a small, fixed grouping whose meaning is clear from context. When fields need descriptive names or the group represents a domain concept, a struct is usually easier to read; structs are covered later.

#### Arrays

An array contains a fixed number of values, all of the same type. Its length is part of its type:

```rust
fn main() {
    let scores: [u8; 4] = [82, 91, 76, 88];
    let first_score = scores[0];

    // Output: First score: 82; total entries: 4
    println!("First score: {first_score}; total entries: {}", scores.len());
}
```

Here, `[u8; 4]` means an array of four `u8` values. Indexing starts at zero. Accessing an index outside the array's valid range causes a runtime panic; use iteration or validate an index when it may come from external input.

The repeat syntax creates an array filled with copies of one value:

```rust
let blank_pages = [0; 5];
```

This creates five zeroes. Arrays have a fixed length; if a collection needs to grow or shrink, use a vector (`Vec<T>`) instead.

## Text: `String`, `&str`, and UTF-8

Rust distinguishes a string slice, commonly written `&str`, from the owned, growable `String` type. Both contain valid UTF-8 text, but they differ in how the text is stored and managed.

A string literal such as `"hello"` has type `&'static str`, commonly shortened in examples to `&str`. A string slice is a view of text stored elsewhere. `String` owns its text and can grow when it is mutable:

```rust
fn main() {
    let greeting: &str = "Hello";
    let mut message = String::from(greeting);
    message.push_str(", Rust!");

    // Output: Hello, Rust!
    println!("{message}");
}
```

The `&` in `&str` indicates a reference. The details of how references relate to ownership are explained in Chapter 4. For now, recognize that APIs often accept `&str` when they only need to read text, while a `String` is useful when code needs to own or build text.

Rust strings are UTF-8 encoded. The `.len()` method returns the number of bytes, not the number of Unicode scalar values or visible characters. Rust does not allow direct numeric indexing into a string because an arbitrary byte offset may fall inside a multi-byte character.

```rust
fn main() {
    let text = "नमस्ते";

    // Output: Bytes: 18
    println!("Bytes: {}", text.len());
    // Output: Unicode scalar values: 6
    println!("Unicode scalar values: {}", text.chars().count());
}
```

Those counts differ. Even `chars().count()` does not always equal the number of characters a person sees, because one visible grapheme can consist of multiple Unicode scalar values. Choose the unit that matches the task: bytes for byte-oriented protocols, `char` values for scalar-level processing, or a Unicode-aware grapheme library for user-perceived characters.

## Numeric Operations and Conversions

Rust provides the usual arithmetic operators for numeric types:

| Operator | Meaning        |
| -------- | -------------- |
| `+`      | Addition       |
| `-`      | Subtraction    |
| `*`      | Multiplication |
| `/`      | Division       |
| `%`      | Remainder      |

When both operands are integers, division discards the fractional part:

```rust
let quotient = 20 / 6; // 3
let remainder = 20 % 6; // 2
```

Rust does not silently convert between numeric types in ordinary arithmetic. Convert deliberately so that the intended representation is clear:

```rust
let count: i32 = 12;
let average_per_group = count as f64 / 5.0;
```

The `as` operator performs primitive casts. Integer-to-integer casts can discard high bits when the destination type is narrower, and signedness changes can produce surprising values. Floating-point-to-integer casts have their own defined rounding and saturation behavior. Avoid using `as` when losing or changing information would be a correctness problem.

For conversions that can fail because a value does not fit, use checked conversion APIs such as `u8::try_from(value)`. These return a `Result`, allowing the program to handle out-of-range input explicitly. Error handling and conversion traits are explained in later chapters.

Text parsing is also fallible. `parse` needs to know the target type and returns a `Result`:

```rust
fn main() {
    let input = "42";
    let number: i32 = input.parse().expect("input should contain an integer");

    // Output: Next number: 43
    println!("Next number: {}", number + 1);
}
```

`expect` is convenient in a small demonstration where failure should stop the example. Programs that handle user input should respond to a parse failure rather than assume the text is valid.

#### Integer overflow

An integer overflow occurs when an operation produces a value outside the type's range. Rust's behavior for ordinary overflowing arithmetic depends on overflow-check settings: the default development profile checks overflow and panics, while the default optimized release profile wraps. Project settings can change these checks, so application logic should not depend on the profile.

The standard integer types provide explicit operations for different needs:

```rust
let value: u8 = 255;

let checked = value.checked_add(1);       // None if it overflows
let wrapped = value.wrapping_add(1);      // wraps to 0
let saturated = value.saturating_add(1);  // stays at 255
let (result, overflowed) = value.overflowing_add(1);
```

Choose the behavior deliberately. A checked result is useful when overflow means the input or calculation is invalid; wrapping is useful only when arithmetic modulo the type's range is intended.

> **Tip**
> When a conversion or calculation can lose information, make that risk visible in the code. A checked operation communicates that the range matters; a cast alone does not express that validation.

## Naming and Practical Style

Rust conventions make names easier to scan across projects:

| Item                    | Convention             | Example           |
| ----------------------- | ---------------------- | ----------------- |
| Variables and functions | `snake_case`           | `account_balance` |
| Constants               | `SCREAMING_SNAKE_CASE` | `MAX_RETRIES`     |
| Types and traits        | `UpperCamelCase`       | `UserAccount`     |

`rustfmt`, included with the Rust toolchain, can format source code consistently. Clippy provides additional lints that can point out suspicious code and common improvements. These tools support consistent style, but they cannot determine whether a name accurately describes the program's intent.

Keep the following principles in mind as you write Rust:

- Prefer immutable bindings; use `mut` when reassignment is needed.
- Use constants for compile-time values that are fixed by the program.
- Use shadowing for clear transformations, not merely to avoid choosing meaningful names.
- Let the compiler infer obvious types, and annotate types where they resolve ambiguity or clarify intent.
- Select numeric types based on range and meaning, not habit alone.
- Handle fallible parsing and checked conversions explicitly when input may be invalid.
- Treat text as UTF-8 and choose byte, scalar-value, or grapheme processing based on the problem.

## Chapter Summary

- `let` creates a binding, which is immutable unless declared with `mut`.
- A binding must be initialized before it is read; Rust checks initialization across control flow.
- `const` names a compile-time value and requires an explicit type.
- Shadowing creates a new binding and can change its type; reassignment updates a mutable binding without changing its type.
- Rust is statically typed and uses type inference where the compiler has enough information.
- Scalar types include integers, floating-point numbers, Booleans, and Unicode scalar values represented by `char`.
- Tuples group a fixed set of possibly different types; arrays hold a fixed number of values of one type.
- `String` owns growable UTF-8 text, while `&str` is a string slice; string lengths count bytes.
- Numeric casts and parsing should be chosen with attention to range and failure behavior.
- Integer overflow behavior can depend on build settings; use explicit checked or wrapping operations when that distinction matters.

## Review Questions

1. What is the difference between a binding declared with `let` and one declared with `let mut`?
2. How does a constant differ from an immutable `let` binding?
3. What happens when a `let` declaration reuses a name that is already in scope? How is this different from reassignment?
4. What does it mean that Rust is statically typed, and what role does type inference play?
5. When would `usize` commonly be used, and why should it not be chosen automatically for every nonnegative number?
6. What are the key differences between a tuple and an array?
7. Why does `String::len()` report bytes, and why does Rust not support direct string indexing by an integer?
8. What risks can arise from using `as` to convert between numeric types?
9. What is the difference between checked and wrapping integer arithmetic?

## Answer Key

1. `let` creates an immutable binding by default. `let mut` permits assigning new values to that binding, while the value's type remains fixed.
2. An immutable `let` binding is created during execution and can depend on runtime values. A `const` must have an explicit type and a compile-time-evaluable value, and it can be used as a named constant throughout its scope.
3. Repeating `let` creates a new binding that shadows the earlier one; it can have a different type. Reassignment updates an existing mutable binding and must preserve its type.
4. The compiler determines and checks types before the program runs. Inference lets it determine many types from values and context without requiring an annotation at every binding.
5. `usize` is commonly used for collection indexes and lengths because those APIs use it. Other integer types may better express the domain or required range of a quantity.
6. A tuple has a fixed number of positions that can have different types. An array has a fixed length and all elements share one type.
7. Rust strings store UTF-8, where a character can occupy multiple bytes. A byte index might point inside a character, so direct indexing would be ambiguous or invalid; `.len()` therefore reports bytes.
8. A cast can discard information or produce a value with different signedness or range behavior. Use checked conversions when validity depends on the value fitting the destination type.
9. Checked arithmetic reports that overflow occurred, commonly through an optional result. Wrapping arithmetic deliberately computes modulo the integer type's range.

## Sources

- [The Rust Programming Language: Variables and Mutability](https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html)
- [The Rust Programming Language: Data Types](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [The Rust Programming Language: Storing UTF-8 Encoded Text with Strings](https://doc.rust-lang.org/book/ch08-02-strings.html)
- [The Rust Reference: Types](https://doc.rust-lang.org/reference/types.html)
- [The Rust Reference: Literal expressions](https://doc.rust-lang.org/reference/expressions/literal-expr.html)
- [The Rust Reference: Operator expressions](https://doc.rust-lang.org/reference/expressions/operator-expr.html)
- [The Rust Standard Library: `String`](https://doc.rust-lang.org/std/string/struct.String.html)
- [The Rust Standard Library: Primitive types](https://doc.rust-lang.org/std/#primitives)
- [The Rust Standard Library: `TryFrom`](https://doc.rust-lang.org/std/convert/trait.TryFrom.html)
- [Rust by Example: Casting](https://doc.rust-lang.org/rust-by-example/types/cast.html)
