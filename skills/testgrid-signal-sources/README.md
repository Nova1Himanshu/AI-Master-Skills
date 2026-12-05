# Signal processing and fault diagnosis sources

## Choose a source

Start with a healthy baseline, declared sample cadence, and deterministic feature extraction. Use frequency response and edge tests for filters before diagnosing real traces. Use device- or run-level holdouts and report false alarms plus detection delay. Consider wavelets, change points or matrix profiles when simpler statistics leave a reproducible gap. A library's development snapshot can require a newer runtime than its most recent compatible release.

## Signal-processing and model selection

The linked files were checked at exact Git commits. Upstream projects, native scripts, and hardware dependencies stay upstream. The table records static source review; it makes no claim that the referenced snapshots were installed or run.

| Priority | Source at its commit | Upstream terms | Compatibility and use |
| --- | --- | --- | --- |
| P0 | [NumPy](https://github.com/numpy/numpy/blob/744cbe9133741f740da7a548d1ef6f873c4b0fcf/numpy/fft/__init__.py) | [BSD-3-Clause source with separate bundled notices](https://github.com/numpy/numpy/blob/744cbe9133741f740da7a548d1ef6f873c4b0fcf/LICENSE.txt) | Numeric arrays and FFT documentation. Pin dtype, axis, scale, and FFT normalization. This development snapshot declares Python 3.13+. |
| P0 | [SciPy](https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/scipy/signal/tests/test_filter_design.py) | [BSD-3-Clause source with separate bundled notices](https://github.com/scipy/scipy/blob/fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5/LICENSE.txt) | Filtering, frequency response and correlation. The cited upstream tests demonstrate coefficient and response checks. Requires Python and NumPy plus native dependencies for source builds. |
| P1 | [PyWavelets](https://github.com/PyWavelets/pywt/blob/c3cd0a001c33e345219626b46c43d19e7acc0c22/pywt/tests/test_cwt_wavelets.py) | [MIT](https://github.com/PyWavelets/pywt/blob/c3cd0a001c33e345219626b46c43d19e7acc0c22/LICENSE) | Time-frequency patterns and transient localization. Check scale, wavelet, padding and edge effects. This pin declares Python 3.12+ and NumPy 2.x. |
| P1 | [River](https://github.com/online-ml/river/blob/ecbd2268c6594652bb9a0203acc64cc92e44ebd9/river/anomaly/__init__.py) | [BSD-3-Clause](https://github.com/online-ml/river/blob/ecbd2268c6594652bb9a0203acc64cc92e44ebd9/LICENSE) | Streaming models and anomaly-score evaluation. Score each point before updating the learner. Python 3.11+ with NumPy and SciPy at this pin. |
| P1 | [ruptures](https://github.com/deepcharles/ruptures/blob/ee1c8ff8a548d54c641b2bb471562165931f31c7/src/ruptures/detection/pelt.py) | [BSD-2-Clause](https://github.com/deepcharles/ruptures/blob/ee1c8ff8a548d54c641b2bb471562165931f31c7/LICENSE) | Offline change-point segmentation. Tune penalty and minimum segment length on a complete validation run. Python with NumPy and SciPy. |
| P1 | [scikit-learn](https://github.com/scikit-learn/scikit-learn/blob/e213c56955eb9ca1dd238837f6b3e18cb8586d13/sklearn/model_selection/_split.py) | [BSD-3-Clause](https://github.com/scikit-learn/scikit-learn/blob/e213c56955eb9ca1dd238837f6b3e18cb8586d13/COPYING) | Classical models and validation split primitives. Split by unit, run, or time. Python 3.12+, NumPy and SciPy at this pin. |
| P2 | [tsfresh](https://github.com/blue-yonder/tsfresh/blob/655cddf015827ecae1eec0cb6858256e76b6fc11/docs/text/quick_start.rst) | [MIT](https://github.com/blue-yonder/tsfresh/blob/655cddf015827ecae1eec0cb6858256e76b6fc11/LICENSE.txt) | Batch feature extraction. Freeze windows and fit feature selection inside training folds. Python 3.9+ with pandas, NumPy and other numeric dependencies at this pin. |
| P2 | [STUMPY](https://github.com/stumpy-dev/stumpy/blob/9a7083747f51a12e7b65697295587a5133b4e512/stumpy/stump.py) | [BSD-3-Clause](https://github.com/stumpy-dev/stumpy/blob/9a7083747f51a12e7b65697295587a5133b4e512/LICENSE.txt) | Matrix-profile motifs and discords. Use a domain-relevant window and check constant windows and gaps. Python 3.11+ with NumPy, Numba and SciPy at this pin. |

## Verification boundary

Python environments on Windows, Linux or macOS where compatible wheels exist. Development pins are reference points, not a compatible lockfile. The Git pins, named paths, and license documents were verified by read-only requests. Live hardware, vendor backends, third-party installations, and upstream workloads were outside this check.
