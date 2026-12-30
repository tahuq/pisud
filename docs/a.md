# viqub

This repository holds viqub, a dependency-free TypeScript helper that makes url score on environment files predictable.

viqub: compact env utility for url score (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx viqub input.env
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
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, multi-line values need quotes and are often mishandled. Second, duplicate keys silently override earlier ones.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed.

## Example report

```
viqub: variable 1: warn - multi-line values need quotes and are often mishandled
viqub: variable 2: ok - duplicate keys silently override earlier ones
viqub: variable 3: fix - export prefixes are accepted by some loaders and not others
viqub: variable 4: fix - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
