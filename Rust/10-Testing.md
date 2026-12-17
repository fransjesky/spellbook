# Testing

The compiler can check that Rust code follows its type and memory-safety
rules, but it cannot determine whether a function implements the behavior its
author intended. A function can compile while returning the wrong result,
handling an edge case incorrectly, or changing behavior after a later edit.
Tests make expected behavior executable so it can be checked repeatedly.

Rust's test support works with Cargo and includes test functions, assertion
macros, panic expectations, and conventions for organizing unit and
integration tests. This chapter introduces these tools and explains how to
write tests that check observable behavior rather than merely repeat the
implementation.

## What a Test Does

A test arranges some inputs or state, performs an operation, and checks that
the result meets an expectation. If an assertion fails or the test panics,
the test harness marks the test as failed. If the test completes without
failing, it passes.

Tests are evidence about the cases they exercise, not a mathematical proof
that a program has no defects. Good tests cover expected use, boundaries,
invalid inputs, and important behavior that could regress. They complement
the compiler: the compiler checks properties of the code, while tests check
whether the behavior matches the program's requirements.

## Writing Unit Tests

Rust marks a test function with the `#[test]` attribute. Unit tests are
commonly placed in a `tests` module near the implementation they check:

```rust
pub fn add(left: u32, right: u32) -> u32 {
    left + right
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds_two_numbers() {
        let result = add(2, 3);

        assert_eq!(result, 5);
    }
}
```

The function marked with `#[test]` takes no parameters. Cargo's test harness
discovers it and runs it when tests are requested. The `#[cfg(test)]` attribute
means that this module is compiled in test configurations, not as part of an
ordinary library build. `use super::*` brings the parent module's items into
the test module's scope.

The test name, `adds_two_numbers`, describes the behavior being checked. Test
names are visible when a test fails, so a descriptive name can make a failure
easier to understand before reading the test body.

#### Assertion macros

Rust provides assertion macros for checking test expectations:

| Macro | Purpose |
| --- | --- |
| `assert!(condition)` | Fails unless a condition is `true` |
| `assert_eq!(left, right)` | Fails unless two values are equal |
| `assert_ne!(left, right)` | Fails unless two values differ |

The equality macros include the values in a failure report when the values
implement `Debug`. They evaluate their arguments once. An optional message can
be supplied after the values:

```rust
#[test]
fn rejects_a_blank_username() {
    let valid = !"   ".trim().is_empty();

    assert!(!valid, "blank usernames should not be accepted");
}
```

Use the assertion that expresses the requirement clearly. A direct
`assert_eq!(actual, expected)` is usually more informative than
`assert!(actual == expected)`, because the equality assertion reports both
values if they differ.

#### Testing a `Result`

Tests can return `Result<(), E>`. Returning `Ok(())` passes; returning `Err`
fails the test. This can make fallible test setup concise because `?` can be
used to propagate an unexpected setup error:

```rust
use std::num::ParseIntError;

#[test]
fn parses_a_valid_count() -> Result<(), ParseIntError> {
    let count = "42".parse::<u32>()?;

    assert_eq!(count, 42);
    Ok(())
}
```

This illustrates the return type and `?` syntax. Tests that use fixed temporary
paths can conflict when multiple test processes run at once; real projects
should generate unique paths and remove temporary resources even when an
assertion fails. A temporary-file library can manage those details. Prefer
testing in-memory behavior when filesystem behavior is not part of the
function's contract.

#### Testing panic behavior

The `#[should_panic]` attribute marks a test that is expected to panic. The
test fails if the annotated code completes normally. An `expected` string can
require part of the panic message:

```rust
#[test]
#[should_panic(expected = "index out of bounds")]
fn invalid_index_panics() {
    let values = [4, 8, 12];
    let _value = values[9];
}
```

Use `#[should_panic]` when panicking is part of the behavior being checked,
for example a documented precondition. The panic may come from any operation
in the test body, so keep such a test focused. If the exact failure matters,
check the expected message or test a returned `Result` instead of accepting
any panic.

## Running Tests with Cargo

For a Cargo package, the main command is `cargo test`. It compiles code in
test mode and runs discovered unit tests, integration tests, and documentation
tests. Common options help narrow the run:

| Command | Purpose |
| --- | --- |
| `cargo test` | Run the package's tests |
| `cargo test adds_two_numbers` | Run tests whose names match the filter |
| `cargo test -- --show-output` | Display output from passing tests |
| `cargo test -- --test-threads=1` | Run tests with one test thread |
| `cargo test -- --ignored` | Run ignored tests |
| `cargo test -- --include-ignored` | Run both ignored and ordinary tests |

Arguments after `--` are passed to the test harness rather than Cargo. By
default, the harness runs tests in parallel and captures their printed output;
output from a passing test is hidden unless requested. Parallel execution
means tests should not rely on a particular order or share mutable external
resources without coordination.

Use a name filter while developing a focused area, then run the complete suite
before relying on a change. A focused run is quicker, but it cannot reveal
failures in tests that did not run.

#### Ignoring a test temporarily

The `#[ignore]` attribute keeps a test compiled but skips its execution in a
normal run:

```rust
#[test]
#[ignore = "requires an external service"]
fn contacts_remote_service() {
    // A real test would connect to the configured service and assert a result.
}
```

Ignored tests may depend on a large dataset, a slow operation, or external
infrastructure. Include a reason so the reader knows why it is skipped. An
ignored test should not become a permanent substitute for reliable automated
coverage; run it explicitly when its requirements are available.

## Organizing Tests

Rust projects commonly use unit, integration, and documentation tests. Each
form checks behavior at a different boundary, and a useful test suite often
combines them.

#### Unit tests

Unit tests live with the code, usually in a nested `tests` module guarded by
`#[cfg(test)]`. Because the module is inside the implementation's module
tree, it can test private functions and internal details when that is useful.
Unit tests are suited to small logic checks and edge cases that are easier to
pinpoint near their implementation.

Testing private functions is a choice, not a requirement. If a test only
passes when internal steps occur in a particular way, it may be coupled to
implementation details. Prefer testing externally meaningful behavior where
possible, while using private tests for complex logic that is difficult to
exercise through a public interface.

#### Integration tests

Integration tests live in the package's top-level `tests/` directory. Each
Rust source file in that directory is compiled as a separate test crate. It
uses the package through its public API, much like an external user would:

```rust
use my_library::add;

#[test]
fn public_add_function_combines_values() {
    assert_eq!(add(10, 5), 15);
}
```

Replace `my_library` with the package's crate name. An integration test
cannot access private implementation details, which makes it useful for
checking whether public modules and functions fit together as intended.

A binary-only package does not expose its `main.rs` functions as a library
that integration tests can import. If substantial behavior needs external
tests, a common design is to put that logic in `src/lib.rs` and keep
`src/main.rs` focused on starting the application and connecting its parts.

#### Documentation tests

Rustdoc can run examples in documentation comments as tests. A code block
marked `rust` is normally compiled as a documentation test when appropriate:

```rust
/// Adds two whole numbers.
///
/// ```
/// use my_library::add;
///
/// assert_eq!(add(2, 2), 4);
/// ```
pub fn add(left: u32, right: u32) -> u32 {
    left + right
}
```

The code block's import assumes the crate is named `my_library`; replace that
with the actual crate name in a real project. Documentation tests keep
examples close to their explanation and check that the examples continue to
compile and behave as described. Mark snippets that are intentionally
incomplete or not executable with appropriate Rustdoc code-block attributes.

## Test Quality and Design

A test is most useful when it states an expectation clearly and fails for a
meaningful reason. Tests should help answer what behavior broke, not merely
report that something somewhere is different.

#### Test behavior and boundaries

For a function that accepts a range of values, consider ordinary inputs,
boundary values, and invalid cases where the API defines them. For a parser,
that might include a typical valid string, an empty string, whitespace, and
malformed text. The set of cases should follow the contract rather than a
desire to maximize the number of tests.

Test observable behavior: return values, documented errors, state changes,
or externally visible effects. Avoid asserting on incidental details such as
the order of hash map iteration, an internal helper's exact call count, or
debug formatting that is not part of the public contract.

#### Arrange, act, assert

A test often reads clearly when divided into three steps:

- **Arrange:** create the input and initial state.
- **Act:** call the behavior under test.
- **Assert:** compare the result with the expectation.

These labels do not need to appear as comments in every test. The pattern is a
way to keep each test focused and make its intent easy to follow. If setup
becomes long or repeated, extract a helper while keeping the individual test's
important inputs and expectations visible.

#### Keep tests independent

Tests may run in parallel and in an order that is not fixed. One test should
not depend on another test having initialized shared state or run first. Use
isolated temporary resources, unique names, or synchronization when tests
need to share external state. Avoid relying on the current working directory
unless the test explicitly controls it.

Tests should also clean up resources and avoid changing global process state
in ways that affect other tests. Environment variables, current directory,
ports, and shared files can all become sources of flaky behavior if tests
mutate them without isolation.

#### Use test names and failure messages well

Name tests after the behavior and condition they cover, such as
`returns_none_for_an_empty_list`. Assertion messages are useful when the
failure would otherwise be difficult to interpret. Since equality assertions
already show differing values, avoid adding noisy messages that repeat the
same information without clarifying the requirement.

## Beyond the Built-In Test Harness

The built-in test harness is useful for ordinary unit, integration, and
documentation tests. It does not prescribe every testing method. Projects may
also use property-based testing to explore many generated inputs, benchmarks
to measure performance, or end-to-end tests to exercise a complete program.
Those approaches typically use additional tools and address different goals.

Tests can show that selected cases behave as expected; they do not guarantee
correctness for every possible input. Review, static analysis, careful API
design, and production observation can provide additional evidence. Keep the
test strategy proportional to the risks and behavior of the project.

## Chapter Summary

- Tests check whether code's observable behavior matches its intended
  requirements.
- `#[test]` marks a test function; assertion macros make expectations fail
  visibly when they are not met.
- `#[should_panic]` checks that a focused operation panics as expected.
- Unit tests live near implementation code; integration tests exercise the
  public API from the `tests/` directory; documentation tests check examples.
- `cargo test` runs discovered tests, and arguments after `--` are passed to
  the test harness.
- Tests should be independent because they may run in parallel and in
  different orders.
- Well-designed tests focus on requirements, boundary cases, and behavior
  that callers can observe.

## Review Questions

1. What can tests check that Rust's type and borrow checking do not establish?
2. What is the purpose of the `#[test]` attribute?
3. How do `assert_eq!` and `assert!` differ in the information they report?
4. What does `#[should_panic]` cause the test harness to expect?
5. How do unit tests differ from integration tests in location and access?
6. What are documentation tests, and why are they useful?
7. Why should tests avoid depending on execution order?
8. What happens to arguments written after `--` in `cargo test`?
9. Why is testing observable behavior generally more robust than testing
   implementation details?

## Answer Key

1. Tests check whether selected executions match intended behavior, such as
   returning the right value or handling a boundary case. The compiler checks
   language rules such as types, borrowing, and ownership.
2. It marks a no-argument function for discovery and execution by the test
   harness when compiling in test mode.
3. `assert!` checks a boolean condition. `assert_eq!` compares two values and
   reports both when they differ, provided they support debug formatting.
4. It expects the test body to panic; the test fails if the body completes
   without panicking. An expected message can narrow which panic is accepted.
5. Unit tests are inside the crate's module tree and can access private items.
   Integration tests are separate crates in `tests/` and use the public API.
6. They are examples in documentation that Rustdoc compiles and runs, helping
   keep both explanations and usage examples current.
7. The harness may run tests in parallel and in a different order, so order
   dependencies can cause flaky or misleading results.
8. They are forwarded to the test harness rather than interpreted by Cargo.
9. Observable behavior is part of the code's contract, while internal
   implementation details may change without changing what users rely on.

## Sources

- [The Rust Programming Language: Writing Automated Tests](https://doc.rust-lang.org/book/ch11-00-testing.html)
- [The Rust Programming Language: How to Write Tests](https://doc.rust-lang.org/book/ch11-01-writing-tests.html)
- [The Rust Programming Language: Controlling How Tests Are Run](https://doc.rust-lang.org/book/ch11-02-running-tests.html)
- [The Rust Programming Language: Test Organization](https://doc.rust-lang.org/book/ch11-03-test-organization.html)
- [The Rust Reference: Testing Attributes](https://doc.rust-lang.org/reference/attributes/testing.html)
- [The Cargo Book: cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html)
- [The Rustdoc Book: Documentation Tests](https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html)
