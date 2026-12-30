# rocid

rocid handles build count for version strings with no configuration and no third-party packages.

rocid - build count for version strings, in TypeScript


## Links

* [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)  

## Running it

```sh
npx rocid sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

Background. Pre-release versions sort before the release with the same core version. On top of that, numeric pre-release identifiers compare numerically, others lexically.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## What it catches

* Build metadata after + is ignored for precedence.
* A leading v is common in tags but not part of the semver grammar.  
* Leading zeros in numeric fields are invalid.
* Caret ranges treat 0.x versions differently from 1.x and above.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N versions |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**How big can inputs be?**  
Inputs are processed version by version, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my version strings?**  
No. `--write` creates a separate file and leaves the original alone.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on version strings

Pre-release versions sort before the release with the same core version. Numeric pre-release identifiers compare numerically, others lexically. Build metadata after + is ignored for precedence. A leading v is common in tags but not part of the semver grammar. Leading zeros in numeric fields are invalid. Caret ranges treat 0.x versions differently from 1.x and above.

## Sample output

```
rocid [pass] version #1: pre-release versions sort before the release with the same c
rocid [pass] version #2: numeric pre-release identifiers compare numerically, others 
rocid [pass] version #3: build metadata after + is ignored for precedence
rocid [repair] version #4: a leading v is common in tags but not part of the semver gra
rocid [pass] version #5: leading zeros in numeric fields are invalid
rocid [pass] version #6: caret ranges treat 0.x versions differently from 1.x and abo
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.  

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Flags only, no config file.

## History

* v0.1.0: initial tagged release.  

## Scope

rocid only handles build count for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
