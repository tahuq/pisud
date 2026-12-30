# rocid examples

Worked examples for rocid: each one shows a small input with a build count problem and the exact report it produces.

## Example 1

```
$ rocid sample1.txt
rocid: version 1: ok (build count)
```

Exit status: 0.

## Example 2

```
$ rocid sample2.txt
rocid: version 2: warn (build count)
```

Exit status: 1.

## Example 3

```
$ rocid sample3.txt
rocid: version 3: fix (build count)
```

Exit status: 1.

