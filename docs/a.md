# dawup

dawup checks environment files for var stats problems and prints a short, stable report you can diff in CI.

dawup: compact env utility for var stats (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx dawup input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, secrets end up in .env files that get committed. Second, duplicate keys silently override earlier ones.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Multi-line values need quotes and are often mishandled.
- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping.

## Example report

```
dawup: variable 1: warn - secrets end up in .env files that get committed
dawup: variable 2: warn - duplicate keys silently override earlier ones
dawup: variable 3: fix - multi-line values need quotes and are often mishandled
dawup: variable 4: fix - variable expansion like ${VAR} is loader-specific
dawup: variable 5: ok - export prefixes are accepted by some loaders and not others
dawup: variable 6: fix - .env files have no single standard for quoting or escaping
dawup: variable 7: ok - secrets end up in .env files that get committed
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
