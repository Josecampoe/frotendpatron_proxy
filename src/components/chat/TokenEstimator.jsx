import { estimateTokens } from '../../utils/tokenEstimator';

const TokenEstimator = ({ prompt }) => {
  const tokens = estimateTokens(prompt);
  if (!prompt.trim()) return null;
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:4,
      background:'var(--surface-2)', border:'1px solid var(--border)',
      borderRadius:99, padding:'2px 10px',
      fontSize:11, color:'var(--primary)', fontWeight:600,
    }}>
      ⚡ ~{tokens} tokens estimados
    </span>
  );
};

export default TokenEstimator;
