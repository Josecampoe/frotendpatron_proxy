import { useState } from 'react';
import TokenEstimator from './TokenEstimator';
import CountdownTimer from '../common/CountdownTimer';

const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const PromptInput = ({ onSend, loading, isLimited, countdown }) => {
  const [prompt, setPrompt] = useState('');
  const disabled = loading || isLimited || !prompt.trim();

  const handleSend = () => {
    if (disabled) return;
    onSend(prompt);
    setPrompt('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      padding: '14px 20px',
      background: 'var(--surface)',
    }}>
      <div style={{
        display: 'flex', gap: 10, alignItems: 'flex-end',
        background: 'var(--bg)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '10px 12px',
        transition: 'border-color 0.2s',
      }}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe tu mensaje... (Enter para enviar)"
          rows={2}
          style={{
            flex: 1, resize: 'none', border: 'none', background: 'transparent',
            fontSize: 14, outline: 'none', fontFamily: 'inherit', color: 'var(--text)',
            lineHeight: 1.5,
          }}
        />
        <button
          onClick={handleSend}
          disabled={disabled}
          style={{
            width: 40, height: 40, flexShrink: 0,
            background: disabled ? '#e5e7eb' : 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
            color: disabled ? 'var(--text-faint)' : '#fff',
            border: 'none', borderRadius: 10,
            cursor: disabled ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
            boxShadow: disabled ? 'none' : 'var(--shadow-md)',
          }}>
          {loading ? (
            <div style={{ width: 16, height: 16, border: '2px solid #fff', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
          ) : (
            <SendIcon />
          )}
        </button>
      </div>
      <div style={{ marginTop: 6, minHeight: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TokenEstimator prompt={prompt} />
        {isLimited && <CountdownTimer seconds={countdown} />}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default PromptInput;
