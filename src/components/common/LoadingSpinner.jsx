const LoadingSpinner = () => (
  <div style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 16px', alignSelf:'flex-start' }}>
    <div style={{
      width:32, height:32, borderRadius:'50%',
      background:'linear-gradient(135deg,#ede9fe,#ddd6fe)',
      display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
      fontSize:14,
    }}>🤖</div>
    <div style={{ display:'flex', gap:5, padding:'10px 14px', background:'#fff', borderRadius:'18px 18px 18px 4px', border:'1px solid var(--border)', boxShadow:'var(--shadow)' }}>
      {[0,1,2].map(i => (
        <div key={i} style={{
          width:7, height:7, borderRadius:'50%',
          background:'var(--primary)',
          animation:`bounce 1.3s ease-in-out ${i*0.18}s infinite`,
        }}/>
      ))}
    </div>
  </div>
);

export default LoadingSpinner;
