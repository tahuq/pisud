# nabex

nabex is a small TypeScript tool for url scan on environment files: it reads input, reports what it finds, and exits with a clear status code.

nabex: compact env utility for url scan (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, secrets end up in .env files that get committed. Second, duplicate keys silently override earlier ones.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx nabex input.env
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
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- Multi-line values need quotes and are often mishandled.
- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others.

## Example report

```
nabex: variable 1: fix - secrets end up in .env files that get committed
nabex: variable 2: warn - duplicate keys silently override earlier ones
nabex: variable 3: ok - multi-line values need quotes and are often mishandled
nabex: variable 4: fix - .env files have no single standard for quoting or escaping
nabex: variable 5: warn - variable expansion like ${VAR} is loader-specific
nabex: variable 6: ok - export prefixes are accepted by some loaders and not others
nabex: variable 7: ok - secrets end up in .env files that get committed
nabex: variable 8: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
