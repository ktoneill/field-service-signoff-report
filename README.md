# Field Service Signoff Report

**An Atlassian Forge integration for field signatures and billing documentation.**

This is a sanitized source snapshot of a real field-service reporting project. The original project solved two related operational needs: a technician could capture a customer's signature and initials in the field, and a service report with worklogs and signoff could support the customer's billing-department review.

The original **Forge and React implementation is preserved**, including the signature canvases, Jira issue context, paginated Tempo worklog retrieval, signature lookup, PDF overlay and Jira attachment paths. It is not a newly built substitute or an unrelated offline app. Company-specific labels, identifiers, embedded signature-like assets and deployment details have been removed.

## Workflow in pictures

The example below uses fictional customer **Northstar Demo Campus**, work request **WR-1042**, bill-to department **Facilities & Operations**, and **10 invented worklogs (11.5 hours)**. The Jira issue context is staged, while the signature form and PDF were produced by the preserved React/PDF-lib implementation using an isolated mocked Forge bridge. No live Jira or Tempo data was accessed.

### 1. Attach the customer's work request

The Jira administrator attaches the customer's scanned PDF to the work-order issue. Technician time entries are already recorded against that issue in Tempo.

![Staged desktop Jira issue with a fictional customer PDF and ten Tempo worklogs](docs/synthetic-example/01-desktop-issue-context.png)

[Download the fictional customer work request (PDF)](docs/synthetic-example/00-synthetic-work-request.pdf)

### 2. Capture field signatures on the issue

On the phone, the Jira user opens the issue, selects **Field Service Signoff Report** from the available actions, and enters the customer's name, title, signature and initials. The PDF attachment is selected in the form.

<table>
  <tr>
    <td><img src="docs/synthetic-example/02-phone-issue-action.png" alt="Staged phone Jira issue with Field Service Signoff Report action" width="330"></td>
    <td><img src="docs/synthetic-example/03-phone-original-signature-form.png" alt="Original React form in staged mobile issue context, containing demo signature and initials" width="330"></td>
  </tr>
  <tr>
    <td>Staged phone issue action</td>
    <td>Actual legacy React form, scaled to fit the staged phone viewport</td>
  </tr>
</table>

[View the full-size original form detail](docs/synthetic-example/03a-original-signature-form-detail.png). The geometric DEMO marks are illustrative, not real signatures or legal acceptance.

### 3. Produce the signed work request and billing report

The original **Save and Create Signed PDF** action retrieves the chosen work request, adds all ten worklogs and the field signoff to the request, and appends a maintenance contractor sign-in sheet. The resulting PDF and separate signature/initials images are prepared for Jira attachment. Billing can then review the signed report.

[Download the generated two-page sample report (PDF)](docs/synthetic-example/04-generated-field-service-report.pdf)

**Page 1 — original customer work request with worklog overlay and signoff**

<img src="docs/synthetic-example/05-pdf-page-01.png" alt="Original fictional work request PDF with ten worklog descriptions and demo customer signature" width="700">

**Page 2 — appended billing sign-in sheet**

![Appended contractor sign-in sheet with ten worklog rows and demo marks](docs/synthetic-example/05-pdf-page-02.png)

These are unmodified outputs from the legacy PDF renderer. Some signature text overlaps row labels and lunch/regular/overtime columns are not computed; those limitations have not been cosmetically hidden or rewritten. The field form total is 11.5 hours, independently reconciled to the ten records in both pages.

[Capture methodology and source references](docs/synthetic-example/ASSET-NOTES.md)

## Original workflow

1. Open the report action on a Jira issue associated with a work order.
2. Review the time entries retrieved from Tempo, with technician identity and signature information.
3. Capture a customer signature and initials directly on the two React signature canvases.
4. Choose a scanned work-order PDF attached to the issue. The existing PDF renderer overlays worklog details and signoff and adds a contractor sign-in sheet.
5. Save the resulting report PDF and the captured signature and initials PNGs as separate issue attachments. The generated sign-in sheet is intended for the bill-to department to verify work and support billing.

The preserved issue-action source does not implement a separate multi-department selection or aggregate billing screen. The billing-department role is represented in the report instructions; the application prepares the report for a selected issue. That is the verified scope of this code.

```mermaid
flowchart LR
  J[Jira issue context] --> W[Tempo worklog retrieval and pagination]
  W --> E[Technician / signature enrichment]
  E --> C[React signature and initials canvases]
  S[Selected scanned work-order attachment] --> P[Existing PDF-lib overlay]
  C --> P
  P --> A[PDF and separate signature images attached to issue]
  A --> B[Bill-to department review]
```

## Implementation map

| File | Purpose |
| --- | --- |
| `manifest.yml` | Original Forge issue-action, administration page, resolver and resources; neutral module identifiers and placeholder registration ID. |
| `src/index.js` | Original Forge resolver, OAuth/token lifecycle, paginated worklog and Jira user/signature retrieval. |
| `static/field-service-signoff/src/App.js` | Original Forge extension-context routing to report or administration. |
| `static/field-service-signoff/src/report-page.js` | Actual React SignatureCanvas components, issue attachment retrieval, worklogs, PDF-lib rendering, signature/initials extraction and Jira attachment submission. |
| `static/field-service-signoff/src/config-page.js` | Original administrator UI and technician-signature canvas. |
| `static/field-service-signoff/src/report-config.js` | Generic replacement for deployment-specific work-order and site custom field IDs. |
| `static/field-service-signoff/src/report-tools.js` | Earlier report helper retained with generic report text and proprietary sample removed. |

## Source review, not a deployment

The original live integration is **disabled by default in both the Forge resolver and React entry point**. The manifest has a deliberately invalid placeholder application identifier. The source is useful for understanding the implementation; it is not an approved production integration.

The original runtime and dependency versions remain unchanged to preserve the authentic project. They should be reviewed and updated as part of any future, separately authorized implementation. A real installation would require a new Forge application, independently reviewed least-privilege scopes and resolver authorization, secure site-specific credential provisioning, configured Jira field mappings, and synthetic acceptance tests in an isolated tenant before touching actual users or records.

The original renderer used hardcoded site fields. The sanitized source accepts environment-specific field keys through `REACT_APP_SITE_FIELD_ID` and `REACT_APP_WORK_ORDER_FIELD_ID` instead. Missing values fall back to neutral display strings or the issue key. No real customer PDF, actual signature bitmap, or original app registration is shipped. The examples above are synthetic. Use only a synthetic test work order and sample strokes during any subsequent authorized validation.

OAuth secrets are stored only in the server-side code path; this snapshot removes raw OAuth request/response logging and direct secret-return paths from the renderer. Remaining original integration logic is disabled rather than represented as production-ready security or compliance.

## Technical scope

- Atlassian Forge Custom UI (JavaScript / React) and Jira issue actions.
- Tempo REST API integration, refresh lifecycle and worklog pagination.
- React signature canvas for handwritten signature and initials capture.
- Existing PDF-lib overlay of a selected PDF with worklog/signoff data.
- Jira attachment upload of the generated PDF and separate captured images.
- Billing documentation and review boundary.

No real signatures, customer work orders, billing records, credentials or live configuration are included. The sanitized source snapshot is a portfolio reference, not a deployed or binding signature system.

## License

[MIT](LICENSE).
