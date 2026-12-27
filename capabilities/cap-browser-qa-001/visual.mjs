import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

export function loadVisualDeps(depsDir) {
  const req = createRequire(path.join(depsDir, 'package.json'));
  const { PNG } = req('pngjs');
  const pixelmatchMod = req('pixelmatch');
  const pixelmatch = typeof pixelmatchMod === 'function' ? pixelmatchMod : pixelmatchMod.default;
  return { PNG, pixelmatch };
}

export function comparePngFiles(baselinePath, actualPath, diffPath, depsDir, options = {}) {
  const { threshold = 0.1, maxDiffRatio = 0.005 } = options;
  const { PNG, pixelmatch } = loadVisualDeps(depsDir);
  const baselineBuf = fs.readFileSync(baselinePath);
  const actualBuf = fs.readFileSync(actualPath);
  const imgA = PNG.sync.read(baselineBuf);
  const imgB = PNG.sync.read(actualBuf);

  const dimensionMismatch = imgA.width !== imgB.width || imgA.height !== imgB.height;
  const width = Math.max(imgA.width, imgB.width);
  const height = Math.max(imgA.height, imgB.height);
  const totalPixels = width * height;

  const padImage = (src) => {
    if (src.width === width && src.height === height) return src;
    const out = new PNG({ width, height });
    // Fill padded region with distinct magenta alpha so dimension drift is counted
    out.data.fill(255);
    PNG.bitblt(src, out, 0, 0, src.width, src.height, 0, 0);
    return out;
  };

  const a = padImage(imgA);
  const b = padImage(imgB);
  const diff = new PNG({ width, height });
  const diffPixels = pixelmatch(a.data, b.data, diff.data, width, height, {
    threshold,
    includeAA: false,
    diffColor: [220, 38, 38],
  });

  if (diffPath) {
    fs.mkdirSync(path.dirname(diffPath), { recursive: true });
    fs.writeFileSync(diffPath, PNG.sync.write(diff));
  }

  const diffRatio = totalPixels > 0 ? diffPixels / totalPixels : 0;
  const regressed = dimensionMismatch || diffRatio > maxDiffRatio;

  return {
    widthA: imgA.width,
    heightA: imgA.height,
    widthB: imgB.width,
    heightB: imgB.height,
    dimensionMismatch,
    totalPixels,
    diffPixels,
    diffRatio: Number(diffRatio.toFixed(6)),
    maxDiffRatio,
    regressed,
    diffPath: diffPath || null,
  };
}
