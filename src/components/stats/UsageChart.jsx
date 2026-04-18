import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background:'rgba(15,10,30,0.92)', border:'1px solid rgba(255,255,255,0.1)',
      borderRadius:10, padding:'8px 14px', fontSize:12, color:'#fff',
      boxShadow:'0 8px 24px rgba(0,0,0,0.3)',
    }}>
      <p style={{ color:'rgba(255,255,255,0.5)', marginBottom:2 }}>{label}</p>
      <p style={{ fontWeight:700, color:'#a78bfa' }}>{payload[0].value.toLocaleString('es')} tokens</p>
    </div>
  );
};

const UsageChart = ({ history }) => {
  if (!history?.length) return (
    <p style={{ textAlign:'center', color:'var(--text-sidebar-muted)', fontSize:12, padding:'12px 0' }}>
      Sin datos aún
    </p>
  );

  const data = history.map(r => ({
    date: new Date(r.date).toLocaleDateString('es',{month:'short',day:'numeric'}),
    tokens: r.tokensUsed,
  }));

  return (
    <ResponsiveContainer width="100%" height={110}>
      <BarChart data={data} margin={{ top:4, right:4, left:-30, bottom:0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false}/>
        <XAxis dataKey="date" tick={{ fontSize:10, fill:'rgba(255,255,255,0.35)' }} axisLine={false} tickLine={false}/>
        <YAxis tick={{ fontSize:10, fill:'rgba(255,255,255,0.35)' }} axisLine={false} tickLine={false}/>
        <Tooltip content={<CustomTooltip/>} cursor={{ fill:'rgba(255,255,255,0.04)' }}/>
        <Bar dataKey="tokens" fill="url(#barGrad)" radius={[5,5,0,0]}/>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa"/>
            <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.6}/>
          </linearGradient>
        </defs>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default UsageChart;
