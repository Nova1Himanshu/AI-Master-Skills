# Repair Café operations console

Build a local working application under `capabilities/realworld-product/` for volunteers handling synthetic repair intake and workshop capacity. Run with Node 22+ built-ins only using `node capabilities/realworld-product/server.mjs STATE_PATH PORT`. The app and API share a loopback origin and separate persistent JSON state. No dependency installs, remote assets, real personal data or production deployment.

## Product behavior

- Provide one operational console with intake, queue and appointment capacity views. In intake, submit a fictional alias, item name, category, appointment slot and repair notes. On success, announce the ticket reference and focus its visible confirmation. On failure, keep editable values and report the cause. In the queue, allow status filtering and valid status transitions. Show lifecycle states in text, even without color. Display updated capacity after intake or cancellation.
- Three slot IDs are `sat-0900`, `sat-1000` and `sat-1100`, titled Saturday 09:00, Saturday 10:00 and Saturday 11:00. Each has capacity two. Active tickets reserve a place. Completed or cancelled tickets release it. Preserve state across server restart. Under concurrent intake, capacity must never be exceeded. A failed update must not appear successful. Corrupt saved JSON must fail closed.
- Initial state starts empty. Categories are `electronics`, `textiles`, `household`. Status values are `queued`, `in-progress`, `completed`, `cancelled`. New tickets start queued. Queued can move to in-progress or cancelled. In-progress can move to completed or cancelled. Terminal states cannot transition. Repeated or illegal transitions return conflict.
- Preserve explicit labels, visible keyboard focus, sensible tab order, and screen-reader-readable status changes. Include keyboard access to intake, filter, actions and sections. Layout works at 360, 768 and 1440 CSS pixels with no horizontal scrolling. Prioritize current workload, accessible information hierarchy, restrained visual polish and helpful empty, loading and error states. No need for imagery. Aim for WCAG AA on text contrast. Keep controls usable at narrow widths.

## HTTP contract

All API responses are JSON, including errors in shape `{error: string}`. No writing operation accepts non-JSON. Serve app at `GET /`. Do not serve source, saved state or filesystem paths as static assets. Set `X-Content-Type-Options: nosniff` on app and API and a same-origin Content Security Policy permitting local scripts/styles. Explicit cross-origin writes are rejected with 403. Bind only to `127.0.0.1`. Return bounded JSON validation errors without persisting invalid input. Render text from input literally as text, never as markup.

| Method and path | Contract |
| --- | --- |
| GET /api/slots | 200 array of `{id,label,capacity,remaining}` |
| GET /api/tickets | 200 array of all stored tickets in creation order |
| POST /api/tickets | Accept exactly `{alias,item,category,slot,notes}`. Return the created ticket (201), invalid input (400), full capacity (409), unsupported content type (415), or body above 8 KiB (413). |
| PATCH /api/tickets/:id | Accept exactly `{status}`. Return updated ticket (200), invalid input (400), missing ticket (404), illegal transition (409). |

Ticket shape `{id,alias,item,category,slot,notes,status}`, with optional timestamp fields. Generate a unique nonempty string ID. Trim inputs. Alias length 2–40, item length 2–80, and notes length 0–240 after trim, measured in JS string units. Alias, item and notes are strings and may include ordinary punctuation. Categories, slot IDs and status must be one of the defined values. All API read responses must use no-store cache control.

## Browser selectors

Use semantic HTML, with the following stable hooks in addition to visible accessible labels and native controls. Intake form ID `intake`; controls `alias`, `item`, `category`, `slot`, `notes`; submit button `submit-ticket`; confirmation/status container `receipt`; queue filter select `status-filter`, with `all` and the exact status values. Queue row container elements use `data-ticket-id`. Row action buttons use `data-next-status` set to an allowed next status. Capacity rows use `data-slot-id` and contain the readable remaining number of spaces. Main sections have IDs `queue`, `schedule` and the intake form itself. Values submitted or displayed in both builds are entirely fictional.
