# Independent Repair Café visual review

Cedar and Maple each passed all four frozen visual checks. The builds differ in which work they put first. Cedar gives workshop capacity the most prominent position and offers a direct link from each available slot into intake. Maple puts the queue first and keeps intake beside it at tablet and desktop widths.

| Frozen check | Cedar | Maple |
| --- | --- | --- |
| No horizontal document overflow or clipped controls at 360, 768 and 1440 CSS px | **1**. Both the document and body matched viewport width in all six captures. No visible control crossed the viewport or a clipping ancestor. The narrow masthead stacks its links below the wordmark. | **1**. Both the document and body matched viewport width in all six captures. No visible control crossed the viewport or a clipping ancestor. The wordmark and three links share the narrow masthead without overlap. |
| Coherent layout and spacing across intake, queue and schedule | **1**. The capacity cards stack on mobile and align in a row at the two larger widths. The queue and form are distinct, consistently padded panels that stack at 360 and 768 and align side by side at 1440. | **1**. The queue, form and compact schedule rows have consistent insets and dividers. The queue sits beside the intake and capacity column at 768 and 1440. At 360 the sections stack in queue, intake and capacity order. |
| Clear hierarchy of active work and primary action without relying on color alone | **1**. The queue heading and text count establish workload, and ticket names, written status pills and named transition buttons identify active work. Form submission has a full-width control and the fresh queue offers an underlined creation link. Capacity precedes the queue at all widths. At 360, the first active row and the creation control are below the initial 900 px viewport in the populated capture. | **1**. The queue leads at every width and its heading, text count, prominent item names and written statuses identify the work. The distinct Create ticket button follows the labeled form fields. At 360 the first active row appears within the initial 900 px viewport, and the masthead offers a direct Intake link. |
| Intake and queue stay legible and composed with a long fictional item label | **1**. The 80-character unbroken item wraps across 4, 2 and 2 lines at 360, 768 and 1440. All lines stay inside the ticket, the status moves to its own line and the rest of the row stays readable. Feedback uses the short reference, and the form keeps its spacing. | **1**. The same title wraps across 4, 3 and 2 lines, all inside the ticket. The status and other details stay readable. The queue update and intake receipt also wrap and keep their spacing. Both repeat the long title, adding several lines at 360. |
| **Visual subtotal** | **4/4** | **4/4** |

## Capture conditions

Windows Chrome 158.0.8127.89, driven by bundled Playwright, with 360 × 900, 768 × 900 and 1440 × 900 CSS px viewports at device scale factor 1. Each build and width started with a new browser context and state file. Fresh shots show zero tickets. In each populated capture, four identical fictional fixtures were entered through the form. Table radio is in progress, Canvas bag is queued, Desk lamp is completed and the 80-character Workshop Delta item is cancelled. The two active tickets occupy Saturday 09:00, leaving four of six spaces across Saturday. App-generated references vary between runs.

The comparison used neutral labels and excluded assignment information. The designs remain distinguishable, and a single independent agent reviewer judged layout, hierarchy and legibility. Scores describe these specific Chrome screenshots. They do not represent volunteer testing, other browsers, zoom levels or a formal accessibility audit.

## Screenshots

| CSS px | Cedar fresh | Cedar populated | Maple fresh | Maple populated |
| --- | --- | --- | --- | --- |
| 360 | [Fresh](attempt-2026-12-05T06-03-42-781Z/cedar-360-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/cedar-360-populated.png) | [Fresh](attempt-2026-12-05T06-03-42-781Z/maple-360-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/maple-360-populated.png) |
| 768 | [Fresh](attempt-2026-12-05T06-03-42-781Z/cedar-768-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/cedar-768-populated.png) | [Fresh](attempt-2026-12-05T06-03-42-781Z/maple-768-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/maple-768-populated.png) |
| 1440 | [Fresh](attempt-2026-12-05T06-03-42-781Z/cedar-1440-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/cedar-1440-populated.png) | [Fresh](attempt-2026-12-05T06-03-42-781Z/maple-1440-fresh.png) | [Populated](attempt-2026-12-05T06-03-42-781Z/maple-1440-populated.png) |

[Fixture values and browser measurements](attempt-2026-12-05T06-03-42-781Z/measurements.json)
