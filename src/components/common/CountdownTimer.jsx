const CountdownTimer = ({ seconds }) => (
  <span style={{
    display:'inline-flex', alignItems:'center', gap:5,
    background:'#fef2f2', color:'var(--error)',
    border:'1px solid #fecaca', borderRadius:99,
    padding:'3px 10px', fontSize:12, fontWeight:600,
  }}>
    ⏱ Reintentar en {seconds}s
  </span>
);

export default CountdownTimer;
