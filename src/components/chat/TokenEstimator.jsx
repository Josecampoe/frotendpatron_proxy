import { estimateTokens } from '../../utils/tokenEstimator';

const TokenEstimator = ({ prompt }) => {
  const tokens = estimateTokens(prompt);
  if (!prompt.trim()) return null;
  return (
    <span style={{ fontSize: 12, color: '#9ca3af' }}>
      ~{tokens} tokens estimados
    </span>
  );
};

export default TokenEstimator;
