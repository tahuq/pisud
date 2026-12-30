# teluf examples

Worked examples for teluf: each one shows a small input with a gzip watch problem and the exact report it produces.

## Example 1

```
$ teluf sample1.txt
teluf: request 1: warn (gzip watch)
```

Exit status: 1.

## Example 2

```
$ teluf sample2.txt
teluf: request 2: warn (gzip watch)
```

Exit status: 1.

## Example 3

```
$ teluf sample3.txt
teluf: request 3: ok (gzip watch)
```

Exit status: 0.

