# Sanitization and validation

This is a fresh snapshot of the original Forge/React project. No historical Git commits, existing deployment registration, real work-order documents, or original signature assets are retained.

The actual report-page component still contains the original two `react-signature-canvas` instances, extraction of trimmed canvas PNGs, scanned-PDF selection, PDF-lib overlay generation, existing attachment reload, and three issue attachment submission calls. Empty captured signature or initials now produce a validation error instead of submitting. The app and resolver remain disabled for live operations; a source review is not a secure deployment acceptance.

Changes are limited to neutral names and billing report text, removal of embedded historical image literals, configurable issue-field keys, a neutral application ID placeholder, renderer secret redaction and fail-closed deployment gating. No new report engine or alternate workflow was created.

## Current verification

- All seven JavaScript/JSX source files parse with TypeScript's JSX parser; the backend also passed Node module syntax validation.
- Forge issue-action/admin-page/resolver wiring and the two signature canvases and three Jira attachment calls are in the preserved source.
- The root package lock installed successfully from the public registry with lifecycle scripts and audit disabled.
- The legacy frontend dependencies and production build were **not run** as part of this source-only review. No Forge deployment or live integration test was performed.
- Source and package lockfiles were searched for recognizable private key/token formats, former company/customer references, original custom field IDs, original registration IDs and embedded image literals. The sanitized tracked source produced no matches.

A future, separately authorized production reinstallation requires updated dependencies, newly registered Forge app, reviewed administrator and issue-user authorization, minimized scopes, server-side secret lifecycle, signature data handling and synthetic workflow testing. These are not claims of work completed in this snapshot.

## Synthetic documentation walkthrough

A separate temporary local harness rendered the original report-page component with mocked Forge APIs and a fictional attached work request. Both canvases were exercised, and the original PDF-lib routine generated the two-page sample report. The mock intercepted all three attachment submissions; no Jira or Tempo calls were made. All ten worklogs and 690 minutes were independently verified. The production frontend build, live deployment, and native mobile Jira behavior remain untested. See [synthetic capture notes](synthetic-example/ASSET-NOTES.md).
