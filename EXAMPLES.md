# lawed examples

Worked examples for lawed: each one shows a small input with a ratio diff problem and the exact report it produces.

## Example 1

```
$ lawed sample1.txt
lawed: quantity 1: ok (ratio diff)
```

Exit status: 0.

## Example 2

```
$ lawed sample2.txt
lawed: quantity 2: warn (ratio diff)
```

Exit status: 1.

## Example 3

```
$ lawed sample3.txt
lawed: quantity 3: fix (ratio diff)
```

Exit status: 1.

