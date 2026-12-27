onmessage = ({ data: [edge, seed, cold, dry] }) => {
  if (!self.OffscreenCanvas) return close();
  let c = new OffscreenCanvas(768, 768),
    p = c.getContext("2d"),
    d = p.createImageData(768, 768);
  for (let j = 0; j < 768; j++)
    for (let i = 0; i < 768; i++) {
      let x = edge * (i / 384 - 1),
        z = edge * (j / 384 - 1),
        h = Math.max(
          0,
          Math.min(1, (Math.abs(z - Math.round(z / 200) * 200) - 47) / 38),
        ),
        v =
          h *
          h *
          (6.2 +
            Math.cos(x * 0.018 + seed) * 2 +
            2 * Math.cos(x * 0.07 + z * 0.062) +
            1.7 * Math.sin(z * 0.21 - x * 0.054)),
        c =
          v * 2.4 +
          Math.random() * 8 +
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
