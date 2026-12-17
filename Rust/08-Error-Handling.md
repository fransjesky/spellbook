# Error Handling

Programs encounter conditions that prevent an operation from producing its
usual result. A requested file may be missing, text may not represent a valid
number, or a remote service may be unavailable. Good error handling makes
these outcomes explicit and gives the program a deliberate response.

Rust distinguishes between **recoverable errors**, which a program may handle
and continue from, and **panics**, which indicate that execution cannot
continue normally. A `Result<T, E>` value represents a recoverable success or
failure, while `panic!` stops the current flow because an invariant or
assumption has failed. This chapter develops when to use each, how to inspect
and propagate errors, and how to provide useful context to callers.

## Recoverable Errors and Panics

An error is not automatically a bug. A user entering an invalid number is an
expected possibility; the program can explain the input and ask again. By
contrast, reaching a state that the program's own logic says is impossible may
indicate a defect that should stop execution and be investigated.

Rust expresses these situations differently. `Result<T, E>` carries a
recoverable outcome in the type system. The `panic!` macro begins panic
handling when code cannot safely or meaningfully proceed. Choosing the right
mechanism communicates whether callers are expected to respond to the
condition.

#### What happens during a panic

When code panics, Rust begins unwinding the stack by default: active stack
frames are exited and local values are dropped. A project can instead be
configured to abort on panic, which ends the process without unwinding. The
choice is controlled by the panic strategy and affects cleanup and binary
behavior.

Panics are not ordinary error values. They do not return control through a
function's declared return type. Most application code should not use a panic
as a substitute for reporting expected failures such as missing input or
unavailable files.

`catch_unwind` exists for specific boundaries that must contain an unwinding
panic, but it is not a general-purpose replacement for `Result`. It cannot
catch a panic when the program is configured to abort, and catching a panic
does not automatically restore application state to a valid condition.

## The `Result<T, E>` Type

The standard `Result` enum represents an operation that either succeeded with
a value or failed with an error:

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

`T` is the success value's type, and `E` is the error type. For example,
parsing text into an integer returns a `Result` because the input might not be
a valid integer:

```rust
fn main() {
    let input = "42";

    match input.parse::<u32>() {
        Ok(number) => {
            // Output for valid input: Number: 42
            println!("Number: {number}");
        }
        Err(error) => {
            // Output for invalid input: Could not parse number
            println!("Could not parse number: {error}");
        }
    }
}
```

The `::<u32>` syntax tells `parse` which type to produce. If parsing succeeds,
the number is carried by `Ok`; if it fails, the parsing error is carried by
`Err`. The function can return either case without hiding the possibility of
failure from its caller.

#### Matching a result

`match` makes both outcomes explicit and lets the program choose what to do in
each case. A function may handle an error locally, turn it into a fallback, or
return it to its caller:

```rust
use std::fs::File;

fn report_file(path: &str) {
    match File::open(path) {
        Ok(_file) => {
            // Output when the file opens successfully
            println!("Opened {path}");
        }
        Err(error) => {
            // Output when opening the file fails
            println!("Could not open {path}: {error}");
        }
    }
}

fn main() {
    report_file("notes.txt");
}
```

The file's actual availability depends on the environment, so the output is
conditional. Matching the `Result` forces the code to consider success and
failure. The `_file` binding intentionally keeps the opened file alive through
the success arm, even though this example only reports that it opened.

#### Responding to a specific error kind

An error value can carry information about why an operation failed. For
filesystem operations, `io::Error::kind()` returns an `ErrorKind` that can
distinguish a missing file from other failures. This lets a function recover
from one expected case while returning other errors to its caller:

```rust
use std::fs::File;
use std::io::{self, ErrorKind};

fn open_or_create(path: &str) -> io::Result<File> {
    match File::open(path) {
        Ok(file) => Ok(file),
        Err(error) if error.kind() == ErrorKind::NotFound => File::create(path),
        Err(error) => Err(error),
    }
}
```

If opening succeeds, the existing file handle is returned. If it fails because
the file was not found, the function attempts to create it. A creation failure
or any other opening error is returned unchanged, allowing the caller to
decide how to respond. Recovery should be limited to failures for which the
function has a clear, safe action.

#### The `if let` form

When only one result variant needs a special action and the other can use a
simple fallback, `if let` can be concise. Use `match` when both branches
contain meaningful decisions or when seeing both outcomes together improves
clarity:

```rust
fn main() {
    let parsed = "18".parse::<u8>();

    if let Ok(value) = parsed {
        // Output when parsing succeeds: Value: 18
        println!("Value: {value}");
    }
}
```

This code deliberately ignores the `Err` case. That can be appropriate when
failure has no consequence for the surrounding task, but silently discarding
an error can also hide a problem. Add an `else` branch or use `match` when the
failure needs to be reported or handled.

## Handling Errors Locally

Sometimes a program can recover at the point where the error occurs. For
example, a missing optional configuration file might mean that default
settings should be used. A failed input parse might be reported and followed
by another prompt. Local recovery should be based on the meaning of the
operation, rather than choosing a fallback simply to make the error disappear.

#### Choosing a fallback

`unwrap_or` returns the success value or a specified fallback. The fallback
should be a valid behavior for the application:

```rust
fn main() {
    let port = "invalid".parse::<u16>().unwrap_or(8080);

    // Output: Port: 8080
    println!("Port: {port}");
}
```

Here the program has decided that an invalid port should select the default
port. If that decision is not appropriate—for example, if accepting a wrong
port could connect to the wrong service—the error should instead be reported
or returned.

`unwrap_or_else` computes a fallback only on failure, and `map_err` can
transform an error while preserving the `Result` shape. These methods are
useful for focused transformations, but a `match` is often easier to read when
recovery requires multiple steps or depends on the specific error.

#### Avoiding panic-based handling for expected failures

`unwrap()` returns the value inside `Ok`, but panics if the result is `Err`.
`expect(message)` behaves similarly and includes the supplied message in the
panic report. They are convenient in small examples, tests, and situations
where success is guaranteed by a clear invariant. They are usually a poor
choice for routine input or environmental failures because they stop the
program instead of allowing a caller to respond.

```rust
fn main() {
    let count = "24".parse::<u32>()
        .expect("the hard-coded count should be a valid integer");

    // Output: Count: 24
    println!("Count: {count}");
}
```

The expectation is justified here by the hard-coded input. If the text came
from a user or file, its validity would not be guaranteed by the program's
source, so returning or handling the parse error would generally be more
appropriate.

> **Watch out**
> `unwrap()` and `expect()` turn an `Err` into a panic. Use them when failure
> really violates an invariant or in tests and examples; handle expected
> failures through `Result` so the program can respond deliberately.

## Propagating Errors to Callers

A function does not always have enough context to decide what an error means.
It can return the error to the caller, which may know whether to retry, show a
message, choose a fallback, or stop the operation. **Error propagation** keeps
that decision at the layer with the relevant context.

#### Returning a `Result`

A function that can fail should express that possibility in its return type.
For example, a parser can return the same error produced by the standard
library:

```rust
use std::num::ParseIntError;

fn parse_count(input: &str) -> Result<u32, ParseIntError> {
    let count = input.parse::<u32>()?;
    Ok(count)
}

fn main() {
    match parse_count("36") {
        Ok(count) => {
            // Output when parsing succeeds: Count: 36
            println!("Count: {count}");
        }
        Err(error) => {
            // Output when parsing fails
            println!("Invalid count: {error}");
        }
    }
}
```

The function signature tells callers that parsing can fail. Its error type
preserves the cause so the caller can inspect or display it. Returning an
error does not mean the function failed to do its job: detecting and reporting
invalid input is often exactly what a well-designed function should do.

#### The `?` operator

The `?` operator is a concise way to propagate an error. When its `Result` is
`Ok(value)`, `?` produces the value. When it is `Err(error)`, `?` returns
early from the enclosing function with that error, converting it if a suitable
conversion exists:

```rust
use std::fs;
use std::io;

fn read_note(path: &str) -> Result<String, io::Error> {
    let contents = fs::read_to_string(path)?;
    Ok(contents)
}
```

The return type must be compatible with the error being propagated. The
operator cannot be used in an ordinary function returning `()`, because there
is no compatible error value to return. A function can use `?` on `Option`
when its own return type is also `Option` (or supports the relevant
conversion), but that propagates absence rather than an error.

`?` does not handle an error by itself; it passes the error to a caller. The
caller still needs to handle it, propagate it further, or decide to stop.

#### Propagating through several operations

Each fallible step can use `?`, keeping the main success path easy to follow:

```rust
use std::fs;
use std::io;

fn read_port(path: &str) -> Result<u16, Box<dyn std::error::Error>> {
    let text = fs::read_to_string(path)?;
    let port = text.trim().parse::<u16>()?;
    Ok(port)
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let port = read_port("port.txt")?;

    // Output if port.txt contains a valid port, for example 8080
    println!("Port: {port}");
    Ok(())
}
```

Reading the file can produce an I/O error, and parsing can produce a
`ParseIntError`. `Box<dyn std::error::Error>` is a convenient way for this
small example to return either error through one type. The function's
successful return is `Ok(port)`, and `main` also returns a `Result` so it can
propagate errors. For larger applications and reusable libraries, more
specific error types often provide a clearer public interface.

`main` is allowed to return a `Result`. When it returns `Ok(())`, the process
exits successfully; an `Err` is reported by the runtime and causes a
non-success exit status. Applications may prefer to catch errors in `main`
and present a more tailored message.

## Error Context and Error Types

An underlying error often describes the immediate technical failure, such as
a file not being found. A caller may also need to know what the program was
trying to do, such as loading a user's settings. Adding context helps connect
the low-level cause to the higher-level operation.

#### Preserve useful causes

When returning an error, avoid replacing it with a vague message if the
original cause may help the caller recover or diagnose the issue. For example,
a file error includes the path-related I/O cause, while a parse error can
identify invalid text. An application can add context while preserving the
underlying error as a source.

The standard `std::error::Error` trait is the common interface for error
types. It supports reporting a message and, optionally, a source error.
`Display` is used for user-facing descriptions, while `Debug` is useful for
diagnostic details. A concrete error type can carry structured data such as a
path, an invalid value, or the operation that failed.

#### Errors in applications and libraries

An application controls the final response presented to the user. It may
group lower-level errors into a small number of actionable messages, log
technical details, or choose a retry policy. A library serves many callers,
so it should expose enough error information for different uses without
forcing every caller to parse a formatted string.

For small programs, returning a standard error type or `Box<dyn Error>` can be
adequate. As a library's interface grows, a custom enum can distinguish
expected failure cases, preserve source errors, and make matching behavior
explicit. Error-type design is an API decision: changing public error variants
can affect downstream code that matches on them.

> **Tip**
> Add context at the layer that knows what the program was attempting. Keep
> the underlying cause available when callers may need to recover or
> investigate the failure.

## Panicking Deliberately

`panic!` is appropriate when the program reaches a state that violates an
invariant and continuing would be misleading or unsafe. It may also be used
when a value is guaranteed by the program's construction and failure indicates
a programming defect. A panic should not be used simply because handling a
`Result` takes a few more lines.

#### Assertions and unreachable states

Assertions express conditions that must hold for the program's logic to be
correct. `assert!` panics when its condition is false; `debug_assert!` is
intended for checks that are only enabled in debug builds. Assertions are not
substitutes for validating untrusted input: input should be checked and
reported through ordinary control flow.

Similarly, `unreachable!` communicates that a branch should be impossible
according to the code's assumptions. If external input or future changes can
make the branch reachable, it is not truly unreachable and should be handled
as an ordinary case.

#### Library and application choices

Libraries generally return errors for conditions their callers can reasonably
handle, reserving panics for violated contracts or internal invariants.
Applications make the final policy decision: they may show an error, retry,
skip optional work, or terminate. The right choice depends on whether the
condition is expected and which layer has enough information to respond.

## Chapter Summary

- `Result<T, E>` represents a recoverable success (`Ok`) or failure (`Err`).
- Use `match` when both outcomes need deliberate handling.
- Local recovery is appropriate when the current function has enough context
  to choose a meaningful response.
- `unwrap()` and `expect()` panic on `Err`; reserve them for justified
  invariants, tests, and examples.
- Return `Result` when callers should decide how to respond to a failure.
- The `?` operator returns a successful value or propagates an error from the
  enclosing function.
- Preserve useful error information and add context at the layer that knows
  what operation was being performed.
- Use panics for violated invariants and unrecoverable program states, not
  routine failures that callers can handle.

## Review Questions

1. How does a recoverable error differ from a panic in Rust?
2. What information do the type parameters in `Result<T, E>` represent?
3. When is it appropriate to handle a `Result` locally?
4. What happens when `unwrap()` is called on an `Err` value?
5. What does `?` do when the expression is `Ok`, and what does it do for
   `Err`?
6. Why must the enclosing function's return type support the error used with
   `?`?
7. Why can adding context improve an error report?
8. Why should a library usually return an error for a condition that its caller
   may handle?
9. When is a panic an appropriate response?

## Answer Key

1. A recoverable error is represented as a value that code can inspect,
   handle, or return. A panic interrupts normal control flow because the
   program has reached a state it cannot appropriately continue from.
2. `T` is the success value type carried by `Ok`; `E` is the error type carried
   by `Err`.
3. Handle it locally when the current function has enough information to
   recover or choose the correct fallback, such as using documented defaults
   for optional configuration.
4. `unwrap()` returns the value from `Ok`, but panics if the value is `Err`.
5. For `Ok`, `?` produces the contained value. For `Err`, it returns early
   from the enclosing function with the error (or a compatible conversion).
6. Propagation exits the current function, so the function must be able to
   return a compatible error value.
7. Context connects a technical cause to the operation the program was trying
   to perform, helping users or callers understand what failed.
8. The caller may have the context to retry, choose a fallback, show a useful
   message, or make another application-specific decision.
9. A panic is appropriate when an invariant is violated or a state makes
   further execution invalid, and stopping is preferable to continuing with
   misleading behavior.

## Sources

- [The Rust Programming Language: Error Handling](https://doc.rust-lang.org/book/ch09-00-error-handling.html)
- [The Rust Programming Language: Unrecoverable Errors with `panic!`](https://doc.rust-lang.org/book/ch09-01-unrecoverable-errors-with-panic.html)
- [The Rust Programming Language: Recoverable Errors with `Result`](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html)
- [The Rust Programming Language: To `panic!` or Not to `panic!`](https://doc.rust-lang.org/book/ch09-03-to-panic-or-not-to-panic.html)
- [Rust Standard Library: `Result<T, E>`](https://doc.rust-lang.org/std/result/enum.Result.html)
- [Rust Standard Library: `std::error`](https://doc.rust-lang.org/std/error/index.html)
- [Rust Standard Library: Panic behavior](https://doc.rust-lang.org/std/panic/index.html)
