# Patterns and Matching

Patterns are Rust syntax for describing the shape or value a piece of data
must have. They can test literals, inspect enum variants, destructure structs
and tuples, bind parts of a value to names, and ignore parts that are not
needed. Patterns appear in `match` expressions, `let` bindings, loops, and
other control-flow constructs.

Pattern matching is more than a branching convenience. It connects Rust's
type system to program logic: an exhaustive `match` makes the programmer
account for every possible case, while destructuring can extract fields
without manually accessing each one.

## `match` Expressions

A `match` compares one value against a sequence of patterns. Rust evaluates
the arms in order and runs the first arm whose pattern matches. A `match` is
an expression, so every arm must produce a compatible value when the result
is used:

```rust
enum FileState {
    Missing,
    Available(u64),
    Failed(String),
}

let state = FileState::Available(128);
let description = match state {
    FileState::Missing => String::from("not found"),
    FileState::Available(bytes) => format!("{bytes} bytes available"),
    FileState::Failed(message) => format!("error: {message}"),
};

assert_eq!(description, "128 bytes available");
```

The patterns name each variant and bind its contained data. Rust requires a
`match` to be **exhaustive**: its arms must cover every value the matched
type can have. This requirement helps prevent a newly added enum variant or
unhandled case from being silently ignored.

#### Catch-all patterns

When a program intentionally handles a few cases specially and groups the
rest, it can use a catch-all pattern. An identifier binds the unmatched
value; `_` matches without binding it:

```rust
fn classify(value: u8) -> u8 {
    match value {
        0 => 0,
        other => other,
    }
}

assert_eq!(classify(7), 7);
```

The identifier pattern `other` matches any value not matched by the earlier
arms. If the value is not needed, `_` is clearer:

```rust
fn is_small(value: u8) -> bool {
    match value {
        0..=10 => true,
        _ => false,
    }
}

assert!(is_small(8));
assert!(!is_small(20));
```

Catch-all arms belong after the specific patterns they would otherwise
cover. A broad pattern placed too early can make later arms unreachable.
Avoid using `_` merely to silence exhaustiveness when each variant has
meaningful behavior: spelling out enum cases lets the compiler help when the
enum changes.

## Destructuring Values

Destructuring patterns inspect a value's structure and bind its parts. Tuple
patterns match tuple elements by position:

```rust
let coordinates = (12, 7, 3);
let (x, y, z) = coordinates;

assert_eq!((x, y, z), (12, 7, 3));
```

Struct patterns match named fields. The `..` rest pattern ignores fields
that are not listed:

```rust
struct User {
    name: String,
    active: bool,
    visits: u32,
}

let user = User {
    name: String::from("Ari"),
    active: true,
    visits: 4,
};

let User { name, active, .. } = user;
assert_eq!(name, "Ari");
assert!(active);
```

The shorthand `name` binds the field value to a new local named `name`. A
field can be bound under another name with `name: user_name`. When matching a
non-`Copy` value by value, destructuring may move its fields; borrow the
scrutinee when the original must remain usable.

Enum patterns can destructure data carried by variants:

```rust
enum Command {
    Move { x: i32, y: i32 },
    Write(String),
    Quit,
}

let command = Command::Move { x: 3, y: -2 };
let summary = match command {
    Command::Move { x, y } => format!("move by ({x}, {y})"),
    Command::Write(text) => format!("write {text}"),
    Command::Quit => String::from("quit"),
};

assert_eq!(summary, "move by (3, -2)");
```

Patterns can nest. For example, `Some((x, y))` can match an `Option` that
contains a tuple, and a struct pattern can contain patterns for enum fields.
This lets one `match` express checks on a value's full shape.

Array and slice patterns can inspect sequence shape and match selected
elements. A `..` rest pattern can stand for zero or more elements:

```rust
let readings = [18, 21, 24, 27];
let description = match readings.as_slice() {
    [first, second, ..] => format!("starts with {first} and {second}"),
    [] => String::from("no readings"),
    [_] => String::from("one reading"),
};

assert_eq!(description, "starts with 18 and 21");
```

The `..` pattern ignores the remaining elements; it does not bind them.
Sequence patterns can therefore distinguish lengths or prefixes without
indexing manually.

#### Borrowing while matching

Matching an owned non-`Copy` value can move data out of it. If code only
needs to inspect the value, match a reference instead. Rust's match
ergonomics bind names as references when a reference is matched by a
non-reference pattern:

```rust
let name = Some(String::from("Mina"));

if let Some(value) = &name {
    assert_eq!(value, "Mina");
}

assert!(name.is_some());
```

Here, `value` is a reference to the `String` inside `name`, so the string is
not moved out. Explicitly matching `&name` or matching by value can be useful
in other contexts; choose the form that makes ownership and borrowing clear.

#### Binding modes and mutability

An identifier in a pattern normally moves or copies the matched value into a
new binding, depending on its type. Writing `mut` makes that new binding
mutable; it does not make the original value mutable. When matching through
a reference, match ergonomics often make bindings references automatically,
as in the previous example. The older `ref` and `ref mut` modifiers can also
request reference bindings explicitly, but are less commonly needed in
modern code.

```rust
let pair = (String::from("left"), String::from("right"));
let (mut left, right) = pair;

left.push_str(" side");
assert_eq!(left, "left side");
assert_eq!(right, "right");
```

Here, destructuring moves both strings into new bindings, and `mut` permits
the `left` binding to be changed. The original tuple is no longer usable
because its non-`Copy` fields were moved out.

## Literal, Range, and Alternative Patterns

Patterns can match literal values such as numbers, characters, booleans, and
strings in certain contexts. Inclusive ranges match values between two
endpoints. Numeric and character ranges are commonly used for grouped cases:

```rust
fn grade(score: u8) -> &'static str {
    match score {
        90..=100 => "excellent",
        70..=89 => "passing",
        0..=69 => "needs work",
        _ => "invalid score",
    }
}

assert_eq!(grade(86), "passing");
```

Patterns can also combine alternatives with `|`. Each alternative must bind
the same variables with compatible types:

```rust
fn is_vowel(character: char) -> bool {
    matches!(character, 'a' | 'e' | 'i' | 'o' | 'u')
}

assert!(is_vowel('e'));
assert!(!is_vowel('x'));
```

The `matches!` macro returns `true` if a value matches a pattern and `false`
otherwise. It is useful for concise checks where a full `match` expression
would be unnecessary.

## Binding Names and Guards

An identifier in a pattern normally introduces a new binding; it does not
compare against an existing variable of the same name. For example,
`match value { expected => ... }` binds the matched value to a new variable
named `expected`. To compare against a constant, use its constant path; to
compare against a local value, use a match guard.

A **match guard** is an additional boolean condition written after `if` in
an arm. It can refine a pattern match with logic that patterns alone cannot
express:

```rust
let number = Some(12);
let category = match number {
    Some(value) if value % 2 == 0 => "even number",
    Some(_) => "odd number",
    None => "no number",
};

assert_eq!(category, "even number");
```

The guard does not make the match non-exhaustive. The `Some(_)` arm still
covers `Some` values for which the condition is false, and `None` covers the
remaining case. A guard may be evaluated after its pattern matches, so avoid
assuming it is checked for values that match earlier arms.

The `@` operator both checks part of a pattern and binds the matched value
to a name:

```rust
let code = 5;
let message = match code {
    value @ 1..=5 => format!("low code: {value}"),
    value @ 6..=10 => format!("high code: {value}"),
    _ => String::from("out of range"),
};

assert_eq!(message, "low code: 5");
```

This is useful when a branch needs both to test a value's shape or range and
to use the complete matched value.

## Patterns in `let` Bindings and Loops

Patterns are used by `let` to bind values. A plain identifier is an
irrefutable pattern: it matches every value of its type. Tuple and struct
patterns are also irrefutable when they account for all possible shapes of
the value:

```rust
let pair = ("north", 4);
let (direction, distance) = pair;

assert_eq!(direction, "north");
assert_eq!(distance, 4);
```

An **irrefutable** pattern cannot fail to match. A **refutable** pattern can
fail for some values, such as `Some(value)` when matching an `Option<T>`.
Plain `let` requires an irrefutable pattern because it has no branch for a
failed match.

#### `if let` and `while let`

Use `if let` when one pattern matters and other cases can be ignored or
handled in an `else` branch. It is a compact alternative to a `match` with
one interesting arm. Unlike `match`, `if let` does not require every
possible case to be handled, so add an `else` when the other cases need
deliberate behavior:

```rust
let result: Result<i32, &str> = Ok(42);
let mut parsed = None;

if let Ok(value) = result {
    parsed = Some(value);
}

assert_eq!(parsed, Some(42));
```

Use `while let` to repeat while a value continues matching a pattern, such
as consuming values from an iterator:

```rust
let mut values = vec![3, 6, 9].into_iter();
let mut total = 0;

while let Some(value) = values.next() {
    total += value;
}

assert_eq!(total, 18);
```

In this example, the loop ends when `next()` returns `None` and the pattern
no longer matches.

#### `let else`

`let else` handles a refutable pattern by binding the successful case and
requiring the `else` branch to diverge, such as by returning or continuing.
This keeps the main path less nested:

```rust
fn username_length(input: Option<String>) -> Option<usize> {
    let Some(username) = input else {
        return None;
    };

    Some(username.len())
}

assert_eq!(username_length(Some(String::from("rhea"))), Some(4));
assert_eq!(username_length(None), None);
```

After the `let else`, the pattern's bindings are available in the surrounding
scope. The `else` block must not fall through, because otherwise execution
could continue without those bindings having been created.

## Where Patterns Can Be Used

Patterns appear in several Rust constructs, but the pattern must be
appropriate for its position:

| Construct | Typical purpose |
| --- | --- |
| `match value { pattern => ... }` | Handle one or more possible cases exhaustively. |
| `let pattern = value;` | Destructure a value with an irrefutable pattern. |
| `fn f(pattern: Type)` or `|pattern| ...` | Destructure a parameter with an irrefutable pattern. |
| `if let pattern = value` | Handle a matching case without spelling out every alternative. |
| `let pattern = value else { ... };` | Handle a failed pattern and exit the current flow. |
| `while let pattern = value` | Repeat while successive values match. |
| `for pattern in iterator` | Destructure each yielded item. |
| `matches!(value, pattern)` | Test whether a value matches a pattern. |

Patterns can also appear in function parameters and closure parameters. For
example, `fn print_pair((left, right): (i32, i32))` destructures a tuple in
its parameter list. Function and closure parameters, `let` bindings, and
`for` loop patterns must be irrefutable because those constructs have no
failure branch. `if let`, `while let`, and `let else` can handle refutable
patterns. The key distinction is whether the position requires a pattern
that always matches or provides a way to handle failure.

## Chapter Summary

- Patterns describe values and structures; they can test, destructure, bind,
  and ignore parts of data.
- `match` evaluates arms in order and must cover every possible case.
- `_` ignores a matched value; an identifier pattern binds it to a name.
- Tuple, struct, and enum patterns destructure composite values, while `..`
  ignores unlisted fields or elements where supported, including array and
  slice elements.
- Matching an owned value can move data; matching a reference can inspect it
  without taking ownership.
- `mut` makes a newly bound variable mutable; match ergonomics can infer
  reference bindings when matching through references.
- `if let`, `while let`, and `let else` handle refutable patterns in
  different control-flow situations.
- Match guards add conditions, `@` both tests and binds, and `matches!`
  provides a concise boolean pattern check.
- Irrefutable patterns always match; refutable patterns may fail and are
  only allowed in constructs that handle failure.

## Review Questions

1. Why must a `match` expression be exhaustive?
2. How do `_` and an identifier catch-all pattern differ?
3. What does destructuring do with a tuple or struct pattern?
4. What ownership effect can matching an owned non-`Copy` value have?
5. What is the difference between a refutable and an irrefutable pattern?
6. When is `if let` often clearer than `match`?
7. What must the `else` branch of a `let else` statement do?
8. What does a match guard add to an arm?
9. What does `@` let a pattern do?
10. Why does `value` in a pattern usually bind a new name instead of
    comparing against an existing local variable?
11. What does `..` do in an array or slice pattern?
12. Does `if let` guarantee that every possible case is handled?

## Answer Key

1. Exhaustiveness ensures every possible value has a defined branch and
   helps expose missing cases when types change.
2. `_` matches without binding the value; an identifier matches and stores
   the value under that new binding.
3. It matches the value's structure and binds selected parts to names.
4. It may move non-`Copy` fields out of the value, making those fields
   unavailable through the original owner.
5. An irrefutable pattern always matches its input type; a refutable pattern
   can fail for some values.
6. When one pattern is important and other cases need no separate handling,
   or can be grouped into an `else` branch.
7. It must diverge, for example by returning, breaking, or continuing, so
   execution cannot proceed without the pattern's bindings.
8. It adds a boolean condition that must also be true for the arm to run.
9. It binds a name to the value while also checking that value against a
   nested pattern.
10. Identifier patterns introduce bindings. Use a constant path or match
    guard when comparison with another value is intended.
11. It matches zero or more remaining elements without binding them.
12. No. `if let` handles the listed pattern and leaves other cases unchecked
    unless an `else` branch is provided.

## Sources

- [The Rust Programming Language: Patterns and Matching](https://doc.rust-lang.org/book/ch18-00-patterns.html)
- [The Rust Programming Language: All the Places Patterns Can Be Used](https://doc.rust-lang.org/book/ch18-01-all-the-places-for-patterns.html)
- [The Rust Programming Language: Refutability](https://doc.rust-lang.org/book/ch19-02-refutability.html)
- [The Rust Programming Language: The `match` Control Flow Construct](https://doc.rust-lang.org/book/ch06-02-match.html)
- [The Rust Reference: Patterns](https://doc.rust-lang.org/reference/patterns.html)
