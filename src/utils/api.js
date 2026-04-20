const f = (path, opts = {}) =>
  fetch(path, { credentials: 'include', ...opts }).then((r) => r.json());

const post = (path, body) =>
  f(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

const put = (path, body) =>
  f(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

// Auth
export const getMe = () => f('/auth/me');

// Blocks
export const getBlocks = () => f('/api/blocks');
export const createBlock = (data) => post('/api/blocks', data);
export const assignEngineer = (blockId, engineerId) =>
  put(`/api/blocks/${blockId}/assign`, { engineerId });
export const overrideHours = (blockId, hours) =>
  put(`/api/blocks/${blockId}/hours`, { hours });

// Workflow
export const advanceStage = (blockId) =>
  f(`/api/workflow/${blockId}/advance`, { method: 'PUT' });
export const getBlockHistory = (blockId) =>
  f(`/api/workflow/${blockId}/history`);

// Approvals
export const getPendingApprovals = () => f('/api/approvals/pending');
export const approveBlock = (approvalId) =>
  put(`/api/approvals/${approvalId}/approve`);
export const rejectBlock = (approvalId, comment) =>
  put(`/api/approvals/${approvalId}/reject`, { comment });

// Users
export const getEngineers = () => f('/api/users/engineers');

// Time util
export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};
