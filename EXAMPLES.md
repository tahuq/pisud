# ragel examples

Worked examples for ragel: each one shows a small input with a cron watch problem and the exact report it produces.

## Example 1

```
$ ragel sample1.txt
ragel: expression 1: ok (cron watch)
```

Exit status: 0.

## Example 2

```
$ ragel sample2.txt
ragel: expression 2: warn (cron watch)
```

Exit status: 1.

## Example 3

```
$ ragel sample3.txt
ragel: expression 3: warn (cron watch)
```

Exit status: 1.

