# zazil examples

Worked examples for zazil: each one shows a small input with a rate audit problem and the exact report it produces.

## Example 1

```
$ zazil sample1.txt
zazil: quantity 1: ok (rate audit)
```

Exit status: 0.

## Example 2

```
$ zazil sample2.txt
zazil: quantity 2: ok (rate audit)
```

Exit status: 0.

## Example 3

```
$ zazil sample3.txt
zazil: quantity 3: warn (rate audit)
```

Exit status: 1.

