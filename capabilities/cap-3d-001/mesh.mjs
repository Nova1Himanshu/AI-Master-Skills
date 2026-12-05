export const MAX_OBJ_BYTES = 8 * 1024 * 1024;
const MAX_TRIANGLES = 20_000;
const GRID = 24;

// Corners are ordered counter-clockwise as seen from outside.
const sides = [
  [[-1,0,0], [0,4,6,2]], [[1,0,0], [1,3,7,5]],
  [[0,-1,0], [0,1,5,4]], [[0,1,0], [2,6,7,3]],
  [[0,0,-1], [0,2,3,1]], [[0,0,1], [4,5,7,6]],
];

export function buildMesh(boxes, method) {
  const vertices = [];
  const faces = [];
  const addBox = (box, indices, exposed) => {
    for (const [offset, corners] of sides) {
      if (!exposed(offset)) continue;
      const quad = corners.map((corner) => {
        const p = [0, 1, 2].map((axis) => box[axis + 3 * ((corner >> axis) & 1)]);
        const key = p.join(',');
        if (!indices.has(key)) indices.set(key, vertices.push(p) - 1);
        return indices.get(key);
      });
      faces.push([quad[0], quad[1], quad[2]], [quad[0], quad[2], quad[3]]);
    }
  };
  if (method === 'parts') {
    for (const box of boxes) addBox(box, new Map(), () => true);
  } else if (method === 'union') {
    const axes = Array.from({ length: 3 }, (_, axis) =>
      [...new Set(boxes.flatMap((box) => [box[axis], box[axis + 3]]))].sort((a, b) => a - b));
    const solid = new Map();
    for (let x = 0; x < axes[0].length - 1; x++) {
      for (let y = 0; y < axes[1].length - 1; y++) {
        for (let z = 0; z < axes[2].length - 1; z++) {
          const cell = [x, y, z];
          const lo = cell.map((i, axis) => axes[axis][i]);
          const hi = cell.map((i, axis) => axes[axis][i + 1]);
          if (boxes.some((box) => lo.every((v, axis) => v >= box[axis] && hi[axis] <= box[axis + 3]))) {
            solid.set(cell.join(','), { cell, box: [...lo, ...hi] });
          }
        }
      }
    }
    const indices = new Map();
    for (const { cell, box } of solid.values()) {
      addBox(box, indices, (offset) => !solid.has(cell.map((v, axis) => v + offset[axis]).join(',')));
    }
  } else {
    throw new Error('Unknown mesh method: ' + method);
  }
  return { vertices, faces };
}

export function toObj(mesh) {
  return '# CAP-3D-001 triangular mesh\n' +
    [...mesh.vertices.map((v) => 'v ' + v.join(' ')),
      ...mesh.faces.map((f) => 'f ' + f.map((i) => i + 1).join(' '))].join('\n') + '\n';
}

export function parseObj(source) {
  const vertices = [];
  const faces = [];
  for (const line of source.split(/\r?\n/)) {
    const [tag, ...fields] = line.split('#')[0].trim().split(/\s+/);
    if (tag === 'v') {
      const point = fields.slice(0, 3).map(Number);
      if (point.length !== 3 || !point.every((n) => Number.isFinite(n) && Math.abs(n) <= 1e6)) {
        throw new Error('Invalid OBJ vertex');
      }
      vertices.push(point);
      if (vertices.length > 60_000) throw new Error('OBJ vertex limit exceeded');
    } else if (tag === 'f') {
      if (fields.length !== 3) throw new Error('Export the OBJ with triangulated faces');
      faces.push(fields.map((field) => {
        const index = Number(field.split('/')[0]);
        const resolved = index < 0 ? vertices.length + index : index - 1;
        if (!Number.isSafeInteger(index) || resolved < 0 || resolved >= vertices.length) {
          throw new Error('Invalid OBJ face index');
        }
        return resolved;
      }));
      if (faces.length > MAX_TRIANGLES) throw new Error('OBJ triangle limit exceeded');
    }
  }
  if (!faces.length) throw new Error('OBJ contains no triangles');
  return { vertices, faces };
}

const subtract = (a, b) => a.map((v, i) => v - b[i]);
const cross = ([a,b,c], [x,y,z]) => [b*z-c*y, c*x-a*z, a*y-b*x];

function bounds(points) {
  const lo = [...points[0]];
  const hi = [...lo];
  for (const point of points) {
    point.forEach((v, axis) => {
      lo[axis] = Math.min(lo[axis], v);
      hi[axis] = Math.max(hi[axis], v);
    });
  }
  return { lo, hi };
}

function raster(mesh, axes, frame) {
  const mask = new Uint8Array(GRID * GRID);
  const origin = axes.map((axis) => frame.lo[axis] - 1);
  const scale = axes.map((axis) => GRID / (frame.hi[axis] - frame.lo[axis] + 2));
  const points = mesh.vertices.map((point) => axes.map((axis, i) => (point[axis] - origin[i]) * scale[i]));
  const edge = ([ax, ay], [bx, by], x, y) => (bx - ax) * (y - ay) - (by - ay) * (x - ax);
  for (const face of mesh.faces) {
    const [a, b, c] = face.map((i) => points[i]);
    const area = edge(a, b, ...c);
    if (Math.abs(area) < 1e-10) continue;
    const { lo, hi } = bounds([a, b, c]);
    for (let y = Math.max(0, Math.floor(lo[1])); y < Math.min(GRID, Math.ceil(hi[1])); y++) {
      for (let x = Math.max(0, Math.floor(lo[0])); x < Math.min(GRID, Math.ceil(hi[0])); x++) {
        if (!mask[y * GRID + x] && [[a,b], [b,c], [c,a]].every(([p,q]) =>
          edge(p, q, x + 0.5, y + 0.5) * Math.sign(area) >= -1e-9)) mask[y * GRID + x] = 1;
      }
    }
  }
  return mask;
}

function topology(mesh) {
  const edges = new Map();
  const parent = mesh.faces.map((_, i) => i);
  function find(i) {
    while (i !== parent[i]) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  }
  let degenerate = 0;
  let duplicateFaces = 0;
  const triangles = new Set();
  mesh.faces.forEach(([a, b, c], face) => {
    const [p, q, r] = [a, b, c].map((i) => mesh.vertices[i]);
    if (Math.hypot(...cross(subtract(q, p), subtract(r, p))) < 1e-10) degenerate++;
    const triangle = [a,b,c].sort((x,y) => x-y).join(',');
    if (triangles.has(triangle)) duplicateFaces++;
    triangles.add(triangle);
    for (const [from, to] of [[a,b], [b,c], [c,a]]) {
      const key = from < to ? from + ',' + to : to + ',' + from;
      const direction = from < to ? 1 : -1;
      const edge = edges.get(key);
      if (edge) {
        parent[find(face)] = find(edge.face);
        edge.count++;
        edge.orientation += direction;
      } else {
        edges.set(key, { face, count: 1, orientation: direction });
      }
    }
  });
  let boundaryEdges = 0;
  let nonManifoldEdges = 0;
  let windingConflicts = 0;
  for (const { count, orientation } of edges.values()) {
    if (count === 1) boundaryEdges++;
    if (count > 2) nonManifoldEdges++;
    if (count === 2 && orientation !== 0) windingConflicts++;
  }
  return { components: new Set(parent.map((_, i) => find(i))).size,
    boundaryEdges, nonManifoldEdges, windingConflicts, degenerate, duplicateFaces };
}

export function evaluate(mesh, boxes) {
  const reference = buildMesh(boxes, 'parts');
  const frame = bounds(reference.vertices);
  const referenced = new Set(mesh.faces.flat());
  const actual = bounds([...referenced].map((i) => mesh.vertices[i]));
  const silhouettes = {};
  for (const [name, axes] of [['xy', [0,1]], ['xz', [0,2]], ['yz', [1,2]]]) {
    const a = raster(mesh, axes, frame);
    const b = raster(reference, axes, frame);
    let intersection = 0;
    let union = 0;
    for (let i = 0; i < a.length; i++) {
      intersection += a[i] & b[i];
      union += a[i] | b[i];
    }
    silhouettes[name] = intersection / union;
  }
  const boundsError = Math.max(...subtract(actual.lo, frame.lo).map(Math.abs),
    ...subtract(actual.hi, frame.hi).map(Math.abs));
  return { silhouettes, boundsError, ...topology(mesh), vertices: referenced.size, triangles: mesh.faces.length };
}

export function referenceImage(boxes) {
  const mesh = buildMesh(boxes, 'parts');
  const mask = raster(mesh, [0, 2], bounds(mesh.vertices));
  const pixels = Buffer.alloc(GRID * GRID, 255);
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (mask[y * GRID + x]) pixels[(GRID - y - 1) * GRID + x] = 0;
    }
  }
  return Buffer.concat([Buffer.from('P5\n24 24\n255\n'), pixels]);
}
