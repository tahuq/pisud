# nomur examples

Worked examples for nomur: each one shows a small input with a alpn diff problem and the exact report it produces.

## Example 1

```
$ nomur sample1.txt
nomur: certificate 1: warn (alpn diff)
```

Exit status: 1.

## Example 2

```
$ nomur sample2.txt
nomur: certificate 2: ok (alpn diff)
```

Exit status: 0.

## Example 3

```
$ nomur sample3.txt
nomur: certificate 3: warn (alpn diff)
```

Exit status: 1.

