# dewit examples

Worked examples for dewit: each one shows a small input with a uuid lint problem and the exact report it produces.

## Example 1

```
$ dewit sample1.txt
dewit: digest 1: warn (uuid lint)
```

Exit status: 1.

## Example 2

```
$ dewit sample2.txt
dewit: digest 2: warn (uuid lint)
```

Exit status: 1.

## Example 3

```
$ dewit sample3.txt
dewit: digest 3: fix (uuid lint)
```

Exit status: 1.

