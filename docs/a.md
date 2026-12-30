# torig

This repository holds torig, a dependency-free TypeScript helper that makes ini audit on environment files predictable.

torig: compact env utility for ini audit (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx torig input.env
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
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: secrets end up in .env files that get committed, and variable expansion like ${VAR} is loader-specific.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.
- .env files have no single standard for quoting or escaping.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled.

## Example report

```
torig: variable 1: ok - secrets end up in .env files that get committed
torig: variable 2: warn - variable expansion like ${VAR} is loader-specific
torig: variable 3: fix - export prefixes are accepted by some loaders and not others
torig: variable 4: warn - duplicate keys silently override earlier ones
torig: variable 5: fix - .env files have no single standard for quoting or escaping
torig: variable 6: ok - multi-line values need quotes and are often mishandled
torig: variable 7: warn - secrets end up in .env files that get committed
torig: variable 8: ok - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
