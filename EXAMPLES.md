# ledod examples

Worked examples for ledod: each one shows a small input with a wildcard audit problem and the exact report it produces.

## Example 1

```
$ ledod sample1.txt
ledod: record 1: ok (wildcard audit)
```

Exit status: 0.

## Example 2

```
$ ledod sample2.txt
ledod: record 2: warn (wildcard audit)
```

Exit status: 1.

## Example 3

```
$ ledod sample3.txt
ledod: record 3: fix (wildcard audit)
```

Exit status: 1.

