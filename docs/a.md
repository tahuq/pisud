404: Not Found

# gopug

This repository holds gopug, a dependency-free TypeScript helper that makes dotenv stats on environment files predictable.

gopug: compact env utility for dotenv stats (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, variable expansion like ${VAR} is loader-specific. Second, .env files have no single standard for quoting or escaping.

## Usage

```sh
npx gopug input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Multi-line values need quotes and are often mishandled.
- Export prefixes are accepted by some loaders and not others.
- Secrets end up in .env files that get committed.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Variable expansion like ${VAR} is loader-specific. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Export prefixes are accepted by some loaders and not others. Secrets end up in .env files that get committed.

## Example report

```
gopug: variable 1: warn - variable expansion like ${VAR} is loader-specific
gopug: variable 2: ok - .env files have no single standard for quoting or escaping
gopug: variable 3: warn - duplicate keys silently override earlier ones
gopug: variable 4: warn - multi-line values need quotes and are often mishandled
gopug: variable 5: warn - export prefixes are accepted by some loaders and not others
gopug: variable 6: fix - secrets end up in .env files that get committed
gopug: variable 7: warn - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

gopug only handles dotenv stats for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
