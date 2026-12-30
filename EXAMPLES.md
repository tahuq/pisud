# toxec examples

Worked examples for toxec: each one shows a small input with a fallback chain problem and the exact report it produces.

## Example 1

```
$ toxec sample1.txt
toxec: locale 1: warn (fallback chain)
```

Exit status: 1.

## Example 2

```
$ toxec sample2.txt
toxec: locale 2: ok (fallback chain)
```

Exit status: 0.

## Example 3

```
$ toxec sample3.txt
toxec: locale 3: ok (fallback chain)
```

Exit status: 0.

