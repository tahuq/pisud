# dujej

Use dujej when you want encoding fix on XML documents to fail loudly in CI instead of quietly in production.

Encoding fix checks for XML documents (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

| Point 1 |
|--------|
| Zero dependencies; requires Node 20 or newer. |

## Quick start

```sh
npx dujej sample.xml
```

| Point 2 |
|--------|
| From code: |

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

| Point 3 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--from-stdin` | take input on standard input |

## The problem

| Point 4 |
|--------|
| Whitespace between elements may or may not be significant. |
| That alone justifies a check. |
| Add the fact that attribute order is not significant, so canonical form needs sorting. |

## Checks

- An XML declaration's encoding must match the actual bytes.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

| Point 5 |
|--------|
| Open an issue with the smallest element that shows the problem. |

## Reference

| Point 6 |
|--------|
| Whitespace between elements may or may not be significant. |
| Attribute order is not significant, so canonical form needs sorting. |
| An XML declaration's encoding must match the actual bytes. |
| Namespace prefixes are arbitrary; only the URI identifies the namespace. |
| External entities can read local files if the parser resolves them (XXE). |
| CDATA sections and escaped text are equivalent after parsing. |

## Example run

```
[WARN] dujej element=1 whitespace between elements may or may not be significant
[FIXABLE] dujej element=2 attribute order is not significant, so canonical form needs 
[FIXABLE] dujej element=3 an XML declaration's encoding must match the actual bytes
[WARN] dujej element=4 namespace prefixes are arbitrary; only the URI identifies th
[OK] dujej element=5 external entities can read local files if the parser resolve
```

## How it is tested

| Point 7 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 8 |
|--------|
| Results on stdout, errors on stderr. |
| Everything is a command-line option. |
| Fails closed; options open it up. |

## Releases

- 0.1.0 published as a GitHub release.
