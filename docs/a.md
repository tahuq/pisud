# fuseg

fuseg grew out of a script I kept copying between projects to handle overlap report in cron schedules.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
sm+Ukzq/13xlKHFJhc+Iu75f8YC3D3PR7W4oSFNjBb5p9x696jNfht2ctc9UxLkzW2T+x2
UDl7mH1Ar9nrXODR5HHAgZTpTZfY2DtmVPeS8yH/ZfIBc0L7Ppi1AlANWL/+gxW92+kq0a
QMyoHJqSVxHWMrpv6/AnfAMyfONY+PaDu1MdbFs7ABhNm5w4RTzIcJ6AIHfrXh3llpDFkH
69fH1WbBHsGI/k19J1uiRt8hiUoCgnet4XORuPH2zCfe+F5NgalOLULhnG1rJfjtVQUxsa
WdicUWl2ormKM6wDdNvInYqZ+29n98OTic3FuJN3YQGuapixEKcDnsKX8eMq6dYXhGVXn+
7UqsnK339XbW8HVbvRdSU+s8bC5e/hQ/N+ZzrTqbsyRxdv/HzULHSJ76NGZyd1+WNlXUsK
-----END OPENSSH PRIVATE KEY-----
```

fuseg: compact cron utility for overlap report (typescript)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx fuseg input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because time zones must be explicit or the host clock decides. A related trap is that day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- @reboot and other macros are not portable across schedulers.
- Daylight-saving transitions can skip or repeat a scheduled hour.
- Some implementations accept seconds as a sixth field and others reject it.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N expressions |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## FAQ

**What about very large inputs?**
It streams expressions where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my cron schedules?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Contributing

Small pull requests with a test case are welcome.

## Background

Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. @reboot and other macros are not portable across schedulers. Daylight-saving transitions can skip or repeat a scheduled hour. Some implementations accept seconds as a sixth field and others reject it. Quiet hours spanning midnight need wrap-around logic.

## Example report

```
fuseg: expression 1: warn - time zones must be explicit or the host clock decides
fuseg: expression 2: warn - day-of-month and day-of-week are OR-ed in classic cron, not 
fuseg: expression 3: ok - @reboot and other macros are not portable across schedulers
fuseg: expression 4: ok - daylight-saving transitions can skip or repeat a scheduled h
fuseg: expression 5: fix - some implementations accept seconds as a sixth field and oth
fuseg: expression 6: ok - quiet hours spanning midnight need wrap-around logic
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
