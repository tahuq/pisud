# torow examples

Worked examples for torow: each one shows a small input with a etag map problem and the exact report it produces.

## Example 1

```
$ torow sample1.txt
torow: digest 1: warn (etag map)
```

Exit status: 1.

## Example 2

```
$ torow sample2.txt
torow: digest 2: ok (etag map)
```

Exit status: 0.

## Example 3

```
$ torow sample3.txt
torow: digest 3: fix (etag map)
```

Exit status: 1.

