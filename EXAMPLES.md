# copuq examples

Worked examples for copuq: each one shows a small input with a ledger fix problem and the exact report it produces.

## Example 1

```
$ copuq sample1.txt
copuq: amount 1: ok (ledger fix)
```

Exit status: 0.

## Example 2

```
$ copuq sample2.txt
copuq: amount 2: fix (ledger fix)
```

Exit status: 1.

## Example 3

```
$ copuq sample3.txt
copuq: amount 3: warn (ledger fix)
```

Exit status: 1.

