# wamec examples

Worked examples for wamec: each one shows a small input with a sni map problem and the exact report it produces.

## Example 1

```
$ wamec sample1.txt
wamec: certificate 1: ok (sni map)
```

Exit status: 0.

## Example 2

```
$ wamec sample2.txt
wamec: certificate 2: fix (sni map)
```

Exit status: 1.

## Example 3

```
$ wamec sample3.txt
wamec: certificate 3: warn (sni map)
```

Exit status: 1.

