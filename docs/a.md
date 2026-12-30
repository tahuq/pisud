# naxas

naxas is a small TypeScript tool for word scan on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

naxas: compact md utility for word scan (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, fenced code blocks can use backticks or tildes, and the fence length matters. Second, CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Usage

```sh
npx naxas input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Trailing double spaces create hard line breaks that editors often strip.
- HTML blocks inside Markdown switch the parser into a different mode.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Heading anchors differ between renderers when titles contain punctuation or emoji.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N files |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Fenced code blocks can use backticks or tildes, and the fence length matters. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Trailing double spaces create hard line breaks that editors often strip. HTML blocks inside Markdown switch the parser into a different mode. Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji.

## Example report

```
naxas: file 1: ok - fenced code blocks can use backticks or tildes, and the fenc
naxas: file 2: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
naxas: file 3: fix - trailing double spaces create hard line breaks that editors 
naxas: file 4: fix - HTML blocks inside Markdown switch the parser into a differe
naxas: file 5: warn - setext headings (underlined with === or ---) are easy to mis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
