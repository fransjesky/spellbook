# Generics, Traits, and Lifetimes

Functions, structs, enums, and methods often share the same logic across
different types. Copying that logic for every type makes programs harder to
maintain. Rust provides **generics** to describe code in terms of types that
are chosen later, **traits** to express shared behavior, and **lifetimes** to
describe how references relate to one another.

These features support reusable abstractions while preserving static type
checking. The compiler checks generic code against its constraints and
produces code for the concrete types used by a program. Lifetime annotations
describe reference relationships; they do not extend the life of data. This
chapter introduces generic functions and types, trait-based bounds, and the
most common lifetime relationships.

## Generic Functions

A generic function uses a type parameter in place of a concrete type. Type
parameters are written in angle brackets after the function name. The
following function returns the first of two values and works for any type
that supports the required operation:

```rust
fn first<T>(left: T, _right: T) -> T {
    left
}

fn main() {
    let number = first(8, 13);
    let word = first("Rust", "systems");

    // Output: First number: 8
    println!("First number: {number}");
    // Output: First word: Rust
    println!("First word: {word}");
}
```

Both arguments have type `T`, so each call must provide two values of the same
type. The compiler infers `T` as `i32` for the first call and `&str` for the
second. The body does not need to know which concrete type is used, because it
only moves one value out and returns it.

This example is generic but not especially useful; `left` is returned without
examining either value. A function that compares values needs to state that
the type supports comparison. Traits provide that vocabulary later in this
chapter.

#### One type parameter or several

Each generic parameter can represent an independent type. Use the same
parameter when values must have the same type, and separate parameters when
they may differ:

```rust
fn pair<A, B>(first: A, second: B) -> (A, B) {
    (first, second)
}

fn main() {
    let result = pair("chapter", 9);

    // Output: chapter 9
    println!("{} {}", result.0, result.1);
}
```

Here `A` is inferred as `&str` and `B` as an integer type. Generic names are
conventionally short uppercase identifiers such as `T`, `U`, or `E`, but
descriptive names can help when a signature has several parameters.

## Generic Types

Structs and enums can also have type parameters. A generic type can store
values of different concrete types without duplicating its definition:

```rust
#[derive(Debug)]
struct Pair<T> {
    first: T,
    second: T,
}

fn main() {
    let scores = Pair {
        first: 84,
        second: 92,
    };

    // Output: Pair { first: 84, second: 92 }
    println!("{scores:?}");
}
```

Both fields use `T`, so they must have the same type. A pair containing values
of different types can declare two parameters, such as `struct Pair<A, B>`,
and use `A` for one field and `B` for the other. Standard-library types use
this idea: `Option<T>` contains either no value or one `T`, and `Result<T, E>`
contains a success value of type `T` or an error of type `E`.

#### Generic enums

An enum can use generic parameters in its variants. The familiar `Option<T>`
has this shape:

```rust
enum Maybe<T> {
    Empty,
    Value(T),
}

fn main() {
    let answer = Maybe::Value(42);

    match answer {
        Maybe::Empty => {
            // Output: No value
            println!("No value");
        }
        Maybe::Value(number) => {
            // Output: Value: 42
            println!("Value: {number}");
        }
    }
}
```

When a variant carries a `T`, the enum value uses that concrete type. The
compiler infers `T` from the constructed value or from its surrounding type
context.

#### Generic implementations

An `impl` block can define methods for every instance of a generic type. The
type parameter after `impl` is connected to the parameter in the type name:

```rust
struct Container<T> {
    value: T,
}

impl<T> Container<T> {
    fn value(&self) -> &T {
        &self.value
    }
}

fn main() {
    let item = Container { value: "notes" };

    // Output: Stored: notes
    println!("Stored: {}", item.value());
}
```

This method is available for `Container<T>` regardless of which type is used
for `T`. An implementation can also be restricted to a specific concrete
type, for example `impl Container<u32>`, or use a different parameter name
from the struct's declaration. Such specialized implementations are useful
when a method only makes sense for certain types.

#### Const generics

Generic parameters can represent compile-time constant values as well as
types. A const generic is useful when a type's behavior or shape depends on a
constant, such as an array's length:

```rust
fn total<const N: usize>(values: [u32; N]) -> u32 {
    values.iter().sum()
}

fn main() {
    let result = total([4, 6, 8]);

    // Output: Total: 18
    println!("Total: {result}");
}
```

`N` is a compile-time `usize` value, and the array type includes it in
`[u32; N]`. The same function can accept arrays of different lengths while
still knowing each array's length in its type. Const generics are different
from runtime values: `N` must be known when the type is formed.

## Traits: Shared Behavior

A **trait** defines behavior that a type can provide. It describes method
signatures and, optionally, default method bodies. Types implement traits to
declare that they support that behavior:

```rust
trait Summary {
    fn summary(&self) -> String;
}

struct Article {
    title: String,
    author: String,
}

impl Summary for Article {
    fn summary(&self) -> String {
        format!("{} by {}", self.title, self.author)
    }
}

fn main() {
    let article = Article {
        title: String::from("Safe Systems"),
        author: String::from("Rina"),
    };

    // Output: Safe Systems by Rina
    println!("{}", article.summary());
}
```

`Summary` is a contract describing a method. `Article` provides the method's
implementation. The trait does not require that different types use the same
internal representation; it requires only the specified behavior.

Traits resemble interfaces in some other languages, but Rust traits also
participate in generic constraints, operator behavior, and static dispatch.
The trait definition and each implementation are checked by the compiler.

#### Implementing a trait for a type

The syntax `impl TraitName for TypeName` provides a trait implementation. The
implementing type must supply all required methods unless the trait provides
default bodies. A trait can be implemented for a type you define, or for a
foreign type when the coherence rules permit it.

The **orphan rule** limits implementations that involve only traits and types
defined elsewhere. In general, either the trait or at least one type in the
implementation must be local to the crate. This prevents unrelated crates
from defining conflicting behavior for the same trait and type combination.

#### Default methods

A trait can define a method body that implementors inherit. An implementation
can use the default or provide its own version:

```rust
trait Greet {
    fn name(&self) -> &str;

    fn greeting(&self) -> String {
        format!("Hello, {}!", self.name())
    }
}

struct Member {
    name: String,
}

impl Greet for Member {
    fn name(&self) -> &str {
        &self.name
    }
}

fn main() {
    let member = Member {
        name: String::from("Ari"),
    };

    // Output: Hello, Ari!
    println!("{}", member.greeting());
}
```

The implementation must provide `name`, but it can use the default
`greeting`. A default method may call other required trait methods, letting a
trait offer useful shared behavior while leaving type-specific details to the
implementor.

#### Deriving common traits

For many simple types, the compiler can generate standard trait
implementations with `#[derive(...)]`. Common derived traits include `Debug`,
`Clone`, `Copy`, `PartialEq`, `Eq`, `PartialOrd`, `Ord`, and `Hash`, subject to
the requirements of the type's fields:

```rust
#[derive(Debug, PartialEq, Eq)]
struct Version {
    major: u8,
    minor: u8,
}

fn main() {
    let current = Version { major: 1, minor: 4 };
    let expected = Version { major: 1, minor: 4 };

    // Output: Versions match: true
    println!("Versions match: {}", current == expected);
}
```

Deriving is convenient when the standard behavior matches the meaning of the
type. For example, derived equality compares corresponding fields. A type
whose equality has domain-specific meaning may need a manual implementation
instead. Deriving `Copy` is appropriate only for small, copyable value types;
it is not available for types that own non-`Copy` fields such as `String`.

## Trait Bounds

A generic function can require that its type parameter implement a trait. The
requirement is called a **trait bound**. It tells the compiler which operations
the generic body may use:

```rust
fn larger<T: PartialOrd>(left: T, right: T) -> T {
    if left >= right {
        left
    } else {
        right
    }
}

fn main() {
    let result = larger(14, 9);

    // Output: Larger value: 14
    println!("Larger value: {result}");
}
```

The function can compare values because `T: PartialOrd` guarantees the
comparison operations. The function still cannot assume that every type has
arithmetic, formatting, or any other behavior not required by its bounds.

#### Multiple bounds

Use `+` to require more than one trait. A function that prints a value using
debug formatting can require `Debug`:

```rust
use std::fmt::Debug;

fn show_pair<T: Debug>(first: T, second: T) {
    // Output: Pair: ("blue", "green")
    println!("Pair: ({first:?}, {second:?})");
}

fn main() {
    show_pair("blue", "green");
}
```

Here the single bound is sufficient. A signature can use multiple bounds,
such as `T: PartialOrd + Debug`, when the implementation needs both
comparison and debug formatting.

#### The `where` clause

As bounds grow, a `where` clause can make a signature easier to read. It
expresses the same kind of constraints while separating them from the
parameter list:

```rust
use std::fmt::Display;

fn announce<T>(value: T)
where
    T: Display,
{
    // Output: Value: Rust
    println!("Value: {value}");
}

fn main() {
    announce("Rust");
}
```

`where` clauses become especially useful when a function has several
parameters or when bounds involve associated types. Prefer the form that
makes the constraints easiest to scan.

#### Conditional implementations and methods

Trait bounds can control when an implementation or method is available. For
example, formatting a generic value with `Display` requires that the value's
type support `Display`:

```rust
use std::fmt::Display;

struct Message<T> {
    value: T,
}

impl<T: Display> Message<T> {
    fn show(&self) -> String {
        format!("Message: {}", self.value)
    }
}

fn main() {
    let message = Message { value: 27 };

    // Output: Message: 27
    println!("{}", message.show());
}
```

`Message<T>` itself can hold any `T`, but its `show` method is available only
when `T: Display`. A separate `impl<T>` block could define methods that do
not require that bound.

#### `impl Trait` in function signatures

For a function argument that accepts any one type implementing a trait,
`impl Trait` is a compact alternative to a named generic parameter:

```rust
use std::fmt::Display;

fn print_label(value: impl Display) {
    // Output: Label: available
    println!("Label: {value}");
}

fn main() {
    print_label("available");
}
```

This is similar to writing `fn print_label<T: Display>(value: T)`. Named
generics are needed when the same type parameter appears in multiple places
or when the type relationship should be visible in the signature. Return
position `impl Trait` lets a function return one concrete type while hiding
its name behind a trait interface; it does not mean that each call can return
a different concrete type.

## Static and Dynamic Dispatch

Trait bounds on generic functions usually use **static dispatch**. The
compiler knows the concrete type at compile time and generates code that
calls that type's implementation. This can enable inlining and avoids a
runtime lookup, though it may produce separate machine code for multiple
concrete types.

A **trait object**, written with `dyn Trait`, enables dynamic dispatch. A
reference such as `&dyn Summary` can refer to values of different concrete
types that implement `Summary`; a method call uses a runtime vtable to select
the implementation. This can be useful for heterogeneous collections or
runtime-selected behavior, with some indirection and restrictions compared
with generics.

```rust
trait Label {
    fn label(&self) -> &str;
}

struct Button {
    text: String,
}

impl Label for Button {
    fn label(&self) -> &str {
        &self.text
    }
}

fn print_label(item: &dyn Label) {
    // Output: Label: Save
    println!("Label: {}", item.label());
}

fn main() {
    let button = Button {
        text: String::from("Save"),
    };
    print_label(&button);
}
```

`&dyn Label` is a fat pointer containing a data pointer and information used
for dynamic method dispatch. Not every trait can be used as a trait object:
the trait must meet the language's dyn-compatibility rules. Generics are a
good default when the concrete types are known statically; trait objects are
useful when runtime flexibility is part of the design.

## Lifetimes and References

Every reference is valid only while the data it points to remains valid. The
borrow checker normally infers these relationships, so most references do
not need explicit lifetime annotations. An annotation is needed when the
compiler cannot determine how references in a function's inputs relate to a
reference in its output, or when a type stores references.

Lifetime syntax uses an apostrophe followed by a name, such as `'a`. An
annotation does not make a value live longer. It describes a constraint that
the compiler checks to ensure references are not used after their data is
invalid.

#### Lifetimes in function signatures

Consider a function that returns the string slice with the greater UTF-8 byte
length. The returned reference must be valid for as long as the input it
refers to remains valid. The lifetime parameter `'a` expresses that
relationship:

```rust
fn longer<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() {
        left
    } else {
        right
    }
}

fn main() {
    let first = String::from("borrowed data");
    let second = String::from("Rust");
    let result = longer(&first, &second);

    // Output: Longer text: borrowed data
    println!("Longer text: {result}");
}
```

`str::len()` counts bytes, so this comparison does not necessarily select the
text with more Unicode scalar values or user-perceived characters. If both
slices have the same byte length, the function returns `left` because the
comparison uses `>=`.

The signature says that both references and the returned reference share a
relationship called `'a`. The actual lifetime used for a call is constrained
by the shorter-lived input reference. The function does not require the
inputs to live forever, and the annotation does not change their actual
lifetimes.

The returned value must not be used after either input's relevant borrow
ends. This prevents the function from returning a reference to data that has
already been dropped. If a function creates and owns a new value internally,
it should generally return that owned value rather than a reference to a
local variable.

#### Lifetime elision

Rust has deterministic **lifetime elision rules** for common signatures, so
explicit lifetime parameters are often unnecessary. For example, a function
with one reference input and a reference output has an unambiguous relationship:

```rust
fn first_word(text: &str) -> &str {
    text.split_whitespace().next().unwrap_or("")
}

fn main() {
    let text = String::from("borrow checker");

    // Output: First word: borrow
    println!("First word: {}", first_word(&text));
}
```

The output slice comes from the sole reference input, so the compiler can
infer the relationship. Elision is not a guess: when the rules cannot
determine a safe relationship, the compiler asks for annotations.

#### Lifetimes in structs

A struct that stores a reference must state a lifetime parameter to describe
how long the referenced data must remain valid:

```rust
struct Excerpt<'a> {
    text: &'a str,
}

fn main() {
    let source = String::from("Rust makes references explicit");
    let excerpt = Excerpt {
        text: &source,
    };

    // Output: Excerpt: Rust makes references explicit
    println!("Excerpt: {}", excerpt.text);
}
```

`Excerpt<'a>` cannot outlive the text it borrows. The compiler checks that
the `source` string remains alive for every use of `excerpt`. A lifetime
parameter does not mean the struct owns or manages the borrowed text; it
records the validity relationship in the type.

#### Multiple lifetimes

A function can have multiple lifetime parameters when its references have
distinct relationships. For example, a function might return a reference
derived from one argument while another argument is used only for a temporary
comparison. Give each relationship a name only when it improves or is
required for the signature; names are constraints, not descriptions of exact
runtime durations.

#### The `'static` lifetime

`'static` describes references that remain valid for the entire duration of
the program. String literals have this lifetime because their text is stored
in the program's binary:

```rust
let announcement: &'static str = "Rust is memory-safe";
```

The annotation is also seen in trait bounds such as `T: 'static`, which means
the type contains no non-`'static` borrowed data. It does not mean that a
value of type `T` is intentionally kept alive forever. Avoid adding `'static`
just to silence a borrow-checker error; first check whether an owned value,
shorter borrow, or different API better represents the intended relationship.

> **Watch out**
> Lifetime annotations describe how long references must remain valid in
> relation to other values. They do not extend a value's lifetime or make a
> dangling reference safe.

## Putting the Features Together

Generics, traits, and lifetimes can appear in the same function. A generic
parameter states which concrete types are accepted, a trait bound states
which behavior those types must provide, and a lifetime parameter connects
borrowed inputs and outputs:

```rust
use std::fmt::Display;

fn choose_and_format<'a, T>(left: &'a T, right: &'a T) -> String
where
    T: Display + PartialOrd,
{
    let chosen = if left >= right { left } else { right };
    format!("Chosen: {chosen}")
}

fn main() {
    let first = 11;
    let second = 17;
    let message = choose_and_format(&first, &second);

    // Output: Chosen: 17
    println!("{message}");
}
```

`T` is generic, `Display` and `PartialOrd` constrain the behavior required by
the body, and `'a` connects both borrowed arguments. The function returns an
owned `String`, so the result does not borrow from the inputs. These features
should express real relationships in a design; adding abstraction without a
reuse or modeling benefit can make a simple program harder to follow.

## Chapter Summary

- Generic parameters allow functions and types to work with multiple concrete
  types while retaining compile-time checks.
- Traits define shared behavior, and implementations provide that behavior
  for particular types.
- Trait bounds state which operations generic code requires.
- Static dispatch is used for generic calls; `dyn Trait` enables dynamic
  dispatch through trait objects.
- Lifetimes describe relationships that ensure references remain valid; they
  do not change how long data lives.
- Lifetime elision handles common reference signatures, while explicit
  annotations are needed when relationships are ambiguous or stored in types.
- Use `'static` only when the reference or type genuinely meets its
  program-wide validity requirement.

## Review Questions

1. What does a generic type parameter let a function or struct express?
2. Why does the function `fn first<T>(left: T, right: T) -> T` require both
   arguments to have the same type?
3. What does a trait define, and what does an implementation provide?
4. Why does a generic function need trait bounds before using a behavior such
   as comparison or formatting?
5. What is the difference between static dispatch and dynamic dispatch?
6. What does a lifetime annotation express, and what does it not do?
7. Why can a function not return a reference to a local `String` it created?
8. When is a lifetime parameter needed on a struct?
9. What does `T: 'static` indicate, and what does it not necessarily mean?

## Answer Key

1. It lets the item operate on a type chosen by the caller or use site, while
   the compiler still checks that the operations are valid for that type.
2. Both parameters use the same type parameter `T`, so one concrete type is
   substituted for both positions in a call.
3. A trait defines required or default behavior; an implementation supplies
   the behavior for a concrete type.
4. Without a bound, the compiler cannot assume that every possible type
   supports the operation. A bound states and checks that requirement.
5. Static dispatch selects a concrete implementation at compile time, usually
   through generics. Dynamic dispatch selects an implementation at runtime
   through a trait object.
6. It describes validity relationships among references. It does not extend
   the referenced data's lifetime or alter runtime storage.
7. The local string is dropped when the function returns, so a reference to
   it would outlive its data. The function should return owned data instead.
8. A struct needs a lifetime parameter when it stores references, so the
   compiler can ensure the struct does not outlive the referenced data.
9. It means the type contains no borrowed data with a shorter lifetime than
   `'static`. It does not by itself mean that a value is kept alive forever.

## Sources

- [The Rust Programming Language: Generic Types, Traits, and Lifetimes](https://doc.rust-lang.org/book/ch10-00-generics.html)
- [The Rust Programming Language: Generic Data Types](https://doc.rust-lang.org/book/ch10-01-syntax.html)
- [The Rust Programming Language: Traits](https://doc.rust-lang.org/book/ch10-02-traits.html)
- [The Rust Programming Language: Validating References with Lifetimes](https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html)
- [The Rust Reference: Generic Parameters](https://doc.rust-lang.org/reference/items/generics.html)
- [The Rust Reference: Trait and Lifetime Bounds](https://doc.rust-lang.org/reference/trait-bounds.html)
- [The Rust Reference: Trait Objects](https://doc.rust-lang.org/reference/types/trait-object.html)
- [The Rust Reference: Lifetime Elision](https://doc.rust-lang.org/reference/lifetime-elision.html)
