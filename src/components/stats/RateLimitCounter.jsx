import { UNLIMITED_SENTINEL } from '../../constants/planConfig';

const RateLimitCounter = ({ requestsThisMinute, requestsLimit }) => {
  const isUnlimited = requestsLimit >= UNLIMITED_SENTINEL;
  const pct   = isUnlimited ? 0 : (requestsThisMinute / requestsLimit) * 100;
  const color = pct>80 ? '#f87171' : pct>50 ? '#fbbf24' : 'var(--accent)';

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
        <span style={{ color:'var(--text-sidebar-muted)' }}>Solicitudes este minuto</span>
        <span style={{ fontWeight:700, color }}>{requestsThisMinute} / {isUnlimited ? '∞' : requestsLimit}</span>
      </div>
      <div style={{ background:'rgba(255,255,255,0.08)', borderRadius:99, height:5, overflow:'hidden' }}>
        <div style={{
          width:`${pct}%`, height:'100%', borderRadius:99,
          background:`linear-gradient(90deg,${color}99,${color})`,
          transition:'width 0.4s ease',
          boxShadow: pct>0 ? `0 0 6px ${color}88` : 'none',
        }}/>
      </div>
    </div>
  );
};

export default RateLimitCounter;
