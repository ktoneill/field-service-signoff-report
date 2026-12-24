# Synthetic documentation capture

These screenshots and PDFs use fictional work request WR-1042, synthetic Jira issue DEMO-1042, fictional Northstar Demo Campus and its Facilities & Operations billing department, generic technicians Tech A/B, and ten invented worklogs totaling 690 minutes (11.5 hours). The geometric DEMO marks are not real signatures. No real Jira account, Tempo tenant, customer attachment, identity, API key, or registration is involved.

| File | Caption |
|---|---|
| `00-synthetic-work-request.pdf` | Fictional customer work request uploaded as the issue attachment. The empty lower panel allows the original PDF routine to overlay the service log and signoff. |
| `01-desktop-issue-context.png` | Staged, Jira-like service issue showing the attached work request and 10 synthetic Tempo worklogs (11.5 hours). This is illustrative issue chrome, not a live Atlassian screenshot. |
| `02-phone-issue-action.png` | Staged phone issue actions menu showing the Field Service Signoff Report action. This is illustrative issue chrome, not a live mobile Jira screenshot. |
| `03-phone-original-signature-form.png` | Actual original React issue-action form rendered using synthetic fixtures and a local mocked Forge bridge; the containing harness scales the legacy form to the phone viewport. Demo signature and initials entered through the original canvas. This is not a claim of tested native mobile Jira/responsive support. |
| `03a-original-signature-form-detail.png` | Optional desktop-width detail of the actual original form, for legibility. |
| `04-generated-field-service-report.pdf` | PDF actually produced by the unmodified report component's existing PDF-lib code and captured at the mocked Jira attachment boundary. It contains the original synthetic request with appended worklog overlay and demo signoff, plus a contractor sign-in sheet intended for the designated billing department. |
| `05-pdf-page-01.png` | Actual first generated PDF page: fictional customer request with overlaid ten worklog descriptions and demo signature. |
| `05-pdf-page-02.png` | Actual second generated PDF page: contractor sign-in sheet with ten matching date/worker/in-out rows, demo marks, site/work order labels and billing-review instructions. |

## Provenance
The sanitized original source at commit `9e13c21` was copied unmodified from `static/field-service-signoff/src/report-page.js` and `report-config.js`. The local build harness used React 16.14, PDF-lib, react-signature-canvas, esbuild and browser automation. Forge APIs were replaced with synthetic local fixtures, and browser requests to external origins were denied. A harness-only legacy CommonJS interop shim and browser FormData shim enabled the original component to execute without modifying its source.

Relevant original implementation in `report-page.js`:
- Lines 66–111: worklog pagination, per-user enrichment and total seconds.
- Lines 200–206, 260–291: appended maintenance contractor sheet, designated bill-to department instructions, and embedded marks.
- Lines 317–451: attachment fetch, PDF assembly and three Jira attachment POST boundaries (PDF, initials, signature).
- Lines 506–515: selected PDF overlay signature and date.
- Lines 643–730: displayed work order number and hours; original Name, Title, Signature, Initials, Scan PDF Attachment controls; actual capture canvases (500×150, 150×150), Save and Create Signed PDF, and worklog rows.

Validation: the browser exercised the original form, selected the synthetic PDF, drew both canvases, and clicked Save and Create Signed PDF. The local mock captured all three attachment POSTs (no live writes). PDFKit opened both generated pages; extracted text contained every synthetic worklog description on page 1 and all 10 time/worker rows on page 2. The appendix rows independently reconcile to 690 minutes. Full-size images were downsampled solely for visual inspection; all names, references, and marks are fictional. The original generated PDF is unchanged, including legacy layout artifacts: customer marks overprint some row text and regular/OT/lunch columns remain uncomputed. The form computes the total; a PDF-wide totaled-hours field is not claimed. The appended sheet documents a billing handoff, not automated departmental filtering. The original date is the actual browser capture date. No live deployment, authentication, native touch test, or remediated production-readiness is claimed.
