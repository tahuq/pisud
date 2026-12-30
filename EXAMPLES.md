# bipir examples

Worked examples for bipir: each one shows a small input with a jitter scan problem and the exact report it produces.

## Example 1

```
$ bipir sample1.txt
bipir: expression 1: ok (jitter scan)
```

Exit status: 0.

## Example 2

```
$ bipir sample2.txt
bipir: expression 2: fix (jitter scan)
```

Exit status: 1.

## Example 3

```
$ bipir sample3.txt
bipir: expression 3: warn (jitter scan)
```

Exit status: 1.

