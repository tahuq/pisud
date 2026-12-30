# xowan

xowan handles compat stats for version strings with no configuration and no third-party packages.

xowan - compat stats for version strings, in TypeScript


## Running it

```sh
npx xowan sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Notes on version strings

Leading zeros in numeric fields are invalid. Caret ranges treat 0.x versions differently from 1.x and above. Pre-release versions sort before the release with the same core version. Build metadata after + is ignored for precedence. A leading v is common in tags but not part of the semver grammar. Numeric pre-release identifiers compare numerically, others lexically.

## Sample output

```
xowan [repair] version #1: leading zeros in numeric fields are invalid
xowan [repair] version #2: caret ranges treat 0.x versions differently from 1.x and abo
xowan [pass] version #3: pre-release versions sort before the release with the same c
xowan [note] version #4: build metadata after + is ignored for precedence
xowan [pass] version #5: a leading v is common in tags but not part of the semver gra
xowan [pass] version #6: numeric pre-release identifiers compare numerically, others 
xowan [repair] version #7: leading zeros in numeric fields are invalid
xowan [pass] version #8: caret ranges treat 0.x versions differently from 1.x and abo
xowan [note] version #9: pre-release versions sort before the release with the same c
```
