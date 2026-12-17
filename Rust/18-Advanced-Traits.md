# Advanced Traits

Traits let Rust types share behavior through a common interface. Beyond
defining required methods, traits support associated types, default generic
parameters, method disambiguation, supertrait requirements, and other tools
for designing flexible APIs. These features help a library express the
relationship between types and behavior more precisely.

This chapter builds on generic bounds and trait objects from earlier lessons.
It focuses on cases where the basic form of a trait is not enough: a trait
needs to choose a related type, two methods share a name, an implementation
needs to wrap a foreign type, or one capability depends on another.

## Associated Types

An associated type is a type selected by an implementation of a trait. It
connects a type to another type that is part of the trait's behavior. The
`Iterator` trait uses an associated type named `Item` to specify the kind of
value produced by an iterator:

```rust
struct Counter {
    current: u8,
}

impl Iterator for Counter {
    type Item = u8;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current < 3 {
            self.current += 1;
            Some(self.current)
        } else {
            None
        }
    }
}

let values: Vec<u8> = Counter { current: 0 }.collect();
assert_eq!(values, vec![1, 2, 3]);
```

The implementation chooses `u8` as `Item`; methods can refer to it as
`Self::Item`. For a given concrete type and trait implementation, that
associated type has one chosen definition.

#### Associated types and generic parameters

Traits can also take generic type parameters. The choice between a generic
parameter and an associated type depends on how many implementations should
be possible for a type and trait combination:

```rust
trait Convert<Input> {
    type Output;

    fn convert(input: Input) -> Self::Output;
}
```

The generic `Input` is part of the trait's identity, so a type may be able to
implement `Convert` for different input types. `Output` is selected by each
implementation. In contrast, an associated type is often a good fit when
each implementation has one natural related type, as with `Iterator::Item`.

This distinction can make function signatures clearer. A bound such as
`T: Iterator<Item = u8>` constrains the iterator's associated type without
introducing another generic parameter for the yielded value.

## Default Generic Type Parameters

A trait can give a generic type parameter a default. Implementations and
callers can use that default or specify a different type when needed. The
standard library's `Add` trait uses a default right-hand-side type parameter:

```rust
use std::ops::Add;

#[derive(Debug, PartialEq)]
struct Millimeters(u32);

struct Meters(u32);

impl Add<Meters> for Millimeters {
    type Output = Millimeters;

    fn add(self, rhs: Meters) -> Self::Output {
        Millimeters(self.0 + rhs.0 * 1_000)
    }
}

let total = Millimeters(500) + Meters(2);
assert_eq!(total, Millimeters(2_500));
```

`Add` is conceptually declared with `Rhs = Self`, so common implementations
can add two values of the same type without specifying the right-hand type.
This implementation chooses `Meters` as the right-hand type and `Millimeters`
as the output. Operator overloading is available only through the
corresponding standard traits; Rust does not allow defining arbitrary new
operators.

Default type parameters are useful when an API has a common case but still
needs controlled flexibility. They can also help evolve a trait by adding
new type parameters without requiring every existing use to write them
explicitly.

## Fully Qualified Syntax

If a type has multiple methods with the same name, Rust may need a fully
qualified path to know which one is intended. This is especially useful when
traits define methods that overlap with inherent methods or with other
traits:

```rust
trait Animal {
    fn baby_name() -> String;
}

struct Dog;

impl Dog {
    fn baby_name() -> String {
        String::from("puppy")
    }
}

impl Animal for Dog {
    fn baby_name() -> String {
        String::from("whelp")
    }
}

assert_eq!(Dog::baby_name(), "puppy");
assert_eq!(<Dog as Animal>::baby_name(), "whelp");
```

`Dog::baby_name()` selects the inherent method. The syntax
`<Dog as Animal>::baby_name()` specifies that the method comes from the
`Animal` implementation for `Dog`. The general form is
`<Type as Trait>::item`.

When methods take `self`, ordinary method-call syntax usually provides
enough context. Fully qualified syntax is still available when multiple
traits provide the same method name:

```rust
trait Pilot {
    fn fly(&self) -> &'static str;
}

trait Wizard {
    fn fly(&self) -> &'static str;
}

struct Person;

impl Pilot for Person {
    fn fly(&self) -> &'static str {
        "pilot"
    }
}

impl Wizard for Person {
    fn fly(&self) -> &'static str {
        "wizard"
    }
}

let person = Person;
assert_eq!(Pilot::fly(&person), "pilot");
assert_eq!(Wizard::fly(&person), "wizard");
```

The type and trait together identify the implementation, so Rust can resolve
the call without ambiguity.

## Supertraits

A **supertrait** is a trait that another trait requires its implementors to
also implement. This lets a trait's methods rely on capabilities supplied
by another trait:

```rust
use std::fmt;

trait OutlinePrint: fmt::Display {
    fn outline(&self) -> String {
        let text = self.to_string();
        let border = "*".repeat(text.len() + 4);
        format!("{border}\n* {text} *\n{border}")
    }
}

struct Label(String);

impl fmt::Display for Label {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str(&self.0)
    }
}

impl OutlinePrint for Label {}

let label = Label(String::from("Rust"));
assert_eq!(label.outline(), "********\n* Rust *\n********");
```

Because `OutlinePrint` has `fmt::Display` as a supertrait, every type that
implements `OutlinePrint` must also implement `Display`. The default method
can then call `to_string`, which is available through `Display`.

Supertraits express a requirement between capabilities; they do not create
inheritance of data or implementation state. A type explicitly implements
each required trait, and trait bounds allow generic code to use the
supertrait's behavior.

## The Newtype Pattern

The **newtype pattern** wraps an existing type in a one-field tuple struct
to create a distinct local type. Although the wrapper contains a value of
another type, it is not interchangeable with that inner type without
explicit conversion.

One use is implementing a foreign trait for a foreign type. Rust's orphan
rules prohibit directly implementing a trait defined in another crate for
a type also defined in another crate. A local wrapper makes the implementing
type local:

```rust
use std::fmt;

struct Tags(Vec<String>);

impl fmt::Display for Tags {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str(&self.0.join(", "))
    }
}

let tags = Tags(vec![
    String::from("rust"),
    String::from("systems"),
]);
assert_eq!(tags.to_string(), "rust, systems");
```

`Display` and `Vec<String>` are both foreign to this crate, so the direct
implementation is prohibited. `Tags` is local, so this implementation is
allowed. The wrapper can also provide domain-specific methods or validation.

A type alias does not create a new type and therefore does not provide this
benefit:

```rust
type TagList = Vec<String>;
```

`TagList` is another name for `Vec<String>`, so the orphan rule still treats
it as the foreign vector type. Newtypes add a distinct type boundary and can
also improve API clarity, while requiring explicit conversions or methods
to access the wrapped value.

## Trait Coherence and Orphan Rules

Rust aims to ensure that for a given type and trait, the applicable
implementation is predictable. The **orphan rule** is part of this
coherence system: an implementation is generally permitted when the trait
or at least one relevant type is defined in the current crate, subject to
additional restrictions around generic parameters and covered types.

This rule prevents unrelated dependencies from defining conflicting
implementations for the same pair of foreign trait and foreign type. If a
library needs to customize behavior for a foreign type, a local newtype is
one common approach. Avoid relying on simplified summaries of the orphan
rule for complex generic implementations; check the Reference for the exact
coherence requirements.

## Chapter Summary

- Associated types connect a trait implementation to one related type, such
  as the item yielded by an iterator.
- Generic trait parameters allow implementations to vary by parameter type;
  associated types are useful when an implementation selects one natural
  related type.
- Default generic type parameters provide a common default while allowing
  selected implementations to use another type.
- Fully qualified syntax such as `<Type as Trait>::item` disambiguates
  methods and associated items.
- Supertraits require implementors to provide another trait's behavior.
- The newtype pattern creates a distinct local type around an existing type
  and can enable local trait implementations and domain-specific APIs.
- Coherence and orphan rules prevent conflicting implementations across
  crates.

## Review Questions

1. What is an associated type, and what does `Iterator::Item` represent?
2. How does an associated type differ from a generic trait parameter?
3. What does the default right-hand-side type parameter of `Add` allow?
4. When is `<Type as Trait>::item` useful?
5. What requirement does a supertrait place on an implementor?
6. What problem can the newtype pattern solve for a foreign trait and type?
7. Why does a type alias not bypass the orphan rule?
8. What is the purpose of coherence rules?

## Answer Key

1. It is a type chosen by a trait implementation. `Iterator::Item` names the
   type of values that iterator yields.
2. A generic parameter is part of the trait's type-level identity and may
   allow multiple parameterized implementations; an associated type is
   selected by an implementation as a related type.
3. It lets same-type addition use `Self` as the default right-hand type,
   while allowing an implementation to choose a different right-hand type.
4. It selects a trait's associated item or method when names overlap or the
   trait implementation needs to be made explicit.
5. The implementing type must also implement the supertrait.
6. A wrapper defined locally becomes a local type, which can be used for an
   otherwise prohibited foreign-trait/foreign-type implementation.
7. A type alias is only another name for the original type; it does not
   create a new local type.
8. They ensure trait implementations do not conflict ambiguously across
   crates and that method behavior remains predictable.

## Sources

- [The Rust Programming Language: Advanced Traits](https://doc.rust-lang.org/book/ch19-03-advanced-traits.html)
- [The Rust Programming Language: Traits](https://doc.rust-lang.org/book/ch10-02-traits.html)
- [The Rust Reference: Traits](https://doc.rust-lang.org/reference/items/traits.html)
- [The Rust Reference: Associated Items](https://doc.rust-lang.org/reference/items/associated-items.html)
- [The Rust Reference: Implementations and Coherence](https://doc.rust-lang.org/reference/items/implementations.html)
