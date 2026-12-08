# Rust Fundamentals

> An introduction to the Rust programming language, its ecosystem, development tools, project structure, compilation process, and fundamental syntax.

## Learning Objectives

By completing this chapter, you should be able to:

- Explain what Rust is and understand its design philosophy.
- Understand Rust's history and development.
- Explain how Rust achieves high performance.
- Compare Rust with C and C++.
- Understand the purpose and functionality of Cargo.
- Use essential Cargo commands.
- Initialize a Rust project using `cargo new` and `cargo init`.
- Understand the structure of a standard Rust project.
- Explain the fundamental syntax of a Rust application.
- Understand macros and distinguish them from ordinary functions.
- Compile, execute, and manage a Rust application.
- Follow recommended practices when developing Rust applications.

# Section 1: Introduction to Rust

## 1.1 What Is Rust?

Rust is a general-purpose, statically typed, compiled programming language designed for performance, reliability, and memory safety.

It was developed to address a fundamental challenge in systems programming: how to build software that provides low-level control and high performance without exposing developers to many of the memory-management problems commonly associated with languages such as C and C++.

Rust achieves this through a combination of:

1. Native compilation.
2. Ownership and borrowing.
3. A strong static type system.
4. Zero-cost abstractions.
5. Compile-time memory-safety checks.

### Key Characteristics

**Performance**

Rust compiles into native machine code and provides direct control over memory and system resources. Its performance is comparable to C and C++ when applications are implemented and optimized appropriately.

**Memory Safety**

Rust introduces an ownership system that manages resource lifetimes and prevents many memory-related errors at compile time.

Examples of problems that safe Rust helps prevent include:

- Use-after-free.
- Double-free.
- Dangling references.
- Data races.
- Invalid memory access caused by certain programming mistakes.

Unlike languages that rely on garbage collection, Rust does not require a garbage collector to manage memory.

**Concurrency Safety**

Rust's ownership and type systems help prevent data races in safe concurrent programs.

This allows developers to build multithreaded applications while receiving strong compile-time guarantees about how data is accessed and shared.

**Static Typing**

Rust is statically typed. The compiler verifies types during compilation rather than relying on runtime type checks for ordinary operations.

This allows many programming errors to be detected before an application executes.

### Common Applications of Rust

Rust is a general-purpose language and is not restricted to systems programming.

Common application areas include:

| **Application Area**                        | **Examples**                                     |
| ------------------------------------------- | ------------------------------------------------ |
| Systems programming                         | Operating system components, memory allocators   |
| Command-line applications                   | Developer tools, terminal utilities              |
| Backend development                         | APIs, networking services                        |
| Infrastructure                              | Databases, proxies, cloud infrastructure         |
| Embedded systems                            | Microcontrollers and hardware                    |
| WebAssembly                                 | Browser-based applications                       |
| Game development                            | Game engines and performance-critical components |
| Examples of projects that use Rust include: |

- Firefox components.
- Tokio, an asynchronous runtime.
- ripgrep, a command-line search utility.
- Servo, an experimental browser engine.

Official resources:

- <https://www.rust-lang.org/>
- <https://doc.rust-lang.org/book/>
- <https://github.com/rust-lang/rust>

## 1.2 History of Rust

Rust originated as a personal project by **Graydon Hoare** in 2006.

Mozilla began sponsoring its development in 2009. The language was publicly announced in 2010 and gradually evolved into a serious systems programming language.

Important milestones include:

| **Year**                                                                                                                                     | **Milestone**                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 2006                                                                                                                                         | Graydon Hoare began developing Rust as a personal project.         |
| 2009                                                                                                                                         | Mozilla began sponsoring Rust development.                         |
| 2010                                                                                                                                         | Rust was publicly announced.                                       |
| 2015                                                                                                                                         | Rust 1.0 was released, establishing its stable release channel.    |
| 2021                                                                                                                                         | The Rust Foundation was established to support the Rust ecosystem. |
| 2025                                                                                                                                         | Rust 2024 Edition became stable with Rust 1.85.                    |
| Rust development is now maintained through an open-source community and project governance structure, with support from the Rust Foundation. |

### Why Was Rust Created?

Traditional systems programming languages provide extensive control over memory and hardware resources. However, that control also creates opportunities for programming errors.

For example, manually managing memory can lead to:

- Accessing memory after it has been released.
- Releasing the same memory more than once.
- Accessing memory outside its valid boundaries.
- Sharing mutable data between threads without proper synchronization.

Rust was designed to retain the performance and control expected from systems programming while providing stronger compile-time guarantees.

Its central design objective is to make memory safety and concurrency safety easier to achieve without requiring a garbage collector.

## 1.3 Why Is Rust Fast?

Rust is known for its performance because of several language and compiler design decisions.

However, an important clarification is necessary:

**Rust is not automatically faster than every other programming language.**

C, C++, and Rust can all produce highly optimized native machine code. Actual performance depends on the compiler, implementation, algorithms, memory access patterns, and runtime behavior.

Rust's performance characteristics primarily come from the following principles.

### A. Ahead-of-Time Compilation

Rust uses ahead-of-time compilation. This means source code is compiled into machine code before the application executes.

The general compilation process is:

```text
Rust Source Code (.rs)
         |
         v
    Rust Compiler
      (rustc)
         |
         v
    Machine Code
         |
         v
   Executable Binary
         |
         v
 Operating System
         |
         v
 Program Execution
```

The resulting executable contains machine instructions that the operating system can load and execute.

This is similar to the compilation model commonly used by C and C++.

### B. No Garbage Collector

Languages such as Java and Go use garbage collection to automatically reclaim memory that is no longer needed.

Rust uses a different approach: **Ownership**.

Every value in Rust has an owner. When the owner goes out of scope, the value's resources are released automatically, unless ownership has been transferred or the value is managed through another mechanism.

Example:

```rust
fn main() {
    let message = String::from("Hello, Rust!");

    println!("{}", message);
}
```

When `message` goes out of scope, its allocated memory is released.

This process does not require a garbage collector to periodically scan the program's memory.

Avoiding garbage collection eliminates garbage-collection pauses and associated runtime overhead. However, this does not mean Rust has no runtime costs. Memory allocation, synchronization, and other operations still have costs.

### C. Zero-Cost Abstractions

An abstraction allows developers to write higher-level code without manually managing every implementation detail.

Rust provides abstractions such as:

- Iterators.
- Generics.
- Traits.
- Closures.
- Pattern matching.

For example:

```rust
fn main() {
    let numbers = vec![1, 2, 3, 4];

    let doubled: Vec<i32> = numbers
        .iter()
        .map(|number| number * 2)
        .collect();

    println!("{:?}", doubled); // [2, 4, 6, 8]
}
```

This code uses iterators to transform a collection.

Rust's compiler can optimize many such abstractions so that they have little or no additional runtime cost compared with an equivalent lower-level implementation.

This is the principle behind zero-cost abstractions: developers should not have to pay unnecessary runtime costs simply for using convenient language features.

### D. Compile-Time Optimization

Rust's compiler performs several optimization processes when generating optimized builds.

These can include:

- Dead-code elimination.
- Function inlining.
- Constant propagation.
- Loop optimization.
- Other LLVM-based optimizations.

Rust uses **LLVM** as its primary backend for native compilation on many supported targets.

The amount of optimization depends on the build configuration and compiler options.

## 1.4 Rust vs. C vs. C++

Rust is frequently compared with C and C++ because all three languages are commonly used for systems programming and performance-critical applications.

However, they have different design philosophies.

| **Characteristic** | **Rust**                                    | **C**                                         | **C++**                              |
| ------------------ | ------------------------------------------- | --------------------------------------------- | ------------------------------------ |
| Compilation        | Ahead-of-time                               | Ahead-of-time                                 | Ahead-of-time                        |
| Performance        | Native, highly optimized                    | Native, highly optimized                      | Native, highly optimized             |
| Memory management  | Ownership and borrowing                     | Primarily manual                              | RAII, smart pointers, manual control |
| Garbage collector  | No                                          | No                                            | No                                   |
| Memory safety      | Strong guarantees in safe Rust              | Largely programmer-dependent                  | Largely programmer-dependent         |
| Static typing      | Yes                                         | Yes                                           | Yes                                  |
| Concurrency safety | Strong compile-time guarantees in safe Rust | Largely programmer-dependent                  | Largely programmer-dependent         |
| Generics           | Yes                                         | No native generics                            | Yes, templates                       |
| Learning curve     | Steep initially                             | Small language, challenging memory management | Complex language and ecosystem       |

### Where Rust Has Advantages

**Memory Safety**

Safe Rust enforces ownership and borrowing rules that prevent many memory-safety errors during compilation.

C and C++ provide greater responsibility and flexibility to developers when managing pointers, object lifetimes, and memory.

**Concurrency Safety**

Rust's type system helps prevent data races in safe concurrent code. This is particularly useful when developing applications that rely on multiple threads.

**Modern Type System**

Rust provides features such as:

- Algebraic data types through enums.
- Pattern matching.
- Traits.
- Generics.
- Ownership and borrowing.
- Explicit error handling.

These features encourage developers to express program requirements through types and compile-time checks.

### Where C and C++ Still Have Advantages

C and C++ have extensive ecosystems, mature libraries, established development workflows, and decades of production use.

C remains particularly important in embedded systems, operating systems, and hardware-related development.

C++ is widely used in game engines, graphics, high-performance computing, and large software systems.

Rust also has trade-offs:

- Its ownership and lifetime system requires time to understand.
- Compilation can be relatively slow in large projects.
- Some libraries and ecosystems are less mature than their C and C++ equivalents.
- Interoperability with existing C and C++ systems can require additional work.

### Conclusion

Rust is not universally better than C or C++.

However, Rust offers a particularly strong combination of native performance, memory safety, and concurrency safety.

It is a compelling choice when these characteristics are important to an application's requirements.

# Section 2: Understanding Cargo

## 2.1 What Is Cargo?

Cargo is Rust's official build system and package manager.

It is the primary tool used to create, configure, build, run, test, and manage Rust projects.

Cargo is included in the standard Rust installation when Rust is installed through `rustup`.

> To learn more on how to install Rust using rustup (the official recommended method), visit this link: <https://www.rust-lang.org/>

Cargo has several responsibilities:

1. Project creation and initialization.
2. Dependency management.
3. Compilation and build orchestration.
4. Test execution.
5. Documentation generation.
6. Workspace management.

Instead of manually invoking the Rust compiler for every operation, developers generally use Cargo to manage the development workflow.

### Cargo and rustc

It is important to understand the distinction between these two tools.

| **Tool**                                             | **Responsibility**                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------- |
| `rustc`                                              | Compiles Rust source code.                                                  |
| `cargo`                                              | Manages projects, dependencies, builds, tests, and other development tasks. |
| Cargo invokes `rustc` when compilation is necessary. |

Conceptually:

```text
Developer
 |
 v
  Cargo
 |
 v
  rustc
 |
 v
Executable Binary
```

Cargo also handles dependency resolution, build configuration, and other project-related operations.

## 2.2 How Cargo Works

Cargo uses a project manifest named `Cargo.toml`. This file describes the package, its configuration, and its dependencies.

Consider this simplified example:

```toml
[package]
name = "hello-rust"
version = "0.1.0"
edition = "2024"

[dependencies]
```

The `[package]` section contains package metadata.

The `[dependencies]` section specifies external dependencies.

When Cargo builds a project, it generally performs the following operations:

1. Reads the project manifest.
2. Resolves dependencies.
3. Determines which source files need compilation.
4. Invokes the Rust compiler.
5. Produces the necessary build artifacts.
6. Reports compilation results.

Cargo also maintains build information to avoid recompiling unchanged code unnecessarily.

## 2.3 Essential Cargo Commands

The following commands are important for everyday Rust development.

### Project Management

Create a new project:

```bash
cargo new my-project
```

Initialize an existing directory:

```bash
cargo init
```

Display Cargo version:

```bash
cargo --version
```

### Development and Compilation

Check source code:

```bash
# Checks the project for compilation errors without producing the final exec.
cargo check
```

Compile the project:

```bash
# Builds the project using the default development profile.
cargo build
```

Compile and execute the project:

```bash
# Builds the application if necessary and executes it.
cargo run
```

Build an optimized release version:

```bash
# Uses the release profile, which enables optimizations by default.
cargo build --release
```

Run the release version:

```bash
cargo run --release
```

### Testing and Documentation

Run tests:

```bash
# Executes the project's tests.
cargo test
```

Generate documentation:

```bash
# Generates documentation for the project and its dependencies.
cargo doc
```

Generate and open documentation:

```bash
cargo doc --open
```

### Dependency Management

Add a dependency:

```bash
# Adds a dependency to the project manifest.
cargo add serde
```

Remove a dependency:

```bash
# Removes a dependency from the project manifest.
cargo remove serde
```

Display dependency information:

```bash
# Displays the dependency tree.
cargo tree
```

### Formatting and Linting

Format Rust source code:

```bash
cargo fmt
```

Check formatting without modifying files:

```bash
cargo fmt --check
```

Run Clippy:

```bash
# Clippy provides additional linting and suggestions for improving Rust code.
cargo clippy
```

### Command Summary

| **Command**             | **Purpose**                            |
| ----------------------- | -------------------------------------- |
| `cargo new`             | Create a new project                   |
| `cargo init`            | Initialize an existing directory       |
| `cargo check`           | Check compilation                      |
| `cargo build`           | Build a development executable         |
| `cargo run`             | Build and execute                      |
| `cargo build --release` | Build an optimized executable          |
| `cargo run --release`   | Build and execute an optimized version |
| `cargo test`            | Run tests                              |
| `cargo doc`             | Generate documentation                 |
| `cargo add`             | Add a dependency                       |
| `cargo remove`          | Remove a dependency                    |
| `cargo tree`            | Display dependencies                   |
| `cargo fmt`             | Format source code                     |
| `cargo clippy`          | Run additional lints                   |

## 2.4 Development and Release Profiles

Cargo provides different build profiles.

The two most important profiles are:

**Development Profile**

Used during everyday development.

```bash
cargo build
```

By default, this profile prioritizes faster compilation and includes debugging information.

The resulting executable is normally stored in:

```text
target/debug/
```

**Release Profile**

Used for optimized builds.

```bash
cargo build --release
```

The release profile enables compiler optimizations by default.

The resulting executable is normally stored in:

```text
target/release/
```

Release builds generally take longer to compile but can produce faster-running applications. The actual performance difference depends on the application.

# Section 3: Creating Your First Rust Project

## 3.1 Understanding `cargo new`

Cargo provides two primary commands for initializing Rust projects:

- `cargo new`
- `cargo init`

Although they are related, they serve different purposes.

### cargo new

Creates a new project directory and initializes a Rust package inside it.

Example:

```bash
cargo new hello-rust
```

Cargo creates a directory named `hello-rust` and generates the default project files. This is useful when starting a completely new project.

### cargo init

Initializes a Rust package inside an existing directory.

Example:

```bash
mkdir hello-rust
cd hello-rust

cargo init
```

Cargo generates the project files in the current directory rather than creating another project directory.

This is useful when you already have a directory containing files or an existing project structure.

### Difference Between cargo new and cargo init

| Feature                        | `cargo new`            | `cargo init`                       |
| ------------------------------ | ---------------------- | ---------------------------------- |
| Creates a project directory    | Yes                    | No                                 |
| Initializes a Cargo package    | Yes                    | Yes                                |
| Requires an existing directory | No                     | Yes                                |
| Generates `Cargo.toml`         | Yes                    | Yes                                |
| Generates source files         | Yes                    | Yes                                |
| Typical use                    | Starting a new project | Initializing an existing directory |

### Creating Different Project Types

By default, Cargo creates a binary application.

```bash
cargo new hello-rust
```

To create a library project:

```bash
cargo new my-library --lib
```

A binary application produces an executable.

A library project produces a library that other Rust applications can use.

For this chapter, we will focus on binary applications.

## 3.2 Understanding the Generated Project Structure

After executing:

```bash
cargo new hello-rust
```

Cargo generates a project structure similar to this:

```text
hello-rust/
├── .git/
├── .gitignore
├── Cargo.toml
└── src/
    └── main.rs
```

The exact output may vary depending on your Cargo version and environment. For example, Cargo may initialize a Git repository automatically.

Let's examine each component.

### `.git/`

Contains Git repository metadata when Cargo initializes a Git repository. It tracks repository configuration, commits, branches, and other version-control information.

This directory is managed by Git and should not be manually modified.

### `.gitignore`

Specifies files and directories that Git should ignore. Cargo normally includes an entry for the `target` directory.

Example:

```gitignore
/target
```

Build artifacts should generally not be committed to Git because they can be regenerated.

### `Cargo.toml`

The package manifest. It contains project metadata, dependencies, and configuration.

Example:

```toml
[package]
name = "hello-rust"
version = "0.1.0"
edition = "2024"

[dependencies]
```

Explanation:

| **Field**                                                                                           | **Purpose**           |
| --------------------------------------------------------------------------------------------------- | --------------------- |
| `name`                                                                                              | Package name          |
| `version`                                                                                           | Package version       |
| `edition`                                                                                           | Rust language edition |
| `[dependencies]`                                                                                    | External dependencies |
| The Rust edition determines which edition-specific language rules and compatibility behavior apply. |

It does not represent the year the application was created.

### `src/`

The conventional directory for application source code.

For a binary application, the default entry point is:

```text
src/main.rs
```

As projects grow, additional modules and source files are generally organized inside this directory.

### `src/main.rs`

The main source file of a binary Rust application.

Cargo uses this file as the default binary entry point.

## 3.3 Understanding the Generated Rust Code

Open `src/main.rs`.

Cargo generates:

```rust
fn main() {
    println!("Hello, world!");
}
```

Although this program is small, it introduces several important Rust concepts.

Let's examine it syntax by syntax.

### A. Function Declaration

```rust
fn main() {
}
```

The keyword `fn` declares a function. In this example, the function is named `main`. The opening and closing braces define the function body.

The `main` function is the entry point of a standard Rust binary application.

When the operating system starts the executable, Rust's runtime startup machinery eventually transfers control to this function.

### B. Macro Invocation

```rust
println!("Hello, world!");
```

`println!` is a macro provided by Rust's standard library. The exclamation mark indicates a macro invocation. It prints formatted text to standard output and appends a newline.

We will examine macros in greater detail in Section 3.4.

### C. String Literal

```rust
"Hello, world!"
```

This is a string literal. It represents text embedded directly in the source code. We will explore strings and their memory behavior in a later chapter.

### D. Semicolon

```rust
println!("Hello, world!");
```

The semicolon terminates the statement.

Rust distinguishes between statements and expressions. This distinction becomes particularly important when learning function return values and control flow.

### Complete Program

```rust
fn main() {
    println!("Hello, world!");
}
```

This is a complete and valid Rust binary application.

## 3.4 Understanding Macros

**Macros** are an important feature of Rust.

Before learning how to use them, we need to understand what they are and why they exist.

### What Is a Macro?

A macro is a metaprogramming mechanism that generates code.

In Rust, macro expansion takes place during compilation, before the resulting program executes.

Macros allow developers to generate code based on patterns, inputs, and other information supplied to the macro.

Unlike ordinary functions, macros can provide flexible syntax and generate code structures that cannot be expressed through ordinary function parameters and return values alone.

### Macro Invocation

A macro invocation is the act of using a macro.

For example:

```rust
println!("Hello, Rust!");
```

The `println!` expression is a macro invocation. The exclamation mark (`!`) is Rust's conventional syntax for invoking macros.

### Macro Definition

Rust provides a declarative macro system using `macro_rules!`.

Example:

```rust
macro_rules! say_hello {
    () => {
        println!("Hello!");
    };
}
```

This defines a macro named `say_hello`.

The macro can then be invoked:

```rust
fn main() {
    say_hello!();
}
```

Conceptually, the compiler expands the invocation into:

```rust
fn main() {
    println!("Hello!");
}
```

This is a simplified illustration of macro expansion. The macro generates Rust code that is subsequently compiled.

### Macro vs. Ordinary Function

Consider an ordinary function:

```rust
fn greet(name: &str) {
    println!("Hello, {}!", name);
}

fn main() {
    greet("User");
}
```

The function `greet` already exists as part of the program.

When `greet("User")` executes, the program calls that function with the supplied argument.

Now consider a macro:

```rust
macro_rules! greet {
    ($name:expr) => {
        println!("Hello, {}!", $name);
    };
}

fn main() {
    greet!("User");
}
```

The macro invocation is expanded into Rust code during compilation.

### Comparison

| Characteristic                                                                                                                                      | Ordinary Function                       | Macro                                          |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------------------------------------------- |
| Syntax                                                                                                                                              | `greet()`                               | `greet!()`                                     |
| Definition                                                                                                                                          | `fn`                                    | `macro_rules!` or procedural macro             |
| Main purpose                                                                                                                                        | Encapsulate reusable behavior           | Generate code                                  |
| Arguments                                                                                                                                           | Must match declared parameters          | Can match flexible token patterns              |
| Expansion                                                                                                                                           | Not expanded as source code             | Expanded during compilation                    |
| Runtime execution                                                                                                                                   | Executes when called                    | Generated code executes when appropriate       |
| Type checking                                                                                                                                       | Function body and call are type-checked | Generated code is type-checked after expansion |
| An important distinction is that macros do not simply execute earlier than functions. They generate code that becomes part of the compiled program. |

### Why Does Rust Need Macros?

Macros provide capabilities that ordinary functions cannot directly provide.

**1. Flexible Input**

Macros can accept different numbers and patterns of arguments.

For example:

```rust
println!("Hello!");
println!("Name: {}", "User");
println!("Name: {}, Age: {}", "User", 25);
```

An ordinary Rust function cannot directly declare arbitrary variadic parameters in the same way.

**2. Code Generation**

Macros can generate repetitive code automatically.

This is particularly useful when implementing similar structures or operations across multiple types.

**3. Flexible Syntax**

Macros can introduce convenient syntax for particular operations.

For example:

```rust
let numbers = vec![1, 2, 3, 4, 5];
```

The `vec!` macro provides convenient syntax for creating a vector.

### Are Macros Exclusive to Rust?

No.

Macros are available in several programming languages, although their implementation and capabilities differ.

Examples include:

| Language                                                                          | Macro System                                     |
| --------------------------------------------------------------------------------- | ------------------------------------------------ |
| Rust                                                                              | Declarative and procedural macros                |
| C                                                                                 | Preprocessor macros                              |
| C++                                                                               | Preprocessor macros and template metaprogramming |
| Lisp                                                                              | Powerful symbolic macro systems                  |
| Elixir                                                                            | Compile-time metaprogramming                     |
| Julia                                                                             | Metaprogramming and macros                       |
| Rust's macro system is particularly integrated with its compiler and type system. |

### Types of Rust Macros

Rust primarily provides two major categories.

**Declarative Macros**

Defined using `macro_rules!`.

They match input patterns and generate corresponding Rust code.

Example:

```rust
macro_rules! square {
    ($number:expr) => {
        $number * $number
    };
}

fn main() {
    let result = square!(5);

    println!("{}", result);
}
```

**Procedural Macros**

Procedural macros operate on Rust syntax and generate Rust code.

They are commonly used for:

- Derive implementations.
- Attribute-based code generation.
- Custom function-like macros.

For example, you may encounter:

```rust
#[derive(Debug, Clone)]
struct User {
    name: String,
}
```

The `derive` attribute invokes compiler-supported procedural macro functionality to generate trait implementations.

We will study these macro systems in more detail when we reach advanced Rust concepts.

### When Should You Use Macros?

Use macros when code generation or flexible syntax provides a meaningful advantage.

Common situations include:

- Generating repetitive implementations.
- Creating convenient domain-specific syntax.
- Implementing functionality that requires flexible argument patterns.
- Generating trait implementations.
- Building reusable abstractions that cannot be expressed cleanly through functions or traits.

### Macro Best Practices

1. Prefer ordinary functions when they can solve the problem.
2. Avoid introducing macros simply to reduce a small amount of repeated code.
3. Keep macro behavior predictable.
4. Avoid unnecessarily complex macro definitions.
5. Document non-obvious macro behavior.
6. Use established standard-library macros when appropriate.
7. Consider whether a trait, generic function, or ordinary abstraction would be simpler.

**General principle:** Functions should be your default abstraction. Use macros when their code-generation capabilities provide a genuine benefit.

### Common Standard Library Macros

| Macro        | Purpose                                  |
| ------------ | ---------------------------------------- |
| `println!`   | Prints formatted text with a newline     |
| `print!`     | Prints formatted text without a newline  |
| `format!`    | Creates a formatted `String`             |
| `vec!`       | Creates a vector                         |
| `assert!`    | Checks whether a condition is true       |
| `assert_eq!` | Checks whether two expressions are equal |
| `panic!`     | Triggers a panic                         |

# Section 4: Compiling and Running Your First Rust Program

Now that we understand Rust, Cargo, project initialization, and the fundamental syntax, we can finally compile and execute our first application.

## 4.1 Understanding the Compilation Process

Rust source code cannot normally be executed directly by the operating system. It must first be compiled into an executable binary.

Consider this source file:

```rust
fn main() {
    println!("Hello, world!");
}
```

The file is named:

```text
src/main.rs
```

When we execute:

```bash
cargo build
```

Cargo invokes the Rust compiler and generates the executable.

The general process is:

```text
   main.rs
   |
   v
 Cargo
   |
   v
 rustc
   |
   v
Compiled Binary
   |
   v
 target/debug/
```

The resulting binary can be executed by the operating system.

## 4.2 Building the Application

Navigate to the project directory:

```bash
cd hello-rust
```

Execute:

```bash
cargo build
```

If compilation succeeds, Cargo reports a successful build.

Cargo generates a directory named `target`.

The project now looks similar to:

```text
hello-rust/
├── .git/
├── .gitignore
├── Cargo.lock
├── Cargo.toml
├── src/
│   └── main.rs
└── target/
    └── debug/
        ├── build/
        ├── deps/
        ├── examples/
        ├── incremental/
        ├── .fingerprint/
        ├── hello-rust
        └── hello-rust.d
```

The exact contents depend on the compiler, build configuration, and dependencies.

### Understanding the Generated Files

**`Cargo.lock`**

Records the resolved dependency versions for the project. It helps ensure that builds use consistent dependency versions.

For application projects, committing `Cargo.lock` to version control is generally recommended.

For published libraries, the lockfile is generally not used to constrain downstream users' dependency resolution.

**`target/`**

Contains generated build artifacts. It is managed by Cargo and should normally be excluded from Git.

**`target/debug/`**

Contains artifacts produced by the development build profile.

**`target/debug/hello-rust`**

The executable binary generated by the compiler on Linux.

**`target/debug/deps/`**

Contains dependency-related build artifacts.

**`target/debug/incremental/`**

Contains information used to support incremental compilation.

**`target/debug/build/`**

Contains output and artifacts from build scripts.

**`target/debug/.fingerprint/`**

Contains build fingerprint information used by Cargo to determine whether compilation outputs are still valid.

You generally do not need to interact with these generated files manually.

## 4.3 Executing the Compiled Binary

After successfully building the application, you can execute the binary directly.

On Linux:

```bash
./target/debug/hello-rust
```

Expected output:

```text
Hello, world!
```

Notice that we are executing a file rather than asking Cargo to run the application. This is possible because the compiler has already generated an executable binary.

### Why Is This Similar to C?

C follows a comparable compilation model.

Consider a simple C application:

```c
#include <stdio.h>

int main(void) {
    printf("Hello, world!\n");
    return 0;
}
```

Compile it:

```bash
gcc main.c -o hello
```

Execute it:

```bash
./hello
```

Rust follows the same general principle:

1. Write source code.
2. Compile the source code.
3. Generate an executable binary.
4. Execute the binary.

Example:

```bash
cargo build
./target/debug/hello-rust
```

The underlying compiler toolchains are different, but both workflows produce native executables that the operating system can execute.

## 4.4 Running an Application Using Cargo

Instead of manually building and executing the binary, Cargo provides:

```bash
cargo run
```

This command performs two main operations:

1. Builds the application if necessary.
2. Executes the resulting binary.

For everyday development, this is generally the most convenient approach.

Example:

```bash
cargo run
```

Output:

```text
Hello, world!
```

Cargo also supports release execution:

```bash
cargo run --release
```

This builds and executes the optimized release version.

## 4.5 Why Does Rust Need to Recompile After Code Changes?

Consider the following source code:

```rust
fn main() {
    println!("Hello, world!");
}
```

After compilation, the compiler generates machine code representing the program.

Now modify the source:

```rust
fn main() {
    println!("Hello, User!");
}
```

The previously generated binary still contains the instructions from the previous source code. Changing `main.rs` does not automatically modify an already compiled executable.

Therefore, the source code must be compiled again to produce an updated binary.

The compilation process is:

```text
Original Source Code
         |
         v
    Compilation
         |
         v
    Original Binary

      Modify Code
         |
         v
     Updated Source
         |
         v
    Recompilation
         |
         v
     Updated Binary
```

This is a fundamental characteristic of compiled programming languages.

## 4.6 Incremental Compilation

Recompiling an application does not necessarily mean recompiling every source file from scratch. `Cargo` and `rustc` use build information to determine which parts of a project need rebuilding.

Rust supports incremental compilation in the development profile. When possible, unchanged compilation work can be reused. This helps reduce compilation time during development.

However, changes to certain files, dependencies, compiler options, or build configurations can trigger broader recompilation.

## 4.7 Recommended Development Workflow

For everyday Rust development, the following workflow is recommended.

**Step 1: Check the code**

```bash
cargo check
```

This provides quick compiler feedback without generating the final executable.

**Step 2: Format the code**

```bash
cargo fmt
```

This applies standard Rust formatting conventions.

**Step 3: Run Clippy**

```bash
cargo clippy
```

This checks for additional issues and suggests improvements.

**Step 4: Execute the application**

```bash
cargo run
```

**Step 5: Run tests**

```bash
cargo test
```

**Step 6: Build an optimized version when needed**

```bash
cargo build --release
```

### Recommended Practices

- Use `cargo check` frequently while developing.
- Use `cargo run` to build and execute applications.
- Use `cargo fmt` to maintain consistent formatting.
- Use `cargo clippy` to identify potential improvements.
- Use `cargo test` to verify application behavior.
- Use release builds when preparing an application for distribution or performance testing.
- Do not commit the `target/` directory.
- Commit `Cargo.lock` for application projects.
- Avoid manually modifying generated build artifacts.

# Section 5: Understanding the Rust Toolchain

## 5.1 What Is a Rust Toolchain?

A toolchain is a collection of tools required to develop, compile, test, and maintain software.

In Rust, the toolchain consists of several components that work together to provide a complete development environment.

The primary components include:

| **Component**                                                                                      | **Purpose**                                                              |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `rustc`                                                                                            | Rust compiler. Translates Rust source code into executable machine code. |
| `cargo`                                                                                            | Build system and package manager.                                        |
| `rustup`                                                                                           | Rust toolchain installer and manager.                                    |
| `rustfmt`                                                                                          | Formats Rust source code according to standard formatting conventions.   |
| `clippy`                                                                                           | Provides additional compiler lints and code-quality suggestions.         |
| `rust-analyzer`                                                                                    | Provides language intelligence for editors and IDEs.                     |
| These tools serve different responsibilities but work together throughout the development process. |

## 5.2 Understanding Rustup

`rustup` is the official Rust toolchain installer and manager. It manages Rust installations, toolchain versions, components, and compilation targets.

Instead of manually installing and configuring each Rust tool, developers can use rustup to manage their development environment.

Rustup provides several capabilities:

- Install Rust toolchains.
- Update Rust versions.
- Switch between toolchain versions.
- Install additional toolchain components.
- Manage compilation targets.
- Select toolchains for individual projects.

### Verify Rustup Installation

Check the installed rustup version:

```bash
rustup --version
```

Display the active Rust compiler version:

```bash
rustc --version
```

Display the active Cargo version:

```bash
cargo --version
```

Display the installed Rust toolchain configuration:

```bash
rustup show
```

### Installing Rust

The recommended installation method is through the official `rustup` installer.

Official installation instructions:
<https://www.rust-lang.org/tools/install>

On Arch Linux, rustup is also available through the distribution's package repositories:

```bash
sudo pacman -S rustup
```

After installing rustup, install the stable Rust toolchain:

```bash
rustup default stable
```

This selects the stable toolchain as the default for your Rust environment.

## 5.3 Rust Release Channels

Rust provides different release channels to accommodate different development requirements.

There are three primary channels:

| **Channel** | **Description**                                | **Recommended Usage**                    |
| ----------- | ---------------------------------------------- | ---------------------------------------- |
| Stable      | Officially released Rust version               | General development and production       |
| Beta        | Preview of the next stable release             | Testing upcoming changes                 |
| Nightly     | Development version with experimental features | Experimentation and compiler development |

### Stable

The stable channel is the recommended choice for most Rust developers.

Install or update it using:

```bash
rustup update stable
```

Set it as the default:

```bash
rustup default stable
```

### Beta

The beta channel provides a preview of changes expected in the next stable release.

Install it using:

```bash
rustup toolchain install beta
```

### Nightly

The nightly channel provides access to experimental Rust features.

Install it using:

```bash
rustup toolchain install nightly
```

Some language features are only available through nightly builds and require explicit feature declarations.

Nightly should not be the default choice for ordinary application development.

### Switching Between Toolchains

To select a different default toolchain:

```bash
rustup default stable
```

Or:

```bash
rustup default nightly
```

To execute a command using a particular toolchain without changing the default:

```bash
cargo +nightly check
```

This runs Cargo using the nightly toolchain.

**Best practice:** Use stable for regular development. Introduce beta or nightly only when a project has a specific requirement.

## 5.4 Understanding Rust Toolchain Components

Rustup manages the compiler and additional components that extend the development environment.

### A. rustc

`rustc` is the Rust compiler.

Its responsibility is to compile Rust source code into machine code or other supported compilation outputs.

Example:

```bash
rustc main.rs
```

This compiles `main.rs` directly.

For a simple binary on Linux, the resulting executable is normally named:

```text
main
```

Execute it using:

```bash
./main
```

Although direct compiler invocation is useful for understanding how Rust compilation works, Cargo is generally preferred for managing real projects.

### B. Cargo

Cargo manages the Rust development workflow.

Common operations include:

```bash
cargo new
cargo check
cargo build
cargo run
cargo test
cargo doc
```

Cargo also handles dependency resolution and project configuration.

### C. rustfmt

`rustfmt` is the official Rust source-code formatter. It applies consistent formatting conventions to Rust source files.

Check whether rustfmt is installed:

```bash
rustfmt --version
```

Format the current Cargo project:

```bash
cargo fmt
```

Check formatting without modifying files:

```bash
cargo fmt --check
```

Formatting code consistently improves readability and makes collaboration easier.

### D. Clippy

Clippy is a collection of additional Rust lints.

It identifies suspicious code, common mistakes, unnecessary complexity, and opportunities to write more idiomatic Rust.

Check whether Clippy is installed:

```bash
cargo clippy --version
```

Run Clippy:

```bash
cargo clippy
```

Run Clippy while treating warnings as errors:

```bash
cargo clippy -- -D warnings
```

This is particularly useful in continuous integration because it prevents new Clippy warnings from passing unnoticed.

### E. rust-analyzer

`rust-analyzer` is a language server for Rust.

It provides editor features such as:

- Code completion.
- Go to definition.
- Find references.
- Inline diagnostics.
- Type information.
- Code actions.
- Refactoring support.

It communicates with editors through the **Language Server Protocol (LSP)**.

For **Neovim** users, rust-analyzer can be integrated through an LSP client such as Neovim's built-in LSP configuration.

Official documentation:
<https://rust-analyzer.github.io/>

## 5.5 Managing Rust Components

Rustup provides commands to manage additional toolchain components.

Display installed components:

```bash
rustup component list --installed
```

Install rustfmt:

```bash
rustup component add rustfmt
```

Install Clippy:

```bash
rustup component add clippy
```

Remove a component:

```bash
rustup component remove clippy
```

Update the installed toolchain and its components:

```bash
rustup update
```

Components are associated with a specific toolchain. If you use multiple toolchains, you may need to install the required components for each one.

## 5.6 Understanding Compilation Targets

A compilation target specifies the platform and architecture for which Rust should generate executable code.

For example, different targets may represent:

- Linux on x86-64.
- Linux on ARM64.
- Windows on x86-64.
- macOS on ARM64.
- WebAssembly.

Rust uses target triples to identify these compilation environments.

Example:

```text
x86_64-unknown-linux-gnu
```

This target represents a 64-bit x86 Linux environment using the GNU system ABI.

**Display Installed Targets**

```bash
rustup target list --installed
```

**Display Available Targets**

```bash
rustup target list
```

**Add a Target**

For example, to add the WebAssembly System Interface target:

```bash
rustup target add wasm32-wasip1
```

**Compile for a Specific Target**

```bash
cargo build --target wasm32-wasip1
```

Cargo places the resulting artifacts in a target-specific directory under `target/`.

Cross-compilation may also require additional platform-specific tools, linkers, libraries, or SDKs.

**Important:** Adding a target does not automatically install every external tool needed to produce a working executable for that platform.

## 5.7 Project-Specific Toolchain Configuration

Rustup supports project-specific toolchain configuration. This is useful when different projects require different Rust versions or release channels.

Create a file named:

```text
rust-toolchain.toml
```

Example:

```toml
[toolchain]
channel = "stable"
components = ["rustfmt", "clippy"]
```

When working inside that project directory, rustup selects the configured toolchain. It can also install missing components when required.

You can specify a particular version:

```toml
[toolchain]
channel = "1.85.0"
components = ["rustfmt", "clippy"]
```

This can be useful when maintaining a project that requires a specific compiler version.

For new projects, prefer stable unless there is a documented reason to pin a specific toolchain.

## 5.8 Recommended Rust Development Environment

A practical Rust development environment should include:

| Tool          | Recommendation                               |
| ------------- | -------------------------------------------- |
| Rustup        | Manage Rust installations and toolchains     |
| Stable Rust   | Primary development toolchain                |
| Cargo         | Project and dependency management            |
| rustfmt       | Automatic source formatting                  |
| Clippy        | Code-quality analysis                        |
| rust-analyzer | Editor integration and language intelligence |
| Git           | Version control                              |
| Neovim        | Code editor                                  |

### Recommended Initial Setup

Install the stable toolchain:

```bash
rustup default stable
```

Install the recommended components:

```bash
rustup component add rustfmt clippy
```

Verify the installation:

```bash
rustc --version
cargo --version
rustup --version
rustfmt --version
cargo clippy --version
```

Check the active toolchain:

```bash
rustup show
```

### Recommended Development Practices

1. Use the stable toolchain for ordinary application development.
2. Keep Rustup and installed toolchains updated.
3. Use Cargo rather than manually invoking `rustc` for regular project development.
4. Run `cargo fmt` to maintain consistent formatting.
5. Run `cargo clippy` to identify potential improvements.
6. Use rust-analyzer for editor integration.
7. Use project-specific toolchain configuration when reproducibility requires it.
8. Avoid using nightly features unless the project genuinely requires them.
9. Document any non-standard toolchain requirements in the project README.

## 5.9 Summary

The Rust toolchain provides the complete collection of tools required to develop Rust applications.

The most important distinction is:

- `rustup` manages Rust toolchains.
- `rustc` compiles Rust source code.
- `cargo` manages projects and the development workflow.
- `rustfmt` formats source code.
- `clippy` analyzes code and provides additional linting.
- `rust-analyzer` provides language intelligence to editors.

Understanding these tools will make it easier to configure, maintain, and develop Rust applications consistently.

---

## References

The following official resources are recommended for further reading.

1. The Rust Programming Language: <https://doc.rust-lang.org/book/>
2. The Rust Reference: <https://doc.rust-lang.org/reference/>
3. The Cargo Book: <https://doc.rust-lang.org/cargo/>
4. The Rust Standard Library: <https://doc.rust-lang.org/std/>
5. The Rust Compiler Documentation: <https://doc.rust-lang.org/rustc/>
6. The Rust Edition Guide: <https://doc.rust-lang.org/edition-guide/>
7. The Rust Foundation: <https://foundation.rust-lang.org/>
