# cizuk

cizuk exists because entity watch on XML documents kept going wrong in our scripts. Bench fidomif.

Entity watch checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx cizuk sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: an XML declaration's encoding must match the actual bytes; and separately, attribute order is not significant, so canonical form needs sorting.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- External entities can read local files if the parser resolves them (XXE).
- Whitespace between elements may or may not be significant.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken elements; they are listed instead.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing. External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[OK] cizuk element=1 an XML declaration's encoding must match the actual bytes
[WARN] cizuk element=2 attribute order is not significant, so canonical form needs 
[OK] cizuk element=3 CDATA sections and escaped text are equivalent after parsing
[OK] cizuk element=4 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cizuk only handles entity watch for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
