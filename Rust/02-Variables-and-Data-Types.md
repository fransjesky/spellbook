# Variables and Data Types

## Overview

Variables and data types are fundamental building blocks of every programming language.

Rust uses a statically typed type system, meaning that variable types are determined and checked at compile time. Rust also provides type inference, allowing the compiler to determine types automatically when sufficient information is available.

This chapter introduces variable declarations, mutability, constants, shadowing, scalar types, compound types, type annotations, type conversion, and basic string representation.

Understanding these concepts is essential before progressing to functions, control flow, ownership, and more advanced Rust features.

**Rust Edition:** 2024  
**Prerequisites:** Chapter 01, Introduction to Rust

## Learning Objectives

By the end of this chapter, you should be able to:

- Declare and initialize variables using `let`.
- Understand immutable and mutable variables.
- Explain the difference between variables and constants.
- Understand variable shadowing.
- Apply Rust naming conventions.
- Identify and use Rust's scalar data types.
- Work with compound data types such as tuples and arrays.
- Understand static typing and type inference.
- Apply explicit type annotations.
- Perform basic type conversions and casting.
- Understand numeric overflow behavior.
- Distinguish between string literals, `&str`, and `String`.
- Understand the basic relationship between characters, bytes, and UTF-8.

# Section 1: Variables

## 1.1 What Is a Variable?

A variable is a named binding that allows a program to refer to a value. Variables are used to store and work with information throughout program execution.

For example:

```rust
fn main() {
    let username = "Jesky";
    let age = 25;

    println!("Username: {username}");
    println!("Age: {age}");
}
```

In this example:

- `let` declares a new variable.
- `username` is the variable name.
- `"Jesky"` is the assigned value.
- `age` is another variable.
- `25` is its assigned value.

Rust requires variables to be declared before they can be used.

## 1.2 Declaring Variables with `let`

Rust uses the `let` keyword to declare variables.

Basic syntax:

```rust
let variable_name = value;
```

Example:

```rust
fn main() {
    let username = "Jesky";
    let city = "Kyoto";
    let score = 95;

    println!("{username}");
    println!("{city}");
    println!("{score}");
}
```

In this example, Rust automatically determines the data types based on the assigned values. This behavior is called **type inference**.

However, Rust also allows developers to explicitly specify variable types.

### Explicit Type Annotation

You can declare a variable's data type using a colon (`:`) followed by the desired type.

Example:

```rust
fn main() {
    let username: &str = "Jesky";
    let city: &str = "Kyoto";
    let score: i32 = 95;

    println!("{username}");
    println!("{city}");
    println!("{score}");
}
```

Here, the types are explicitly declared:

- `username` uses `&str`.
- `city` uses `&str`.
- `score` uses `i32`.

Both examples are valid Rust code and produce the same output.

### Type Inference vs Explicit Type Annotation

Rust is a statically typed language, meaning every variable has a known type at compile time.

The compiler can often determine these types automatically through type inference. However, developers can explicitly annotate types when doing so improves clarity or communicates an intended type.

**Recommended practices:**

- Use type inference when the type is obvious from the assigned value and surrounding context.
- Use explicit type annotations when they improve readability or make the intended type clearer.
- Explicitly declare types when the compiler cannot infer them from the available context.
- Be particularly deliberate about numeric types when choosing between different integer and floating-point representations.

For example:

```rust
fn main() {
    let age: u32 = 25;
    let price: f64 = 19.99;

    let total = price * 3.0;

    println!("Age: {age}");
    println!("Total: {total}");
}
```

Here, `age` and `price` have explicitly declared types, while `total` uses type inference.

**Important:** Rust does not require developers to explicitly annotate every variable. Good Rust code uses type inference and explicit annotations appropriately, prioritizing readability, correctness, and clear intent.

## 1.3 Immutable Variables

By default, variables declared with `let` are immutable. Immutable means that a variable cannot be reassigned after its initial binding.

Example:

```rust
fn main() {
    let score = 100;

    println!("{score}");
}
```

Attempting to modify the variable produces a compiler error:

```rust
fn main() {
    let score = 100;

    score = 200;

    println!("{score}");
}
```

The compiler rejects this because `score` was not declared as mutable.

Rust uses immutability as a default to make programs easier to reason about and reduce unintended state changes.

## 1.4 Mutable Variables

When a variable needs to be modified, use the `mut` keyword.

Example:

```rust
fn main() {
    let mut score = 100;

    println!("Initial score: {score}");

    score = 200;

    println!("Updated score: {score}");
}
```

The `mut` keyword explicitly allows the variable's binding to be reassigned.

Syntax:

```rust
let mut variable_name = value;
```

Mutable variables are useful when a value needs to change during program execution.

**Best practice:** Prefer immutable variables by default. Use `mut` only when modification is necessary.

## 1.5 Variable Initialization

A variable declaration and initialization are related but different concepts.

**Declaration** introduces a variable binding.

**Initialization** assigns its initial value.

Rust allows a variable to be declared before it is initialized:

```rust
fn main() {
    let score: i32;

    score = 100;

    println!("{score}");
}
```

This is valid because `score` is initialized before it is used.

However, Rust does not allow reading an uninitialized variable:

```rust
fn main() {
    let score: i32;

    println!("{score}");
}
```

The compiler rejects this code because `score` does not have an initialized value.

Rust's definite initialization analysis prevents variables from being read before they have a valid value.

## 1.6 Naming Conventions

Rust follows established naming conventions.

| **Element** | **Convention**         | **Example**       |
| ----------- | ---------------------- | ----------------- |
| Variables   | `snake_case`           | `user_name`       |
| Functions   | `snake_case`           | `calculate_total` |
| Constants   | `SCREAMING_SNAKE_CASE` | `MAX_CONNECTIONS` |
| Types       | `PascalCase`           | `UserAccount`     |
| Traits      | `PascalCase`           | `Display`         |
| Examples:   |

```rust
fn main() {
    let user_name = "Jesky";
    let account_balance = 5000;

    println!("{user_name}");
    println!("{account_balance}");
}
```

Following Rust conventions improves consistency and readability.

# Section 2: Constants

## 2.1 What Is a Constant?

A constant is a named value that cannot be changed. Rust declares constants using the `const` keyword.

Example:

```rust
const MAX_CONNECTIONS: u32 = 100;

fn main() {
    println!("Maximum connections: {MAX_CONNECTIONS}");
}
```

Unlike ordinary variables, constants:

- Must have an explicit type annotation.
- Must be initialized with a constant expression.
- Cannot be declared using `mut`.
- Can be declared in global or local scope.

## 2.2 Variables vs Constants

Although both variables and constants can represent values that do not change, they serve slightly different purposes.

| **Feature**       | **Variable**                    | **Constant**              |
| ----------------- | ------------------------------- | ------------------------- |
| Declaration       | `let`                           | `const`                   |
| Type annotation   | Optional when inferable         | Required                  |
| Mutability        | Immutable by default            | Always immutable          |
| Reassignment      | Allowed with `mut`              | Not allowed               |
| Initialization    | Runtime expressions are allowed | Constant expressions only |
| Naming convention | `snake_case`                    | `SCREAMING_SNAKE_CASE`    |
| Example:          |

```rust
const TAX_RATE: f64 = 0.11;

fn main() {
    let product_price = 1000.0;

    let total_price = product_price * (1.0 + TAX_RATE);

    println!("Total price: {total_price}");
}
```

Here, `TAX_RATE` represents a fixed configuration value, while the other variables represent values calculated during execution.

## 2.3 Constant Expressions

Constants must be evaluated by the compiler at compile time.

Valid:

```rust
const SECONDS_PER_MINUTE: u32 = 60;
const MINUTES_PER_HOUR: u32 = 60;
const SECONDS_PER_HOUR: u32 = SECONDS_PER_MINUTE * MINUTES_PER_HOUR;

fn main() {
    println!("{SECONDS_PER_HOUR}");
}
```

Invalid:

```rust
fn main() {
    let value = 100;

    const RESULT: i32 = value;
}
```

The second example is invalid because `value` is a runtime variable, not a constant expression.

# Section 3: Variable Shadowing

## 3.1 What Is Shadowing?

Shadowing occurs when a new variable declaration reuses the name of an existing variable. Rust allows this through the `let` keyword.

Example:

```rust
fn main() {
    let score = 100;

    let score = 200;

    println!("{score}");
}
```

The second declaration shadows the first one.

The output is:

```text
200
```

This is different from reassignment.

## 3.2 Shadowing vs Reassignment

Consider the following examples.

**Reassignment:**

```rust
fn main() {
    let mut score = 100;

    score = 200;

    println!("{score}");
}
```

The existing mutable variable is updated.

**Shadowing:**

```rust
fn main() {
    let score = 100;

    let score = 200;

    println!("{score}");
}
```

A new variable binding is introduced with the same name. The original binding is shadowed.

## 3.3 Shadowing with Different Types

One important feature of shadowing is that the new variable can have a different type.

Example:

```rust
fn main() {
    let value = "42";

    let value = value.len();

    println!("{value}");
}
```

The first `value` is a string slice.

The second `value` is an integer representing the string's length.

This is valid because shadowing creates a new binding rather than modifying the existing variable.

## 3.4 Shadowing in Multiple Scopes

Shadowing can also occur inside nested scopes.

```rust
fn main() {
    let value = 100;

    {
        let value = 200;

        println!("Inner value: {value}");
    }

    println!("Outer value: {value}");
}
```

The inner declaration shadows the outer variable only within the inner scope.

When execution leaves that scope, the outer binding becomes accessible again.

**Best practice:** Use shadowing when a new binding represents a natural transformation or reinterpretation of a value. Avoid unnecessary reuse of names when it makes code difficult to understand.

# Section 4: Rust's Type System

## 4.1 What Is a Type System?

A type system defines the kinds of values a programming language supports and the operations that can be performed on them.

For example:

- Integers support arithmetic operations.
- Boolean values represent logical states.
- Characters represent Unicode scalar values.
- Arrays contain elements of a particular type.

Rust uses a statically typed type system.

## 4.2 Static Typing

Static typing means that types are checked at compile time.

Consider:

```rust
fn main() {
    let age: i32 = 25;

    println!("{age}");
}
```

The variable `age` has the type `i32`.

The compiler checks whether operations performed on `age` are valid for that type.

For example:

```rust
fn main() {
    let age: i32 = 25;

    let result = age + 10;

    println!("{result}");
}
```

This is valid because both operands are compatible integer values.

However:

```rust
fn main() {
    let age: i32 = 25;
    let username: &str = "Jesky";

    let result = age + username;

    println!("{result}");
}
```

This is invalid because Rust does not define the addition operation between an integer and a string slice. The compiler identifies the type mismatch before the program executes.

## 4.3 Type Inference

Rust can automatically determine a variable's type based on its initial value and usage.

Example:

```rust
fn main() {
    let age = 25;
    let price = 19.99;
    let active = true;

    println!("{age}");
    println!("{price}");
    println!("{active}");
}
```

The compiler infers:

- `age` as `i32`.
- `price` as `f64`.
- `active` as `bool`.

Type inference reduces unnecessary annotations while maintaining compile-time type checking.

## 4.4 Explicit Type Annotations

You can specify a type explicitly using a colon.

Syntax:

```rust
let variable_name: Type = value;
```

Example:

```rust
fn main() {
    let age: u8 = 25;
    let price: f32 = 19.99;
    let active: bool = true;

    println!("{age}");
    println!("{price}");
    println!("{active}");
}
```

Explicit annotations are useful when:

- A type is ambiguous.
- You need a specific numeric representation.
- You want to make the code's intent clearer.
- A function or API requires a particular type.

# Section 5: Scalar Data Types

Scalar types represent individual values.

Rust has four primary scalar categories:

1. Integer.
2. Floating-point.
3. Boolean.
4. Character.

## 5.1 Integer Types

Integer types represent whole numbers without fractional components.

Rust provides signed and unsigned integer types.

**Signed integers**

Signed integers can represent negative and positive values.

| **Type**              |               **Size** | **Approximate range**                             |
| --------------------- | ---------------------: | ------------------------------------------------- |
| `i8`                  |                 8 bits | -128 to 127                                       |
| `i16`                 |                16 bits | -32,768 to 32,767                                 |
| `i32`                 |                32 bits | Approximately -2.1 billion to 2.1 billion         |
| `i64`                 |                64 bits | Approximately -9.2 quintillion to 9.2 quintillion |
| `i128`                |               128 bits | Approximately -1.7 × 10³⁸ to 1.7 × 10³⁸           |
| `isize`               | Architecture-dependent | Depends on the target architecture                |
| **Unsigned integers** |

Unsigned integers represent non-negative whole numbers.

| Type     |                   Size | Range                              |
| -------- | ---------------------: | ---------------------------------- |
| `u8`     |                 8 bits | 0 to 255                           |
| `u16`    |                16 bits | 0 to 65,535                        |
| `u32`    |                32 bits | 0 to 4,294,967,295                 |
| `u64`    |                64 bits | 0 to approximately 1.8 × 10¹⁹      |
| `u128`   |               128 bits | 0 to approximately 3.4 × 10³⁸      |
| `usize`  | Architecture-dependent | Depends on the target architecture |
| Example: |

```rust
fn main() {
    let age: u8 = 25;
    let temperature: i32 = -10;
    let population: u64 = 1_000_000;

    println!("{age}");
    println!("{temperature}");
    println!("{population}");
}
```

Rust allows underscores in numeric literals to improve readability.

For example:

```rust
let population = 1_000_000;
```

The underscores do not affect the numeric value.

### Default Integer Type

When Rust cannot infer a more specific integer type, it defaults to `i32`.

Example:

```rust
fn main() {
    let number = 42;

    println!("{number}");
}
```

The inferred type is `i32`.

### The `usize` Type

`usize` is an unsigned integer type whose size depends on the target architecture.

It is commonly used for:

- Collection indices.
- Array lengths.
- Memory-related sizes.
- The return type of methods such as `.len()`.

Example:

```rust
fn main() {
    let numbers = [10, 20, 30];

    let length: usize = numbers.len();

    println!("Array length: {length}");
}
```

Use `usize` when working with indexing and collection lengths.

## 5.2 Floating-Point Types

Floating-point types represent numbers with fractional components.

Rust provides two floating-point types:

| Type     |    Size | Precision                             |
| -------- | ------: | ------------------------------------- |
| `f32`    | 32 bits | Approximately 6 to 7 decimal digits   |
| `f64`    | 64 bits | Approximately 15 to 16 decimal digits |
| Example: |

```rust
fn main() {
    let price: f64 = 19.99;
    let temperature: f32 = 36.5;

    println!("Price: {price}");
    println!("Temperature: {temperature}");
}
```

Rust defaults to `f64` when a floating-point type is not explicitly specified.

### Floating-Point Precision

Floating-point values are represented using binary approximations. Consequently, some decimal values cannot be represented exactly.

For example:

```rust
fn main() {
    let result = 0.1 + 0.2;

    println!("{result}");
}
```

The result may not be exactly `0.3`.

This is a property of binary floating-point representation, not a Rust-specific defect.

**Best practice:** Avoid using floating-point types for financial calculations that require exact decimal arithmetic. Consider integer representations in the smallest currency unit or an appropriate decimal arithmetic library.

## 5.3 Boolean Type

The Boolean type represents one of two logical values:

- `true`
- `false`

Its Rust type is `bool`.

Example:

```rust
fn main() {
    let is_active: bool = true;
    let is_admin: bool = false;

    println!("Active: {is_active}");
    println!("Admin: {is_admin}");
}
```

Boolean values are commonly used for:

- Conditional expressions.
- Logical operations.
- Application state.
- Validation results.

Rust supports logical operators:

| Operator | Meaning     |
| -------- | ----------- |
| `&&`     | Logical AND |
| `!!`     | Logical OR  |
| `!`      | Logical NOT |
| Example: |

```rust
fn main() {
    let is_logged_in = true;
    let is_admin = false;

    let can_access = is_logged_in && is_admin;

    println!("{can_access}");
}
```

## 5.4 Character Type

Rust's `char` type represents a Unicode scalar value.

Unlike many languages where a character may be represented using a single byte, Rust's `char` is a 4-byte value.

Example:

```rust
fn main() {
    let letter: char = 'A';
    let symbol: char = '!';
    let japanese: char = '京';
    let emoji: char = '🦀';

    println!("{letter}");
    println!("{symbol}");
    println!("{japanese}");
    println!("{emoji}");
}
```

Important distinctions:

- Character literals use single quotes.
- String literals use double quotes.
- A `char` represents one Unicode scalar value, not necessarily one user-perceived character.
- Some visible characters consist of multiple Unicode scalar values.

Example:

```rust
let character = 'A';
let message = "Hello";
```

Here, `character` is a `char`, while `message` is a string slice.

# Section 6: Compound Data Types

Compound types group multiple values into a single type.

Rust provides two fundamental compound types:

1. Tuples.
2. Arrays.

## 6.1 Tuples

A tuple groups multiple values together. Unlike arrays, tuple elements do not need to have the same type.

Example:

```rust
fn main() {
    let user = ("Jesky", 25, true);

    println!("{user:?}");
}
```

The tuple contains:

- A string slice.
- An integer.
- A Boolean.

Its type is:

```rust
(&str, i32, bool)
```

### Accessing Tuple Elements

Tuple elements can be accessed using dot notation and their index.

Example:

```rust
fn main() {
    let user = ("Jesky", 25, true);

    let username = user.0;
    let age = user.1;
    let active = user.2;

    println!("{username}");
    println!("{age}");
    println!("{active}");
}
```

Tuple indices begin at zero.

### Tuple Destructuring

You can extract tuple elements into individual variables using pattern matching.

Example:

```rust
fn main() {
    let user = ("Jesky", 25, true);

    let (username, age, active) = user;

    println!("{username}");
    println!("{age}");
    println!("{active}");
}
```

This is called destructuring.

### Unit Type

An empty tuple `()` represents the unit type. The unit type represents the absence of a meaningful value.

Example:

```rust
fn main() {
    let result = ();

    println!("{result:?}");
}
```

Functions that do not explicitly return another type return `()`.

For example:

```rust
fn greet() {
    println!("Hello!");
}
```

The return type of `greet` is `()`.

## 6.2 Arrays

An array stores multiple elements of the same type. Unlike a vector, an array has a fixed length.

Example:

```rust
fn main() {
    let numbers = [10, 20, 30, 40, 50];

    println!("{numbers:?}");
}
```

The type of this array is:

```rust
[i32; 5]
```

This means:

- `i32` is the element type.
- `5` is the number of elements.

### Accessing Array Elements

Array elements can be accessed using their index.

Example:

```rust
fn main() {
    let numbers = [10, 20, 30, 40, 50];

    let first = numbers[0];
    let second = numbers[1];

    println!("{first}");
    println!("{second}");
}
```

Array indices begin at zero.

### Array Length

The array length is part of its type.

Example:

```rust
fn main() {
    let numbers: [i32; 5] = [10, 20, 30, 40, 50];

    println!("Length: {}", numbers.len());
}
```

An array's length cannot change after creation.

### Initializing Arrays with Repeated Values

Rust provides a concise syntax for creating arrays containing repeated values.

Example:

```rust
fn main() {
    let zeros = [0; 5];

    println!("{zeros:?}");
}
```

This creates an array containing five zero values.

The syntax is:

```rust
[value; length]
```

### Mutable Arrays

Arrays can be mutable.

Example:

```rust
fn main() {
    let mut numbers = [10, 20, 30];

    numbers[0] = 100;

    println!("{numbers:?}");
}
```

The array's elements can be modified, but its length remains fixed.

**Important:** Arrays and vectors are different. Arrays have a fixed length, while vectors can grow and shrink dynamically. Vectors will be studied in the Collections chapter.

# Section 7: Type Annotations and Type Conversion

## 7.1 Explicit Type Annotations

Type annotations allow you to specify the type of a variable explicitly.

Example:

```rust
fn main() {
    let age: u8 = 25;
    let price: f64 = 99.99;
    let active: bool = true;

    println!("{age}");
    println!("{price}");
    println!("{active}");
}
```

The general syntax is:

```rust
let variable_name: Type = value;
```

Explicit annotations are particularly useful when the compiler cannot infer a type unambiguously.

## 7.2 Type Mismatch

Rust does not automatically convert between different numeric types in ordinary arithmetic operations.

Example:

```rust
fn main() {
    let first: i32 = 10;
    let second: f64 = 20.5;

    let result = first + second;

    println!("{result}");
}
```

This code does not compile. The compiler rejects the addition because `i32` and `f64` are different types. Rust requires an explicit conversion.

## 7.3 Numeric Casting with `as`

Rust provides the `as` keyword for certain primitive type conversions.

Example:

```rust
fn main() {
    let first: i32 = 10;
    let second: f64 = 20.5;

    let result = first as f64 + second;

    println!("{result}");
}
```

The expression `first as f64` converts the integer into a floating-point value.

### Casting Between Integer Types

Example:

```rust
fn main() {
    let number: i32 = 100;

    let converted: u8 = number as u8;

    println!("{converted}");
}
```

Casting between integer types can change the represented value if the destination type cannot represent the original value.

For example:

```rust
fn main() {
    let number: u16 = 300;

    let converted = number as u8;

    println!("{converted}");
}
```

The result is `44` because casting to `u8` keeps the lower eight bits. Do not assume that `as` always checks whether a conversion is safe.

For conversions where range validation matters, prefer methods such as `TryFrom` and `TryInto`, which will be covered alongside error handling and conversion traits.

## 7.4 Parsing Strings into Numbers

Sometimes values are received as text and need to be converted into numeric types. Rust provides the `parse` method.

Example:

```rust
fn main() {
    let input = "42";

    let number: i32 = input.parse().expect("Invalid number");

    println!("{number}");
}
```

Here:

- `input` is a string slice.
- `parse()` attempts to convert the text into a numeric value.
- The type annotation determines the target type.
- `expect()` returns the parsed value or terminates execution with an error message.

The `parse()` method returns a `Result`, which represents an operation that can succeed or fail.

A more detailed explanation of `Result` and error handling will be covered in Chapter 7.

# Section 8: Numeric Operations and Overflow

## 8.1 Basic Arithmetic

Rust supports common arithmetic operators.

| Operator | Operation      |
| -------- | -------------- |
| `+`      | Addition       |
| `-`      | Subtraction    |
| `*`      | Multiplication |
| `/`      | Division       |
| `%`      | Remainder      |
| Example: |

```rust
fn main() {
    let first = 20;
    let second = 6;

    println!("Addition: {}", first + second);
    println!("Subtraction: {}", first - second);
    println!("Multiplication: {}", first * second);
    println!("Division: {}", first / second);
    println!("Remainder: {}", first % second);
}
```

Integer division discards the fractional part. For example, `20 / 6` produces `3`.

## 8.2 Numeric Overflow

Numeric overflow occurs when an arithmetic operation produces a value outside the range supported by its integer type.

Consider:

```rust
fn main() {
    let number: u8 = 255;

    let result = number + 1;

    println!("{result}");
}
```

The maximum value of `u8` is 255. Adding one exceeds the supported range.

In Rust:

- Overflow in ordinary integer arithmetic is checked and causes a panic in debug builds.
- In optimized builds, overflow generally follows wrapping behavior for ordinary arithmetic operations.
- Explicit checked, wrapping, saturating, and overflowing operations are available.

Examples:

```rust
fn main() {
    let number: u8 = 255;

    let checked = number.checked_add(1);
    let wrapped = number.wrapping_add(1);
    let saturated = number.saturating_add(1);
    let overflowing = number.overflowing_add(1);

    println!("Checked: {checked:?}");
    println!("Wrapped: {wrapped}");
    println!("Saturated: {saturated}");
    println!("Overflowing: {overflowing:?}");
}
```

The methods behave as follows:

| Method              | Behavior                                          |
| ------------------- | ------------------------------------------------- |
| `checked_add()`     | Returns `None` if overflow occurs                 |
| `wrapping_add()`    | Wraps around the integer range                    |
| `saturating_add()`  | Clamps the result to the maximum or minimum value |
| `overflowing_add()` | Returns the wrapped result and an overflow flag   |

**Best practice:** Choose an overflow strategy based on the requirements of the application. Do not rely on build-profile differences for correctness.

# Section 9: Strings and Basic Text Representation

Strings deserve special attention in Rust because text handling is closely related to its type system and UTF-8 representation.

Ownership behavior will be studied in detail in Chapter 4.

## 9.1 String Literals

A string literal is text written directly into source code using double quotes.

Example:

```rust
fn main() {
    let message = "Hello, Rust!";

    println!("{message}");
}
```

The type of `message` is `&str`.

String literals are immutable text values whose contents are stored in the compiled program.

## 9.2 Understanding `str` and `&str`

`str` is Rust's string slice type.

It is dynamically sized, meaning that its size is not known as a fixed compile-time value when considered by itself. Therefore, it is commonly accessed through a reference.

For example:

```rust
let message: &str = "Hello, Rust!";
```

The type `&str` represents a borrowed reference to a string slice. You will encounter `&str` frequently in Rust function parameters and APIs.

## 9.3 Understanding String

Rust also provides an owned string type called `String`.

Example:

```rust
fn main() {
    let message = String::from("Hello, Rust!");

    println!("{message}");
}
```

A `String` is:

- Owned.
- Growable.
- Mutable when declared with `mut`.
- Stored using a heap allocation for its text.
- Encoded as UTF-8.

Example of modifying a `String`:

```rust
fn main() {
    let mut message = String::from("Hello");

    message.push_str(", Rust!");

    println!("{message}");
}
```

The string can grow because it is an owned, growable string type. The relationship between `String` and `&str` will become especially important when learning borrowing.

## 9.4 String vs String Slice

| **Feature**     | **String**                                | **&str**                         |
| --------------- | ----------------------------------------- | -------------------------------- |
| Ownership       | Owned                                     | Borrowed reference               |
| Growable        | Yes                                       | No                               |
| Heap allocation | Owns a heap allocation for its text       | Does not own the referenced text |
| Mutability      | Can be modified through a mutable binding | Cannot modify referenced text    |
| Common usage    | Dynamic text storage                      | Reading or referencing text      |
| Example:        |

```rust
fn main() {
    let owned: String = String::from("Hello");
    let borrowed: &str = "Rust";

    println!("{owned}");
    println!("{borrowed}");
}
```

## 9.5 Characters and UTF-8

Rust strings use UTF-8 encoding. UTF-8 represents Unicode text using a variable number of bytes. A character may require between one and four bytes.

Example:

```rust
fn main() {
    let text = "Hello";
    let japanese = "こんにちは";
    let emoji = "🦀";

    println!("ASCII bytes: {}", text.len());
    println!("Japanese bytes: {}", japanese.len());
    println!("Emoji bytes: {}", emoji.len());
}
```

The `.len()` method on a string returns its length in bytes, not its number of visible characters. This distinction matters when working with international text.

For example:

```rust
fn main() {
    let text = "こんにちは";

    println!("Bytes: {}", text.len());
    println!("Characters: {}", text.chars().count());
}
```

The two values represent different measurements.

- `.len()` returns the number of bytes.
- `.chars().count()` counts Unicode scalar values.

A user-perceived character can still consist of multiple Unicode scalar values, so neither measurement necessarily equals the number of visible grapheme clusters.

# Section 10: Best Practices

The following practices should guide your Rust development.

## 10.1 Prefer Immutable Variables

Use `let` by default. Only use `mut` when modification is necessary.

```rust
let username = "Jesky";
let mut score = 100;

score += 10;
```

## 10.2 Use Appropriate Numeric Types

Choose types based on the expected range and purpose of the data.

Examples:

- `i32` for general-purpose signed integer calculations.
- `u32` for non-negative values when its range is appropriate.
- `usize` for collection indexing and lengths.
- `f64` for general floating-point calculations.

Do not select unsigned integers simply because a value is expected to be positive. Consider the semantics and range of the data.

## 10.3 Use Explicit Annotations When They Improve Clarity

Type inference is useful, but explicit annotations can make intent clearer.

For example:

```rust
let age: u8 = 25;
```

Use annotations when they improve readability or resolve ambiguity.

## 10.4 Avoid Unnecessary Casting

Do not use `as` indiscriminately.

Casting can discard information or produce unexpected values.

Use checked conversions when correctness depends on the destination type being able to represent the source value.

## 10.5 Choose Between String and `&str` Appropriately

Use:

- `String` when you need owned, dynamically managed text.
- `&str` when you need to reference existing text without taking ownership.

This distinction will become more important when we study ownership and borrowing.

## 10.6 Use Descriptive Names

Prefer:

```rust
let account_balance = 5000;
```

Instead of:

```rust
let x = 5000;
```

Meaningful names make code easier to understand and maintain.

# References

Use the official Rust documentation as the primary reference.

1. [The Rust Programming Language: Variables and Mutability](https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html)
2. [The Rust Programming Language: Data Types](https://doc.rust-lang.org/book/ch03-02-data-types.html)
3. [The Rust Programming Language: How Functions Work](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html)
4. [Rust Reference: Types](https://doc.rust-lang.org/reference/types.html)
5. [Rust Standard Library: Primitive Types](https://doc.rust-lang.org/std/)
6. [Rust Standard Library: String](https://doc.rust-lang.org/std/string/struct.String.html)
7. [Rust Standard Library: Numeric Types](https://doc.rust-lang.org/std/primitive.i32.html)
