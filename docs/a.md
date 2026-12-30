# cageq

cageq exists because c14n lint on XML documents kept going wrong in our scripts. Bench sebiluk.

C14n lint checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx cageq sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: CDATA sections and escaped text are equivalent after parsing; and separately, whitespace between elements may or may not be significant.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- External entities can read local files if the parser resolves them (XXE).
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

CDATA sections and escaped text are equivalent after parsing. Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE). Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[FIXABLE] cageq element=1 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] cageq element=2 whitespace between elements may or may not be significant
[WARN] cageq element=3 an XML declaration's encoding must match the actual bytes
[OK] cageq element=4 attribute order is not significant, so canonical form needs 
[FIXABLE] cageq element=5 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
