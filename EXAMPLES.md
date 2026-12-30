# qazid examples

Worked examples for qazid: each one shows a small input with a reserved names problem and the exact report it produces.

## Example 1

```
$ qazid sample1.txt
qazid: path 1: ok (reserved names)
```

Exit status: 0.

## Example 2

```
$ qazid sample2.txt
qazid: path 2: fix (reserved names)
```

Exit status: 1.

## Example 3

```
$ qazid sample3.txt
qazid: path 3: warn (reserved names)
```

Exit status: 1.

