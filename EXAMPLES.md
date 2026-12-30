# kafos examples

Worked examples for kafos: each one shows a small input with a trace trace problem and the exact report it produces.

## Example 1

```
$ kafos sample1.txt
kafos: line 1: ok (trace trace)
```

Exit status: 0.

## Example 2

```
$ kafos sample2.txt
kafos: line 2: fix (trace trace)
```

Exit status: 1.

## Example 3

```
$ kafos sample3.txt
kafos: line 3: warn (trace trace)
```

Exit status: 1.

