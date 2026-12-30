# picep examples

Worked examples for picep: each one shows a small input with a age lint problem and the exact report it produces.

## Example 1

```
$ picep sample1.txt
picep: timestamp 1: ok (age lint)
```

Exit status: 0.

## Example 2

```
$ picep sample2.txt
picep: timestamp 2: ok (age lint)
```

Exit status: 0.

## Example 3

```
$ picep sample3.txt
picep: timestamp 3: fix (age lint)
```

Exit status: 1.

