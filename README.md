# Field Service Signoff Report

**An Atlassian Forge integration for field signatures and billing documentation.**

This is a sanitized source snapshot of a real field-service reporting project. The original project solved two related operational needs: a technician could capture a customer's signature and initials in the field, and a service report with worklogs and signoff could support the customer's billing-department review.

The original **Forge and React implementation is preserved**, including the signature canvases, Jira issue context, paginated Tempo worklog retrieval, signature lookup, PDF overlay and Jira attachment paths. It is not a newly built substitute or an unrelated offline app. Company-specific labels, identifiers, embedded signature-like assets and deployment details have been removed.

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

The original renderer used hardcoded site fields. The sanitized source accepts environment-specific field keys through `REACT_APP_SITE_FIELD_ID` and `REACT_APP_WORK_ORDER_FIELD_ID` instead. Missing values fall back to neutral display strings or the issue key. No customer PDF, signature bitmap, or original app registration is shipped. Use only a synthetic test work order and sample strokes during any subsequent authorized validation.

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
