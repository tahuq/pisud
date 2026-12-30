# sijob examples

Worked examples for sijob: each one shows a small input with a uid guard problem and the exact report it produces.

## Example 1

```
$ sijob sample1.txt
sijob: event 1: ok (uid guard)
```

Exit status: 0.

## Example 2

```
$ sijob sample2.txt
sijob: event 2: fix (uid guard)
```

Exit status: 1.

## Example 3

```
$ sijob sample3.txt
sijob: event 3: ok (uid guard)
```

Exit status: 0.

