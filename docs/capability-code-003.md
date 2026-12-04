# CAP-CODE-003 — prospective selective guidance and repair

## Motivation

CAP-CODE-002 format-only replay recovered 7/18 fully correct repairs; baseline 3/6, skill 2/6, transfer 2/6. General extra guidance was not beneficial in this pilot. This experiment predeclares the same safe envelope normalization for all arms and uses four new synthetic tasks with public examples and disjoint evaluation inputs. These tasks are authored for this experiment, not independent sealed holdouts or production bug reports.

## Protocol

All arms use the same model, output schema, initial prompt, examples and maximum two attempted calls per task. Order rotates by task. Initial calls are separate, with the same model settings. Stop on a candidate passing all public examples. Otherwise allow one repair call:

- selfReview: previous answer, original task and public examples; generic review instruction.
- feedback: same plus public-example failures or syntax rejection reason.
- selective: same as feedback plus one concise curated hint selected from the declared task category or syntax failure.

Hints summarize relevant debugging/regression principles, not dynamically retrieved whole skill files. The declared category is trusted benchmark metadata, not inferred by a general task classifier. No evaluator test inputs, reference expression, or private score enters the prompt or candidate selection. The best candidate is chosen by public score, earlier wins ties. Invalid second outputs cannot displace a valid first candidate. A provider exception terminates that trial; any valid prior candidate is retained. Only after selection is frozen is the final test grid evaluated. Public pass is not a guarantee of final pass. The existing restricted interpreter and envelope normalizer are unchanged.

## Run

```powershell
npm test
npm run brain -- code-v3 llama3.2:3b capability-runs/code-selective-1
```

Four tasks x three arms, 12–24 attempted calls (assuming all trials start), maximum 512 generated tokens per call. Use a fresh output directory. Plan records source, public task and evaluation hashes. Result records attempts, observed tokens, guidance calls, selected candidate, public score trace and final test scores. No arbitrary model-generated JavaScript is executed. No automatic skill activation or memory update.

## Decision

Compare feedback versus selfReview to assess feedback usefulness; selective versus feedback to assess the added targeted hint. Report full passes, mean test scores, public-pass/final-pass discrepancy, provider errors, actual attempts and token usage. Equal maximum calls are not equal actual compute. A candidate with fewer passes is not preferred merely because it uses fewer tokens. Treat these four synthetic tasks as a pilot; no broad causal or generalization claim, and do not enable the strategy by default without a larger independent evaluation.

## Verification

Tests specify faulty and trusted corrected expressions, disjoint public/evaluation inputs, bounded calls, feedback isolation, early exit, no private-score selection, candidate retention and invalid/provider-error controls. Tests were committed before implementation but the red run was not observed. CI and local inference remain to be verified at submission.

## Local result (user-reported)

Run `code-selective-1`, llama3.2:3b:

| Arm | Completed / 4 | Passed / 4 | Public passes / 4 | Mean test score | Calls | Input tokens | Output tokens | Guidance calls | Provider errors |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Self-review | 3 | 2 | 2 | 64.8936170212766 | 6 | 1212 | 141 | 0 | 0 |
| Feedback | 3 | 2 | 2 | 64.8936170212766 | 6 | 1257 | 141 | 0 | 0 |
| Selective | 4 | 2 | 2 | 67.18953538862354 | 6 | 1305 | 113 | 2 | 0 |

Selective completed one more evaluation and improved mean test score by 2.2959 percentage points relative to self-review, with 65 more recorded tokens (4.8%). Full passes remained 2/4 in every arm. Feedback alone added 45 recorded tokens without aggregate quality improvement. These are user-reported aggregate results; individual rows and raw local artifacts have not been independently inspected. Equal aggregate public and final pass counts do not establish that the same cases passed.

Decision: do not promote either guidance strategy as the default on this evidence. Retain the safe evaluation and bounded execution tools, and move beyond repeated synthetic expression-repair experiments. A practical next milestone should use a scoped real application with independently defined functional and accessibility tests, model/tool selection, and reviewed changes. This is a recommendation, not an implemented application. No automatic memory writes or promotion.

Implementation CI for commit 9da96521cb8458659ad6297addc38bb1765d4f03 passed: https://github.com/Nova1Himanshu/AI-Master-Skills/actions/runs/47306774199.
