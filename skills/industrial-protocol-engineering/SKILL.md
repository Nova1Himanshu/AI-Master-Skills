---
name: industrial-protocol-engineering
description: Analyze authorized offline UART, SPI, I2C, CAN, RS-485, and Modbus captures using explicit framing, timestamp alignment, and read-only diagnostics.
---

# Industrial protocol engineering

Use original captures from an owned or authorized bench. Work from inert copies and isolate decoding from device control. Record the adapter, signal levels or bus family, clock domain, capture method, trigger, revision, and configured protocol parameters.

- UART needs baud rate, word length, parity, and stop settings. Use stable framing across multiple packets to check a candidate decode.
- SPI needs clock phase and polarity, bit order and chip-select boundaries. I2C needs an address representation, repeated START boundaries, and ACK chronology.
- CAN needs bitrate and frame format. Keep arbitration ID, flags, data length, direction where known, and error frames. Resolve payload semantics against the device documentation or applicable DBC revision.
- RS-485 describes the physical layer. Where Modbus RTU is identified, keep transparent raw frame bytes, unit ID, function, byte count, and CRC outcome. Compare packet timing only after checking the timestamp source. Separate link errors, device exceptions, unexplained messages, and missing capture data.

Start with known-good and intentionally malformed synthetic records and a representative passive trace. Preserve incomplete and unknown cases as typed outcomes. Report the evidence for the selected interpretation and any ambiguity. Production actuation and vehicle diagnostics require separate operator procedures and authorization.

Run the [read-response decoder fixture](scripts/example.mjs) with `node scripts/example.mjs`. It parses handwritten bytes and has no transport.
