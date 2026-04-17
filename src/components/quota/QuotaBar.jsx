const QuotaBar = ({ tokensUsed, tokensRemaining }) => {
  const isUnlimited = tokensRemaining === -1;
  const total = isUnlimited ? 1 : tokensUsed + tokensRemaining;
  const pct = isUnlimited ? 0 : Math.min(100, (tokensUsed / total) * 100);
  const color = pct > 90 ? 'var(--error)' : pct > 70 ? 'var(--warning)' : 'var(--primary-light)';

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, color: 'var(--text-muted)' }}>
        <span style={{ fontWeight: 500 }}>{tokensUsed.toLocaleString('es')} usados</span>
        <span>{isUnlimited ? '∞ restantes' : `${tokensRemaining.toLocaleString('es')} restantes`}</span>
      </div>
      <div style={{ background: '#ede9fe', borderRadius: 99, height: 7, overflow: 'hidden' }}>
        <div style={{
          width: `${pct}%`, background: color, height: '100%',
          borderRadius: 99, transition: 'width 0.5s ease',
        }} />
      </div>
      {pct > 90 && !isUnlimited && (
        <p style={{ fontSize: 11, color: 'var(--error)', marginTop: 4, fontWeight: 500 }}>⚠ Cuota casi agotada</p>
      )}
    </div>
  );
};

export default QuotaBar;
