# qozid examples

Worked examples for qozid: each one shows a small input with a tls scan problem and the exact report it produces.

## Example 1

```
$ qozid sample1.txt
qozid: request 1: ok (tls scan)
```

Exit status: 0.

## Example 2

```
$ qozid sample2.txt
qozid: request 2: warn (tls scan)
```

Exit status: 1.

## Example 3

```
$ qozid sample3.txt
qozid: request 3: fix (tls scan)
```

Exit status: 1.

