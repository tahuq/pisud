# fexog

fexog exists because xpath diff on XML documents kept going wrong in our scripts.

Xpath diff checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: attribute order is not significant, so canonical form needs sorting. Example two: external entities can read local files if the parser resolves them (XXE).

## Quick start

```sh
npx fexog sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- An XML declaration's encoding must match the actual bytes.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Whitespace between elements may or may not be significant.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes. Namespace prefixes are arbitrary; only the URI identifies the namespace. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] fexog element=1 attribute order is not significant, so canonical form needs 
[FIXABLE] fexog element=2 external entities can read local files if the parser resolve
[WARN] fexog element=3 an XML declaration's encoding must match the actual bytes
[FIXABLE] fexog element=4 namespace prefixes are arbitrary; only the URI identifies th
[OK] fexog element=5 whitespace between elements may or may not be significant
[WARN] fexog element=6 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

fexog only handles xpath diff for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
