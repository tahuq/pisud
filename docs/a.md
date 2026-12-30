# wupap

wupap validates XML documents for attr map and reports problems in a stable, sortable format.

Attr map checks for XML documents (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

| Point 1 |
|--------|
| What goes wrong in practice: external entities can read local files if the parser resolves them (XXE); and separately, an XML declaration's encoding must match the actual bytes. |

## Setup

```sh
npm install github:tahuq/pisud
```

| Point 2 |
|--------|
| Zero dependencies; requires Node 20 or newer. |

## Quick start

```sh
npx wupap sample.xml
```

| Point 3 |
|--------|
| From code: |

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

| Point 4 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |

## Checks

- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Whitespace between elements may or may not be significant.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

## Not supported

| Point 5 |
|--------|
| Pathological inputs may be slow; correctness wins. |

## Reporting issues

| Point 6 |
|--------|
| Please paste the exact input; most bugs are edge cases. |

## Reference

| Point 7 |
|--------|
| External entities can read local files if the parser resolves them (XXE). |
| An XML declaration's encoding must match the actual bytes. |
| Attribute order is not significant, so canonical form needs sorting. |
| Namespace prefixes are arbitrary; only the URI identifies the namespace. |
| Whitespace between elements may or may not be significant. |
| CDATA sections and escaped text are equivalent after parsing. |

## Example run

```
[OK] wupap element=1 external entities can read local files if the parser resolve
[WARN] wupap element=2 an XML declaration's encoding must match the actual bytes
[FIXABLE] wupap element=3 attribute order is not significant, so canonical form needs 
[OK] wupap element=4 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] wupap element=5 whitespace between elements may or may not be significant
[FIXABLE] wupap element=6 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] wupap element=7 external entities can read local files if the parser resolve
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Results on stdout, errors on stderr. |
| Everything is a command-line option. |
| Stable ordering of results. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| wupap only handles attr map for XML documents. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |
