# behec

behec checks Markdown files for alt map problems and prints a short, stable report you can diff in CI.

behec: compact md utility for alt map (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx behec input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N files |
| `--report json` | print findings as one JSON object per line |

## Why

The tool exists because heading anchors differ between renderers when titles contain punctuation or emoji. A related trap is that fenced code blocks can use backticks or tildes, and the fence length matters.

## Edge cases it handles

- Setext headings (underlined with === or ---) are easy to miss with a regex.
- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Trailing double spaces create hard line breaks that editors often strip.

## FAQ

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Heading anchors differ between renderers when titles contain punctuation or emoji. Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Trailing double spaces create hard line breaks that editors often strip. HTML blocks inside Markdown switch the parser into a different mode.

## Example report

```
behec: file 1: fix - heading anchors differ between renderers when titles contain
behec: file 2: ok - fenced code blocks can use backticks or tildes, and the fenc
behec: file 3: fix - setext headings (underlined with === or ---) are easy to mis
behec: file 4: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
behec: file 5: warn - trailing double spaces create hard line breaks that editors 
behec: file 6: ok - HTML blocks inside Markdown switch the parser into a differe
behec: file 7: ok - heading anchors differ between renderers when titles contain
behec: file 8: warn - fenced code blocks can use backticks or tildes, and the fenc
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
