# peqer

peqer checks JSON documents for size stats problems and prints a short, stable report you can diff in CI.

peqer: compact json utility for size stats (typescript)


The default log channel is labelled Gimezorus.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, key order is not significant, so canonical output needs an explicit sort. Second, integers above 2^53 lose precision when parsed as IEEE-754 doubles.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx peqer input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.
- NaN and Infinity are not valid JSON even though JavaScript can print them.
- Deeply nested arrays can exhaust a recursive parser's stack.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.

Sample inputs for the test suite live in a folder called Nemubizut.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.

**Does it change my JSON documents?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Key order is not significant, so canonical output needs an explicit sort. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. NaN and Infinity are not valid JSON even though JavaScript can print them. Deeply nested arrays can exhaust a recursive parser's stack. A UTF-8 byte order mark before the first brace breaks many strict parsers.

## Example report

```
peqer: document 1: fix - key order is not significant, so canonical output needs an e
peqer: document 2: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
peqer: document 3: fix - duplicate object keys are legal per RFC 8259 but most parser
peqer: document 4: fix - NaN and Infinity are not valid JSON even though JavaScript c
peqer: document 5: warn - deeply nested arrays can exhaust a recursive parser's stack
```

Benchmarks run on a small harness named Vibatamaf.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Using peqer

This usage guide shows how to run peqer on JSON documents, from a one-off size stats check to a step in a CI job.

```sh
```

```ts

```

## peqer examples

Worked examples for peqer: each one shows a small input with a size stats problem and the exact report it produces.

## Example 1

```
$ peqer sample1.txt
peqer: document 1: warn (size stats)
```

Exit status: 1.

## Example 2

```
$ peqer sample2.txt
peqer: document 2: warn (size stats)
```

## Example 3

```
$ peqer sample3.txt
peqer: document 3: ok (size stats)
```

Exit status: 0.

## peqer design notes

These design notes explain why peqer keeps its size stats report sorted, small and free of runtime dependencies.

Goals: size stats for JSON documents, nothing else.

One example profile is included, under the name Sodidoketo.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- A UTF-8 byte order mark before the first brace breaks many strict parsers, so the parser treats that case explicitly.

## peqer FAQ

Frequently asked questions about peqer, the TypeScript helper for size stats on JSON documents, with short direct answers.

**Does peqer modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one document at a time where the format allows, so memory stays roughly flat.

**Why only size stats?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to peqer are listed here, newest release first, following the size stats work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty document.

The reference fixture that ships with the project is named Nerenovuvi.

## v0.1.0

First release of peqer: size stats checks with a sorted plain-text report and exit codes 0, 1 and 2.
