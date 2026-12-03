# CAP-CODE-001 — bounded software repair experiment

## Question

Does a fixed local model repair small, genuinely faulty expressions more accurately when given curated debugging skills or when given those skills plus cross-domain experience guidance?

The benchmark deliberately uses six original synthetic functions, not third-party production defects. Each has a faulty return expression, a specification, two public examples, an independent trusted expected-output oracle, and a finite integer input grid. Development cases are page count and clamp; public retest cases are leap-year, half-open intervals, stock reorder, and inclusive count. These are not sealed or independent holdouts.

## Safety and execution

Model output is JSON containing a single replacement expression. It is parsed and interpreted by an explicitly bounded arithmetic/boolean grammar, with named parameters and five allowlisted Math operations. No eval, VM, arbitrary JS execution, shell, network, imports, member access or filesystem access is available to generated expressions. This is intentionally not an arbitrary-code repair agent. Do not run model strings directly in a shell or interpreter.

The benchmark uses the same Ollama model, settings, structured output, task description, buggy expression, examples and one call per case per arm. The order rotates across cases.

- baseline: no additional guidance.
- skill: curated debugging, test-driven development and regression-verification guidance derived from the existing repository skills; source hashes are recorded.
- transfer: same guidance plus an explicit hypothesis derived from the prior tee and offset-bench failures (preserve all explicit constraints, signs and boundaries, do not repeat invalid answers). It is not yet a validated programming lesson and does not claim an authenticated human review.

The full test grid and trusted fixed expression are not provided in the model prompt. The reference repair is used only in offline negative/positive controls. A task passes only when all enumerated tests pass; invalid responses and provider failures score zero. Record attempts and reported token counts, including partial scores; missing provider usage may undercount tokens.

## Run

```powershell
npm test
npm run brain -- code llama3.2:3b capability-runs/code-llama-1
```

Use a new output directory. This experiment makes 18 calls to the local Ollama server. It assumes the model is already installed and the local-only provider is configured. The plan records hashes of sources and test grids; the result preserves generated expressions, failures, per-case and per-arm scores and observed token counts. No automatic changes to code, skill activation, or learning-memory writes occur.

## Decision rule

Treat this as a first pilot. Compare the number of fully repaired functions, mean test score and invalid/provider-error counts; additionally inspect development and public retest splits separately. A candidate that fixes fewer tasks is not preferred solely because it uses fewer tokens. An improvement on this small public benchmark is not proof of broad generalization or causal benefit of experiential memory. A larger independently held-out evaluation is needed before adopting either variant as the default. The extra prompts increase input tokens, so matched call limits do not mean matched total compute.

## Verification

The offline suite checks known-good and faulty expressions, operator precedence and short-circuiting, forbidden syntax and unsafe numeric values, equal call budgets and withholding full tests from the prompt, plus invalid responses and unavailable providers. Tests were committed first, but a red run was not observed in this environment. New CI and actual local model inference need verification; no result is fabricated.
