# Introduction to Rust

Rust is a general-purpose programming language for building software that needs to be efficient, dependable, and maintainable. It gives programmers control over system resources while asking the compiler to check many rules that are often left to runtime behavior or programmer discipline in other languages.

This chapter places Rust in context: where it came from, what problems its design addresses, how its ecosystem is organized, and what happens when a Rust program is built. It concludes with a small Cargo project. Later chapters explain the language features introduced here in detail.

## Rust in Context

Rust is **statically typed**: types are checked during compilation, before a program runs. It is **compiled**: source code is translated into a form suitable for a chosen target. It is **general-purpose**: the same language can be used for command-line applications, libraries, network services, embedded programs, and many other kinds of software.

Rust is also commonly called a **systems programming language**. This describes its ability to work close to operating systems, memory, hardware, and other resources. It does not mean Rust is useful only for low-level software. The language includes high-level features such as pattern matching, generics, iterators, and expressive types, so it can serve in application code as well.

These terms describe different properties, not a guarantee of quality. Rust does not make a program automatically fast, correct, secure, or easy to maintain. It provides mechanisms that help developers reason about those qualities, while the design of the program and its dependencies still matter.

#### A systems language with high-level tools

Systems software often needs to manage memory, respond predictably to input, share data across threads, and interact with a specific platform. A systems language should offer control over these concerns without making every operation unnecessarily difficult to express.

Rust combines low-level control with abstractions that can be checked and optimized by the compiler. For example, a developer can use an iterator to describe a transformation over a collection rather than manually managing indexes. The compiler can often generate efficient code for that abstraction. Whether an implementation performs well still depends on the data structures, algorithms, target, and workload.

Rust can target native platforms and other environments such as WebAssembly. A Rust project can produce an executable, a reusable library, or another target-specific artifact. The target and the libraries used determine what runtime support and platform facilities are available. Rust's official site describes its design goals and some of its application areas in more detail ([Rust](https://www.rust-lang.org/)).

> **Info**
> Rust is systems-capable without being limited to systems software. The same language features can support low-level components and higher-level applications.

## The Development of Rust

Rust's history includes both an early period of experimentation and a later commitment to compatibility. The language's present design reflects years of work by contributors across the project, not just the choices made by its initial author.

| Year | Event                                                                                                                               |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 2006 | Graydon Hoare began Rust as a personal project.                                                                                     |
| 2009 | Mozilla began sponsoring Rust's development.                                                                                        |
| 2010 | Rust was publicly announced.                                                                                                        |
| 2015 | Rust 1.0 was released on May 15, establishing the stable release channel and compatibility commitment.                              |
| 2018 | The Rust 2018 edition introduced a coordinated set of language changes while allowing projects to remain on their existing edition. |
| 2021 | The Rust 2021 edition was released, and the Rust Foundation was formed to support the project and its ecosystem.                    |
| 2025 | Rust 2024 became stable with Rust 1.85.                                                                                             |

#### From experimentation to stability

Before Rust 1.0, the project changed rapidly. Experimentation helped the contributors explore the language's design, but frequent breaking changes made it difficult to maintain real applications and libraries. Rust 1.0 marked a turning point: stable Rust would be developed under compatibility expectations so that projects could continue to build as the compiler evolved.

The 1.0 release did not freeze the language. New stable releases continue to add features and improve the compiler, standard library, and tools. Compatibility commitments shape how those improvements are introduced. Editions provide an additional mechanism for changes that need a coordinated transition.

This history is useful when evaluating examples found online. Code written for pre-1.0 Rust may reflect a language that no longer exists. Later code may still compile but use an older style or omit newer features. When accuracy matters, confirm behavior against current official documentation.

#### Rust is a community project

Mozilla's early support was important, but the Rust project grew into a wider open-source effort. Today, contributors work across the language, compiler, standard library, Cargo, documentation, and other parts of the ecosystem. The Rust Foundation supports the project with organizational and ecosystem resources; it is distinct from the Rust Project, which develops the language and tools.

The details of governance and project teams can change over time. The official governance pages and project announcements are the best place to check current structures and processes.

## The Problems Rust Tries to Address

Software that controls memory and other resources can be efficient, but it is easy to misuse those resources. A program may read memory after it has been released, release the same allocation twice, or access a location outside an allocation. In concurrent software, separate threads may access shared data without proper coordination.

These errors can cause crashes, incorrect results, or security vulnerabilities. Preventing them is important in systems software because the code often runs for long periods, handles untrusted input, or provides services that other software depends on.

#### Different resource-management models

Languages use different strategies to manage memory and other resources. The following comparison is intentionally broad; real languages and programs can combine several techniques.

| Model              | General approach                                                                | Tradeoff                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Manual management  | Programmers explicitly allocate resources and arrange for cleanup.              | Offers control, but correctness depends heavily on code and conventions.                                                      |
| Garbage collection | A runtime system identifies memory that is no longer reachable and reclaims it. | Reduces manual memory cleanup, but requires runtime work and support.                                                         |
| Rust ownership     | The compiler checks rules about who owns a value and how it may be accessed.    | Avoids a tracing garbage collector for ordinary owned values, but requires programs to satisfy ownership and borrowing rules. |

Rust does not remove resource management from programming. It makes ownership explicit in the language and checks many of its rules during compilation. When an owned value is no longer needed, Rust runs its cleanup behavior as the value leaves its scope or ownership is otherwise relinquished.

This chapter does not teach ownership in detail. Chapter 4 covers moves, borrowing, references, and lifetimes. For now, the essential point is that Rust uses compile-time rules to determine how values may be used and when their resources can be released.

> **Analogy**
> Think of ownership as a checkout record for a resource. The record identifies who is responsible for it and when it can be returned. Rust makes that relationship part of the program so the compiler can check that the resource is not used after its valid lifetime.

#### Memory safety in safe Rust

**Memory safety** means that a program uses memory in valid ways. Safe Rust's type system, ownership rules, and borrow checker prevent many invalid memory operations before execution. Code that violates those rules is rejected by the compiler rather than being allowed to proceed as ordinary safe code.

The guarantee has a boundary. It applies to safe Rust under the language's rules. A program may include `unsafe` operations, call foreign-language code, or depend on external libraries. Those boundaries require additional care. Rust also cannot prove that the program implements the intended behavior, uses a suitable algorithm, or enforces the correct security policy.

#### Safe and unsafe operations

Rust provides `unsafe` blocks and functions for operations whose safety conditions cannot be verified fully by the compiler. Examples include dereferencing raw pointers and calling some foreign interfaces. The `unsafe` keyword records that the programmer is responsible for upholding particular requirements.

`unsafe` does not disable every compiler check. The compiler still checks syntax, types, and many other language rules. The programmer's extra responsibility is limited to the safety obligations of the unsafe operations. Good unsafe code keeps those operations narrow and documents the assumptions that make them valid.

Unsafe code is sometimes necessary in low-level libraries and system interfaces. A library can contain an internal unsafe implementation while exposing a safe public API, provided the implementation correctly upholds its safety contract. Most Rust programs can use safe APIs without writing unsafe code themselves.

> **Watch out**
> `unsafe` does not mean that the compiler stops checking the entire block. It means the programmer must uphold specific safety requirements that the compiler cannot prove.

#### Concurrency and data races

Concurrency means that multiple tasks can make progress during overlapping periods. Parallelism means that work is executed at the same time on multiple processing units. Both can improve responsiveness or throughput, but concurrent access to shared mutable data creates risks.

Rust's ownership and type systems help prevent **data races** in safe concurrent code. A data race occurs when concurrent accesses to the same memory include a write and are not properly synchronized. The compiler checks whether data can be shared or changed in the ways a program requests.

Preventing data races does not prove that concurrent behavior is correct. Deadlocks, starvation, incorrect message ordering, and flawed synchronization logic are still possible. Rust rules out important classes of unsafe memory sharing, while developers remain responsible for the program's overall behavior.

## Performance, Reliability, and Abstraction

Rust is designed to support efficient software without requiring a tracing garbage collector for ordinary owned values. Values are cleaned up according to ownership rules, and those rules are checked before execution. This avoids the need for a collector that periodically scans memory, but it does not make all runtime work disappear.

Memory allocation, copying, synchronization, system calls, input and output, and the algorithm itself all have costs. Some Rust abstractions may affect code size or compile time, and a poor algorithm remains poor regardless of language. Evaluate performance using representative workloads and the build configuration used in deployment.

#### Zero-cost abstractions

Rust is associated with **zero-cost abstractions**: language and library features should make code easier to express without requiring extra runtime cost compared with an equivalent lower-level implementation, when the abstraction can be optimized that way.

Iterators are a familiar example. An iterator describes how to process a sequence of values. The compiler can often optimize iterator chains into code comparable to a hand-written loop. This is a design goal and a common optimization outcome, not a claim that every abstraction is free under every condition.

The word “zero” refers to runtime cost in comparison with an equivalent implementation. It does not mean there is no cost to learn the feature, compile the program, generate machine code, or maintain the abstraction.

#### Compile-time checks and developer feedback

Rust's compiler checks syntax, types, ownership, borrowing, and other constraints before the program runs. That can catch mistakes early and helps make valid program states more explicit. Compiler diagnostics often include source locations and suggestions, so reading them carefully is part of normal Rust development.

Compile-time checking has tradeoffs. The compiler may reject a design that needs to be reorganized, and large projects can take time to build. These costs are part of the workflow and should be weighed against the value of catching errors before execution.

#### A practical view of reliability

Rust's type system can encode distinctions that might otherwise be implicit. For example, Rust represents optional values with `Option` and operations that can fail with `Result`. Code must then account for the possibility of no value or an error. Those types do not ensure that the chosen response is sensible, but they make the possibility visible to the compiler and to readers.

Later chapters will explore these types and Rust's error-handling conventions. The broader design principle is that making important cases explicit can reduce accidental assumptions in a program.

> **Tip**
> Treat compiler checks as feedback about the rules your code must satisfy. A successful build is useful evidence, but it does not replace tests or checking that the program does what you intended.

## Choosing Rust for a Project

Rust can be an appropriate choice when a project needs resource control, native performance, and strong compile-time checks. It is used for command-line tools, networking software, embedded systems, libraries, and other infrastructure. Rust can also be compiled to targets such as WebAssembly when the target and libraries support the required features.

| Project consideration           | Why it matters                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Performance and resource limits | Rust provides control over memory and execution, but performance still needs to be measured.                 |
| Reliability requirements        | Compile-time checks prevent many errors in safe code, though testing and design remain necessary.            |
| Platform support                | Confirm the compiler target and required dependencies support the intended platform.                         |
| Existing ecosystem              | Another language may have more mature libraries for a particular domain.                                     |
| Team experience                 | Ownership and borrowing take time to learn; training and maintenance should be included in project planning. |
| Interoperability                | Integrating with existing C or C++ code may require foreign-function interfaces and careful safety review.   |

Rust is not universally better than C, C++, or languages with garbage collection. C and C++ have extensive ecosystems and are established in many performance-sensitive domains. Garbage-collected languages can simplify development when their runtime model and ecosystem are a good fit. A sensible language choice follows the project's needs rather than a general ranking of languages.

## The Rust Ecosystem

Rust development is supported by a set of tools and conventions that work together. The key tools are `rustup`, `rustc`, Cargo, rustfmt, Clippy, and rust-analyzer.

| Tool          | Role                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `rustup`      | Installs and manages Rust toolchains and components.                                                               |
| `rustc`       | Compiles Rust source code.                                                                                         |
| Cargo         | Creates and manages packages, resolves dependencies, builds code, runs tests, and coordinates other project tasks. |
| `rustfmt`     | Formats Rust source code consistently.                                                                             |
| Clippy        | Adds compiler lints that can identify suspicious code and suggest improvements.                                    |
| rust-analyzer | Provides editor features such as diagnostics, completion, and code navigation.                                     |

Cargo is the tool used for most day-to-day project work. It reads a project's manifest, coordinates dependency resolution, and invokes the compiler when a build is needed.

#### Packages, crates, and dependencies

A **crate** is a unit of Rust code that the compiler can build as an executable or library. A **package** is a distribution unit described by a `Cargo.toml` manifest. A package can contain one or more crates.

The public package registry, [crates.io](https://crates.io/), hosts reusable Rust packages. Cargo can download dependencies from a registry and build them as part of a project. The `Cargo.lock` file records the resolved dependency versions so that application builds can use a consistent dependency graph.

Dependencies are maintained by their authors and communities, so using a crate adds maintenance and security considerations. Before adding one, check its purpose, documentation, compatibility, maintenance status, and whether it is appropriate for the target platform.

#### Release channels

Rust provides stable, beta, and nightly toolchains. The **stable** channel is the normal choice for application development. **Beta** provides a preview of an upcoming stable release. **Nightly** builds include work that may still be experimental and can change.

New learners should use stable Rust unless a project specifically requires another channel. Nightly-only features are not part of stable Rust's compatibility expectations. `rustup` manages installed toolchains and can select a toolchain for a project or environment.

#### Editions

An edition is a set of language changes associated with a year label. Rust editions allow some changes that would otherwise break existing source code to be adopted deliberately. The edition is specified in `Cargo.toml`:

```toml
[package]
name = "hello-rust"
version = "0.1.0"
edition = "2024"
```

The current editions are 2015, 2018, 2021, and 2024. A compiler supports packages written in earlier editions, and crates using different editions can be dependencies of the same program. Most language improvements are not restricted to one edition; editions provide an opt-in path for coordinated changes.

An edition is not a separate compiler version. A project can update its compiler toolchain without changing its edition, and can migrate editions as a separate decision. This archive uses the 2024 edition for new examples unless a chapter says otherwise.

#### Project and Foundation

The Rust Project develops the language, compiler, standard library, Cargo, and related tools through open collaboration. The Rust Foundation supports the ecosystem with organizational and infrastructure resources. Their work is connected, but the names refer to different roles: the Project develops Rust, and the Foundation supports the project's broader needs.

Project structures and processes can evolve. For current information about governance, proposals, and contribution, consult the Rust Project's official governance pages and announcements.

> **Info**
> A Rust edition is selected by a package in `Cargo.toml`; a release channel selects which toolchain is installed. Changing one does not automatically change the other.

## Your First Cargo Project

Cargo makes it possible to create and run a Rust project without manually invoking the compiler for every step. This first project introduces the basic file layout and build commands; later chapters explain the syntax in detail.

#### Install and verify the tools

For most learners, the recommended installation method is `rustup`, which installs Rust and manages toolchain updates. Follow the platform-specific instructions in the official [Rust installation guide](https://www.rust-lang.org/tools/install).

After installation, open a terminal and confirm the tools are available:

```bash
rustc --version
cargo --version
rustup --version
```

The version numbers change as Rust releases new toolchains. If a command is not found, follow the installation guide for your operating system and check that the Rust toolchain directory is available in your terminal's `PATH`.

#### Create a package

Run the following commands:

```bash
cargo new hello-rust
cd hello-rust
```

Cargo creates a package with a manifest and a starter binary application:

```text
hello-rust/
├── Cargo.toml
└── src/
    └── main.rs
```

Depending on the tools available and the command options, Cargo may also initialize a Git repository and create a `.gitignore` file.

#### Read the manifest

The `Cargo.toml` file contains package metadata and dependency declarations. A new package may begin with content similar to this:

```toml
[package]
name = "hello-rust"
version = "0.1.0"
edition = "2024"

[dependencies]
```

The `[package]` section identifies the package and the edition it uses. The `[dependencies]` section lists external packages when the project needs them. Cargo reads this file to understand how to build the package.

#### Read the program

Open `src/main.rs`:

```rust
fn main() {
    // Output: Hello, world!
    println!("Hello, world!");
}
```

The `fn` keyword begins a function declaration. `main` is the conventional entry point for a binary application. Braces delimit the function body. `println!` is a macro invocation that prints text followed by a newline; the exclamation mark is part of the macro syntax. The semicolon ends the statement.

This example is intentionally small. It introduces a function and a macro, but does not explain their rules. Chapter 3 covers functions, statements, expressions, and control flow in detail.

#### Build and run

Run the program with Cargo:

```bash
cargo run
```

Cargo reads the manifest, checks and compiles the source code, then runs the resulting program. The output includes build status and the program's line:

```text
Hello, world!
```

Build artifacts are stored in the `target/` directory. These files are generated by Cargo and normally should not be edited by hand.

The following commands are useful during development:

| Command                 | Purpose                                                                     |
| ----------------------- | --------------------------------------------------------------------------- |
| `cargo check`           | Checks whether the project compiles without producing the final executable. |
| `cargo build`           | Compiles the project using the development profile.                         |
| `cargo run`             | Builds the project if needed and runs the binary.                           |
| `cargo build --release` | Builds with the release profile, which enables optimizations by default.    |
| `cargo run --release`   | Builds and runs using the release profile.                                  |

The development profile favors a fast build cycle and useful debugging information. The release profile spends more time optimizing the program. Optimizations may improve performance, but measure the program using representative inputs and the build profile you intend to use.

#### From source code to a running program

You write Rust source code and describe the package in `Cargo.toml`. Cargo reads that manifest, resolves dependencies, and coordinates the build. It invokes `rustc`, which checks and compiles the Rust code for the selected target. The operating system then loads and runs the resulting executable.

| Part              | Responsibility                                                       |
| ----------------- | -------------------------------------------------------------------- |
| Rust source files | Contain the program's instructions and definitions.                  |
| `Cargo.toml`      | Describes the package, edition, and dependencies.                    |
| Cargo             | Coordinates project configuration, dependencies, and build commands. |
| `rustc`           | Checks and compiles Rust source code for a target.                   |
| Operating system  | Loads and runs the resulting executable.                             |

Larger builds can include multiple crates, build scripts, native libraries, and other steps. The table describes the basic relationship without implying that every Rust build follows only these stages.

#### Working with compiler errors

Rust may reject a program before it can run. An error message usually points to a source location and describes a rule the code violates. Read the first error, inspect the marked code, and consider the explanation before applying a suggested fix.

Compiler errors are a normal part of the development process. Because Rust checks many constraints during compilation, an error can reveal a problem that might otherwise appear only at runtime. Over time, compiler messages also become a way to learn the language's rules.

## Chapter Summary

- Rust is a general-purpose, compiled, statically typed language with the control needed for systems software.
- Rust grew through years of open development. The 1.0 release established compatibility expectations while leaving room for continued improvement.
- Ownership and borrowing let the compiler check many resource-management and memory-safety rules before execution.
- Safe Rust prevents many memory-safety errors and data races, but it does not prevent every program bug or remove the need for careful engineering.
- Rust's ecosystem includes Cargo, crates.io, `rustc`, `rustup`, rustfmt, Clippy, and rust-analyzer.
- Editions let projects adopt selected language changes while remaining compatible with crates using other editions.
- Cargo creates, builds, and runs projects; `rustc` compiles the Rust source code.

## Review Questions

1. What does it mean to say Rust is statically typed?
2. What problem did Rust 1.0 address for people maintaining Rust projects?
3. How does Rust's ownership model differ from manual resource management and tracing garbage collection?
4. What is the boundary of Rust's memory-safety guarantees?
5. What kinds of concurrency bugs does safe Rust help prevent, and what problems can still occur?
6. What is the difference between a Rust edition and a compiler release channel?
7. How do Cargo and `rustc` work together during a build?
8. What do `cargo check`, `cargo build`, and `cargo run` each do?

## Answer Key

1. The compiler determines and checks types during compilation, before the program runs.
2. Rust 1.0 established a stable foundation and compatibility commitment so that future stable releases would not routinely break existing projects.
3. Rust encodes resource ownership in the language and checks how values are used and cleaned up at compile time. Manual management relies more directly on programmer discipline; tracing garbage collection reclaims unreachable memory at runtime.
4. The strongest guarantees apply to safe Rust. Unsafe operations, foreign code, and external dependencies can cross that boundary; logic, design, and security errors are also still possible.
5. Safe Rust helps prevent data races caused by unsynchronized concurrent access to shared memory. Deadlocks, starvation, and incorrect concurrent logic can still occur.
6. An edition is a set of source-language rules selected by a package. A release channel selects a Rust toolchain stream, such as stable, beta, or nightly.
7. Cargo reads the package manifest, resolves dependencies, and coordinates the build. It invokes `rustc`, which compiles the Rust source code for the selected target.
8. `cargo check` checks compilation without producing the final executable; `cargo build` compiles the project; `cargo run` builds if needed and executes the binary.

## Sources

- [Rust](https://www.rust-lang.org/)
- [The Rust Programming Language: Getting Started](https://doc.rust-lang.org/book/ch01-00-getting-started.html)
- [Data Types](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [Graydon Hoare's account of Rust's early development](https://rustfoundation.org/media/10-years-of-stable-rust-an-infrastructure-story/)
- [Rust 1.0 announcement](https://blog.rust-lang.org/2015/05/15/Rust-1.0/)
- [Rust Foundation launch announcement](https://rustfoundation.org/media/hello-world/)
- [Rust 2024 Edition Guide](https://doc.rust-lang.org/edition-guide/rust-2024/index.html)
- [Rust Project governance](https://www.rust-lang.org/governance)
- [The Rust Programming Language: What Is Ownership?](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)
- [The Rustonomicon: Ownership and Lifetimes](https://doc.rust-lang.org/nomicon/ownership.html)
- [The Rust Reference: The `unsafe` keyword](https://doc.rust-lang.org/reference/unsafe-keyword.html)
- [Fearless Concurrency](https://doc.rust-lang.org/book/ch16-00-concurrency.html)
- [The Rust Reference: Behavior considered undefined](https://doc.rust-lang.org/reference/behavior-considered-undefined.html)
- [The Rust Programming Language: Iterators](https://doc.rust-lang.org/book/ch13-02-iterators.html)
- [Enums and `Option`](https://doc.rust-lang.org/book/ch06-00-enums.html)
- [Error Handling](https://doc.rust-lang.org/book/ch09-00-error-handling.html)
- [The Cargo Book](https://doc.rust-lang.org/cargo/)
- [The Rustup Book](https://rust-lang.github.io/rustup/)
- [The Rust Edition Guide](https://doc.rust-lang.org/edition-guide/)
- [Hello, Cargo!](https://doc.rust-lang.org/book/ch01-03-hello-cargo.html)
- [The Rust Programming Language](https://doc.rust-lang.org/book/)
- [The Rust Standard Library](https://doc.rust-lang.org/std/)
