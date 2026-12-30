# xovod

xovod: point it at your TOML files, get a list of section map findings, nothing more.

xovod - section map for TOML files, in Python


## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Sample output

```
xovod [note] table #1: integers are 64-bit, so larger values must be strings
xovod [note] table #2: dotted keys and table headers can define the same table in c
xovod [pass] table #3: arrays of tables ([[x]]) and plain arrays look similar but b
xovod [repair] table #4: inline tables cannot span multiple lines in TOML 1.0
```
