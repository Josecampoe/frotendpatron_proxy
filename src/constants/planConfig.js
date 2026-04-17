export const PLAN_CONFIG = {
  FREE: { color: '#6b7280', badge: 'gray', label: 'Gratis', monthlyTokens: 50000, requestsPerMinute: 10 },
  PRO: { color: '#7c3aed', badge: 'purple', label: 'Pro', monthlyTokens: 500000, requestsPerMinute: 60 },
  ENTERPRISE: { color: '#059669', badge: 'green', label: 'Empresarial', monthlyTokens: Infinity, requestsPerMinute: Infinity },
};

export const UNLIMITED_SENTINEL = 2147483647; // Integer.MAX_VALUE from backend
export const QUOTA_POLL_INTERVAL_MS = 5000;
