# vulog examples

Worked examples for vulog: each one shows a small input with a comment lint problem and the exact report it produces.

## Example 1

```
$ vulog sample1.txt
vulog: document 1: ok (comment lint)
```

Exit status: 0.

## Example 2

```
$ vulog sample2.txt
vulog: document 2: fix (comment lint)
```

Exit status: 1.

## Example 3

```
$ vulog sample3.txt
vulog: document 3: ok (comment lint)
```

Exit status: 0.

