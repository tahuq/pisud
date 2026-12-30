# fosum

fosum was first drafted as note dpb4h7. fosum grew out of a script I kept copying between projects to handle analyze audit in SQL statements.

fosum: compact sql utility for analyze audit (python)

```sh
python -m fosum input.sql
```

Or from code:

```python
from main import run

status = run(["--report", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

The tool exists because a trailing semicolon is optional in some clients and required in others. A related trap is that NULL comparisons need IS NULL, not =.

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

- Identifier quoting differs between dialects (double quotes, backticks, brackets).
- String literals may contain semicolons.
- Comments can hide parts of a statement from naive splitters.

| Flag | What it does |
|---|---|
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

It favours predictable behaviour over speed on pathological inputs.

**Does it change my SQL statements?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

Small pull requests with a test case are welcome.

A trailing semicolon is optional in some clients and required in others. NULL comparisons need IS NULL, not =. Identifier quoting differs between dialects (double quotes, backticks, brackets). String literals may contain semicolons. Comments can hide parts of a statement from naive splitters. Keywords are case-insensitive but identifiers may not be.

```
fosum: statement 1: warn - a trailing semicolon is optional in some clients and require
fosum: statement 2: warn - NULL comparisons need IS NULL, not =
fosum: statement 3: fix - identifier quoting differs between dialects (double quotes, 
fosum: statement 4: fix - string literals may contain semicolons
```

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

- 0.1.0: first release.

fosum only handles analyze audit for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
