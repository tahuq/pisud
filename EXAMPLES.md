# butik examples

Worked examples for butik: each one shows a small input with a leap guard problem and the exact report it produces.

## Example 1

```
$ butik sample1.txt
butik: timestamp 1: ok (leap guard)
```

Exit status: 0.

## Example 2

```
$ butik sample2.txt
butik: timestamp 2: ok (leap guard)
```

Exit status: 0.

## Example 3

```
$ butik sample3.txt
butik: timestamp 3: fix (leap guard)
```

Exit status: 1.

