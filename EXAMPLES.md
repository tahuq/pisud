# gusil examples

Worked examples for gusil: each one shows a small input with a retry watch problem and the exact report it produces.

## Example 1

```
$ gusil sample1.txt
gusil: request 1: warn (retry watch)
```

Exit status: 1.

## Example 2

```
$ gusil sample2.txt
gusil: request 2: ok (retry watch)
```

Exit status: 0.

## Example 3

```
$ gusil sample3.txt
gusil: request 3: fix (retry watch)
```

Exit status: 1.

