// Staging deploy helper (TaskMate E2E test, 7 Dec 2026).
export function stagingUrl(base) {
  if (!base) return '';
  return base.replace(/\/+$/, '') + '/staging/';
}

export function deployLabel(sha) {
  return 'staging-' + String(sha).slice(0, 7);
}
