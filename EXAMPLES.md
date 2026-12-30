# gewis examples

Worked examples for gewis: each one shows a small input with a ordinal guard problem and the exact report it produces.

## Example 1

```
$ gewis sample1.txt
gewis: timestamp 1: fix (ordinal guard)
```

Exit status: 1.

## Example 2

```
$ gewis sample2.txt
gewis: timestamp 2: warn (ordinal guard)
```

Exit status: 1.

## Example 3

```
$ gewis sample3.txt
gewis: timestamp 3: ok (ordinal guard)
```

Exit status: 0.

