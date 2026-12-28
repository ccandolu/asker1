// Common height and drainage model for the renderer and the atlas worker.
function ridge7(x, z, key, hill) {
  const a = Math.abs(x),
    d = Math.abs(z),
    e = Math.abs(d - 200 * Math.round(d / 200)),
    bank = Math.min(1, Math.max(0, (a - 11) / 34));
  if (!bank || d < 6 || e < 6) return 0;
  let s = key % 3517,
    mx = Math.min(d, e),
    ramp = Math.min(1, Math.max(0, (mx - 32) / 58));
  let g = x * 0.012 + s,
    b = z * 0.014 - s * 0.87;
  let u =
    Math.sin(g + Math.sin(b) * 0.64) +
    0.84 * Math.cos(b + g * 0.23) +
    0.42 * Math.sin(2.17 * g + 1.63 * b);
  let ridges =
    1 -
    Math.abs(Math.sin(0.042 * x + 0.019 * z + 0.83 * Math.sin(0.026 * z + s)));
  let h =
    hill *
    (3.4 +
      2.65 * u * u +
      4 * ridges * ridges +
      2.3 * Math.sin(g * 4.6 - b * 3.3) +
      0.73 * Math.sin(0.185 * z + 0.072 * x));
  let drain = Math.abs(a - 80 - 22 * Math.sin(z * 0.033 + s));
  let dryBed = 1 - Math.max(0, 1 - drain / 9) ** 2 * 0.68;
  let shoulder = -0.28 * Math.max(0, 1 - Math.abs(mx - 6.9) / 0.86);
  let rough =
    0.11 *
    Math.sin(x * 0.71 + z * 0.6) *
    Math.sin(z * 0.55) *
    Math.min(1, ramp * 3);
  return bank * (ramp * ramp * Math.max(0.2, h) * dryBed + rough + shoulder);
}
