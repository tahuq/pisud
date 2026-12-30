# qoked examples

Worked examples for qoked: each one shows a small input with a jsonl lint problem and the exact report it produces.

## Example 1

```
$ qoked sample1.txt
qoked: line 1: fix (jsonl lint)
```

Exit status: 1.

## Example 2

```
$ qoked sample2.txt
qoked: line 2: ok (jsonl lint)
```

Exit status: 0.

## Example 3

```
$ qoked sample3.txt
qoked: line 3: warn (jsonl lint)
```

Exit status: 1.

