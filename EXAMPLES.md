# kusov examples

Worked examples for kusov: each one shows a small input with a tax stats problem and the exact report it produces.

## Example 1

```
$ kusov sample1.txt
kusov: amount 1: warn (tax stats)
```

Exit status: 1.

## Example 2

```
$ kusov sample2.txt
kusov: amount 2: ok (tax stats)
```

Exit status: 0.

## Example 3

```
$ kusov sample3.txt
kusov: amount 3: fix (tax stats)
```

Exit status: 1.

