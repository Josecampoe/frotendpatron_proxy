import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import LoadingSpinner from '../common/LoadingSpinner';

const EmptyState = () => (
  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flex:1, gap:16, animation:'fadeIn 0.4s ease' }}>
    <div style={{
      width:72, height:72, borderRadius:20,
      background:'linear-gradient(135deg,var(--primary-dark),var(--primary))',
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:32, boxShadow:'var(--shadow-lg)',
      animation:'glow 3s ease-in-out infinite',
    }}>🤖</div>
    <div style={{ textAlign:'center' }}>
      <p style={{ fontSize:17, fontWeight:700, color:'var(--text)', marginBottom:6 }}>Proxy de IA listo</p>
      <p style={{ fontSize:13, color:'var(--text-muted)', lineHeight:1.6 }}>
        Tus mensajes pasan por el patrón Proxy<br/>con control de tasa y cuota de tokens.
      </p>
    </div>
    <div style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center' }}>
      {['¿Qué es el patrón Proxy?','Explica rate limiting','¿Cómo funciona JWT?'].map(s => (
        <span key={s} style={{
          background:'#fff', border:'1px solid var(--border)', borderRadius:99,
          padding:'6px 14px', fontSize:12, color:'var(--primary)', fontWeight:500,
          cursor:'default',
        }}>{s}</span>
      ))}
    </div>
  </div>
);

const ChatWindow = ({ messages, loading }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:'smooth' });
  }, [messages, loading]);

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'24px 20px', display:'flex', flexDirection:'column' }}>
      {messages.length === 0 ? <EmptyState /> : messages.map((msg,i) => <MessageBubble key={i} message={msg}/>)}
      {loading && <LoadingSpinner/>}
      <div ref={bottomRef}/>
    </div>
  );
};

export default ChatWindow;
