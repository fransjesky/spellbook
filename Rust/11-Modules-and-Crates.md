# Modules and Crates

As a Rust program grows, keeping every type and function in one file makes it
harder to find related code and to distinguish a stable interface from
implementation details. Rust's module system lets a crate organize its items
into a tree, control which items other modules can access, and give names to
items through paths.

Cargo adds another layer of organization. A **package** is the unit Cargo
builds and distributes; it contains one or more **crates**, and each crate
has its own module tree. Understanding these terms makes it easier to split a
program into files, expose a library API, and manage dependencies.

## Packages, Crates, and Modules

These three terms describe different levels of organization:

| Term | Meaning |
| --- | --- |
| Package | A Cargo project described by a `Cargo.toml` manifest. It can contain a library crate and multiple binary crates. |
| Crate | A compilation unit that produces a library or executable. Its crate root starts the crate's module tree. |
| Module | A named part of a crate's module tree, used to group items and control their visibility. |

A typical package might have `src/lib.rs` as its library crate root and
`src/main.rs` as a binary crate root. These are two separate crates within the
same package. A package can also have several binaries under `src/bin/`.
Packages without `src/lib.rs` can still contain binary crates.

The crate root is the source file from which the compiler starts building a
crate. Cargo recognizes conventional roots such as `src/main.rs`, `src/lib.rs`,
and files in `src/bin/`. A crate can declare child modules in the root or in
other modules; each child becomes part of that crate's module tree.

## Declaring Modules

The `mod` keyword declares a module. Its items are nested beneath that module
in the module tree:

```rust
mod garden {
    mod vegetables {
        fn plant_seed() {}
    }
}
```

Here, `vegetables` is a child of `garden`, and `plant_seed` is inside
`vegetables`. Declaring a module creates a namespace and a privacy boundary;
it does not create a new crate.

As a project expands, a module can live in a separate file. Given this crate
root:

```rust
mod garden;

fn main() {}
```

Rust looks for the module's contents in `src/garden.rs` or
`src/garden/mod.rs`. The first layout is common in newer code. The module file
can declare nested modules in the same way, and those modules can also be
placed in their own files. File boundaries help organize code, but the module
tree and its visibility rules determine how names can be accessed.

## Paths and Names

A **path** names an item in the module tree. Paths use `::` to separate module
and item names. An absolute path begins at the current crate root with `crate`
or at an external crate's name. A relative path starts from the current module:

```rust
mod kitchen {
    pub mod serving {
        pub fn serve() {}
    }
}

fn prepare_meal() {
    crate::kitchen::serving::serve();
}
```

`crate` starts at this crate's root. The `super` keyword moves to the parent
module, and `self` refers to the current module. Relative paths can be useful
when neighboring modules collaborate, while `crate::` paths make the route
from the root explicit.

```rust
mod kitchen {
    fn clean() {}

    mod serving {
        fn finish_service() {
            super::clean();
        }
    }
}
```

In this example, `super::clean()` names `clean` in the parent `kitchen`
module. The call is valid because child modules can access private items in
their ancestors.

#### Bringing paths into scope with `use`

Repeated long paths can be shortened with `use`. Importing a module keeps the
module name visible at the call site; importing a function brings the
function name directly into scope:

```rust
mod kitchen {
    pub mod serving {
        pub fn serve() {}
    }
}

use crate::kitchen::serving;

fn prepare_meal() {
    serving::serve();
}
```

For functions, importing the containing module often makes the origin clearer
than importing the function by itself. Types and other items are commonly
imported directly when that reads naturally. `as` provides an alias when a
shorter or unambiguous local name is useful:

```rust
use std::fmt::Result as FormatResult;
```

Nested paths can group imports that share a prefix:

```rust
use std::{cmp::Ordering, io};
```

`use` affects name resolution in the scope where it appears. It does not
change the item's visibility to other modules. To expose an item through a
module's public API, use `pub use`, described below.

## Visibility and Privacy

Rust items are private by default. A private item can be used by its defining
module and descendant modules, but not by unrelated modules. Making an item
`pub` allows access from outside its defining module, provided every module
along the path is also accessible.

```rust
mod kitchen {
    pub mod serving {
        pub fn serve() {}
    }
}

fn prepare_meal() {
    crate::kitchen::serving::serve();
}
```

Both `kitchen` and `serving`, as well as `serve`, must be public for an
external crate to reach the function through that path. A `pub` item nested
inside a private module is not reachable through the hidden module path from
outside the crate.

Visibility can be limited to a useful boundary instead of making an item
public to every dependent crate:

| Visibility | Accessible from |
| --- | --- |
| `pub` | Any module that can reach the item through public ancestor modules |
| `pub(crate)` | Any module in the current crate |
| `pub(super)` | The parent module and its descendants |
| `pub(self)` | The current module and its descendants; this is the default |

The more general `pub(in path)` form limits access to the named ancestor
module. Restricted visibility is useful for internal APIs that need to cross
module boundaries without becoming part of a library's external interface.

#### Struct fields and enum variants

Making a struct public does not make its fields public. Fields are private by
default, so a library can expose operations while preserving control over its
internal representation:

```rust
pub struct Breakfast {
    pub main: String,
    seasonal_fruit: String,
}

impl Breakfast {
    pub fn summer(main: &str) -> Breakfast {
        Breakfast {
            main: main.to_owned(),
            seasonal_fruit: String::from("peaches"),
        }
    }
}
```

Code outside the defining module can read or set `main`, but it cannot access
`seasonal_fruit` directly. The public constructor ensures the private field
gets a valid value. A public tuple struct also needs each field marked `pub`
for external code to construct or access it. A unit-like public struct has no
fields to expose.

For a public enum, its variants are public by default. This means callers can
construct and match its variants, which is appropriate when the variants are
intended to be part of the public contract. Adding a variant later can affect
downstream exhaustive matches, so library APIs should consider whether
callers need a non-exhaustive enum before it is published.

#### Re-exporting an item

`pub use` re-exports an item under a path chosen by the API designer. This can
hide internal module layout and give callers a simpler, more stable path:

```rust
mod implementation {
    pub struct Client;
}

pub use implementation::Client;
```

External code can name `Client` through the crate root even though the
implementation module itself is private. Re-exports are useful for presenting
a focused public interface while keeping internal organization flexible.

## Files, Modules, and the Public API

File layout is a project organization choice; it does not automatically define
privacy. A function in `src/network.rs` is not public just because it is in a
separate file. Its module and the item's visibility determine who can use it.

For a library, `src/lib.rs` often declares top-level modules and re-exports
items that form the intended public API. The module tree can group related
functionality, while private helper modules keep implementation details
internal. Binary crates can use modules too, but external packages depend on
the library crate rather than importing a binary's `main.rs`.

Prefer visibility that matches the intended use. Every `pub` item in a library
can become a commitment to users: changing or removing it may break their
code. Keeping implementation details private gives a project room to refactor
without changing its public contract.

## Dependencies and External Crates

An external crate is a separately compiled library that a package can depend
on. Dependencies are declared in `Cargo.toml`; Cargo resolves and builds them,
and Rust code imports their public items by crate name. For example, a package
might declare a library dependency and then use its API:

```toml
[dependencies]
serde = "1"
```

```rust
use serde::Serialize;
```

The manifest requirement tells Cargo which package to resolve. The `use`
statement brings a name from that crate into scope; it does not install the
dependency on its own. Cargo's lockfile records resolved versions for
reproducible application builds, while library packages commonly omit a
committed lockfile so downstream users can resolve compatible versions.

## Chapter Summary

- A package is Cargo's project unit; it contains one or more crate targets.
- A crate is a compilation unit with a crate root and a module tree.
- Modules group code and define namespaces and privacy boundaries.
- Paths use `crate`, `super`, and `self` to name items; `use` shortens paths
  within a scope.
- Items are private by default. Public access also requires accessible
  ancestor modules, and struct fields have their own visibility.
- `pub use` re-exports items to form convenient public paths.
- Dependencies belong in `Cargo.toml`; Rust imports their names with `use`.

## Review Questions

1. How do a Cargo package, a crate, and a module differ?
2. What is a crate root, and what role does it play?
3. How do `crate::`, `super::`, and `self::` differ in paths?
4. What does `use` do, and how is that different from `pub use`?
5. Why might a `pub` function still be inaccessible from an external crate?
6. If a struct is public, are all its fields public automatically?
7. What is one reason to use `pub(crate)` instead of `pub`?
8. Where are external dependencies declared, and how does Rust code refer to
   their public items?

## Answer Key

1. A package is a Cargo project; a crate is a compilation unit within it; a
   module is a namespace and organization unit inside a crate.
2. It is the source file from which the compiler starts building a crate and
   it forms the root of that crate's module tree.
3. `crate::` starts from the current crate root, `super::` refers to the
   parent module, and `self::` refers to the current module.
4. `use` brings a path into scope locally. `pub use` also makes the imported
   path available through the current module's public interface.
5. One of its ancestor modules may be private, blocking the external path to
   the function.
6. No. Struct fields are private by default and need their own `pub` modifier
   to be accessible externally.
7. It allows access across modules inside the crate without exposing an item
   as part of the external API.
8. Dependencies are declared in `Cargo.toml`; code imports their public names
   through the dependency crate's name.

## Sources

- [The Rust Programming Language: Packages and Crates](https://doc.rust-lang.org/book/ch07-01-packages-and-crates.html)
- [The Rust Programming Language: Defining Modules](https://doc.rust-lang.org/book/ch07-02-defining-modules-to-control-scope-and-privacy.html)
- [The Rust Programming Language: Paths for Referring to an Item in the Module Tree](https://doc.rust-lang.org/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html)
- [The Rust Programming Language: Bringing Paths into Scope with `use`](https://doc.rust-lang.org/book/ch07-04-bringing-paths-into-scope-with-the-use-keyword.html)
- [The Rust Programming Language: Separating Modules into Different Files](https://doc.rust-lang.org/book/ch07-05-separating-modules-into-different-files.html)
- [The Rust Reference: Visibility and Privacy](https://doc.rust-lang.org/reference/visibility-and-privacy.html)
- [The Cargo Book: Cargo Targets](https://doc.rust-lang.org/cargo/reference/cargo-targets.html)
