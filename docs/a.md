# nawib

nawib is a Python utility that inspects geographic coordinates for antimeridian report issues and returns a precise exit code.

nawib - antimeridian report for geographic coordinates, in Python


## Running it

```sh
python -m nawib sample.geo
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Sample output

```
nawib [repair] point #1: ring winding order matters in GeoJSON RFC 7946
nawib [pass] point #2: degrees-minutes-seconds strings use several symbol conventio
nawib [repair] point #3: polygons that cross the antimeridian need special handling
nawib [pass] point #4: WGS84 and web mercator coordinates look alike but are not in
```
