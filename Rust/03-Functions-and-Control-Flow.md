# Functions and Control Flow

Functions give a program named units of work. Control-flow constructs decide which work happens, how often it happens, and when execution should stop. Together, they let a program move beyond a straight sequence of instructions and express reusable behavior and decisions.

Rust treats many constructs as expressions: they produce values that can be used by surrounding code. This chapter introduces function definitions and calls, parameters and return values, statements and expressions, conditional logic, loops, and pattern matching. Ownership rules still apply when values are passed to functions; Chapter 4 develops those rules in detail.

## Functions

A **function** is a named block of code that can be called from another part of a program. Functions help organize a program into tasks with clear inputs and results.

```rust
fn greet() {
    // Output: Welcome to Rust! (printed twice)
    println!("Welcome to Rust!");
}

fn main() {
    greet();
    greet();
}
```

The `fn` keyword begins a function definition. `greet` is its name, parentheses contain its parameter list, and braces enclose its body. Calling `greet()` runs that body. In a binary program, `main` is the conventional entry point called when the program starts.

#### Parameters and arguments

A **parameter** is a named input in a function's definition. An **argument** is the value supplied for that parameter at a particular call.

```rust
fn greet(name: &str) {
    // Output for the call below: Hello, Mira!
    println!("Hello, {name}!");
}

fn main() {
    greet("Mira");
}
```

Here, `name` is a parameter of type `&str`, and `"Mira"` is the argument. Each parameter in a Rust function definition must have a type annotation. The compiler checks that the argument at each call is compatible with the parameter type; Rust does not silently convert an unrelated value to make a call fit.

A function can take several parameters. Their order matters because arguments are matched to parameters by position:

```rust
fn describe_book(title: &str, pages: u32) {
    // Output: The Rust Guide has 240 pages.
    println!("{title} has {pages} pages.");
}

fn main() {
    describe_book("The Rust Guide", 240);
}
```

The parameter types are part of the function's interface. A caller can use the function correctly by knowing its name, parameter order and types, and return type without needing to inspect its implementation.

#### Return values

A function can produce a value for its caller. The return type follows an arrow in the function signature:

```rust
fn add(left: i32, right: i32) -> i32 {
    left + right
}

fn main() {
    let total = add(12, 8);
    // Output: Total: 20
    println!("Total: {total}");
}
```

The final expression in the function body is its return value. It has no semicolon, because a semicolon would turn the expression into a statement and discard its value.

Rust also supports `return`, which exits the current function immediately and provides a value:

```rust
fn absolute_difference(left: i32, right: i32) -> i32 {
    if left >= right {
        return left - right;
    }

    right - left
}
```

Use a final expression for the ordinary result. An explicit `return` is useful for an early exit when it makes the function's structure clearer.

#### The unit value

A function that does not declare another return type returns the **unit value**, written `()`. The unit type has one value, also written `()`, and represents the absence of a meaningful result.

```rust
fn announce(message: &str) {
    // Output: Ready
    println!("{message}");
}

fn main() {
    let result = announce("Ready");
    assert_eq!(result, ());
}
```

The function's effective return type is `()`. Functions that primarily perform an action, such as printing, commonly return unit.

#### Returning related values

A function can return one compound value, such as a tuple, when it needs to provide a small, fixed group of related results:

```rust
fn dimensions() -> (u32, u32) {
    (1920, 1080)
}

fn main() {
    let (width, height) = dimensions();
    // Output: 1920 by 1080
    println!("{width} by {height}");
}
```

Tuples work well for a small number of results whose meaning is clear. When results need descriptive field names or represent a larger concept, a struct is usually easier to understand. Structs are covered later in the Rust materials.

#### Function names and organization

Rust function names use `snake_case`, such as `calculate_total` and `read_configuration`. Choose a name that describes the task, and give a function a focused responsibility. A function that does one understandable job is easier to call, explain, and change than one that combines unrelated tasks.

Functions may be defined before or after their call sites in the same module. A function can also call other functions. Breaking a larger task into smaller functions is useful when each name clarifies the program's structure; splitting code into tiny functions without a clear purpose can make it harder to follow.

## Statements, Expressions, and Blocks

Rust distinguishes **statements**, which perform an action without producing a value, from **expressions**, which evaluate to a value. This distinction explains the role of semicolons and why the last line of a function can return a value.

#### Statements and expressions

A `let` declaration is a statement. The value on its right-hand side is an expression, but the declaration itself does not produce a value that can be assigned elsewhere.

```rust
let number = 5;
```

An arithmetic operation, a function call, and a literal are examples of expressions:

```rust
5 + 6
true
String::from("hello")
```

Expressions can be part of larger expressions. For example, the expression `5 + 6` produces `11`, and that value can be used as the right-hand side of a `let` statement.

#### Semicolons and final expressions

A semicolon marks the end of an expression used as a statement. In a function or block, leaving the final expression without a semicolon lets that expression supply the block's value.

```rust
fn calculate() -> i32 {
    let base = 10;
    base + 5
}
```

`calculate` returns `15`. Adding a semicolon after `base + 5` would make the body evaluate to unit `()` instead, which would not match the declared return type `i32`.

```rust
fn calculate() -> i32 {
    let base = 10;
    base + 5;
}
```

This version does not compile because the function promises an `i32` but its body produces `()`. A semicolon can therefore change the meaning of code, not just its appearance.

#### Blocks as expressions

Braces create a block. A block can contain statements followed by one final expression, and that expression becomes the value of the block:

```rust
fn main() {
    let subtotal = {
        let price = 12;
        let quantity = 3;
        price * quantity
    };

    // Output: Subtotal: 36
    println!("Subtotal: {subtotal}");
}
```

The block evaluates to `36`, which is assigned to `subtotal`. The names `price` and `quantity` are local to that block and cannot be used after it ends.

> **Info**
> An expression is not limited to arithmetic. Function calls, blocks, `if`, `match`, and `loop` can all produce values that surrounding code can use.

## Conditional Logic

Conditional logic lets a program choose among paths based on information available at runtime. Rust provides `if` expressions for Boolean conditions and `match` expressions for comparing a value against patterns.

#### `if`, `else if`, and `else`

An `if` expression evaluates a Boolean condition and runs the associated block when the condition is `true`. `else` supplies an alternative when it is `false`.

```rust
fn main() {
    let age = 17;

    if age >= 18 {
        // Output if age >= 18: Adult
        println!("Adult");
    } else {
        // Output: Not yet an adult
        println!("Not yet an adult");
    }
}
```

Rust conditions must be Booleans. Unlike languages that treat numbers as true or false, Rust will not accept an integer such as `1` as a condition.

Use `else if` when a decision has several ordered cases:

```rust
fn grade(score: u8) -> &'static str {
    if score >= 90 {
        "A"
    } else if score >= 80 {
        "B"
    } else if score >= 70 {
        "C"
    } else {
        "Needs more practice"
    }
}
```

Conditions are checked from top to bottom. Once one is true, its block runs and later branches are skipped. Order the conditions so more specific or higher-priority cases are checked before broader ones.

#### `if` as an expression

An `if` expression can return a value to its surrounding code:

```rust
fn main() {
    let score = 76;
    let outcome = if score >= 60 { "pass" } else { "review" };

    // Output: Outcome: pass
    println!("Outcome: {outcome}");
}
```

Each branch must produce the same type, because the whole `if` expression has one type. If one branch returns `&str` and another returns an integer, Rust rejects the expression unless the types can be made compatible.

This makes it natural to assign a decision's result directly to an immutable binding. It also avoids introducing mutable state when the value can be expressed by the branches themselves.

#### Combining conditions

Boolean expressions can be combined with `&&` (and), `||` (or), and `!` (not):

```rust
fn can_enter(age: u8, has_ticket: bool) -> bool {
    age >= 18 && has_ticket
}
```

The `&&` and `||` operators use short-circuit evaluation. For `&&`, Rust skips the right-hand side when the left side is false. For `||`, it skips the right-hand side when the left side is true. This is useful when the second condition should only be evaluated if the first condition permits it.

Use parentheses when they make a compound condition easier to read. If a condition becomes difficult to understand, name parts of it or use a `match` or early-return structure rather than compressing many decisions into one line.

## Pattern Matching with `match`

The `match` expression compares a value against a set of patterns and evaluates the first matching arm. It can do more than test equality: patterns can describe ranges, alternatives, and the shape of compound values.

#### Match arms and exhaustiveness

Each arm consists of a pattern, `=>`, and an expression. The arms are separated by commas. Rust requires the patterns to cover every possible value of the matched type; this is called **exhaustiveness**.

```rust
fn describe_flag(flag: bool) -> &'static str {
    match flag {
        true => "enabled",
        false => "disabled",
    }
}
```

Both Boolean values are covered. For a number where only a few values are special, `_` can match everything not covered by earlier arms:

```rust
fn describe_level(level: u8) -> &'static str {
    match level {
        0 => "off",
        1 => "low",
        2 => "high",
        _ => "custom",
    }
}
```

The compiler checks that a `match` is exhaustive. When matching an enum, this can alert you if the enum gains a new variant and the code needs another case. A wildcard is convenient when every other value truly has the same behavior, but explicitly naming cases can be clearer when each case matters.

#### Alternatives and ranges

The `|` operator combines patterns that should use the same arm. Inclusive ranges use `..=`:

```rust
fn classify(character: char) -> &'static str {
    match character {
        'a'..='z' => "lowercase ASCII letter",
        'A'..='Z' => "uppercase ASCII letter",
        '0'..='9' => "ASCII digit",
        ' ' | '\t' | '\n' => "whitespace",
        _ => "another character",
    }
}
```

The example deliberately calls the letter and digit ranges ASCII. Rust's `char` supports Unicode scalar values, but these ranges do not classify every letter or digit in every writing system.

#### `match` returns a value

Like `if`, `match` is an expression. All arms must produce compatible values:

```rust
fn label(day: u8) -> &'static str {
    match day {
        1 => "Monday",
        2 => "Tuesday",
        3 => "Wednesday",
        _ => "Another day",
    }
}
```

The `match` expression's result becomes the function's return value. This is useful for converting one value into another, choosing a result based on an enum, and ensuring important cases are considered.

#### Matching structured values

Patterns can destructure tuples and other compound values. For example, a tuple can be matched by its shape and contents:

```rust
fn describe_point(point: (i32, i32)) -> &'static str {
    match point {
        (0, 0) => "origin",
        (0, _) => "on the vertical axis",
        (_, 0) => "on the horizontal axis",
        _ => "somewhere else",
    }
}
```

The underscore in `(0, _)` means that the second value is not needed in that arm. Pattern matching becomes especially useful with enums such as `Option<T>` and `Result<T, E>`, which are explained with error handling and data modeling in later chapters.

## Repetition with Loops

Rust has three common loop expressions: `loop`, `while`, and `for`. They all repeat code, but they make different termination and iteration rules explicit.

#### The `loop` expression

`loop` repeats indefinitely unless control leaves it with `break`, a `return`, or another control-flow transfer such as a panic:

```rust
fn main() {
    let mut attempts = 0;

    loop {
        attempts += 1;
        // Output: Attempt 1, then Attempt 2, then Attempt 3
        println!("Attempt {attempts}");

        if attempts == 3 {
            break;
        }
    }
}
```

Use `loop` when the stopping point is determined inside the loop body, such as repeatedly trying an operation until it succeeds or a limit is reached. An unconditional loop should have an understandable exit path or be intentionally long-running.

#### `break` and `continue`

`break` exits the innermost loop. `continue` skips the remaining statements in the current iteration and proceeds to the next iteration.

```rust
fn main() {
    for number in 1..=6 {
        if number == 2 {
            continue;
        }

        if number == 5 {
            break;
        }

        // Output: 1, then 3, then 4 (each on its own line)
        println!("{number}");
    }
}
```

This prints `1`, `3`, and `4`: `continue` skips `2`, and `break` ends the loop before `5` is printed.

#### Returning a value from `loop`

An infinite `loop` can produce a value when a `break` expression includes one. This is useful when the loop searches or retries until it has a result:

```rust
fn main() {
    let mut candidate = 1;

    let first_even = loop {
        if candidate % 2 == 0 {
            break candidate;
        }

        candidate += 1;
    };

    // Output: First even candidate: 2
    println!("First even candidate: {first_even}");
}
```

The value following `break` becomes the value of the `loop` expression. `while` and `for` loops do not return values in this way; use `loop` when a loop result is appropriate.

#### The `while` loop

`while` repeats as long as its condition is true. Rust checks the condition before each iteration:

```rust
fn main() {
    let mut remaining = 3;

    while remaining > 0 {
        // Output: 3, then 2, then 1 (each on its own line)
        println!("{remaining}");
        remaining -= 1;
    }

    // Output: Go!
    println!("Go!");
}
```

Use `while` when the condition itself determines whether another iteration should begin. Make sure something in the loop can eventually make the condition false, unless the loop is intentionally infinite.

#### The `for` loop and iterators

`for` takes values from an iterator and runs the body once for each value. It is the usual choice for iterating over a range or collection:

```rust
fn main() {
    let readings = [18, 21, 19];

    for reading in readings {
        // Output: Reading: 18, then 21, then 19
        println!("Reading: {reading}");
    }
}
```

The range `1..5` includes `1` and excludes `5`; `1..=5` includes both endpoints. A reverse range can be iterated with `.rev()`:

```rust
for number in (1..=3).rev() {
    // Output: 3, then 2, then 1 (each on its own line)
    println!("{number}");
}
```

A `for` loop avoids manual index bookkeeping in many cases. When you need the position as well as each item, iterator adapters such as `.enumerate()` can provide both. Iterators are covered in more detail later.

#### Labels for nested loops

By default, `break` and `continue` affect the innermost loop. A label lets them target an enclosing loop:

```rust
fn main() {
    'rows: for row in 1..=3 {
        for column in 1..=3 {
            if row == 2 && column == 2 {
                break 'rows;
            }

            // Output: row 1, column 1 through row 1, column 3, then row 2,
            //          column 1
            println!("row {row}, column {column}");
        }
    }
}
```

The label `'rows` is attached to the outer loop, and `break 'rows` exits it from inside the nested loop. Labeled `continue` can similarly continue a chosen enclosing loop. Labels are most useful when nested control flow genuinely requires them; a helper function or a different data structure can sometimes make the intent clearer.

> **Tip**
> Prefer `for` when processing every item in a range or collection. It keeps the relationship between the loop and the items explicit and avoids maintaining an index by hand.

## Concise Pattern Conditionals

`match` is appropriate when several cases matter. When a program only needs one pattern, Rust also provides `if let` and `let else`.

#### `if let`

`if let` runs a block when a value matches one pattern, and optionally runs an `else` block otherwise. It is often used with `Option<T>` and `Result<T, E>`:

```rust
fn main() {
    let favorite: Option<&str> = Some("tea");

    if let Some(drink) = favorite {
        // Output: Favorite drink: tea
        println!("Favorite drink: {drink}");
    } else {
        // Output if favorite is None: No favorite drink recorded
        println!("No favorite drink recorded");
    }
}
```

This focuses on the `Some` case while retaining an optional fallback. A `match` is often clearer when each possible variant needs distinct handling or when exhaustive coverage is important.

#### `let else` for early exits

`let else` extracts a value that matches a pattern and sends nonmatching cases through an `else` block. That block must diverge, meaning it must not continue normally; common exits include `return`, `break`, or a call that never returns.

```rust
fn print_username(user: Option<&str>) {
    let Some(username) = user else {
        // Output if user is None: No username was provided
        println!("No username was provided");
        return;
    };

    // Output for Some("Mira"): Username: Mira
    println!("Username: {username}");
}
```

The successful path continues with `username` available. The missing-value path exits the function. This is useful for validating inputs near the beginning of a function and avoiding deeply nested code. `Option` and `Result`, including how to choose an appropriate error response, are studied later.

## Applying Functions and Control Flow Well

Functions and control flow are tools for making a program's intent clear. A few habits help keep that intent visible:

- Give functions names that describe their work and parameters that describe their inputs.
- Keep functions focused, and use return values when callers need a result.
- Use a final expression for ordinary return values; reserve explicit `return` for clear early exits.
- Use `if` for Boolean decisions and `match` when distinct cases should be considered explicitly.
- Keep match arms exhaustive; use `_` only when all remaining cases truly share behavior.
- Choose `for`, `while`, or `loop` according to how iteration ends or what is being traversed.
- Prefer iterator-based loops over manual indexing when processing collection elements.
- Keep nested conditions and loops understandable; extract a helper function when it clarifies the task.

## Chapter Summary

- Functions define reusable operations, take typed parameters, and can return values to their callers.
- A function's final expression is returned when it has no semicolon; a function without another declared return type returns unit `()`.
- Statements perform actions without producing values, while expressions evaluate to values. Blocks, `if`, `match`, and `loop` can be expressions.
- `if` conditions must be Booleans, and all value-producing branches must have compatible types.
- `match` compares a value against patterns and must cover every possible case.
- `if let` focuses on one relevant pattern; `let else` handles a nonmatching pattern by taking a required early exit.
- `loop` repeats until explicitly exited, `while` repeats while a condition is true, and `for` iterates over an iterator.
- `break` exits a loop, `continue` skips to its next iteration, and labels let nested loops target an outer loop.

## Review Questions

1. What is the difference between a function parameter and an argument?
2. How does a function return its final expression, and what does a semicolon change?
3. What does the unit type `()` represent?
4. What is the difference between a statement and an expression?
5. What type must an `if` condition produce, and what must be true of the branches when `if` returns a value?
6. What does exhaustive matching mean, and when is `_` useful?
7. How do `if let` and `let else` differ in how they handle a pattern that does not match?
8. When would you choose `loop`, `while`, or `for`?
9. What do `break` and `continue` do, and how can a label change their target?

## Answer Key

1. A parameter is declared in a function signature; an argument is the value supplied for it at a call.
2. The function's final expression, written without a semicolon, becomes its return value. Adding a semicolon makes it a statement and the body then produces unit instead of that expression's value.
3. Unit represents the absence of a meaningful value. It is the return type of functions that do not declare another return type.
4. A statement performs an action without producing a value. An expression evaluates to a value that can be used by surrounding code.
5. An `if` condition must be `bool`. If the whole `if` produces a value, its branches must produce compatible types.
6. Exhaustive matching means every possible value is covered by an arm. `_` is useful as a catch-all when all otherwise-unmatched values should behave the same way.
7. `if let` may simply skip its block or run an `else` block. `let else` requires the nonmatching branch to exit or otherwise diverge, then makes the extracted value available on the continuing path.
8. Use `loop` for repetition with explicit exits, `while` when a Boolean condition controls repetition, and `for` to process values from an iterator.
9. `break` exits a loop, while `continue` begins its next iteration. A loop label lets either operation target a specific enclosing loop rather than only the innermost one.

## Sources

- [The Rust Programming Language: Functions](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html)
- [The Rust Programming Language: Control Flow](https://doc.rust-lang.org/book/ch03-05-control-flow.html)
- [The Rust Reference: Function items](https://doc.rust-lang.org/reference/items/functions.html)
- [The Rust Reference: Expressions](https://doc.rust-lang.org/reference/expressions.html)
- [The Rust Reference: If and if let expressions](https://doc.rust-lang.org/reference/expressions/if-expr.html)
- [The Rust Reference: Match expressions](https://doc.rust-lang.org/reference/expressions/match-expr.html)
- [The Rust Reference: Patterns](https://doc.rust-lang.org/reference/patterns.html)
- [The Rust Reference: Loops and other breakable expressions](https://doc.rust-lang.org/reference/expressions/loop-expr.html)
