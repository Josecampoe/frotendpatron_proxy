import { UNLIMITED_SENTINEL } from '../../constants/planConfig';

const RateLimitCounter = ({ requestsThisMinute, requestsLimit }) => {
  const isUnlimited = requestsLimit >= UNLIMITED_SENTINEL;
  const pct = isUnlimited ? 0 : (requestsThisMinute / requestsLimit) * 100;
  const color = pct > 80 ? 'var(--error)' : pct > 50 ? 'var(--warning)' : 'var(--primary-light)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, background: '#ede9fe', borderRadius: 99, height: 5, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, background: color, height: '100%', borderRadius: 99, transition: 'width 0.4s' }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 600, color, whiteSpace: 'nowrap' }}>
        {requestsThisMinute} / {isUnlimited ? '∞' : requestsLimit}
      </span>
    </div>
  );
};

export default RateLimitCounter;
