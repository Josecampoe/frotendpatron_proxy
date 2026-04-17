const QuotaBar = ({ tokensUsed, tokensRemaining }) => {
  const total = tokensUsed + (tokensRemaining === -1 ? Infinity : tokensRemaining);
  const isUnlimited = tokensRemaining === -1;
  const pct = isUnlimited ? 0 : Math.min(100, (tokensUsed / total) * 100);
  const color = pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : '#7c3aed';

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4, color: '#6b7280' }}>
        <span>{tokensUsed.toLocaleString()} used</span>
        <span>{isUnlimited ? '∞ remaining' : `${tokensRemaining.toLocaleString()} remaining`}</span>
      </div>
      <div style={{ background: '#e5e7eb', borderRadius: 8, height: 8, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, background: color, height: '100%', borderRadius: 8, transition: 'width 0.4s' }} />
      </div>
    </div>
  );
};

export default QuotaBar;
