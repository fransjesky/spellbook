# Enums and Pattern Matching

Structs describe values that contain several named pieces of data. Many concepts
also have a different shape: a request can be waiting, accepted, or rejected; a
message can contain text, a number, or no payload. Rust **enums** model a value
that is one of a defined set of alternatives. **Pattern matching** lets code
inspect which alternative it has and use any data carried by that alternative.

This chapter develops enums from simple variants to data-carrying variants,
then uses `match`, `Option<T>`, and `Result<T, E>` to represent and handle
alternatives safely. It builds on structs, functions, and control flow. More
advanced error propagation with `Result` belongs with the later error-handling
material.

## Defining Enums

An enum definition lists the variants that values of the type may have. Each
variant is a distinct case, and a value is written with the enum name followed
by `::` and the variant name:

```rust
#[derive(Debug)]
enum Transport {
    Tcp,
    Udp,
    Local,
}

fn main() {
    let protocol = Transport::Tcp;

    // Output: Selected protocol: Tcp
    println!("Selected protocol: {protocol:?}");
}
```

`Transport` is one type with three possible variants. `Transport::Tcp` and
`Transport::Udp` are not separate types; they are different values of the same
type. The compiler can therefore check that code handles the alternatives the
type allows.

The variants listed in an enum are fixed by its definition. This is useful when
the alternatives are known and should be checked consistently throughout a
program. A string such as `"tcp"` can contain arbitrary text and may contain a
typo; a `Transport` value can only be constructed from one of its declared
variants.

#### Unit-like variants

The variants in `Transport` carry no additional data. Such variants are often
called **unit-like** variants. They express which case applies when the case
itself is all the information the program needs.

#### Enums and structs model different relationships

A struct groups fields that describe one thing together. An enum lists
alternatives for one thing. A `FileMetadata` struct might have a name, size,
and timestamp at the same time. A `ConnectionState` enum might be either
`Connecting`, `Connected`, or `Closed` at any given moment.

Types can combine both forms. A variant can contain a struct, and a struct can
contain enum fields. This lets each type express one clear part of the domain
model.

## Variants with Data

Different cases can carry different data. Enum variants support tuple-like
payloads, named fields, or no payload at all:

```rust
#[derive(Debug)]
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(u8, u8, u8),
}

fn main() {
    let notice = Message::Write(String::from("Build finished"));

    // Output: Write("Build finished")
    println!("{notice:?}");
}
```

`Quit` has no payload, `Move` has named fields, `Write` contains one `String`,
and `ChangeColor` contains three color components. Each variant can have its
own shape while remaining part of the `Message` type.

This is different from defining a separate struct for each case and then
storing one of those in a loosely related container. The enum itself keeps the
set of allowed cases explicit, so a function receiving a `Message` knows all
the forms it may need to consider.

> **Analogy**
> Think of an enum as a parcel with a label chosen from a fixed set. The label
> identifies what kind of contents are inside, and each label can specify its
> own contents. A `Write` parcel contains text, while a `Quit` parcel contains
> nothing extra.

#### Constructing values

Use a variant's name to construct it. For tuple-like variants, pass the payload
in parentheses; for named-field variants, provide the fields in braces:

```rust
enum Event {
    Click { x: i32, y: i32 },
    KeyPress(char),
    Idle,
}

fn main() {
    let click = Event::Click { x: 18, y: 42 };
    let key = Event::KeyPress('q');
    let idle = Event::Idle;

    let _events = [click, key, idle];
}
```

All values in `_events` have the single type `Event`, even though the values
represent different cases. The payloads are owned by their enum values, so
ordinary ownership and borrowing rules apply to them.

#### Methods on enums

Enums can have methods just like structs. An `impl` block associates behavior
with the enum type:

```rust
enum Light {
    Red,
    Yellow,
    Green,
}

impl Light {
    fn permits_movement(&self) -> bool {
        matches!(self, Light::Green)
    }
}

fn main() {
    let signal = Light::Green;

    // Output: May proceed: true
    println!("May proceed: {}", signal.permits_movement());
}
```

Here `&self` borrows the value so the method can inspect it without consuming
the signal. `matches!` is a standard macro that checks whether a value matches a
pattern and returns a `bool`. For more involved behavior, a `match` expression
can make the cases and their results more explicit.

## Matching Enum Values

The `match` expression compares a value against patterns and evaluates the
first matching arm. An arm consists of a pattern, `=>`, and an expression. A
semicolon is not required after each arm's expression when the arm is written
as an expression:

```rust
enum Connection {
    Online,
    Offline,
    Retrying,
}

fn describe(connection: Connection) -> &'static str {
    match connection {
        Connection::Online => "ready",
        Connection::Offline => "unavailable",
        Connection::Retrying => "reconnecting",
    }
}

fn main() {
    let state = describe(Connection::Retrying);

    // Output: Connection: reconnecting
    println!("Connection: {state}");
}
```

Each pattern here names a variant. The expression selected by the matching arm
becomes the value of the whole `match`, so `describe` can return the selected
string directly.

#### Exhaustive matching

Rust requires a `match` to account for every possible value of the matched
type. If a new variant is added to `Connection`, the compiler points out
matches that need updating. This helps keep code aligned with the type's full
set of cases:

```rust
enum Permission {
    Read,
    Write,
    Admin,
}

fn can_edit(permission: Permission) -> bool {
    match permission {
        Permission::Read => false,
        Permission::Write => true,
        Permission::Admin => true,
    }
}
```

A wildcard pattern `_` can represent any cases that do not need separate
handling. It is useful when the remaining cases truly share the same behavior,
but it also means later additions may be silently included in that behavior.
When each case matters to the meaning of the code, naming every variant makes
changes easier to review.

> **Watch out**
> A wildcard can make a match stay compilable when a new enum variant is added.
> Use it when treating all remaining cases alike is intentional; otherwise,
> list the variants so the compiler can help find code that needs revision.

#### Matching and binding payloads

Patterns can bind the data inside a variant. The binding becomes available in
the corresponding arm:

```rust
enum Command {
    Store { key: String, value: String },
    Wait(u64),
    Stop,
}

fn describe(command: Command) -> String {
    match command {
        Command::Store { key, value } => format!("store {key} = {value}"),
        Command::Wait(milliseconds) => format!("wait {milliseconds} ms"),
        Command::Stop => String::from("stop"),
    }
}

fn main() {
    let command = Command::Wait(250);

    // Output: Command: wait 250 ms
    println!("Command: {}", describe(command));
}
```

In the `Store` arm, `key` and `value` are bound from the named fields. In the
`Wait` arm, `milliseconds` is bound from the tuple-like payload. Because the
function takes ownership of `command`, these payload values can be moved into
the formatted result. A function that needs to keep using the original value
can instead match on a reference, subject to the usual borrowing rules.

Patterns can also ignore data they do not need. For example,
`Command::Store { key, .. }` binds `key` and ignores the other named fields.
Patterns can be combined and nested, which is useful for larger models, but
simple explicit patterns are often easier to understand.

#### Matching multiple alternatives

Use `|` between patterns when several cases have the same behavior:

```rust
enum Direction {
    North,
    South,
    East,
    West,
}

fn is_vertical(direction: Direction) -> bool {
    match direction {
        Direction::North | Direction::South => true,
        Direction::East | Direction::West => false,
    }
}
```

Each side of a combined pattern must bind the same variables in compatible
ways. When cases need different data or behavior, give them separate arms.

## `Option<T>` and Optional Values

Some operations do not always have a value to return. Looking up a key may find
no entry; reading the first element of an empty collection cannot produce an
element. Rust represents this possibility with the standard-library enum
`Option<T>`:

```rust
enum Option<T> {
    None,
    Some(T),
}
```

`Some(value)` means a value is present, and `None` means it is absent. The
generic parameter `T` is the type held by `Some`, so `Option<i32>` may contain
an integer and `Option<String>` may contain a string. `Option<T>` makes
absence part of the type and requires code to address it explicitly.

#### Producing and matching an `Option`

The `first` method on a slice returns an `Option` because the slice may be
empty:

```rust
fn main() {
    let scores = [87, 91, 78];
    let first_score = scores.first();

    match first_score {
        Some(score) => {
            // Output when the slice is nonempty: First score: 87
            println!("First score: {score}");
        }
        None => {
            // Output when the slice is empty: No scores available
            println!("No scores available");
        }
    }
}
```

The type of `first_score` is `Option<&i32>`: `first` borrows an element rather
than taking it out of the array. The `Some` arm binds that reference as
`score`. The `None` arm handles the empty case. Both branches are visible at
the point where the optional value is used.

`None` does not contain a value whose type is `T`, so the compiler may need a
type annotation when there is not enough context to infer which `Option<T>` is
intended:

```rust
let missing_count: Option<u32> = None;
```

#### Using an optional value

`match` is appropriate when the two cases need distinct behavior or when the
contained value must be transformed. For a small action that only applies when
a value is present, `if let` focuses on that case:

```rust
fn main() {
    let nickname = Some("Mira");

    if let Some(name) = nickname {
        // Output when a nickname is present: Welcome, Mira
        println!("Welcome, {name}");
    }
}
```

`if let` does not require a branch for every possible pattern. If the absent
case also needs an action, add `else` or use `match`. `let ... else` is another
form for extracting a value while handling a pattern that would prevent the
rest of a scope from continuing; Chapter 3 introduced that control-flow form.

`Option` also provides methods for common transformations. `map` transforms a
present value and leaves `None` as `None`; `unwrap_or` supplies a fallback
value when it is absent:

```rust
fn main() {
    let input: Option<&str> = Some("Mira");
    let length = input.map(str::len).unwrap_or(0);

    // Output: Name length: 4
    println!("Name length: {length}");
}
```

Here, `map` transforms the borrowed string into its length when it is present;
`unwrap_or` supplies zero when it is absent. Methods such as `map`,
`and_then`, and `unwrap_or` are useful tools, but they do not remove the need
to decide what absence means for the application.

> **Tip**
> Use `Option<T>` when a value may be present or absent and absence is an
> expected outcome. Let the type communicate that callers must consider both
> possibilities.

#### Why Rust does not use null for ordinary optional values

In languages with a null reference, a value declared as an ordinary type may
still be absent, leaving code to discover that possibility at runtime. Rust's
`Option<T>` makes the possibility visible in the type. A function returning
`Option<User>` tells its caller that no `User` may be available; callers must
choose how to handle `Some(user)` and `None` before accessing the user as a
`User`.

This does not mean every absent value is an error. A search with no result can
be normal. The important design choice is to represent that possibility
clearly, then handle it at a point where the program has enough context to
choose the right behavior.

## `Result<T, E>` and Success or Failure

Some operations can fail for a reason that should be reported. Parsing text,
opening a file, or communicating with a service may succeed or produce an
error. Rust represents this outcome with `Result<T, E>`:

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

`Ok(value)` carries a successful result of type `T`; `Err(error)` carries an
error of type `E`. The two type parameters make both outcomes explicit in the
function's interface. Unlike `Option<T>`, `Result` can communicate why an
operation did not produce its ordinary value.

#### Handling a result with `match`

The `parse` method returns a `Result` because not every string represents a
valid integer:

```rust
fn main() {
    let input = "42";

    match input.parse::<u32>() {
        Ok(number) => {
            // Output for valid input: Parsed number: 42
            println!("Parsed number: {number}");
        }
        Err(_) => {
            // Output for invalid input: The input was not a valid number
            println!("The input was not a valid number");
        }
    }
}
```

The `::<u32>` syntax supplies the type to parse. For the input shown, the
`Ok` arm runs. If the input were invalid, the `Err` arm would run instead. This
branching makes the success and failure paths visible without pretending that
the operation always succeeds.

The example ignores the error details with `_` because its message is generic.
Real programs often inspect the error, display useful context, retry, or return
it to a caller. Choosing among those behaviors depends on what the operation
means in the larger application.

#### Choosing between `Option` and `Result`

Use `Option<T>` when the meaningful distinction is present versus absent. Use
`Result<T, E>` when an operation can succeed or fail and callers benefit from
knowing what went wrong. For example, asking for an optional configuration
setting may naturally return `Option<String>`; reading a required file may
return `Result<String, IoError>` because failure details matter.

An API should express the outcome its callers need to handle. Turning every
absence into an error can make ordinary cases awkward, while discarding useful
failure details in an `Option` can make recovery or diagnosis difficult.

#### Error propagation comes later

This chapter uses `match` to make `Result`'s two cases concrete. Rust also has
the `?` operator for propagating errors through functions that return a
compatible `Result`. Error propagation, choosing when to recover, and designing
error types deserve a fuller treatment and are covered in the later
error-handling chapter.

## Designing with Enums

Enums are most useful when they represent meaningful alternatives in the
problem domain. They can prevent invalid combinations of separate flags and
optional fields. For instance, a single `DeliveryStatus` enum can distinguish
`Queued`, `Sent`, and `Failed { reason: String }`, whereas separate booleans
such as `is_sent` and `has_failed` could both be true at once unless every
caller carefully avoids that combination.

#### Keep variants and payloads meaningful

Choose variant names that explain the case without requiring readers to infer
it from surrounding code. Give a payload a type that represents what it means:
a timestamp can use a time type, a user identifier can use a dedicated newtype,
and a failure case can carry an error description or structured error value.

When multiple variants carry the same group of fields, a named-field variant
may be clearer than a long positional tuple. If a payload has its own behavior
or is reused in several places, consider defining a struct for that payload and
storing it in the enum variant.

#### Use exhaustive matches intentionally

Exhaustive matching is valuable when every alternative needs a deliberate
decision. It also means adding a variant can require updates at several match
sites. That compiler feedback is useful: it reveals places where the new case
may change behavior.

Use `_` for genuinely uniform fallback behavior, such as grouping many
irrelevant values into one default. Avoid relying on it where a new case could
need a different response. Keep a match close to the decision it expresses so
its alternatives are easy to inspect.

#### Do not confuse matching with mutation

A `match` selects behavior based on the value it inspects. It does not change
the enum variant by itself. To represent a state transition, create or assign a
new enum value explicitly. This separation makes it easier to see both the
current state and the operation that changes it.

## Chapter Summary

- An enum defines one type with a fixed set of possible variants.
- Variants may have no payload, tuple-like payloads, or named fields.
- `match` checks alternatives, can bind their data, and must be exhaustive.
- `Option<T>` represents a value that may be present (`Some`) or absent
(`None`).
- `Result<T, E>` represents success (`Ok`) or failure (`Err`) with an error
value.
- Choose `Option` for meaningful absence and `Result` when callers need failure
information.
- Enums can make invalid combinations harder to express and state transitions
easier to reason about.

## Review Questions

1. How does an enum differ from a struct in the alternatives it models?
2. What kinds of payload can enum variants carry?
3. Why does Rust require a `match` expression to cover every possible case?
4. What does `Option<T>` communicate, and what do `Some` and `None` mean?
5. When would `Result<T, E>` be more suitable than `Option<T>`?
6. What tradeoff comes from using `_` as a catch-all match pattern?
7. Why might one enum be safer than several booleans for representing a state?

## Answer Key

1. A struct groups fields that are present together; an enum represents one of
several alternatives, each of which may carry different data.
2. A variant may have no payload, tuple-like positional data, or named fields.
3. Exhaustiveness ensures every value represented by the type has a defined
behavior and lets the compiler flag matches affected by new variants.
4. `Option<T>` represents possible presence. `Some(value)` contains a `T`,
while `None` represents absence.
5. Use `Result<T, E>` when an operation can fail and the caller should receive
information about the failure, represented by `E`.
6. `_` handles all remaining cases, but it can also conceal a newly added
variant that should receive a distinct behavior.
7. A single enum makes the allowed states explicit and prevents contradictory
combinations that independent booleans might permit.

## Sources

- [The Rust Programming Language: Enums and Pattern Matching](https://doc.rust-lang.org/book/ch06-00-enums.html)
- [The Rust Programming Language: Defining an Enum](https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html)
- [The Rust Programming Language: The `match` Control Flow Construct](https://doc.rust-lang.org/book/ch06-02-match.html)
- [The Rust Programming Language: Concise Control Flow with `if let`](https://doc.rust-lang.org/book/ch06-03-if-let.html)
- [The Rust Programming Language: Recoverable Errors with `Result`](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html)
- [Rust Standard Library: `Option<T>`](https://doc.rust-lang.org/std/option/enum.Option.html)
- [Rust Standard Library: `Result<T, E>`](https://doc.rust-lang.org/std/result/enum.Result.html)
- [The Rust Reference: Enumerations](https://doc.rust-lang.org/reference/items/enumerations.html)
- [The Rust Reference: Patterns](https://doc.rust-lang.org/reference/patterns.html)
