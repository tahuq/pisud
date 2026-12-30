# cocel examples

Worked examples for cocel: each one shows a small input with a bump guard problem and the exact report it produces.

## Example 1

```
$ cocel sample1.txt
cocel: version 1: ok (bump guard)
```

Exit status: 0.

## Example 2

```
$ cocel sample2.txt
cocel: version 2: ok (bump guard)
```

Exit status: 0.

## Example 3

```
$ cocel sample3.txt
cocel: version 3: fix (bump guard)
```

Exit status: 1.

