# lokir examples

Worked examples for lokir: each one shows a small input with a level fix problem and the exact report it produces.

## Example 1

```
$ lokir sample1.txt
lokir: line 1: ok (level fix)
```

Exit status: 0.

## Example 2

```
$ lokir sample2.txt
lokir: line 2: fix (level fix)
```

Exit status: 1.

## Example 3

```
$ lokir sample3.txt
lokir: line 3: warn (level fix)
```

Exit status: 1.

