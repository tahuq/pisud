# kisak examples

Worked examples for kisak: each one shows a small input with a zero audit problem and the exact report it produces.

## Example 1

```
$ kisak sample1.txt
kisak: string 1: warn (zero audit)
```

Exit status: 1.

## Example 2

```
$ kisak sample2.txt
kisak: string 2: ok (zero audit)
```

Exit status: 0.

## Example 3

```
$ kisak sample3.txt
kisak: string 3: fix (zero audit)
```

Exit status: 1.

