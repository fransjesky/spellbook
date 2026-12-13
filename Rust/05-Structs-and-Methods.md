# Structs and Methods

Programs often need to represent concepts that consist of several related pieces of information. A user account might have a name, an email address, and an active status; a rectangle might have a width and a height. Rust **structs** let you define a type that groups such values under one meaningful name.

An `impl` block associates behavior with a type. Its methods can read, modify, or consume an instance, while associated functions provide behavior connected to the type itself. This chapter covers named-field structs, tuple and unit-like structs, creating and updating instances, methods, associated functions, and practical type design.

## Defining and Creating Structs

A **struct** is a custom type whose fields have names and types. The definition describes the shape of the type; creating a value of that type provides a value for each required field.

```rust
struct Book {
    title: String,
    pages: u32,
    available: bool,
}

fn main() {
    let book = Book {
        title: String::from("Rust in Practice"),
        pages: 240,
        available: true,
    };

    // Output: Rust in Practice has 240 pages
    println!("{} has {} pages", book.title, book.pages);
}
```

`Book` is the struct type, and `title`, `pages`, and `available` are its fields. A value created from the definition is an **instance** of the struct. The field names make the meaning of each value clear at the point where the instance is created and used.

#### Field access

Use dot notation to read a field. To assign a new value to a field, the instance binding must be mutable:

```rust
struct Profile {
    display_name: String,
    visits: u32,
}

fn main() {
    let mut profile = Profile {
        display_name: String::from("Mira"),
        visits: 1,
    };

    profile.visits += 1;

    // Output: Mira has visited 2 times
    println!("{} has visited {} times", profile.display_name, profile.visits);
}
```

Mutability applies to the instance binding as a whole. Rust does not mark individual fields as independently mutable: if code must change a field through an instance, that instance must be declared `mut`. An immutable binding still allows reading its fields.

#### Field initialization shorthand

When a local variable and a field have the same name, the struct expression can use **field init shorthand**:

```rust
struct Account {
    username: String,
    active: bool,
}

fn main() {
    let username = String::from("mira");
    let active = true;

    let account = Account { username, active };

    // Output: mira is active: true
    println!("{} is active: {}", account.username, account.active);
}
```

This is equivalent to writing `Account { username: username, active: active }`. The shorthand removes repetition while keeping each field assignment explicit.

#### Struct update syntax

When a new instance should reuse most of another instance's fields, **struct update syntax** uses `..` followed by the existing instance:

```rust
#[derive(Debug)]
struct Settings {
    theme: String,
    font_size: u8,
    notifications: bool,
}

fn main() {
    let standard = Settings {
        theme: String::from("dark"),
        font_size: 16,
        notifications: true,
    };

    let compact = Settings {
        font_size: 14,
        ..standard
    };

    // Output: Settings { theme: "dark", font_size: 14, notifications: true }
    println!("{compact:?}");
}
```

Fields written before `..` get the new values; the remaining fields come from `standard`. This syntax follows ordinary ownership rules. If a remaining field is not `Copy`, its value moves into the new instance, and the old instance may no longer be usable as a whole. In this example, `font_size` and `notifications` are `Copy`, but `theme: String` moves from `standard` into `compact`.

> **Watch out**
> Struct update syntax does not automatically clone fields. It moves or copies each remaining field according to that field's type, so check whether the original instance is still usable afterward.

## Struct Forms

Named-field structs are the most common form, but Rust also provides tuple structs and unit-like structs. These forms create distinct types for different modeling needs.

#### Tuple structs

A **tuple struct** has fields identified by position rather than name. It is useful when the type needs to be distinct, but naming every field would add little clarity:

```rust
struct Point(i32, i32);
struct Rgb(u8, u8, u8);

fn main() {
    let origin = Point(0, 0);
    let blue = Rgb(20, 80, 220);

    // Output: Point: (0, 0); blue channel: 220
    println!("Point: ({}, {}); blue channel: {}", origin.0, origin.1, blue.2);
}
```

Tuple-struct fields are accessed with numeric positions such as `.0` and `.1`. Although `Point` and `Rgb` both contain integers, they are different types and cannot be interchanged accidentally. If positional values are not self-explanatory, prefer a named-field struct.

#### Unit-like structs

A **unit-like struct** has no fields:

```rust
struct SessionMarker;

fn main() {
    let _current_session = SessionMarker;
}
```

Unit-like structs can represent a type that carries no data but still needs a distinct identity. They are often useful as marker types or when implementing behavior for a type. They are different from `()`: each unit-like struct defines its own type.

## Debug Formatting for Custom Types

Rust does not automatically choose a user-facing text representation for every custom type. For development and diagnostics, a type can derive the `Debug` trait and be formatted with `{:?}` or `{:#?}`:

```rust
#[derive(Debug)]
struct Coordinate {
    x: i32,
    y: i32,
}

fn main() {
    let point = Coordinate { x: 4, y: 7 };

    // Output: Coordinate { x: 4, y: 7 }
    println!("{point:?}");

    // Output:
    // Coordinate {
    //     x: 4,
    //     y: 7,
    // }
    println!("{point:#?}");
}
```

`#[derive(Debug)]` asks the compiler to generate a standard debug representation when all relevant fields support it. `Debug` output is intended for developers; it is not automatically a stable serialization format or a polished message for end users. The `Display` trait is used for user-facing formatting and requires an explicit implementation or a suitable library type.

> **Tip**
> Derive `Debug` for custom types while learning and debugging. Use it to inspect values, then design a separate `Display` representation when the text is part of the program's user-facing interface.

## Methods and `impl` Blocks

A **method** is a function associated with a type and called through an instance. Methods are defined in an `impl` (implementation) block. Their first parameter is a receiver describing how the method accesses the instance.

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let card = Rectangle {
        width: 8,
        height: 5,
    };

    // Output: Area: 40 square units
    println!("Area: {} square units", card.area());
}
```

The call `card.area()` uses method syntax: the instance comes before the dot, and method arguments follow in parentheses. `&self` means the method borrows the instance immutably. It can read the fields but does not take ownership of `card` or mutate it.

#### Choosing a receiver

The receiver expresses how a method uses its instance:

| Receiver | Access provided | Typical use |
| --- | --- | --- |
| `&self` | Shared borrow | Read fields or calculate a result |
| `&mut self` | Mutable borrow | Change the instance while leaving ownership with the caller |
| `self` | Takes ownership | Consume or transform the instance |

Method calls automatically borrow or dereference the receiver as needed for the declared method. This is why a method written with `&self` can usually be called as `value.method()` without writing `&value` at the call site.

An `&mut self` method requires a mutable instance binding:

```rust
struct Counter {
    value: u32,
}

impl Counter {
    fn increment(&mut self) {
        self.value += 1;
    }
}

fn main() {
    let mut counter = Counter { value: 0 };
    counter.increment();

    // Output: Counter: 1
    println!("Counter: {}", counter.value);
}
```

A method taking `self` by value consumes the instance. This can be useful when the method transforms the value and the caller should no longer use the original instance:

```rust
struct Label {
    text: String,
}

impl Label {
    fn into_text(self) -> String {
        self.text
    }
}

fn main() {
    let label = Label {
        text: String::from("primary"),
    };
    let text = label.into_text();

    // Output: primary
    println!("{text}");
}
```

After `into_text` consumes `label`, the caller cannot use that `Label` again. The `String` field is moved out and returned to the caller.

#### Methods with parameters

Methods can take ordinary parameters after the receiver. Here, `can_contain` borrows another rectangle because it only needs to inspect it:

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn can_contain(&self, other: &Rectangle) -> bool {
        self.width >= other.width && self.height >= other.height
    }
}

fn main() {
    let outer = Rectangle { width: 30, height: 50 };
    let inner = Rectangle { width: 10, height: 40 };

    // Output: Can contain: true
    println!("Can contain: {}", outer.can_contain(&inner));
}
```

The receiver is the value before the dot (`outer`); `other` is a regular parameter supplied inside the parentheses. The method borrows both values and returns a Boolean.

#### Field names and method names

A method may have the same name as a field. Parentheses distinguish a method call from field access:

```rust
struct Rectangle {
    width: u32,
}

impl Rectangle {
    fn width(&self) -> bool {
        self.width > 0
    }
}

fn main() {
    let shape = Rectangle { width: 12 };

    // Output: Width: 12; nonzero: true
    println!("Width: {}; nonzero: {}", shape.width, shape.width());
}
```

`shape.width` reads the field. `shape.width()` calls the method. A method with a field's name is sometimes used as a getter, especially when the field itself should not be exposed directly. Access control across modules is covered with Rust's module system.

## Associated Functions

An associated function is defined in an `impl` block but has no `self` receiver. It is called using the type name and `::` rather than an instance and a dot. A common use is creating instances.

```rust
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn square(size: u32) -> Self {
        Self {
            width: size,
            height: size,
        }
    }

    fn area(&self) -> u32 {
        self.width * self.height
    }
}

fn main() {
    let tile = Rectangle::square(6);

    // Output: Area: 36
    println!("Area: {}", tile.area());
}
```

`Rectangle::square(6)` calls the associated function. `Self` inside an `impl Rectangle` block is an alias for `Rectangle`, which keeps return types concise and makes the code easier to adapt if the type name changes.

Rust does not provide a special constructor syntax. A function named `new` is a convention, not a language requirement. Choose a name that describes how the instance is created, such as `square`, `from_bytes`, or `with_capacity`, when that is more informative.

An `impl` type can have multiple implementation blocks. This can help organize methods, although a small type often needs only one block.

## Modeling Data with Structs

Structs let a program express domain concepts directly. A well-designed struct keeps values that belong together in one type and names them according to their meaning.

#### Choosing fields and types

Choose field types based on the meaning and valid range of the data. For example, a temperature that may be below zero should not be represented by an unsigned integer. A `String` is appropriate for owned, changeable text; a borrowed `&str` field introduces lifetime requirements and is best used when those borrowing relationships are intentional.

Avoid creating a struct that merely renames an unstructured collection without clarifying its meaning. Conversely, if a group of values travels together or has behavior of its own, a named type can make the code safer and easier to understand than a tuple.

#### Data and behavior together

Methods place operations near the type they operate on. For example, `Rectangle::area` communicates that area is behavior of a rectangle, while a free function may be more appropriate when an operation is not especially tied to one type or combines several concepts.

Structs are data definitions, not a complete object-oriented class system. Rust has no inheritance between structs. Composition, enums, and traits provide other ways to share data and behavior; those concepts are introduced in later chapters.

#### Public and private fields

Struct fields and associated items are private by default outside the module where they are defined. Adding `pub` exposes an item to other modules, subject to the module's own visibility. This lets a type's author control which details callers can read or modify.

```rust
pub struct UserProfile {
    pub display_name: String,
    active: bool,
}
```

This declaration makes the type and `display_name` public, while keeping `active` private. In a larger project, privacy can preserve invariants by requiring callers to use methods rather than directly assigning arbitrary field values. Module boundaries and visibility rules are explored in the modules chapter.

## Chapter Summary

- A struct defines a custom type that groups related values into fields.
- Named-field structs communicate what each value represents; tuple structs create distinct positional types, and unit-like structs carry no data.
- Struct instances are created with struct expressions. Field shorthand and update syntax reduce repetition while preserving ordinary move and copy behavior.
- Mutability applies to the instance binding, not to individual fields.
- `Debug` formatting is useful for developer inspection; user-facing formatting requires a suitable `Display` implementation.
- Methods live in `impl` blocks and use `&self`, `&mut self`, or `self` according to how they access the receiver.
- Associated functions have no receiver and are called with `Type::function(...)`; constructors such as `new` are conventions.
- Struct fields are private by default outside their defining module, and visibility can help protect a type's invariants.

## Review Questions

1. What problem do structs solve compared with storing related values in separate bindings or an unnamed tuple?
2. How does field initialization shorthand work?
3. What happens to fields used through struct update syntax when the original instance contains a non-`Copy` field?
4. What is the difference between a tuple struct and a tuple?
5. What does `#[derive(Debug)]` provide, and when should its output be used?
6. What does `&self` communicate about a method's access to its receiver?
7. When would a method use `&mut self` or take `self` by value?
8. How is an associated function called, and what does `Self` mean inside an `impl` block?
9. Why can a field and a method share the same name?
10. How can private fields help maintain a struct's invariants?

## Answer Key

1. A struct gives related values one meaningful type and names each field, making their purpose and relationship clearer and allowing the compiler to distinguish this data from unrelated values.
2. When a local binding has the same name as a field, writing `field` is shorthand for `field: field` in the struct expression.
3. A non-`Copy` field is moved into the new instance unless it is explicitly replaced or cloned. The original instance may become unusable as a whole.
4. A tuple is a built-in grouping identified by position. A tuple struct is a distinct named type whose fields are also accessed by position.
5. It generates a developer-oriented debug representation for the type when its fields support `Debug`. It is useful for inspection, not a stable serialization format or automatically polished user output.
6. `&self` means the method immutably borrows the instance, allowing it to read without taking ownership or modifying the instance through that reference.
7. Use `&mut self` when the method must modify the instance while leaving ownership with the caller. Use `self` when the method should consume or transform the instance.
8. An associated function is called with the type name and `::`, such as `Rectangle::square(6)`. `Self` is an alias for the type named by the current `impl` block.
9. Dot access without parentheses selects the field; parentheses call the method. The distinction can be useful for getter methods, though names should still be chosen for clarity.
10. Private fields prevent arbitrary external assignments. Methods can validate changes and preserve rules that the type depends on.

## Sources

- [The Rust Programming Language: Using Structs to Structure Related Data](https://doc.rust-lang.org/book/ch05-00-structs.html)
- [The Rust Programming Language: Defining and Instantiating Structs](https://doc.rust-lang.org/book/ch05-01-defining-structs.html)
- [The Rust Programming Language: An Example Program Using Structs](https://doc.rust-lang.org/book/ch05-02-example-structs.html)
- [The Rust Programming Language: Methods](https://doc.rust-lang.org/book/ch05-03-method-syntax.html)
- [The Rust Reference: Structs](https://doc.rust-lang.org/reference/items/structs.html)
- [The Rust Reference: Struct types](https://doc.rust-lang.org/reference/types/struct.html)
- [The Rust Reference: Visibility and privacy](https://doc.rust-lang.org/reference/visibility-and-privacy.html)
