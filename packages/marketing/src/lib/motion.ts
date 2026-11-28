// Ambient motion tempo for every hue effect in the kit (the perspective grid now; hue buttons and
// rings later). There is no per-instance duration on purpose, so the tempo cannot drift between
// elements. From the Framer draft's Motion.ts.

/** Seconds for one full 360° hue rotation. */
export const HUE_DURATION = 40

/** 0 = smooth sweep. Above 0 holds that many discrete hues per cycle. */
export const HUE_STEPS = 0

/** CSS for the hue animation timing, from HUE_DURATION and HUE_STEPS. */
export const hueTiming = `${HUE_DURATION}s ${HUE_STEPS > 0 ? `steps(${HUE_STEPS})` : "linear"} infinite`
