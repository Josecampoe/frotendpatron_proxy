import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import LoadingSpinner from '../common/LoadingSpinner';

const ChatWindow = ({ messages, loading }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>
      {messages.length === 0 && (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', flex: 1, gap: 12, color: 'var(--text-faint)',
        }}>
          <div style={{ fontSize: 40 }}>🤖</div>
          <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-muted)' }}>Proxy de IA listo</p>
          <p style={{ fontSize: 13 }}>Envía un mensaje para comenzar</p>
        </div>
      )}
      {messages.map((msg, i) => <MessageBubble key={i} message={msg} />)}
      {loading && <LoadingSpinner />}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
