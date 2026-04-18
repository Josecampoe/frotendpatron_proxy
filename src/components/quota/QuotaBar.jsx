const QuotaBar = ({ tokensUsed, tokensRemaining }) => {
  const isUnlimited = tokensRemaining === -1;
  const total = isUnlimited ? 1 : tokensUsed + tokensRemaining;
  const pct   = isUnlimited ? 0 : Math.min(100,(tokensUsed/total)*100);
  const color = pct>90 ? 'var(--error)' : pct>70 ? 'var(--warning)' : 'var(--primary)';

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:8, color:'var(--text-sidebar-muted)' }}>
        <span style={{ fontWeight:600, color:'var(--text-sidebar)' }}>{tokensUsed.toLocaleString('es')}</span>
        <span>{isUnlimited ? '∞ ilimitado' : `${tokensRemaining.toLocaleString('es')} restantes`}</span>
      </div>
      <div style={{ background:'rgba(255,255,255,0.08)', borderRadius:99, height:6, overflow:'hidden' }}>
        <div style={{
          width:`${pct}%`, height:'100%', borderRadius:99,
          background: pct>90
            ? 'linear-gradient(90deg,#f87171,#ef4444)'
            : pct>70
            ? 'linear-gradient(90deg,#fbbf24,#f59e0b)'
            : 'linear-gradient(90deg,var(--accent),var(--primary))',
          transition:'width 0.6s cubic-bezier(.4,0,.2,1)',
          boxShadow: pct>0 ? `0 0 8px ${color}88` : 'none',
        }}/>
      </div>
      {pct>90 && !isUnlimited && (
        <p style={{ fontSize:11, color:'#f87171', marginTop:6, fontWeight:500 }}>⚠ Cuota casi agotada</p>
      )}
    </div>
  );
};

export default QuotaBar;
