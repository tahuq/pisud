# cavek examples

Worked examples for cavek: each one shows a small input with a lockfile stats problem and the exact report it produces.

## Example 1

```
$ cavek sample1.txt
cavek: version 1: ok (lockfile stats)
```

Exit status: 0.

## Example 2

```
$ cavek sample2.txt
cavek: version 2: fix (lockfile stats)
```

Exit status: 1.

## Example 3

```
$ cavek sample3.txt
cavek: version 3: ok (lockfile stats)
```

Exit status: 0.

