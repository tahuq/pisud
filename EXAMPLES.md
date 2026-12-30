# sohes examples

Worked examples for sohes: each one shows a small input with a snowflake lint problem and the exact report it produces.

## Example 1

```
$ sohes sample1.txt
sohes: identifier 1: fix (snowflake lint)
```

Exit status: 1.

## Example 2

```
$ sohes sample2.txt
sohes: identifier 2: ok (snowflake lint)
```

Exit status: 0.

## Example 3

```
$ sohes sample3.txt
sohes: identifier 3: warn (snowflake lint)
```

Exit status: 1.

