import { rand } from './util.js';
import { nextTarget } from './weather-pick.js';

// A slow weather cycle shared by the scenes. Mostly fair (below .45, where rain and snow begin), with the odd spell of drizzle,
// steady rain or a downpour, over several minutes. Real weather (Use my location) overrides it.
export let weather = .25;
let wTarget = .25, wNext = 40, override = null;
// A fixed value from the settings panel, or null to let the cycle run.
export function setWeatherOverride(v) { override = v; if (v !== null) weather = v; }
export function tickWeather(dt) {
  if (override !== null) { weather = override; return; }
  wNext -= dt;
  if (wNext <= 0) { const r = Math.random(); wTarget = nextTarget(r, rand); wNext = rand(60, 150); }
  weather += (wTarget - weather) * Math.min(1, dt / 25);
}
