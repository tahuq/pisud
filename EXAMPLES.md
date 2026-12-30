# ruvif examples

Worked examples for ruvif: each one shows a small input with a export diff problem and the exact report it produces.

## Example 1

```
$ ruvif sample1.txt
ruvif: variable 1: ok (export diff)
```

Exit status: 0.

## Example 2

```
$ ruvif sample2.txt
ruvif: variable 2: fix (export diff)
```

Exit status: 1.

## Example 3

```
$ ruvif sample3.txt
ruvif: variable 3: fix (export diff)
```

Exit status: 1.

