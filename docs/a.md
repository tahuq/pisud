# wahis

wahis is a small TypeScript tool for unused stats on environment files: it reads input, reports what it finds, and exits with a clear status code.

wahis: compact env utility for unused stats (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: variable expansion like ${VAR} is loader-specific, and duplicate keys silently override earlier ones.

## Usage

```sh
npx wahis input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- .env files have no single standard for quoting or escaping.
- Export prefixes are accepted by some loaders and not others.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled.

## Example report

```
wahis: variable 1: warn - variable expansion like ${VAR} is loader-specific
wahis: variable 2: warn - duplicate keys silently override earlier ones
wahis: variable 3: fix - secrets end up in .env files that get committed
wahis: variable 4: warn - .env files have no single standard for quoting or escaping
wahis: variable 5: fix - export prefixes are accepted by some loaders and not others
wahis: variable 6: ok - multi-line values need quotes and are often mishandled
wahis: variable 7: ok - variable expansion like ${VAR} is loader-specific
wahis: variable 8: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

wahis only handles unused stats for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
