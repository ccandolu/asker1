onmessage = ({ data: [edge, worldCode, cold, dry, hill6] }) => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
    wrap = (v) => v - Math.round(v / 200) * 200;
  function natural(x, z) {
    const a = Math.abs(x),
      d = Math.abs(z),
      h = clamp((a - 11) / 27, 0, 1) * clamp((d - 39) / 64, 0, 1);
    if (!h) return 0;
    const f = Math.min(1, Math.abs(wrap(z)) / 50),
      u =
        Math.sin(x * 0.009 + worldCode) +
        Math.cos(z * 0.012 - worldCode) +
        0.53 * Math.sin(x * 0.026 + z * 0.019);
    return (
      h *
      h *
      (0.22 + 0.78 * f) *
      hill6 *
      (2 + u * u * 3 + 1.3 * Math.sin(z * 0.14 + x * 0.071)) *
      clamp((d - 240) / 160 + 0.23, 0, 1) *
      clamp((Math.abs(wrap(z)) - 30) / 36 + Math.max(0, (d - 260) / 80), 0, 1)
    );
  }
  if (!self.OffscreenCanvas) return close();
  let c = new OffscreenCanvas(768, 768),
    p = c.getContext("2d"),
    d = p.createImageData(768, 768);
  for (let j = 0; j < 768; j++)
    for (let i = 0; i < 768; i++) {
      let x = edge * (i / 384 - 1),
        z = edge * (j / 384 - 1),
        v = natural(x, z),
        c =
          v * 2.4 +
          ((i * 7 + j * 23 + worldCode) % 11) * 0.7 +
          (Math.abs(v % 2) < 0.15 && v > 0.1 ? 10 : 0);
      d.data.set(
        [
          c + (cold ? 71 : dry ? 85 : 34),
          c + (cold ? 92 : dry ? 71 : 59),
          c + (cold ? 94 : dry ? 44 : 51),
          255,
        ],
        4 * (768 * j + i),
      );
    }
  p.putImageData(d, 0, 0);
  let m = c.transferToImageBitmap();
  postMessage(m, [m]);
};
