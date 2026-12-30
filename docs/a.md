# govaf

govaf handles ordinal lint for dates and durations with no configuration and no third-party packages.

govaf - ordinal lint for dates and durations, in TypeScript


## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Sample output

```
govaf [repair] timestamp #1: ISO 8601 allows week dates and ordinal dates as well as cale
govaf [pass] timestamp #2: epoch timestamps can be seconds, milliseconds or microsecond
govaf [pass] timestamp #3: the IANA time zone database changes several times a year
govaf [note] timestamp #4: time zone abbreviations like CST are ambiguous across region
```
