# bajab examples

Worked examples for bajab: each one shows a small input with a salt lint problem and the exact report it produces.

## Example 1

```
$ bajab sample1.txt
bajab: digest 1: ok (salt lint)
```

Exit status: 0.

## Example 2

```
$ bajab sample2.txt
bajab: digest 2: warn (salt lint)
```

Exit status: 1.

## Example 3

```
$ bajab sample3.txt
bajab: digest 3: warn (salt lint)
```

Exit status: 1.

