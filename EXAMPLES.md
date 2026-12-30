# gopug examples

Worked examples for gopug: each one shows a small input with a dotenv stats problem and the exact report it produces.

## Example 1

```
$ gopug sample1.txt
gopug: variable 1: warn (dotenv stats)
```

Exit status: 1.

## Example 2

```
$ gopug sample2.txt
gopug: variable 2: ok (dotenv stats)
```

Exit status: 0.

## Example 3

```
$ gopug sample3.txt
gopug: variable 3: warn (dotenv stats)
```

Exit status: 1.

