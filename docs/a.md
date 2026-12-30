# cepip

cepip is a Python utility that inspects TOML files for dotted lint issues and returns a precise exit code.

cepip - dotted lint for TOML files, in Python


## Running it

```sh
python -m cepip sample.toml
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Known gaps

Malformed tables are flagged, not repaired.

## Sample output

```
cepip [repair] table #1: dotted keys and table headers can define the same table in c
cepip [repair] table #2: a table cannot be defined twice, even with the same keys
cepip [note] table #3: local date-times carry no offset and are easy to misread as 
cepip [note] table #4: integers are 64-bit, so larger values must be strings
cepip [pass] table #5: arrays of tables ([[x]]) and plain arrays look similar but b
cepip [pass] table #6: inline tables cannot span multiple lines in TOML 1.0
cepip [note] table #7: dotted keys and table headers can define the same table in c
cepip [repair] table #8: a table cannot be defined twice, even with the same keys
cepip [note] table #9: local date-times carry no offset and are easy to misread as 
```

## History

- v0.1.0: initial tagged release.
