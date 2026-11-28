---
"@botspace/marketing": minor
---

The grid from the Framer draft. `PerspectiveGrid` (and `GridFloor`, now an alias of it) is a canvas floor projected in screen space: no shimmer, no lost far lines, rows sweeping toward the viewer, a slow hue drift, paused off-screen and still under reduced motion. `FlatGrid` is the section grid: sky lines at 0.28 in 60/48/28 px cells, faded with a mask. `HUE_DURATION` (40 s) sets the tempo of every hue effect. `GridFloor` no longer takes `glow` or `drift`; use `still` to stop the motion. The retired agent name is gone from the docs, and the check now scans docs, demo and scripts too.
