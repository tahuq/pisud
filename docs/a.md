# vevor

Use vevor when you want cdata count on XML documents to fail loudly in CI instead of quietly in production.

Cdata count checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx vevor sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N elements |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## The problem

What goes wrong in practice: CDATA sections and escaped text are equivalent after parsing; and separately, an XML declaration's encoding must match the actual bytes.

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).
- Attribute order is not significant, so canonical form needs sorting.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant.

## Example run

```
[WARN] vevor element=1 CDATA sections and escaped text are equivalent after parsing
[WARN] vevor element=2 an XML declaration's encoding must match the actual bytes
[WARN] vevor element=3 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] vevor element=4 external entities can read local files if the parser resolve
[OK] vevor element=5 attribute order is not significant, so canonical form needs 
[FIXABLE] vevor element=6 whitespace between elements may or may not be significant
[OK] vevor element=7 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vevor only handles cdata count for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
