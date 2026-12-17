# Advanced Types, Functions, and Macros

Rust's type system and function syntax support more than ordinary structs,
enums, and function calls. Type aliases can make long types easier to read;
function pointers and closures provide different ways to pass behavior;
macros can generate code from patterns in Rust syntax.

This chapter brings together several advanced features that help when
designing libraries and working with abstractions. They are powerful tools,
but they should serve a clear need: a simple type, function, or method is
usually easier to understand than an abstraction that adds no useful meaning.

## Type Aliases

A type alias gives another name to an existing type. It can make a long type
or a domain-specific concept easier to read:

```rust
type UserId = u64;
type Result<T> = std::result::Result<T, std::io::Error>;

fn load_user(id: UserId) -> Result<String> {
    if id == 0 {
        return Err(std::io::Error::other("invalid user id"));
    }

    Ok(String::from("user record"))
}

assert!(load_user(1).is_ok());
```

`UserId` and `u64` are interchangeable to the compiler. Likewise,
`Result<T>` is a shorter spelling for the standard `Result<T, E>` with
`std::io::Error` as its error type. Type aliases do not create new types or
prevent values from being mixed; use a newtype struct when a distinct type
boundary is needed.

Aliases can be useful for complex callback types, nested generic types, and
common result types. Name them according to the meaning they add, rather
than using aliases only to obscure what a type is.

#### Newtypes create a distinct type

When two values share the same underlying representation but have different
meanings, a tuple struct can give one meaning its own type:

```rust
struct UserId(u64);

fn load_user(id: UserId) -> String {
    format!("user {}", id.0)
}

let id = UserId(42);
assert_eq!(load_user(id), "user 42");
```

Unlike an alias, `UserId` cannot be substituted with an arbitrary `u64`
without explicitly constructing or extracting the wrapper. This lets
function signatures prevent accidental mixing of values that happen to
share a primitive type. Newtypes can also hide the representation behind
private fields and a deliberate public API; see the chapter on advanced
traits for how they interact with trait implementations and coherence rules.

## The Never Type

The never type is written `!`. It represents computations that do not
produce a value because they never return normally. A function that always
panics or exits can use `!` as its return type:

```rust
fn stop_program() -> ! {
    panic!("the program cannot continue");
}
```

Expressions such as `return`, `break`, `continue`, and `panic!` do not
produce an ordinary value along the current path. Because a `!` value can
never exist, Rust can coerce it into the type expected by another
expression. This is why a diverging branch can fit into a `match` whose
other branches return a value:

```rust
fn parse_count(input: &str) -> u32 {
    match input.parse::<u32>() {
        Ok(count) => count,
        Err(_) => return 0,
    }
}

assert_eq!(parse_count("12"), 12);
assert_eq!(parse_count("not a number"), 0);
```

The error arm returns from the function rather than producing a `u32` for
the `match` expression. The never type is useful in APIs and control flow
where a path is guaranteed not to continue normally.

## Dynamically Sized Types

Most Rust types have a size known at compile time. Some types, called
**dynamically sized types** (DSTs), have a size that is only known at
runtime. The string slice type `str`, a slice such as `[u8]`, and trait
objects such as `dyn std::fmt::Display` are common DSTs.

Because the compiler cannot store an unsized value directly in an ordinary
local variable, DSTs are used behind pointers such as references, `Box`, or
other pointer types. These pointers carry the information needed to work
with the value, such as a slice length or trait-object vtable.

```rust
fn render<T: std::fmt::Display + ?Sized>(value: &T) -> String {
    value.to_string()
}

let text: &str = "borrowed text";
let number = 42;

assert_eq!(render(text), "borrowed text");
assert_eq!(render(&number), "42");
```

Generic type parameters are `Sized` by default. The `?Sized` bound relaxes
that requirement so `T` may be dynamically sized; the function accepts `&T`
because the reference itself has a known size. Code that works with `?Sized`
types generally uses them through pointers rather than by value.

## Function Pointers

A function pointer stores the address of a function with a particular
signature. Its type uses `fn`, followed by the parameter and return types.
Function pointers are useful when an API needs a named function as a value:

```rust
fn add_one(value: i32) -> i32 {
    value + 1
}

fn apply(operation: fn(i32) -> i32, value: i32) -> i32 {
    operation(value)
}

assert_eq!(apply(add_one, 5), 6);
```

A function pointer can refer to a function item or a non-capturing closure
with a compatible signature. It cannot store the environment of a closure
that captures variables. When an API should accept capturing closures, use
the `Fn`, `FnMut`, or `FnOnce` traits instead.

Function pointers implement the closure traits, so a function pointer can
be passed to a generic function that expects an `Fn`-like parameter. This
makes generic closure bounds more flexible than a parameter restricted to
`fn` when capturing behavior may be useful.

Named functions and enum variant constructors can often be used directly
where a function pointer or closure is expected. For example, `Some` is a
constructor function, so it can turn each item in an iterator into an
`Option` without writing a wrapper closure:

```rust
let values: Vec<Option<i32>> = (1..=3).map(Some).collect();
assert_eq!(values, vec![Some(1), Some(2), Some(3)]);
```

## Returning Closures

Each closure has its own compiler-generated type. A function that returns
one closure can use `impl Fn`, `impl FnMut`, or `impl FnOnce` to hide that
type while exposing its call behavior:

```rust
fn add_amount(amount: i32) -> impl Fn(i32) -> i32 {
    move |value| value + amount
}

let add_five = add_amount(5);
assert_eq!(add_five(7), 12);
```

The closure captures `amount`, so it cannot be represented by a plain
function pointer. The `move` keyword transfers the captured integer into
the closure. This function returns one concrete closure type, even though
the caller does not name that type.

Two different functions cannot generally return different closure types
under the same `impl Fn(...)` return signature: each `impl Trait` return
position represents one specific hidden type. If different closure types
must share one collection or return path, use a trait object such as
`Box<dyn Fn(i32) -> i32>`:

```rust
fn make_adder(amount: i32) -> Box<dyn Fn(i32) -> i32> {
    Box::new(move |value| value + amount)
}

let operations: Vec<Box<dyn Fn(i32) -> i32>> = vec![
    make_adder(1),
    make_adder(10),
];

let results: Vec<i32> = operations.iter().map(|operation| operation(5)).collect();
assert_eq!(results, vec![6, 15]);
```

Trait objects use dynamic dispatch and require indirection. Prefer `impl Fn`
when one concrete returned closure type is sufficient; use a boxed trait
object when runtime variation is required.

## Declarative Macros

Macros generate Rust syntax from other Rust syntax. A declarative macro,
defined with `macro_rules!`, matches input tokens against patterns and
expands the matching rule into code. The standard `vec!` macro is a familiar
example: it accepts a variable number of values and expands into code that
constructs a vector.

```rust
macro_rules! sum_values {
    ($($value:expr),* $(,)?) => {
        0 $(+ $value)*
    };
}

let total = sum_values!(2, 3, 5);
assert_eq!(total, 10);
```

In the matcher, `$value:expr` captures an expression, and the repetition
`$($value:expr),*` accepts zero or more comma-separated expressions. In the
expansion, `$(+ $value)*` repeats the addition for each captured expression.
The optional trailing comma `$(,)?` permits calls with or without a comma
after the final item.

The repetition operators express different cardinalities: `*` means zero
or more matches, `+` means one or more, and `?` means zero or one. A
declarative macro can also contain multiple matcher/transcriber rules; the
macro expander tries them in order and uses the first matching rule. The
fragment specifier matters: `expr` captures a Rust expression, while
specifiers such as `ident`, `ty`, and `item` capture other categories of
syntax.

Declarative macros have mixed-site hygiene. Some names introduced by a
macro are kept distinct from names at the call site, but paths referenced
by the expansion can depend on the caller's scope. Exported macros commonly
use the special `$crate` metavariable for paths back to their defining
crate, so they continue to work when invoked from another crate.

Macros can accept and generate syntax in ways ordinary functions cannot,
such as a variable number of arguments or items whose syntax is not yet a
value. They are expanded during compilation, not called at runtime like
functions. Because macros define or manipulate syntax, they can be harder to
read, debug, and document. Prefer a function when a function can express the
behavior clearly.

#### Procedural macros

Procedural macros operate on Rust token streams using Rust code. They are
defined in a crate with the `proc-macro` crate type and commonly generate
implementations or transform annotated items. The main forms are:

| Form | How it is invoked | Common purpose |
| --- | --- | --- |
| Derive macro | `#[derive(MyTrait)]` | Generate a trait implementation for a type. |
| Attribute macro | `#[my_attribute]` | Transform or inspect an annotated item. |
| Function-like procedural macro | `my_macro!(...)` | Parse custom input syntax and generate Rust items or expressions. |

Procedural macros are more flexible than `macro_rules!` macros, but also
require more infrastructure and can produce compiler errors that are harder
to understand. This chapter introduces their role; authoring a production
procedural macro requires deeper knowledge of token streams, diagnostics,
crate layout, and syntax handling.

## Choosing an Abstraction

Advanced types, function values, and macros solve different problems:

- Use a type alias when another name improves readability without changing
  type identity.
- Use a newtype when a distinct type, invariant, or trait implementation is
  required.
- Use `fn` when a function pointer is enough; use closure traits when
  behavior may capture an environment.
- Use `impl Trait` to hide one concrete implementation; use a trait object
  when different implementations need a shared runtime type.
- Use a declarative macro when the input or generated code is fundamentally
  syntactic; use a function for ordinary runtime behavior.

Abstractions have costs in complexity and sometimes runtime behavior. A
good API makes those costs worthwhile by expressing an invariant, removing
repetition, or making a caller's valid actions clearer.

## Chapter Summary

- Type aliases create alternate names but do not create distinct types.
- Newtypes create distinct type identities around existing representations,
  which can prevent accidental mixing and hide implementation details.
- The never type `!` represents expressions that do not return normally and
  can coerce into other types in control-flow expressions.
- Dynamically sized types such as `str`, `[T]`, and `dyn Trait` are used
  behind pointers; `?Sized` relaxes the default `Sized` bound.
- Function pointers (`fn`) store functions with a known signature but cannot
  store captured closure environments.
- `impl Fn` can return one hidden closure type; boxed trait objects can
  represent multiple closure types behind a common interface.
- Declarative macros match and expand syntax; procedural macros operate on
  token streams to generate or transform code.
- In `macro_rules!`, fragment specifiers describe captured syntax, repetition
  operators control how often it appears, and `$crate` helps exported macros
  refer to their defining crate.
- Choose the simplest abstraction that expresses the behavior and
  guarantees the API needs.

## Review Questions

1. Does a type alias create a new type?
2. What does the never type `!` represent?
3. Why must a dynamically sized type usually be used behind a pointer?
4. What does `?Sized` mean on a generic parameter?
5. What is the difference between a function pointer and a capturing closure?
6. Why can `impl Fn` return one kind of closure but not arbitrary distinct
   closure types from different branches?
7. What does `macro_rules!` do with matcher and transcriber patterns?
8. Name the three common forms of procedural macro.
9. When is a function generally preferable to a macro?
10. How does a newtype differ from a type alias?
11. What do `*`, `+`, and `?` mean in macro repetition?
12. Why might an exported declarative macro use `$crate`?

## Answer Key

1. No. It provides another name for the same underlying type.
2. It represents a computation that cannot produce a value because it does
   not return normally.
3. Its size is not known at compile time, while ordinary local storage needs
   a statically known size; pointers have a known size and carry metadata as
   needed.
4. It permits a type parameter that may be dynamically sized instead of
   requiring the default `Sized` bound.
5. A function pointer refers to a function with a fixed signature; a
   capturing closure also stores its captured environment.
6. Each closure expression has a distinct concrete type, and an opaque
   `impl Fn` return position hides one concrete type.
7. The matcher recognizes input syntax; the transcriber produces the Rust
   syntax that replaces a successful match.
8. Derive macros, attribute macros, and function-like procedural macros.
9. When the behavior is ordinary runtime logic that can be expressed with
   a normal function signature and does not need syntax generation.
10. A newtype is a distinct type that must be explicitly constructed or
    converted; an alias is only another name for the same type.
11. Zero or more, one or more, and zero or one repetitions, respectively.
12. It refers to the crate where the macro was defined, avoiding reliance on
    how the caller has imported or named that crate.

## Sources

- [The Rust Programming Language: Advanced Types](https://doc.rust-lang.org/book/ch20-03-advanced-types.html)
- [The Rust Programming Language: Advanced Functions and Closures](https://doc.rust-lang.org/book/ch20-04-advanced-functions-and-closures.html)
- [The Rust Programming Language: Macros](https://doc.rust-lang.org/book/ch20-05-macros.html)
- [The Rust Reference: Macro by Example](https://doc.rust-lang.org/reference/macros-by-example.html)
- [The Rust Reference: Procedural Macros](https://doc.rust-lang.org/reference/procedural-macros.html)
