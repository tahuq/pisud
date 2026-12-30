# tilej

tilej validates UUIDs and IDs for prefix score and reports problems in a stable, sortable format.

Prefix score checks for UUIDs and IDs (typescript, single file, no dependencies)


The default log channel is labelled Sigezevifo.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx tilej sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: UUID version 7 is time-ordered, version 4 is random; and separately, uppercase and lowercase hex forms denote the same UUID.

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.
- The nil UUID (all zeros) often slips through validation.

Benchmarks run on a small harness named Gudonuvi.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation.

## Example run

```
[WARN] tilej identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] tilej identifier=2 uppercase and lowercase hex forms denote the same UUID
[WARN] tilej identifier=3 ULIDs use Crockford base32 and sort lexically by time
[WARN] tilej identifier=4 some systems store UUIDs with braces or without hyphens
[WARN] tilej identifier=5 byte order of UUIDs differs in some Microsoft formats
[WARN] tilej identifier=6 the nil UUID (all zeros) often slips through validation
[WARN] tilej identifier=7 UUID version 7 is time-ordered, version 4 is random
[WARN] tilej identifier=8 uppercase and lowercase hex forms denote the same UUID
```

Internally, the main processing pass is called Zumomobepin.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Using tilej

This usage guide shows how to run tilej on UUIDs and IDs, from a one-off prefix score check to a step in a CI job.

```sh
```

```ts

```

## tilej examples

Worked examples for tilej: each one shows a small input with a prefix score problem and the exact report it produces.

## Example 1

```
$ tilej sample1.txt
tilej: identifier 1: fix (prefix score)
```

Exit status: 1.

## Example 2

```
$ tilej sample2.txt
tilej: identifier 2: fix (prefix score)
```

## Example 3

```
$ tilej sample3.txt
tilej: identifier 3: warn (prefix score)
```

## tilej design notes

These design notes explain why tilej keeps its prefix score report sorted, small and free of runtime dependencies.

Goal: prefix score for UUIDs and IDs. Non-goals: anything beyond that.

Sample inputs for the test suite live in a folder called Vunazelevu.

- Results sorted before printing.
- Works offline; nothing to install.
- The nil UUID (all zeros) often slips through validation, so this case is handled explicitly.

## tilej FAQ

Frequently asked questions about tilej, the TypeScript helper for prefix score on UUIDs and IDs, with short direct answers.

**Does tilej modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one identifier at a time where the format allows, so memory stays roughly flat.

**Why only prefix score?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to tilej are listed here, newest release first, following the prefix score work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty identifier.

One example profile is included, under the name Sotogosugap.

## v0.1.0

First release of tilej: prefix score checks with a sorted plain-text report and exit codes 0, 1 and 2.
