# gajiq examples

Worked examples for gajiq: each one shows a small input with a dkim trace problem and the exact report it produces.

## Example 1

```
$ gajiq sample1.txt
gajiq: address 1: warn (dkim trace)
```

Exit status: 1.

## Example 2

```
$ gajiq sample2.txt
gajiq: address 2: ok (dkim trace)
```

Exit status: 0.

## Example 3

```
$ gajiq sample3.txt
gajiq: address 3: warn (dkim trace)
```

Exit status: 1.

