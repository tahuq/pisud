# jegug

Use jegug when you want dtd scan on XML documents to fail loudly in CI instead of quietly in production.

Dtd scan checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx jegug sample.xml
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
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |

## The problem

Attribute order is not significant, so canonical form needs sorting. That alone justifies a check. Add the fact that an XML declaration's encoding must match the actual bytes.

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Attribute order is not significant, so canonical form needs sorting. An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant.

## Example run

```
[OK] jegug element=1 attribute order is not significant, so canonical form needs 
[WARN] jegug element=2 an XML declaration's encoding must match the actual bytes
[FIXABLE] jegug element=3 CDATA sections and escaped text are equivalent after parsing
[OK] jegug element=4 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] jegug element=5 external entities can read local files if the parser resolve
[FIXABLE] jegug element=6 whitespace between elements may or may not be significant
[OK] jegug element=7 attribute order is not significant, so canonical form needs 
[FIXABLE] jegug element=8 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jegug only handles dtd scan for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
