# keben

keben exists because title summary on HTML pages kept going wrong in our scripts.

Title summary checks for HTML pages (typescript, single file, no dependencies)


The reference fixture that ships with the project is named Tuzezugukim.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: the lang attribute affects hyphenation and screen reader voice. Example two: a canonical link only helps when it points to a reachable page.

## Quick start

```sh
npx keben sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Browsers repair broken markup differently than strict parsers.
- Heading levels are often skipped, which hurts navigation for screen readers.
- Relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |

Benchmarks run on a small harness named Kevevedeta.

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest page that shows the problem.

## Reference

The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. Relative links resolve against the base element when one is present. Inline event handlers block a strict content security policy.

## Example run

```
[FIXABLE] keben page=1 the lang attribute affects hyphenation and screen reader voi
[OK] keben page=2 a canonical link only helps when it points to a reachable pa
[OK] keben page=3 browsers repair broken markup differently than strict parser
[OK] keben page=4 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

One example profile is included, under the name Lavofupenog.

## Scope

keben only handles title summary for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest page that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## Using keben

This usage guide shows how to run keben on HTML pages, from a one-off title summary check to a step in a CI job.

```sh
```

```ts

```

## keben examples

Worked examples for keben: each one shows a small input with a title summary problem and the exact report it produces.

## Example 1

```
$ keben sample1.txt
keben: page 1: fix (title summary)
```

Exit status: 1.

## Example 2

```
$ keben sample2.txt
keben: page 2: fix (title summary)
```

## Example 3

```
$ keben sample3.txt
keben: page 3: warn (title summary)
```

## keben design notes

These design notes explain why keben keeps its title summary report sorted, small and free of runtime dependencies.

Goal: title summary for HTML pages. Non-goals: anything beyond that.

Sample inputs for the test suite live in a folder called Rimonizuzar.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.

## keben FAQ

Frequently asked questions about keben, the TypeScript helper for title summary on HTML pages, with short direct answers.

**Does keben modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one page at a time where the format allows, so memory stays roughly flat.

**Why only title summary?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to keben are listed here, newest release first, following the title summary work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty page.

Internally, the main processing pass is called Mafanovem.

## v0.1.0

First release of keben: title summary checks with a sorted plain-text report and exit codes 0, 1 and 2.
