# Object-Oriented Programming in Rust

Object-oriented programming (OOP) describes a family of approaches that
organize software around values that combine data with behavior. The term has
different meanings across languages and communities. Common ideas include
encapsulation, abstraction, and polymorphism; some languages also make class
inheritance central to OOP.

Rust supports many object-oriented design goals through structs, enums,
modules, and traits. It does not use class inheritance. Instead, Rust
encourages composition and shared behavior through traits, with either static
or dynamic dispatch depending on how a program needs to use its types.

## Encapsulation with Modules and Types

Encapsulation means exposing an interface while keeping implementation
details under the type's control. Rust uses modules and visibility rules to
decide which names callers can access. A public struct can still keep its
fields private and offer methods that preserve its invariants:

```rust
pub struct Temperature {
    celsius: f64,
}

impl Temperature {
    pub fn from_celsius(celsius: f64) -> Temperature {
        Temperature { celsius }
    }

    pub fn celsius(&self) -> f64 {
        self.celsius
    }

    pub fn fahrenheit(&self) -> f64 {
        self.celsius * 9.0 / 5.0 + 32.0
    }
}

let temperature = Temperature::from_celsius(20.0);
assert_eq!(temperature.fahrenheit(), 68.0);
```

Callers can use the public methods but cannot directly assign to the private
`celsius` field from outside its defining module. This lets the type's
implementation change while keeping its public behavior stable. Methods are
not special to OOP in Rust; they are functions associated with a type and
receive `self` explicitly as a value, shared reference, or mutable reference.

Modules provide another boundary: a public item inside a private module is
not automatically accessible to external crates. A library can choose which
modules and items form its public API, and can re-export selected names to
present a simpler interface.

## Abstraction with Traits

A trait describes behavior that different types can implement. It can
declare required methods and provide default method implementations. Traits
let callers depend on what a type can do, rather than on one particular
concrete type:

```rust
trait Describe {
    fn description(&self) -> String;
}

struct Book {
    title: String,
}

impl Describe for Book {
    fn description(&self) -> String {
        format!("Book: {}", self.title)
    }
}

let book = Book {
    title: String::from("The Rust Guide"),
};
assert_eq!(book.description(), "Book: The Rust Guide");
```

Trait implementations are separate from the struct definition. A type can
implement multiple traits, and a trait can be implemented for many types,
subject to Rust's coherence and orphan rules. A trait is similar to an
interface in some languages, but traits also work with generic bounds and
have language-specific rules for implementation and method resolution.

Traits do not provide data fields or class inheritance. If several types
need common data, a design can put that data in a shared struct and compose
it into each type. If they need common behavior, a trait can specify that
behavior.

## Polymorphism Through Trait Bounds

Polymorphism allows code to work with values of different concrete types
through a shared abstraction. One way to do this is with generics and trait
bounds. The compiler generates code for the concrete types used; this is
called **static dispatch**:

```rust
trait Describe {
    fn description(&self) -> String;
}

fn describe<T: Describe>(item: &T) -> String {
    item.description()
}
```

The function can accept any `T` that implements `Describe`. Static dispatch
allows the compiler to know the concrete type at compile time and often
inline method calls. It may produce separate machine code for different
concrete types, which can increase compiled code size.

## Trait Objects and Dynamic Dispatch

Sometimes a collection or API needs to hold different concrete types that
implement the same trait. A **trait object**, written with `dyn`, erases the
specific concrete type behind a pointer such as `&dyn Trait` or
`Box<dyn Trait>`. Method calls use dynamic dispatch: at runtime, Rust selects
the implementation associated with the value's concrete type.

```rust
trait Draw {
    fn draw(&self) -> String;
}

struct Button {
    label: String,
}

struct TextField {
    placeholder: String,
}

impl Draw for Button {
    fn draw(&self) -> String {
        format!("Button: {}", self.label)
    }
}

impl Draw for TextField {
    fn draw(&self) -> String {
        format!("Text field: {}", self.placeholder)
    }
}

let components: Vec<Box<dyn Draw>> = vec![
    Box::new(Button {
        label: String::from("Save"),
    }),
    Box::new(TextField {
        placeholder: String::from("Name"),
    }),
];

let rendered: Vec<String> = components.iter().map(|item| item.draw()).collect();
assert_eq!(rendered, vec!["Button: Save", "Text field: Name"]);
```

The vector can hold both `Button` and `TextField` because each is stored
behind a `Box<dyn Draw>`. The `Box` provides ownership and indirection; the
trait object provides a common interface and dynamic dispatch. Dynamic
dispatch adds an indirect method call and can limit inlining, while often
allowing a heterogeneous collection and avoiding separate generic code for
each concrete type.

Trait objects can only be made from **dyn-compatible** traits. The rules
allow methods that can be called without knowing the concrete type, while
some methods, such as those that use `Self` in unsupported positions or have
type parameters, are not available through a trait object. A trait can keep
such methods out of its object-facing interface with `where Self: Sized`.
When designing an API for `dyn Trait`, check the trait's dyn compatibility
requirements in the Reference.

### Static and dynamic dispatch together

Generics and trait objects are both useful ways to write polymorphic code.
Use generic bounds when the concrete type can be selected at compile time
and static dispatch is appropriate. Use trait objects when a value needs to
be chosen at runtime or different implementations need to share one
collection or interface.

| Approach | Typical form | Dispatch | Useful when |
| --- | --- | --- | --- |
| Generic bound | `fn use_it<T: Trait>(value: T)` | Static | The concrete type is known at compile time. |
| Trait object | `&dyn Trait`, `Box<dyn Trait>` | Dynamic | Concrete types vary at runtime behind one interface. |

Neither approach is universally better. Choose based on the API, type
requirements, and trade-offs in code size and runtime indirection.

## Composition Instead of Inheritance

Class inheritance can combine data and behavior from a parent class with
specialized behavior in child classes. Rust does not have this form of
inheritance. A struct cannot inherit fields or methods from another struct.

Rust uses **composition** to combine data: one struct stores another as a
field. Traits express behavior that multiple types can share, and generic
bounds or trait objects let code use that shared behavior. This keeps data
ownership explicit and avoids requiring a type hierarchy for code reuse.

```rust
struct Dimensions {
    width: u32,
    height: u32,
}

struct Window {
    title: String,
    dimensions: Dimensions,
}

impl Window {
    fn area(&self) -> u32 {
        self.dimensions.width * self.dimensions.height
    }
}

let window = Window {
    title: String::from("Settings"),
    dimensions: Dimensions {
        width: 800,
        height: 600,
    },
};
assert_eq!(window.area(), 480_000);
```

Here `Window` composes a `Dimensions` value rather than inheriting its fields.
The owning type can provide methods that delegate to its components or define
behavior specific to the combination.

Trait default methods can share behavior among implementors, but they do not
create a subtype relationship. A type adopts a trait by implementing it; it
does not automatically receive another type's state or inheritance chain.

## Modeling State Changes

Object-oriented designs sometimes represent an object's state with a
separate type that controls which operations are available. Rust can model
this with traits and trait objects, or with enums and pattern matching. The
best representation depends on the number of states, whether states need
different data, and whether invalid transitions should be prevented at
compile time.

For a small fixed set of states, an enum often makes transitions explicit:

```rust
enum DoorState {
    Locked,
    Unlocked,
}

struct Door {
    state: DoorState,
}

impl Door {
    fn unlock(&mut self) {
        self.state = DoorState::Unlocked;
    }

    fn lock(&mut self) {
        self.state = DoorState::Locked;
    }

    fn is_openable(&self) -> bool {
        matches!(self.state, DoorState::Unlocked)
    }
}

let mut door = Door {
    state: DoorState::Locked,
};
assert!(!door.is_openable());
door.unlock();
assert!(door.is_openable());
```

An enum makes the possible states visible in one place, and matching can
require code to account for each variant. A trait-object state pattern can
be helpful when each state has substantial distinct behavior or needs to be
extended independently, but it introduces indirection and may permit
transitions that are only valid at runtime. As with other design choices,
prefer the representation that makes the valid states and transitions
clearest.

## Chapter Summary

- Rust supports encapsulation through private fields, methods, module
  boundaries, and explicit public interfaces.
- Traits define shared behavior and let generic code work with different
  implementing types.
- Generic bounds use static dispatch; trait objects use dynamic dispatch and
  can store heterogeneous concrete types behind one interface.
- Trait objects require dyn-compatible traits and are used through pointers
  such as `&dyn Trait` or `Box<dyn Trait>`.
- Rust has no class inheritance; composition combines data, and traits share
  behavior without creating a type hierarchy.
- Enums and trait-object state patterns can both model state, with different
  trade-offs in extensibility, clarity, and compile-time guarantees.

## Review Questions

1. How can a Rust type keep its data private while exposing useful behavior?
2. What does a trait describe, and how does it support abstraction?
3. How do static dispatch and dynamic dispatch differ?
4. Why might a program use `Vec<Box<dyn Draw>>`?
5. What is one limitation of a trait object?
6. Does a trait provide a struct with inherited fields?
7. How does composition differ from class inheritance?
8. When might an enum be a clearer state representation than a trait-object
   state pattern?

## Answer Key

1. It can keep fields private and expose public methods that control access
   and preserve invariants.
2. A trait specifies behavior that types can implement, allowing callers to
   depend on capabilities rather than one concrete type.
3. Static dispatch selects implementations at compile time; dynamic dispatch
   selects the implementation at runtime through a trait object.
4. It can store different concrete types that implement `Draw` in one
   collection and call their shared interface.
5. Only dyn-compatible traits can be used as trait objects; some methods
   cannot be called without knowing the concrete type.
6. No. Traits define behavior, not inherited struct fields or class state.
7. Composition stores one value as a field of another; class inheritance
   derives a child type from a parent type.
8. An enum is often clearer when there is a small, fixed set of states and
   making those states explicit or exhaustively handled is valuable.

## Sources

- [The Rust Programming Language: Object-Oriented Programming Features](https://doc.rust-lang.org/book/ch17-00-oop.html)
- [The Rust Programming Language: Characteristics of Object-Oriented Languages](https://doc.rust-lang.org/book/ch17-01-what-is-oo.html)
- [The Rust Programming Language: Using Trait Objects to Abstract over Shared Behavior](https://doc.rust-lang.org/book/ch18-02-trait-objects.html)
- [The Rust Programming Language: Implementing an Object-Oriented Design Pattern](https://doc.rust-lang.org/book/ch17-03-oo-design-patterns.html)
- [The Rust Reference: Trait Objects](https://doc.rust-lang.org/reference/types/trait-object.html)
- [The Rust Reference: Dyn Compatibility](https://doc.rust-lang.org/reference/items/traits.html#dyn-compatibility)
