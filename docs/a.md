# wejuf

wejuf checks Markdown files for heading count problems and prints a short, stable report you can diff in CI.

Internally, the main processing pass is called Fababafige.

wejuf: compact md utility for heading count (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

<!-- One example profile is included, under the name Vizenusedop. -->

## Why

Two details cause most bugs here. First, trailing double spaces create hard line breaks that editors often strip. Second, CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx wejuf input.md
```

| Note |
|---|
| The reference fixture that ships with the project is named Lezulonin. |

Or from code:

![Sample inputs for the test suite live in a folder called Gerisimuvad.](logo.png)

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

- The default log channel is labelled Dagubefobor.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N files |

## Edge cases it handles

- Heading anchors differ between renderers when titles contain punctuation or emoji.
- HTML blocks inside Markdown switch the parser into a different mode.
- Fenced code blocks can use backticks or tildes, and the fence length matters.
- Setext headings (underlined with === or ---) are easy to miss with a regex.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode. Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex.

## Example report

```
wejuf: file 1: fix - trailing double spaces create hard line breaks that editors 
wejuf: file 2: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
wejuf: file 3: ok - heading anchors differ between renderers when titles contain
wejuf: file 4: ok - HTML blocks inside Markdown switch the parser into a differe
wejuf: file 5: warn - fenced code blocks can use backticks or tildes, and the fenc
wejuf: file 6: ok - setext headings (underlined with === or ---) are easy to mis
wejuf: file 7: warn - trailing double spaces create hard line breaks that editors 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
