---
name: electronics-instrumentation
description: Plan low-energy bench measurements with documented bandwidth, probe loading, aliasing controls, calibration, and uncertainty.
---

# Electronics instrumentation

Use this skill to turn an observed waveform into a measurement with a known setup and uncertainty.

1. Identify the measurand, the permitted operating envelope, reference node, signal amplitude and common-mode range, bandwidth, and acceptance tolerance. For unknown energy, exposed mains, or unsupported common-mode conditions, leave measurement setup to the qualified bench owner and use the device and instrument manuals.
2. Choose an instrument and probe for the expected spectrum, transient edges, attenuation and loading. Determine analog anti-alias attenuation for the out-of-band energy you expect. Choose an acquisition rate with guard band for filter rolloff. Record bandwidth limit, coupling, sampling mode, probe configuration and digitizer range with the capture.
3. Verify the instrument and probe with a known standard, collect independent check points, and record calibration date and environmental conditions. Estimate measurement uncertainty from reference accuracy, repeatability, resolution, and drift. Combine independent standard uncertainties in quadrature and record any covariance or expanded-coverage assumption.
4. Preserve raw captures and metadata. Check overload flags and zero offset. Repeat at a different sample rate or analog bandwidth if an apparent tone or edge might be an acquisition artifact.

Run `node scripts/example.mjs` from this skill folder to reproduce the [synthetic sampling and calibration example](scripts/example.mjs). Its ideal sine and linear fit illustrate the measurement model.
