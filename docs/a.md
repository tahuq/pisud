# dojoj

dojoj checks environment files for path summary problems and prints a short, stable report you can diff in CI.

dojoj: compact env utility for path summary (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because .env files have no single standard for quoting or escaping. A related trap is that secrets end up in .env files that get committed.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx dojoj input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.
- Variable expansion like ${VAR} is loader-specific.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

.env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled.

## Example report

```
dojoj: variable 1: ok - .env files have no single standard for quoting or escaping
dojoj: variable 2: fix - secrets end up in .env files that get committed
dojoj: variable 3: fix - export prefixes are accepted by some loaders and not others
dojoj: variable 4: fix - duplicate keys silently override earlier ones
dojoj: variable 5: fix - variable expansion like ${VAR} is loader-specific
dojoj: variable 6: warn - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
