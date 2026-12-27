export function scoreFindings(manifest, findings) {
  const expectedByRoute = new Map();
  const routeClass = new Map();
  for (const route of manifest.routes) {
    expectedByRoute.set(route.id, route.expectedDefects || []);
    routeClass.set(route.id, route.fixtureClass);
  }

  const observedByRoute = new Map();
  for (const route of manifest.routes) observedByRoute.set(route.id, []);
  for (const f of findings) {
    if (!observedByRoute.has(f.routeId)) observedByRoute.set(f.routeId, []);
    observedByRoute.get(f.routeId).push(f);
  }

  const matchedExpected = [];
  const missedExpected = [];
  const falsePositives = [];
  const trueNegatives = [];
  const perRoute = [];

  for (const route of manifest.routes) {
    const expected = expectedByRoute.get(route.id) || [];
    const observed = observedByRoute.get(route.id) || [];
    const usedObserved = new Set();

    let routeTp = 0;
    let routeFn = 0;
    for (const exp of expected) {
      const matchIdx = observed.findIndex((obs, idx) => !usedObserved.has(idx) && obs.defectId === exp.id);
      if (matchIdx >= 0) {
        usedObserved.add(matchIdx);
        routeTp += 1;
        matchedExpected.push({ routeId: route.id, expected: exp, observed: observed[matchIdx] });
      } else {
        routeFn += 1;
        missedExpected.push({ routeId: route.id, expected: exp });
      }
    }

    const unexpected = observed.filter((_, idx) => !usedObserved.has(idx));
    for (const fp of unexpected) {
      falsePositives.push({ routeId: route.id, observed: fp });
    }

    let routeTn = 0;
    if (expected.length === 0 && unexpected.length === 0) {
      routeTn = 1;
      trueNegatives.push({ routeId: route.id, path: route.path });
    }

    perRoute.push({
      routeId: route.id,
      path: route.path,
      fixtureClass: route.fixtureClass,
      expectedCount: expected.length,
      observedCount: observed.length,
      tp: routeTp,
      fn: routeFn,
      fp: unexpected.length,
      tn: routeTn,
      cleanPass: expected.length === 0 && unexpected.length === 0,
    });
  }

  const tp = matchedExpected.length;
  const fn = missedExpected.length;
  const fp = falsePositives.length;
  const tn = trueNegatives.length;
  const cleanRouteTotal = manifest.routes.filter((r) => (r.expectedDefects || []).length === 0).length;

  const precision = tp + fp === 0 ? 1 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 1 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  const falsePositiveRateOnCleanRoutes = cleanRouteTotal === 0
    ? 0
    : perRoute.filter((r) => r.expectedCount === 0 && r.fp > 0).length / cleanRouteTotal;

  // Category breakdown
  const categories = new Map();
  const touch = (cat) => {
    if (!categories.has(cat)) categories.set(cat, { expected: 0, tp: 0, fn: 0, fp: 0 });
    return categories.get(cat);
  };
  for (const m of matchedExpected) {
    const c = touch(m.expected.category);
    c.expected += 1;
    c.tp += 1;
  }
  for (const m of missedExpected) {
    const c = touch(m.expected.category);
    c.expected += 1;
    c.fn += 1;
  }
  for (const f of falsePositives) {
    const c = touch(f.observed.category || 'uncategorized');
    c.fp += 1;
  }

  return {
    counts: {
      totalRoutes: manifest.routes.length,
      correctRoutes: cleanRouteTotal,
      defectiveRoutes: manifest.routes.length - cleanRouteTotal,
      expectedDefects: tp + fn,
      observedFindings: tp + fp,
      tp,
      fp,
      fn,
      tnCleanRoutes: tn,
    },
    metrics: {
      precision: Number(precision.toFixed(4)),
      recall: Number(recall.toFixed(4)),
      f1: Number(f1.toFixed(4)),
      falsePositiveRateOnCleanRoutes: Number(falsePositiveRateOnCleanRoutes.toFixed(4)),
    },
    perRoute,
    perCategory: Object.fromEntries([...categories.entries()].sort(([a], [b]) => a.localeCompare(b))),
    matchedExpected,
    missedExpected,
    falsePositives,
    trueNegatives,
  };
}
