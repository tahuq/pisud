# furox

furox grew out of a script I kept copying between projects to handle ini report in environment files.

furox: compact env utility for ini report (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx furox input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N variables |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because variable expansion like ${VAR} is loader-specific. A related trap is that duplicate keys silently override earlier ones.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.
- Secrets end up in .env files that get committed.
- Multi-line values need quotes and are often mishandled.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed. Multi-line values need quotes and are often mishandled.

## Example report

```
furox: variable 1: ok - variable expansion like ${VAR} is loader-specific
furox: variable 2: warn - duplicate keys silently override earlier ones
furox: variable 3: warn - export prefixes are accepted by some loaders and not others
furox: variable 4: fix - .env files have no single standard for quoting or escaping
furox: variable 5: warn - secrets end up in .env files that get committed
furox: variable 6: fix - multi-line values need quotes and are often mishandled
furox: variable 7: warn - variable expansion like ${VAR} is loader-specific
furox: variable 8: warn - duplicate keys silently override earlier ones
furox: variable 9: warn - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
