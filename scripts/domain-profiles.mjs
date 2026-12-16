// Capability IDs are stable scheduler labels for separately approved executors.
export const domainProfiles = [
  {
    domain: 'software-engineering', capability: 'regression-testing', skill: 'test-driven-development',
    scope: 'Local software changes with a reproducible failure and a test oracle.',
    verification: 'Show the regression failing before the fix and passing afterward. Run affected integration checks.',
    tool: { id: 'repository-tests', argv: ['npm', 'test'], evidence: 'package.json' },
    limitation: 'The repository test runner covers this repository only. Target projects need their own reviewed runner.',
  },
  {
    domain: 'business', capability: 'content-planning', skill: 'content-calendar',
    scope: 'Plan a content calendar from supplied audience, objectives and constraints.',
    verification: 'Check brief coverage, dates, cadence and channel constraints against the supplied brief.',
    limitation: 'No verified market forecasting, campaign delivery or account access.',
  },
  {
    domain: 'research', capability: 'paired-benchmark-design', skill: 'engineering-benchmark-design',
    scope: 'Design and compare matched technical workloads with supplied observations.',
    verification: 'Audit workload parity, pairing, signed units and uncertainty.',
    tool: { id: 'paired-deltas-fixture', argv: ['node', '--test', 'skills/engineering-benchmark-design/examples/paired-deltas.test.mjs'], evidence: 'skills/engineering-benchmark-design/examples/paired-deltas.test.mjs' },
    limitation: 'The fixture uses synthetic observations. Literature retrieval and review are outside this profile.',
  },
  {
    domain: 'design', capability: 'design-critique', skill: 'design-critique',
    scope: 'Critique a supplied visual artifact against its brief and audience.',
    verification: 'Tie every finding to a visible element and a criterion. Check any accessibility claims independently.',
    limitation: 'No verified browser, Figma or accessibility tooling through this profile.',
  },
  {
    domain: 'data-science', capability: 'persistent-shift-diagnosis', skill: 'time-series-fault-diagnosis',
    scope: 'Evaluate sustained signal shifts in supplied time series with an explicit baseline.',
    verification: 'Use labeled shifts, transient spikes and negative controls. Check units and missing values.',
    tool: { id: 'persistent-shift-fixture', argv: ['node', 'skills/time-series-fault-diagnosis/scripts/example.mjs'], evidence: 'skills/time-series-fault-diagnosis/scripts/example.mjs' },
    limitation: 'The fixture verifies synthetic examples only. No production monitoring or general modeling claim.',
  },
  {
    domain: 'media-production', capability: 'caption-planning', skill: 'captions-overlay',
    scope: 'Plan caption placement and legibility using supplied media and constraints.',
    verification: 'Check sample timestamps, frame-safe placement, contrast and readability.',
    limitation: 'Rendering, caption extraction and publishing require separately verified host tools.',
  },
  {
    domain: 'education', capability: 'learner-text-revision', skill: 'simplified-english',
    scope: 'Revise supplied learner-facing English text for clarity while preserving meaning.',
    verification: 'Compare facts and technical terms with the original and check the intended reading level.',
    limitation: 'No verified curriculum, pedagogy, grading or learning-outcome evaluation.',
  },
  {
    domain: 'operations', capability: 'issue-triage', skill: 'issue-triage',
    scope: 'Triage supplied issue reports and identify next verification actions.',
    verification: 'Check severity rationale, reproduction evidence, ownership and next steps against source reports.',
    limitation: 'No verified incident response, service access or ticket mutations through this profile.',
  },
];
