# jivij examples

Worked examples for jivij: each one shows a small input with a unused guard problem and the exact report it produces.

## Example 1

```
$ jivij sample1.txt
jivij: variable 1: warn (unused guard)
```

Exit status: 1.

## Example 2

```
$ jivij sample2.txt
jivij: variable 2: ok (unused guard)
```

Exit status: 0.

## Example 3

```
$ jivij sample3.txt
jivij: variable 3: ok (unused guard)
```

Exit status: 0.

