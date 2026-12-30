# junub examples

Worked examples for junub: each one shows a small input with a script guard problem and the exact report it produces.

## Example 1

```
$ junub sample1.txt
junub: locale 1: fix (script guard)
```

Exit status: 1.

## Example 2

```
$ junub sample2.txt
junub: locale 2: ok (script guard)
```

Exit status: 0.

## Example 3

```
$ junub sample3.txt
junub: locale 3: warn (script guard)
```

Exit status: 1.

