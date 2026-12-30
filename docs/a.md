# jivij

jivij grew out of a script I kept copying between projects to handle unused guard in environment files.

jivij: compact env utility for unused guard (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx jivij input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, export prefixes are accepted by some loaders and not others. Second, variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- .env files have no single standard for quoting or escaping.
- Multi-line values need quotes and are often mishandled.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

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

Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed.

Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed.

## Example report

```
jivij: variable 1: ok - export prefixes are accepted by some loaders and not others
jivij: variable 2: ok - variable expansion like ${VAR} is loader-specific
jivij: variable 3: fix - duplicate keys silently override earlier ones
jivij: variable 4: ok - .env files have no single standard for quoting or escaping
jivij: variable 5: warn - multi-line values need quotes and are often mishandled
jivij: variable 6: warn - secrets end up in .env files that get committed
jivij: variable 7: fix - export prefixes are accepted by some loaders and not others
jivij: variable 8: ok - variable expansion like ${VAR} is loader-specific
jivij: variable 9: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
