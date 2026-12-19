// What the next spell of weather is, from a roll r in [0,1): mostly fair (below .45, where rain and snow begin),
// then drizzle, steady rain and the odd downpour. rnd(a, b) picks within a band.
export function nextTarget(r, rnd) { return r < .65 ? rnd(.1, .4) : r < .85 ? rnd(.5, .65) : r < .95 ? rnd(.65, .85) : rnd(.85, 1); }
