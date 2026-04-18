import { useState } from 'react';
import TokenEstimator from './TokenEstimator';
import CountdownTimer from '../common/CountdownTimer';

const SendIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const PromptInput = ({ onSend, loading, isLimited, countdown }) => {
  const [prompt, setPrompt] = useState('');
  const [focused, setFocused] = useState(false);
  const disabled = loading || isLimited || !prompt.trim();

  const handleSend = () => {
    if (disabled) return;
    onSend(prompt);
    setPrompt('');
  };

  return (
    <div style={{ padding:'14px 20px 18px', background:'var(--surface)', borderTop:'1px solid var(--border)' }}>
      <div style={{
        display:'flex', gap:10, alignItems:'flex-end',
        background: focused ? '#fff' : 'var(--surface-2)',
        border:`1.5px solid ${focused ? 'var(--primary)' : 'var(--border)'}`,
        borderRadius:var_radius,
        padding:'10px 10px 10px 16px',
        transition:'all 0.2s',
        boxShadow: focused ? '0 0 0 3px rgba(124,58,237,0.1)' : 'none',
      }}>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          onKeyDown={e => { if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();handleSend();} }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Escribe tu mensaje... (Enter para enviar)"
          rows={2}
          style={{ flex:1, resize:'none', border:'none', background:'transparent', fontSize:14, outline:'none', fontFamily:'inherit', color:'var(--text)', lineHeight:1.6 }}
        />
        <button onClick={handleSend} disabled={disabled} style={{
          width:42, height:42, flexShrink:0,
          background: disabled ? '#f3f4f6' : 'linear-gradient(135deg,var(--primary-dark),var(--primary))',
          color: disabled ? 'var(--text-faint)' : '#fff',
          border:'none', borderRadius:10,
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'all 0.2s',
          boxShadow: disabled ? 'none' : 'var(--shadow-md)',
          transform: disabled ? 'none' : 'scale(1)',
        }}>
          {loading
            ? <div style={{ width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTop:'2px solid #fff',borderRadius:'50%',animation:'spin 0.7s linear infinite' }}/>
            : <SendIcon/>
          }
        </button>
      </div>
      <div style={{ marginTop:8, display:'flex', justifyContent:'space-between', alignItems:'center', minHeight:20 }}>
        <TokenEstimator prompt={prompt}/>
        {isLimited && <CountdownTimer seconds={countdown}/>}
      </div>
    </div>
  );
};

// workaround for CSS var in JS
const var_radius = 'var(--radius)';

export default PromptInput;
