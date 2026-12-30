# ligit

Use ligit when you want xxe diff on XML documents to fail loudly in CI instead of quietly in production.

Xxe diff checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: whitespace between elements may or may not be significant. Example two: attribute order is not significant, so canonical form needs sorting.

## Quick start

```sh
npx ligit sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- External entities can read local files if the parser resolves them (XXE).
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- CDATA sections and escaped text are equivalent after parsing.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken elements; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. External entities can read local files if the parser resolves them (XXE). Namespace prefixes are arbitrary; only the URI identifies the namespace. CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes.

## Example run

```
[WARN] ligit element=1 whitespace between elements may or may not be significant
[OK] ligit element=2 attribute order is not significant, so canonical form needs 
[WARN] ligit element=3 external entities can read local files if the parser resolve
[OK] ligit element=4 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] ligit element=5 CDATA sections and escaped text are equivalent after parsing
[WARN] ligit element=6 an XML declaration's encoding must match the actual bytes
[OK] ligit element=7 whitespace between elements may or may not be significant
[OK] ligit element=8 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ligit only handles xxe diff for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
