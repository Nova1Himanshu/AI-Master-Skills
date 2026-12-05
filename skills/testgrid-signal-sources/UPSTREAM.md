---
kind: dependency
repository: https://github.com/scipy/scipy
commit: fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5
sourcePath: scipy/signal/tests/test_filter_design.py
sourceKind: blob
licenses:
  - BSD-3-Clause source with separate bundled notices (external reference only)
licenseFiles: []
dependencies:
  - None for the catalog
  - Python and native numeric dependencies vary by pinned project
changes: Authored an original selection and integration guide. Retained upstream artifacts as pinned
  external references.
validation: Verified each exact Git commit, named source file, and documented license path.
  Referenced workloads were not executed.
review: Read-only inspection of upstream files and dependency manifests. No upstream code, hardware
  drivers, or installer scripts were copied.
references:
  - name: NumPy
    priority: P0
    repository: https://github.com/numpy/numpy
    commit: 744cbe9133741f740da7a548d1ef6f873c4b0fcf
    sourcePath: numpy/fft/__init__.py
    licensePath: LICENSE.txt
    license: BSD-3-Clause source with separate bundled notices
    disposition: external-reference
    verification: static
  - name: SciPy
    priority: P0
    repository: https://github.com/scipy/scipy
    commit: fb0a4b1e3d5b649b827c90ada3d4aae25da66ec5
    sourcePath: scipy/signal/tests/test_filter_design.py
    licensePath: LICENSE.txt
    license: BSD-3-Clause source with separate bundled notices
    disposition: external-reference
    verification: static
  - name: PyWavelets
    priority: P1
    repository: https://github.com/PyWavelets/pywt
    commit: c3cd0a001c33e345219626b46c43d19e7acc0c22
    sourcePath: pywt/tests/test_cwt_wavelets.py
    licensePath: LICENSE
    license: MIT
    disposition: external-reference
    verification: static
  - name: River
    priority: P1
    repository: https://github.com/online-ml/river
    commit: ecbd2268c6594652bb9a0203acc64cc92e44ebd9
    sourcePath: river/anomaly/__init__.py
    licensePath: LICENSE
    license: BSD-3-Clause
    disposition: external-reference
    verification: static
  - name: ruptures
    priority: P1
    repository: https://github.com/deepcharles/ruptures
    commit: ee1c8ff8a548d54c641b2bb471562165931f31c7
    sourcePath: src/ruptures/detection/pelt.py
    licensePath: LICENSE
    license: BSD-2-Clause
    disposition: external-reference
    verification: static
  - name: scikit-learn
    priority: P1
    repository: https://github.com/scikit-learn/scikit-learn
    commit: e213c56955eb9ca1dd238837f6b3e18cb8586d13
    sourcePath: sklearn/model_selection/_split.py
    licensePath: COPYING
    license: BSD-3-Clause
    disposition: external-reference
    verification: static
  - name: tsfresh
    priority: P2
    repository: https://github.com/blue-yonder/tsfresh
    commit: 655cddf015827ecae1eec0cb6858256e76b6fc11
    sourcePath: docs/text/quick_start.rst
    licensePath: LICENSE.txt
    license: MIT
    disposition: external-reference
    verification: static
  - name: STUMPY
    priority: P2
    repository: https://github.com/stumpy-dev/stumpy
    commit: 9a7083747f51a12e7b65697295587a5133b4e512
    sourcePath: stumpy/stump.py
    licensePath: LICENSE.txt
    license: BSD-3-Clause
    disposition: external-reference
    verification: static
catalog:
  kind: knowledge
  description: Choose deterministic filters, FFT, wavelet, change-point, matrix-profile and
    statistical fault diagnosis methods using pinned upstream paths.
  capabilities:
    - signal processing
    - FFT
    - filter frequency response
    - anomaly detection
    - time series statistics
    - matrix profile
    - NumPy
    - SciPy
    - PyWavelets
    - River
    - ruptures
    - scikit-learn
    - tsfresh
    - STUMPY
  compatibility:
    - Python
    - Windows
    - Linux
    - macOS
    - offline
  entryPoints:
    - README.md
  verification: static
  resources:
    README.md:
      type: documentation
      description: Choose deterministic filters, FFT, wavelet, change-point, matrix-profile and
        statistical fault diagnosis methods using pinned upstream paths.
      capabilities:
        - signal processing
        - FFT
        - filter frequency response
        - anomaly detection
        - time series statistics
        - matrix profile
        - NumPy
        - SciPy
        - PyWavelets
        - River
        - ruptures
        - scikit-learn
        - tsfresh
        - STUMPY
---

# Upstream references

Individual paths, compatibility, and verification boundaries are documented in the [selection guide](README.md).
