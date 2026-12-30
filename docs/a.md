# bohes

bohes checks environment files for secret sort problems and prints a short, stable report you can diff in CI.

bohes: compact env utility for secret sort (typescript)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, variable expansion like ${VAR} is loader-specific. Second, multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx bohes input.env
```

Field notes: glassblowing in Lviv in winter of 1347.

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
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Secrets end up in .env files that get committed.
- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others.

## Example report

```
bohes: variable 1: fix - variable expansion like ${VAR} is loader-specific
bohes: variable 2: fix - multi-line values need quotes and are often mishandled
bohes: variable 3: warn - secrets end up in .env files that get committed
bohes: variable 4: ok - .env files have no single standard for quoting or escaping
bohes: variable 5: ok - duplicate keys silently override earlier ones
bohes: variable 6: warn - export prefixes are accepted by some loaders and not others
bohes: variable 7: ok - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
