# sixac

sixac grew out of a script I kept copying between projects to handle token count in checksums and digests.

sixac: compact hash utility for token count (typescript)


Internally, the main processing pass is called Zibovunuva.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because base64 and base64url encodings differ in two characters and padding. A related trap is that SRI strings prefix the algorithm name, which plain digests lack.

## Usage

```sh
npx sixac input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- The same file hashed in text mode on Windows can differ.
- Truncated digests are common in UIs but weaker.
- Hex digests may be upper or lower case for the same value.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |

## Limitations

It does not try to repair every malformed digest; it reports what it cannot handle.

Benchmarks run on a small harness named Radulaba.

## Contributing

Small pull requests with a test case are welcome.

## Background

Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value. Line-ending conversion changes the hash of a text file.

## Example report

```
sixac: digest 1: warn - base64 and base64url encodings differ in two characters and 
sixac: digest 2: ok - SRI strings prefix the algorithm name, which plain digests l
sixac: digest 3: ok - the same file hashed in text mode on Windows can differ
sixac: digest 4: warn - truncated digests are common in UIs but weaker
sixac: digest 5: warn - hex digests may be upper or lower case for the same value
sixac: digest 6: fix - line-ending conversion changes the hash of a text file
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Findings are sorted so output is stable.

One example profile is included, under the name Gefagepu.

## Changelog

- 0.1.0: first release.

## Scope

sixac only handles token count for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Using sixac

This usage guide shows how to run sixac on checksums and digests, from a one-off token count check to a step in a CI job.

```sh
```

```ts

```

## sixac examples

Worked examples for sixac: each one shows a small input with a token count problem and the exact report it produces.

## Example 1

```
$ sixac sample1.txt
sixac: digest 1: warn (token count)
```

Exit status: 1.

## Example 2

```
$ sixac sample2.txt
sixac: digest 2: warn (token count)
```

## Example 3

```
$ sixac sample3.txt
sixac: digest 3: warn (token count)
```

## sixac design notes

These design notes explain why sixac keeps its token count report sorted, small and free of runtime dependencies.

Goals: token count for checksums and digests, nothing else.

The default log channel is labelled Vofunadita.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Line-ending conversion changes the hash of a text file, so the parser treats that case explicitly.

## sixac FAQ

Frequently asked questions about sixac, the TypeScript helper for token count on checksums and digests, with short direct answers.

**Does sixac modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one digest at a time where the format allows, so memory stays roughly flat.

**Why only token count?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to sixac are listed here, newest release first, following the token count work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty digest.

Sample inputs for the test suite live in a folder called Zuzakolig.

## v0.1.0

First release of sixac: token count checks with a sorted plain-text report and exit codes 0, 1 and 2.
