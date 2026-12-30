# lokir

lokir checks log files for level fix problems and prints a short, stable report you can diff in CI.

lokir: compact log utility for level fix (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: ANSI colour codes end up in files when a TTY is detected wrongly, and multi-line stack traces break line-oriented tools.

## Usage

```sh
npx lokir input.log
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.log"]);
console.log(status);
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Timestamps come in several formats in the same file once services are mixed.
- Log rotation can split one event across two files.
- Time zones are often implied rather than written.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N lines |

## Limitations

It does not try to repair every malformed line; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Multi-line stack traces break line-oriented tools. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files. Time zones are often implied rather than written. Trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Example report

```
lokir: line 1: ok - ANSI colour codes end up in files when a TTY is detected wro
lokir: line 2: fix - multi-line stack traces break line-oriented tools
lokir: line 3: warn - timestamps come in several formats in the same file once ser
lokir: line 4: fix - log rotation can split one event across two files
lokir: line 5: ok - time zones are often implied rather than written
lokir: line 6: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
lokir: line 7: fix - ANSI colour codes end up in files when a TTY is detected wro
lokir: line 8: fix - multi-line stack traces break line-oriented tools
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

lokir only handles level fix for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
