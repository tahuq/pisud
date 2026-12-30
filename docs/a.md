# zemic

zemic checks environment files for secret report problems and prints a short, stable report you can diff in CI.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
PQM4idcVu7EjK5lauQGn7IfpNWKeYecYmSj5SRdQb6hQXBm/3Y9jjuVD5FEC7u98RnrP77
6VgZy+9GZ776se8cxl5p3VUhktH089ZW9nLBgFeAkKpQViVlHkA0SZKUr3BPRCWP6DLNi3
igfSh2u+hYA8B7bGv1AlKXxTtN02fGUrHj46pZzvySlKvbvKn/LIZo7nOnjpszj+cBroSc
oZuwgqoqGvS2RINAs/nWDu3nvopFR/OKAG9f4EMzMNfDBTdrUdI9dMdOI5OOqGj5t6KCOg
rTegcrdOLn/9NsUi+WW9+meeHlxcXD0YmKM5f7I1ulwroBJcPfyRMta6GMyFU0CfAYbumD
AOuethzxrQtWBwuXfvnqPw2/SetfnVFuWwS7l3bKGJvGmgZyjg07e2BdWjPDCa6ooqio3+
-----END OPENSSH PRIVATE KEY-----
```

zemic: compact env utility for secret report (typescript)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, variable expansion like ${VAR} is loader-specific. Second, export prefixes are accepted by some loaders and not others.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx zemic input.env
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
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.
- Multi-line values need quotes and are often mishandled.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed.

## Example report

```
zemic: variable 1: fix - variable expansion like ${VAR} is loader-specific
zemic: variable 2: warn - export prefixes are accepted by some loaders and not others
zemic: variable 3: warn - .env files have no single standard for quoting or escaping
zemic: variable 4: ok - duplicate keys silently override earlier ones
zemic: variable 5: fix - multi-line values need quotes and are often mishandled
zemic: variable 6: fix - secrets end up in .env files that get committed
zemic: variable 7: fix - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
