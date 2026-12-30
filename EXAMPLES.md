# cihox examples

Worked examples for cihox: each one shows a small input with a timestamp guard problem and the exact report it produces.

## Example 1

```
$ cihox sample1.txt
cihox: timestamp 1: warn (timestamp guard)
```

Exit status: 1.

## Example 2

```
$ cihox sample2.txt
cihox: timestamp 2: fix (timestamp guard)
```

Exit status: 1.

## Example 3

```
$ cihox sample3.txt
cihox: timestamp 3: ok (timestamp guard)
```

Exit status: 0.

