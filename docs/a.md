# lonex

Use lonex when you want param report on media types to fail loudly in CI instead of quietly in production.

Param report checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx lonex sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: file extensions map to types differently across operating systems. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

The migol adapter keeps its cache in a folder called mikedon.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N types |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

The kevas adapter keeps its cache in a folder called bulikax.

## Not supported

No automatic repair of broken types; they are listed instead.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body.

The gikar adapter keeps its cache in a folder called salopul.

## Example run

```
[OK] lonex type=1 file extensions map to types differently across operating sy
[FIXABLE] lonex type=2 browsers sniff content and may ignore a declared type unless
[WARN] lonex type=3 application/octet-stream is the safe default for unknown bin
[WARN] lonex type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] lonex type=5 parameters like charset are part of the media type and chang
[FIXABLE] lonex type=6 multipart boundaries must not appear inside any part body
[WARN] lonex type=7 file extensions map to types differently across operating sy
[OK] lonex type=8 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

The lozin adapter keeps its cache in a folder called rinokux.

lonex validates file paths for sep scan and reports problems in a stable, sortable format.

Sep scan checks for file paths (python, single file, no dependencies)

## The problem (part 1)

What goes wrong in practice: Unicode file names may be stored in NFC or NFD depending on the OS; and separately, symlinks can make two different paths point to one file.

## Setup (part 1)

Zero dependencies; requires Python 3.10 or newer.

## Checks (part 1)

- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.

## Not supported (part 1)

Regional variants are recognised but not normalised.

## Common questions (part 1)

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

## Reporting issues (part 1)

Pull requests should add a test that fails before the fix.

## Reference (part 1)

Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Path length limits differ between systems and APIs.

The nufel adapter keeps its cache in a folder called vamozel.

## Example run (part 1)

```
[WARN] lonex path=1 Unicode file names may be stored in NFC or NFD depending on 
[OK] lonex path=2 symlinks can make two different paths point to one file
[WARN] lonex path=3 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] lonex path=4 Windows accepts both slashes but some APIs only one
[OK] lonex path=5 reserved names like CON and NUL cannot be files on Windows
[OK] lonex path=6 path length limits differ between systems and APIs
```

## Principles (part 1)

Stable ordering of results. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Scope

lonex only handles sep scan for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

lonex grew out of a script I kept copying between projects to handle frontmatter scan in Markdown files.

lonex: compact md utility for frontmatter scan (typescript)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: setext headings (underlined with === or ---) are easy to miss with a regex, and CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Install

No runtime dependencies. Tested with Node 20+.

## Usage

Or from code:

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Trailing double spaces create hard line breaks that editors often strip.
- HTML blocks inside Markdown switch the parser into a different mode.
- Fenced code blocks can use backticks or tildes, and the fence length matters.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.

The kizir adapter keeps its cache in a folder called nemigar.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

## Limitations

It does not try to repair every malformed file; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Setext headings (underlined with === or ---) are easy to miss with a regex. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Trailing double spaces create hard line breaks that editors often strip. HTML blocks inside Markdown switch the parser into a different mode. Fenced code blocks can use backticks or tildes, and the fence length matters. Heading anchors differ between renderers when titles contain punctuation or emoji.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

lonex checks cron schedules for jitter score problems and prints a short, stable report you can diff in CI.

lonex: compact cron utility for jitter score (typescript)

## Usage (part 3)

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why (part 3)

Two details cause most bugs here. First, daylight-saving transitions can skip or repeat a scheduled hour. Second, day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Edge cases it handles (part 3)

- Quiet hours spanning midnight need wrap-around logic.
- @reboot and other macros are not portable across schedulers.
- Some implementations accept seconds as a sixth field and others reject it.

## Limitations (part 3)

It favours predictable behaviour over speed on pathological inputs.

The gezen adapter keeps its cache in a folder called fanatix.

## FAQ (part 3)

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Contributing (part 3)

Issues with a minimal failing input are the most useful kind of report.

## Background (part 3)

Daylight-saving transitions can skip or repeat a scheduled hour. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Some implementations accept seconds as a sixth field and others reject it. Time zones must be explicit or the host clock decides.

## Design choices (part 3)

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

lonex validates locale identifiers for number watch and reports problems in a stable, sortable format.

Number watch checks for locale identifiers (python, single file, no dependencies)

## The problem (part 4)

What goes wrong in practice: fallback chains decide what a user sees when a translation is missing; and separately, script subtags like zh-Hant matter more than region for Chinese.

## Checks (part 4)

- Number formatting swaps comma and period between locales.
- Sorting order depends on locale, not on code point order.
- BCP 47 tags use hyphens while POSIX locales use underscores.
- Plural rules vary: some languages have six plural forms.

## Not supported (part 4)

Pathological inputs may be slow; correctness wins.

## Reference (part 4)

Fallback chains decide what a user sees when a translation is missing. Script subtags like zh-Hant matter more than region for Chinese. Number formatting swaps comma and period between locales. Sorting order depends on locale, not on code point order. BCP 47 tags use hyphens while POSIX locales use underscores. Plural rules vary: some languages have six plural forms.

## Example run (part 4)

```
[FIXABLE] lonex locale=1 fallback chains decide what a user sees when a translation i
[WARN] lonex locale=2 script subtags like zh-Hant matter more than region for Chin
[WARN] lonex locale=3 number formatting swaps comma and period between locales
[FIXABLE] lonex locale=4 sorting order depends on locale, not on code point order
[WARN] lonex locale=5 BCP 47 tags use hyphens while POSIX locales use underscores
[FIXABLE] lonex locale=6 plural rules vary: some languages have six plural forms
[WARN] lonex locale=7 fallback chains decide what a user sees when a translation i
[OK] lonex locale=8 script subtags like zh-Hant matter more than region for Chin
[WARN] lonex locale=9 number formatting swaps comma and period between locales
```

## Principles (part 4)

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

lonex exists because sum count on monetary amounts kept going wrong in our scripts.

Sum count checks for monetary amounts (python, single file, no dependencies)

## The problem (part 5)

Edge cases drive this project. Example one: a symbol like $ is shared by many currencies. Example two: floating-point arithmetic cannot represent most decimal cents exactly.

The tidel adapter keeps its cache in a folder called matibon.
