import { useState } from 'react';
import TokenEstimator from './TokenEstimator';
import CountdownTimer from '../common/CountdownTimer';

const PromptInput = ({ onSend, loading, isLimited, countdown }) => {
  const [prompt, setPrompt] = useState('');

  const handleSend = () => {
    if (!prompt.trim() || loading || isLimited) return;
    onSend(prompt);
    setPrompt('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ borderTop: '1px solid #e5e7eb', padding: '12px 16px', background: '#fff' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe tu mensaje..."
          rows={2}
          style={{ flex: 1, resize: 'none', border: '1px solid #e5e7eb', borderRadius: 8, padding: '8px 12px', fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
        />
        <button
          onClick={handleSend}
          disabled={loading || isLimited || !prompt.trim()}
          style={{
            padding: '10px 20px', background: loading || isLimited ? '#e5e7eb' : '#7c3aed',
            color: loading || isLimited ? '#9ca3af' : '#fff',
            border: 'none', borderRadius: 8, cursor: loading || isLimited ? 'not-allowed' : 'pointer',
            fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap'
          }}>
          {loading ? 'Enviando...' : isLimited ? <CountdownTimer seconds={countdown} /> : 'Enviar'}
        </button>
      </div>
      <div style={{ marginTop: 4, minHeight: 16 }}>
        <TokenEstimator prompt={prompt} />
      </div>
    </div>
  );
};

export default PromptInput;
