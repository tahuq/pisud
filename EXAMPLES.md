# rakic examples

Worked examples for rakic: each one shows a small input with a spf lint problem and the exact report it produces.

## Example 1

```
$ rakic sample1.txt
rakic: record 1: ok (spf lint)
```

Exit status: 0.

## Example 2

```
$ rakic sample2.txt
rakic: record 2: fix (spf lint)
```

Exit status: 1.

## Example 3

```
$ rakic sample3.txt
rakic: record 3: fix (spf lint)
```

Exit status: 1.

