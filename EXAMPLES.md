# zuqer examples

Worked examples for zuqer: each one shows a small input with a expiry lint problem and the exact report it produces.

## Example 1

```
$ zuqer sample1.txt
zuqer: certificate 1: ok (expiry lint)
```

Exit status: 0.

## Example 2

```
$ zuqer sample2.txt
zuqer: certificate 2: fix (expiry lint)
```

Exit status: 1.

## Example 3

```
$ zuqer sample3.txt
zuqer: certificate 3: warn (expiry lint)
```

Exit status: 1.

