import { UNLIMITED_SENTINEL } from '../../constants/planConfig';

const RateLimitCounter = ({ requestsThisMinute, requestsLimit }) => {
  const isUnlimited = requestsLimit >= UNLIMITED_SENTINEL;
  const pct = isUnlimited ? 0 : (requestsThisMinute / requestsLimit) * 100;
  const color = pct > 80 ? '#ef4444' : '#7c3aed';

  return (
    <div style={{ fontSize: 13, color: '#6b7280' }}>
      <span style={{ color, fontWeight: 600 }}>{requestsThisMinute}</span>
      {' / '}
      <span>{isUnlimited ? '∞' : requestsLimit}</span>
      <span style={{ marginLeft: 4 }}>solicitudes/min</span>
    </div>
  );
};

export default RateLimitCounter;
