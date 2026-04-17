import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const UsageChart = ({ history }) => {
  if (!history || history.length === 0) {
    return <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: 13, padding: 20 }}>No usage data yet.</div>;
  }

  const data = history.map((r) => ({
    date: new Date(r.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    tokens: r.tokensUsed,
    requests: r.requestCount,
  }));

  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip />
        <Bar dataKey="tokens" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Tokens" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default UsageChart;
