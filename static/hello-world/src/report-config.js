// Public source review only. No original site field IDs or deployment settings.
export const LIVE_SITE_ENABLED = false;
const reportFields = Object.freeze({
    siteName: process.env.REACT_APP_SITE_FIELD_ID || '',
    workOrderNumber: process.env.REACT_APP_WORK_ORDER_FIELD_ID || ''
});

export function readReportField(issue, field) {
    const fieldId = reportFields[field];
    const raw = fieldId && issue?.fields?.[fieldId];
    if (typeof raw === 'string' && raw.trim()) return raw;
    if (typeof raw === 'number') return String(raw);
    if (typeof raw?.value === 'string') return raw.value;
    if (typeof raw?.name === 'string') return raw.name;
    return field === 'workOrderNumber' ? (issue?.key || 'Not configured') : 'Not configured';
}
