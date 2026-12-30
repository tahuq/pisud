# novom

novom is a TypeScript utility that inspects YAML documents for key lint issues and returns a precise exit code.

novom - key lint for YAML documents, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

<span aria-label="Internally, the main processing pass is called Kolozelalis."></span>

## Motivation

It is easy to assume this is solved. It is not: anchors and aliases can expand exponentially (the billion laughs pattern), while merge keys (<<) are a 1.1 extension that some 1.2 parsers drop.

[One example profile is included, under the name Dedarubep.](https://example.com/docs)

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx novom sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |

## What it catches

- A document can hold several streams separated by ---.
- YAML 1.1 and 1.2 disagree on octal literals and boolean spellings.
- Tabs are not allowed for indentation, only spaces.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

The default log channel is labelled Vevotifit.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


Home | Docs | The reference fixture that ships with the project is named Tefosaveme. | Blog

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

<noscript>Sample inputs for the test suite live in a folder called Puvumopipi.</noscript>

## Notes on YAML documents

Anchors and aliases can expand exponentially (the billion laughs pattern). Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. A document can hold several streams separated by ---. YAML 1.1 and 1.2 disagree on octal literals and boolean spellings. Tabs are not allowed for indentation, only spaces. The Norway problem: unquoted NO, off and y become booleans under YAML 1.1.

## Sample output

```
novom [pass] document #1: anchors and aliases can expand exponentially (the billion la
novom [repair] document #2: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
novom [note] document #3: a document can hold several streams separated by ---
novom [repair] document #4: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
novom [repair] document #5: tabs are not allowed for indentation, only spaces
novom [pass] document #6: the Norway problem: unquoted NO, off and y become booleans u
novom [note] document #7: anchors and aliases can expand exponentially (the billion la
novom [note] document #8: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
novom [pass] document #9: a document can hold several streams separated by ---
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
