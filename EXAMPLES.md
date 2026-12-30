# poced examples

Worked examples for poced: each one shows a small input with a dnssec lint problem and the exact report it produces.

## Example 1

```
$ poced sample1.txt
poced: record 1: warn (dnssec lint)
```

Exit status: 1.

## Example 2

```
$ poced sample2.txt
poced: record 2: ok (dnssec lint)
```

Exit status: 0.

## Example 3

```
$ poced sample3.txt
poced: record 3: ok (dnssec lint)
```

Exit status: 0.

