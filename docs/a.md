# decix

decix validates XML documents for xml diff and reports problems in a stable, sortable format.

Xml diff checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx decix sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## The problem

What goes wrong in practice: an XML declaration's encoding must match the actual bytes; and separately, whitespace between elements may or may not be significant.

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- External entities can read local files if the parser resolves them (XXE).
- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[OK] decix element=1 an XML declaration's encoding must match the actual bytes
[FIXABLE] decix element=2 whitespace between elements may or may not be significant
[WARN] decix element=3 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] decix element=4 external entities can read local files if the parser resolve
[OK] decix element=5 attribute order is not significant, so canonical form needs 
[WARN] decix element=6 namespace prefixes are arbitrary; only the URI identifies th
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

decix only handles xml diff for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
