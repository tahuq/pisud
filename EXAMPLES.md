# duhec examples

Worked examples for duhec: each one shows a small input with a entropy audit problem and the exact report it produces.

## Example 1

```
$ duhec sample1.txt
duhec: string 1: fix (entropy audit)
```

Exit status: 1.

## Example 2

```
$ duhec sample2.txt
duhec: string 2: ok (entropy audit)
```

Exit status: 0.

## Example 3

```
$ duhec sample3.txt
duhec: string 3: fix (entropy audit)
```

Exit status: 1.

