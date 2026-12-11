# Functions and Control Flow

## Overview

Functions and control flow are fundamental concepts in programming. They allow developers to organize code into reusable units and determine how a program executes.

Rust uses functions to divide programs into logical components. It also provides several control-flow constructs, including conditional expressions, loops, and pattern matching.

An important characteristic of Rust is that it is an expression-oriented language. Unlike many programming languages, blocks and conditional constructs can produce values that can be assigned to variables or returned from functions.

This chapter explores how functions work, how values are passed between functions, how execution is controlled, and how Rust handles expressions and pattern matching.

**Rust Edition:** 2024  
**Prerequisites:** Chapter 01, Introduction to Rust; Chapter 02, Variables and Data Types

## Learning Objectives

By the end of this chapter, you should be able to:

- Understand the purpose and structure of functions.
- Declare functions using the `fn` keyword.
- Work with function parameters and arguments.
- Understand function return types and return values.
- Distinguish between statements and expressions.
- Understand Rust's expression-oriented design.
- Use conditional expressions with `if`, `else if`, and `else`.
- Implement repetition using `loop`, `while`, and `for`.
- Control loops using `break` and `continue`.
- Understand labeled loops and returning values from loops.
- Use pattern matching with `match`.
- Understand wildcard and exhaustive matching.
- Use `if let` for simplified pattern matching.
- Apply best practices when designing functions and control flow.

# Section 1: Understanding Functions

## 1.1 What Is a Function?

A function is a reusable block of code designed to perform a particular task. Functions help organize programs into smaller, manageable components.

Instead of writing the same instructions repeatedly, you can define a function once and call it whenever necessary.

For example:

```rust
fn greet() {
    println!("Hello, Rust!");
}

fn main() {
    greet();
    greet();
}
```

Output:

```
Hello, Rust!
Hello, Rust!
```

In this example:

- `fn` declares a function.
- `greet` is the function name.
- `()` contains the function's parameters, which are empty here.
- `{}` contains the function body.
- `greet()` calls the function.

The function is executed each time it is called.

## 1.2 Function Declaration

Rust uses the `fn` keyword to declare functions.

General syntax:

```rust
fn function_name() {
    // Function body
}
```

A function can contain variables, expressions, conditions, loops, and calls to other functions.

Example:

```rust
fn calculate() {
    let first = 10;
    let second = 20;

    let result = first + second;

    println!("Result: {result}");
}

fn main() {
    calculate();
}
```

## 1.3 The Main Function

Every executable Rust binary application requires an entry point named `main`.

Example:

```rust
fn main() {
    println!("Application started");
}
```

When the executable runs, the program begins executing through the `main` entry point.

The `main` function does not require parameters or an explicit return type for an ordinary executable application.

A Rust project can contain many functions, but execution begins at `main`.

## 1.4 Calling Functions

A function call executes the instructions inside a function.

Example:

```rust
fn first() {
    println!("First function");
}

fn second() {
    println!("Second function");
}

fn main() {
    first();
    second();
}
```

Output:

```text
First function
Second function
```

Functions can also call other functions.

```rust
fn greet() {
    println!("Hello!");
}

fn start_application() {
    println!("Starting application...");
    greet();
}

fn main() {
    start_application();
}
```

This allows programs to be organized into multiple levels of responsibility.

## 1.5 Function Naming Conventions

Rust uses `snake_case` for function names.

Examples:

```rust
fn calculate_total() {}

fn create_user() {}

fn print_account_information() {}
```

Avoid names such as:

```rust
fn CalculateTotal() {}

fn createUser() {}

fn print_account_information_function() {}
```

Prefer concise, descriptive names that communicate what the function does.

# Section 2: Function Parameters and Arguments

## 2.1 What Are Parameters?

Parameters are variables declared in a function signature. They allow a function to receive values from the code that calls it.

Example:

```rust
fn greet(username: &str) {
    println!("Hello, {username}!");
}

fn main() {
    greet("Jesky");
}
```

Here:

- `username` is the parameter.
- `&str` is its declared type.
- `"Jesky"` is the argument passed to the function.

Parameters allow functions to work with different input values.

## 2.2 Parameters vs Arguments

Although these terms are often used interchangeably, they have different meanings.

| **Term**  | **Meaning**                                 |
| --------- | ------------------------------------------- |
| Parameter | A variable declared in a function signature |
| Argument  | A value supplied when calling a function    |
| Example:  |

```rust
fn add(first: i32, second: i32) {
    println!("{}", first + second);
}

fn main() {
    add(10, 20);
}
```

In this example:

- `first` and `second` are parameters.
- `10` and `20` are arguments.

## 2.3 Multiple Parameters

A function can accept multiple parameters. Each parameter must have an explicit type annotation.

Example:

```rust
fn introduce(username: &str, age: u32, city: &str) {
    println!("{username} is {age} years old and lives in {city}.");
}

fn main() {
    introduce("Jesky", 25, "Kyoto");
}
```

Parameters are separated by commas.

Rust requires their types to be specified in the function signature because the compiler must know how the function receives and uses its inputs.

## 2.4 Type Requirements

Arguments must match the parameter types.

Invalid example:

```rust
fn calculate_age(age: u32) {
    println!("Age: {age}");
}

fn main() {
    calculate_age("25");
}
```

The compiler rejects this code because the function expects a `u32`, but receives a string literal.

Correct example:

```rust
fn calculate_age(age: u32) {
    println!("Age: {age}");
}

fn main() {
    calculate_age(25);
}
```

Rust does not automatically convert unrelated types to satisfy function parameters.

## 2.5 Function Signatures

A function signature describes the function's name, parameters, and return type.

Example:

```rust
fn calculate_total(price: f64, quantity: u32) -> f64 {
    price * quantity as f64
}
```

The signature tells us:

- Function name: `calculate_total`.
- First parameter: `price`, type `f64`.
- Second parameter: `quantity`, type `u32`.
- Return type: `f64`.

Function signatures communicate how a function should be used. They are especially important when designing reusable APIs and larger applications.

# Section 3: Function Return Values

## 3.1 What Is a Return Value?

A return value is the result produced by a function and provided to the code that called it. A function can calculate something and return the result instead of printing it directly.

Example:

```rust
fn add(first: i32, second: i32) -> i32 {
    first + second
}

fn main() {
    let result = add(10, 20);

    println!("Result: {result}");
}
```

Output:

```text
Result: 30
```

The function returns an integer to its caller.

## 3.2 Return Type Syntax

Rust uses the arrow `->` to declare a function's return type.

General syntax:

```rust
fn function_name() -> ReturnType {
    // Function body
}
```

Example:

```rust
fn get_age() -> u32 {
    25
}

fn main() {
    let age = get_age();

    println!("Age: {age}");
}
```

The function returns a `u32`.

## 3.3 Implicit Return

Rust allows functions to return a value through their final expression.

Example:

```rust
fn calculate_total(price: f64, quantity: u32) -> f64 {
    price * quantity as f64
}
```

Notice that the final expression does not have a semicolon. Its value becomes the function's return value. This is called an implicit return.

## 3.4 Explicit Return

Rust also supports the `return` keyword.

Example:

```rust
fn calculate_total(price: f64, quantity: u32) -> f64 {
    return price * quantity as f64;
}
```

The `return` keyword immediately exits the function and returns the specified value. Both examples produce the same result.

However, Rust conventionally uses the final expression for straightforward return values. Use explicit `return` when an early exit improves clarity.

Example:

```rust
fn calculate_discount(price: f64) -> f64 {
    if price <= 0.0 {
        return 0.0;
    }

    price * 0.10
}

fn main() {
    let discount = calculate_discount(100.0);

    println!("Discount: {discount}");
}
```

## 3.5 Returning Multiple Values

Rust functions can return multiple values using tuples.

Example:

```rust
fn get_user() -> (&'static str, u32) {
    ("Jesky", 25)
}

fn main() {
    let user = get_user();

    println!("Username: {}", user.0);
    println!("Age: {}", user.1);
}
```

The return type is:

```text
(&'static str, u32)
```

The function returns a tuple containing a string slice with a static lifetime and an unsigned integer.

You can also destructure the returned tuple:

```rust
fn get_user() -> (&'static str, u32) {
    ("Jesky", 25)
}

fn main() {
    let (username, age) = get_user();

    println!("Username: {username}");
    println!("Age: {age}");
}
```

Tuples are useful for returning a small, fixed group of related values. For more complex return data, Rust provides structs, which will be introduced in a later chapter.

## 3.6 Functions Without Explicit Return Types

A function without an explicit return type returns the unit type `()`.

Example:

```rust
fn greet() {
    println!("Hello, Rust!");
}
```

This function performs an action but does not return a meaningful value.

Its effective signature is:

```rust
fn greet() -> ()
```

The unit type represents the absence of a meaningful value.

# Section 4: Statements and Expressions

This section introduces one of Rust's most important language characteristics. Rust is an expression-oriented language. Understanding the difference between statements and expressions is essential for writing idiomatic Rust.

## 4.1 What Is a Statement?

A statement performs an action but does not produce a value. Variable declarations are examples of statements.

Example:

```rust
fn main() {
    let age = 25;
}
```

The declaration `let age = 25;` is a statement. It introduces a variable binding but does not produce a value that can be assigned to another variable.

## 4.2 What Is an Expression?

An expression evaluates to a value.

Examples:

```rust
10 + 20
```

```rust
true
```

```rust
{
    let first = 10;
    let second = 20;

    first + second
}
```

Each expression produces a value. Expressions can be used in assignments, function arguments, and return values.

## 4.3 Statements vs Expressions

Consider:

```rust
fn main() {
    let first = 10;
    let second = 20;

    let result = first + second;

    println!("{result}");
}
```

Here:

- `let first = 10;` is a statement.
- `let second = 20;` is a statement.
- `first + second` is an expression.
- `println!` is a macro invocation.

The expression `first + second` produces a value that is assigned to `result`.

## 4.4 The Importance of Semicolons

In Rust, semicolons help distinguish expressions from statements.

Consider:

```rust
fn calculate() -> i32 {
    10 + 20
}
```

The final expression returns `30`.

Now consider:

```rust
fn calculate() -> i32 {
    10 + 20;
}
```

This code does not compile. The semicolon turns the final expression into a statement, which evaluates to the unit value `()`.

However, the function declares that it must return `i32`. The return type therefore does not match.

## 4.5 Block Expressions

A block is a group of statements and an optional final expression enclosed in braces. Blocks can produce values.

Example:

```rust
fn main() {
    let result = {
        let first = 10;
        let second = 20;

        first + second
    };

    println!("Result: {result}");
}
```

The block produces `30`. The final expression becomes the block's value. This feature allows code to be organized into logical units while still producing results.

## 4.6 Expression-Oriented Programming

Rust uses expressions extensively.

For example, conditional expressions can return values directly.

```rust
fn main() {
    let score = 85;

    let result = if score >= 60 {
        "Passed"
    } else {
        "Failed"
    };

    println!("{result}");
}
```

The `if` expression produces either `"Passed"` or `"Failed"`. The resulting value is assigned to `result`. This approach often avoids unnecessary mutable variables.

# Section 5: Conditional Control Flow

## 5.1 What Is Control Flow?

Control flow determines the order in which program instructions execute. Without control-flow constructs, a program would generally execute instructions sequentially.

Conditional statements allow a program to make decisions based on conditions. Loops allow a program to repeat operations. Rust provides several control-flow constructs for these purposes.

## 5.2 The `if` Expression

The `if` expression executes a block of code when a condition evaluates to `true`.

Example:

```rust
fn main() {
    let age = 25;

    if age >= 18 {
        println!("You are an adult.");
    }
}
```

The condition must evaluate to a Boolean value. Unlike some programming languages, Rust does not automatically convert integers or other values into Booleans.

Invalid example:

```rust
fn main() {
    let age = 25;

    if age {
        println!("Adult");
    }
}
```

The compiler rejects this code because `age` is an integer rather than a Boolean expression.

## 5.3 The `else` Expression

The `else` branch executes when the `if` condition evaluates to `false`.

Example:

```rust
fn main() {
    let age = 16;

    if age >= 18 {
        println!("You are an adult.");
    } else {
        println!("You are a minor.");
    }
}
```

Only one branch executes.

## 5.4 The `else if` Expression

Use `else if` when multiple conditions need to be evaluated.

Example:

```rust
fn main() {
    let score = 85;

    if score >= 90 {
        println!("Grade: A");
    } else if score >= 80 {
        println!("Grade: B");
    } else if score >= 70 {
        println!("Grade: C");
    } else {
        println!("Grade: F");
    }
}
```

Rust evaluates the conditions in order. Once a condition evaluates to `true`, its corresponding block executes and the remaining branches are skipped.

## 5.5 Nested Conditions

An `if` expression can contain another `if` expression.

Example:

```rust
fn main() {
    let is_logged_in = true;
    let is_admin = false;

    if is_logged_in {
        if is_admin {
            println!("Administrator access granted.");
        } else {
            println!("Regular user access granted.");
        }
    } else {
        println!("Please log in.");
    }
}
```

Nested conditions are useful when a decision depends on multiple levels of logic.

However, deeply nested conditions can make code difficult to read. Consider simplifying them when possible.

## 5.6 Using `if` as an Expression

Unlike a traditional statement-only conditional, Rust's `if` can return a value.

Example:

```rust
fn main() {
    let score = 85;

    let status = if score >= 60 {
        "Passed"
    } else {
        "Failed"
    };

    println!("{status}");
}
```

Both branches must produce compatible types.

Invalid example:

```rust
fn main() {
    let score = 85;

    let result = if score >= 60 {
        "Passed"
    } else {
        0
    };

    println!("{result}");
}
```

The compiler rejects this because one branch returns `&str` while the other returns an integer.

**Best practice:** Use conditional expressions when a decision naturally produces a value. This can reduce unnecessary mutable state.

# Section 6: Looping

Loops allow a program to execute a block of code repeatedly.

Rust provides three primary loop constructs:

1. `loop`
2. `while`
3. `for`

Each construct serves a different purpose.

## 6.1 The `loop` Construct

The `loop` construct creates an unconditional loop. It continues executing until it is explicitly stopped.

Example:

```rust
fn main() {
    loop {
        println!("Running...");
    }
}
```

This produces an infinite loop because no condition or break instruction stops execution.

In practical programs, an unconditional loop should have a clear termination strategy.

## 6.2 The `break` Keyword

The `break` keyword terminates the nearest enclosing loop.

Example:

```rust
fn main() {
    let mut counter = 0;

    loop {
        counter += 1;

        println!("Counter: {counter}");

        if counter == 5 {
            break;
        }
    }
}
```

The loop stops when `counter` reaches five.

## 6.3 The `continue` Keyword

The `continue` keyword skips the remaining instructions in the current iteration and starts the next iteration.

Example:

```rust
fn main() {
    let mut counter = 0;

    loop {
        counter += 1;

        if counter == 3 {
            continue;
        }

        println!("{counter}");

        if counter == 5 {
            break;
        }
    }
}
```

Output:

```text
1
2
4
5
```

When `counter` equals three, the `println!` instruction is skipped.

## 6.4 Returning Values from `loop`

A `loop` can return a value using `break`.

Example:

```rust
fn main() {
    let mut counter = 0;

    let result = loop {
        counter += 1;

        if counter == 5 {
            break counter * 2;
        }
    };

    println!("Result: {result}");
}
```

Output:

```text
Result: 10
```

The expression after `break` becomes the value returned by the loop. The result can be assigned to a variable. This is another example of Rust's expression-oriented design.

## 6.5 The `while` Construct

A `while` loop executes while its condition remains `true`.

Example:

```rust
fn main() {
    let mut counter = 1;

    while counter <= 5 {
        println!("{counter}");

        counter += 1;
    }
}
```

The loop terminates when `counter` becomes greater than five. Unlike `loop`, a `while` loop checks its condition before each iteration.

Use `while` when repetition depends on a Boolean condition.

## 6.6 The `for` Construct

A `for` loop iterates over an iterator. It is commonly used to iterate over ranges, arrays, and collections.

Example:

```rust
fn main() {
    for number in 1..6 {
        println!("{number}");
    }
}
```

Output:

```text
1
2
3
4
5
```

The range `1..6` includes the starting value but excludes the ending value.

## 6.7 Inclusive Ranges

Rust provides inclusive range syntax using `..=`.

Example:

```rust
fn main() {
    for number in 1..=5 {
        println!("{number}");
    }
}
```

Output:

```text
1
2
3
4
5
```

Comparison:

| **Syntax** | **Behavior**  |
| ---------- | ------------- |
| `1..5`     | 1, 2, 3, 4    |
| `1..=5`    | 1, 2, 3, 4, 5 |

## 6.8 Iterating Over Arrays

A `for` loop can iterate directly over an array.

Example:

```rust
fn main() {
    let numbers = [10, 20, 30, 40, 50];

    for number in numbers {
        println!("{number}");
    }
}
```

This is generally preferable to manually managing array indices. It is more concise and avoids unnecessary indexing.

When you need to iterate over references instead of taking values from a collection, use an appropriate iterator such as `.iter()`.

Example:

```rust
fn main() {
    let numbers = [10, 20, 30];

    for number in numbers.iter() {
        println!("{number}");
    }
}
```

The iterator produces references to the elements. A deeper explanation of iterators will be covered in Chapter 11.

## 6.9 Choosing the Appropriate Loop

| **Loop** | **Typical use**                                       |
| -------- | ----------------------------------------------------- |
| `loop`   | Repetition that continues until explicitly terminated |
| `while`  | Repetition controlled by a Boolean condition          |
| `for`    | Iteration over ranges, arrays, and collections        |

**Best practice:** Prefer `for` when iterating over a collection or range. Use `while` when repetition depends on a condition. Use `loop` when the termination condition is handled explicitly inside the loop.

# Section 7: Nested Loops and Loop Control

## 7.1 What Are Nested Loops?

A nested loop is a loop placed inside another loop.

Example:

```rust
fn main() {
    for row in 1..=3 {
        for column in 1..=3 {
            println!("Row: {row}, Column: {column}");
        }
    }
}
```

The inner loop completes all its iterations for each iteration of the outer loop.

Nested loops are useful for:

- Working with two-dimensional data.
- Generating combinations.
- Processing matrices.
- Building simple grid-based structures.

## 7.2 Breaking Out of Nested Loops

By default, `break` terminates only the nearest enclosing loop.

Example:

```rust
fn main() {
    for row in 1..=3 {
        for column in 1..=3 {
            if column == 2 {
                break;
            }

            println!("Row: {row}, Column: {column}");
        }
    }
}
```

The inner loop stops whenever `column` equals two, but the outer loop continues.

## 7.3 Labeled Loops

Rust supports loop labels that allow control-flow statements to target a specific loop.

Example:

```rust
fn main() {
    'outer: for row in 1..=3 {
        for column in 1..=3 {
            if row == 2 && column == 2 {
                break 'outer;
            }

            println!("Row: {row}, Column: {column}");
        }
    }
}
```

The label `'outer` identifies the outer loop. The statement `break 'outer` terminates that specific loop, including the nested loop inside it.

Labeled loops can also be used with `continue`. They are particularly useful when nested loops need explicit control over which loop should be terminated or continued.

# Section 8: Pattern Matching with `match`

Pattern matching is a powerful feature in Rust.

It allows a program to compare a value against multiple patterns and execute the corresponding branch.

The `match` construct is an expression.

## 8.1 What Is Pattern Matching?

Pattern matching is a mechanism for comparing a value against a set of possible patterns.

Example:

```rust
fn main() {
    let number = 2;

    match number {
        1 => println!("One"),
        2 => println!("Two"),
        3 => println!("Three"),
        _ => println!("Other number"),
    }
}
```

Output:

```text
Two
```

The compiler evaluates the patterns and executes the branch that matches the value.

## 8.2 The `match` Syntax

General syntax:

```rust
match value {
    pattern_1 => expression_1,
    pattern_2 => expression_2,
    pattern_3 => expression_3,
    _ => default_expression,
}
```

Each match arm contains:

- A pattern.
- The `=>` operator.
- An expression to execute when the pattern matches.

Match arms are separated by commas.

## 8.3 Matching Multiple Values

You can match multiple values in one arm using the `|` operator.

Example:

```rust
fn main() {
    let number = 2;

    match number {
        1 | 2 | 3 => println!("Small number"),
        4 | 5 | 6 => println!("Medium number"),
        _ => println!("Other number"),
    }
}
```

This is useful when multiple patterns should produce the same result.

## 8.4 The Wildcard Pattern

The underscore `_` is a wildcard pattern. It matches any value that has not already been matched by previous arms.

Example:

```rust
fn main() {
    let number = 100;

    match number {
        1 => println!("One"),
        2 => println!("Two"),
        _ => println!("Unknown number"),
    }
}
```

The wildcard is commonly used as a fallback branch.

## 8.5 Exhaustive Matching

Rust requires `match` expressions to account for every possible value. This property is called exhaustive matching.

For example:

```rust
fn main() {
    let active = true;

    match active {
        true => println!("Active"),
        false => println!("Inactive"),
    }
}
```

Both possible Boolean values are handled.

The following code is invalid:

```rust
fn main() {
    let active = true;

    match active {
        true => println!("Active"),
    }
}
```

The compiler rejects it because the `false` case is not covered. You can use `_` to handle remaining possibilities.

Exhaustive matching helps prevent unhandled cases when working with complex data types, especially enums.

## 8.6 `match` as an Expression

A `match` expression can produce a value.

Example:

```rust
fn main() {
    let number = 2;

    let description = match number {
        1 => "One",
        2 => "Two",
        3 => "Three",
        _ => "Other",
    };

    println!("{description}");
}
```

Each arm returns a string slice. All arms must produce compatible types because the entire `match` expression must have one resulting type.

## 8.7 Matching Ranges

Rust supports range patterns.

Example:

```rust
fn main() {
    let score = 85;

    match score {
        90..=100 => println!("Grade: A"),
        80..=89 => println!("Grade: B"),
        70..=79 => println!("Grade: C"),
        _ => println!("Grade: F"),
    }
}
```

The `..=` syntax creates an inclusive range pattern. Range patterns are useful when matching groups of numeric or character values.

## 8.8 Matching Characters

`match` can also work with characters.

Example:

```rust
fn main() {
    let character = 'A';

    match character {
        'A'..='Z' => println!("Uppercase letter"),
        'a'..='z' => println!("Lowercase letter"),
        '0'..='9' => println!("Digit"),
        _ => println!("Other character"),
    }
}
```

This demonstrates how pattern matching can simplify conditional logic.

# Section 9: Conditional Matching with `if let`

Rust provides `if let` as a shorter way to handle a specific pattern. It is particularly useful when you only care about one possible matching case.

## 9.1 Understanding `if let`

Consider:

```rust
fn main() {
    let number = Some(5);

    match number {
        Some(value) => println!("Value: {value}"),
        _ => (),
    }
}
```

This uses `match` to handle one pattern while ignoring everything else. The same logic can be expressed using `if let`.

```rust
fn main() {
    let number = Some(5);

    if let Some(value) = number {
        println!("Value: {value}");
    }
}
```

The `if let` expression executes its block when the pattern matches. In this example, `Some(value)` matches the value contained inside `Some(5)`.

The `Option` type will be explained in detail in Chapter 7.

## 9.2 `if let` with `else`

You can also handle the case where the pattern does not match.

Example:

```rust
fn main() {
    let number = Some(5);

    if let Some(value) = number {
        println!("Value: {value}");
    } else {
        println!("No value available");
    }
}
```

The `else` branch executes when the pattern does not match.

## 9.3 `if let` vs `match`

| **Feature**                                                     | **if let**                         | **match**                                  |
| --------------------------------------------------------------- | ---------------------------------- | ------------------------------------------ |
| Purpose                                                         | Handle a specific pattern          | Handle multiple patterns                   |
| Exhaustiveness                                                  | No                                 | Yes                                        |
| Syntax                                                          | More concise for one relevant case | More explicit                              |
| Best use                                                        | One pattern with optional fallback | Multiple cases requiring explicit handling |
| Use `if let` when you only need to handle one specific pattern. |

Use `match` when several possible cases need to be handled explicitly.

## 9.4 Introducing `let else`

Rust also provides `let else`, which is useful when a function or block needs to extract a value and exit early if the pattern does not match.

Example:

```rust
fn process_user(user: Option<&str>) {
    let Some(username) = user else {
        println!("No username provided");
        return;
    };

    println!("Username: {username}");
}

fn main() {
    process_user(Some("Jesky"));
    process_user(None);
}
```

The `let else` construct requires the `else` branch to diverge, meaning it must not continue normally into the following statements.

It is useful for early validation and extracting values from patterns. We will revisit `let else` when studying `Option`, `Result`, and error handling.

# Section 10: Best Practices

The following practices should guide your Rust development.

## 10.1 Keep Functions Focused

A function should have a clear responsibility.

Prefer smaller functions that perform well-defined tasks instead of large functions containing unrelated operations.

## 10.2 Use Descriptive Function Names

Prefer:

```rust
fn calculate_total_price() {}
```

Instead of:

```rust
fn calc() {}
```

Function names should communicate their purpose.

## 10.3 Prefer Expressions When Appropriate

Rust's expression-oriented design can help reduce unnecessary mutable variables.

Prefer:

```rust
let status = if score >= 60 {
    "Passed"
} else {
    "Failed"
};
```

Instead of introducing a mutable variable and assigning it in multiple branches without a good reason.

## 10.4 Choose the Appropriate Loop

Use:

- `for` for iterating over ranges and collections.
- `while` for condition-based repetition.
- `loop` for explicit unconditional repetition.

Avoid manually implementing iteration when Rust already provides an appropriate iterator.

## 10.5 Avoid Deeply Nested Conditions

Deeply nested conditional logic can become difficult to maintain.

Consider using:

- Early returns.
- Combined Boolean conditions.
- `match`.
- `if let`.

Choose the approach that communicates the logic most clearly.

## 10.6 Prefer `match` for Explicit Case Handling

Use `match` when multiple possibilities need to be handled. Its exhaustive checking helps prevent missing cases.

## 10.7 Avoid Unnecessary Complexity

Do not use advanced control-flow constructs simply because they exist. Prefer straightforward code that clearly communicates the intended behavior.

## References

Use the official Rust documentation as the primary reference.

1. [The Rust Programming Language: Functions](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html)
2. [The Rust Programming Language: Comments](https://doc.rust-lang.org/book/ch03-04-comments.html)
3. [The Rust Programming Language: Control Flow](https://doc.rust-lang.org/book/ch03-05-control-flow.html)
4. [The Rust Reference: Functions](https://doc.rust-lang.org/reference/items/functions.html)
5. [The Rust Reference: Expressions](https://doc.rust-lang.org/reference/expressions.html)
6. [The Rust Reference: Patterns](https://doc.rust-lang.org/reference/patterns.html)
7. [The Rust Reference: Loops](https://doc.rust-lang.org/reference/expressions/loop-expr.html)
