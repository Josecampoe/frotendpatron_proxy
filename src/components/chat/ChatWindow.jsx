import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import LoadingSpinner from '../common/LoadingSpinner';

const ChatWindow = ({ messages, loading }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column' }}>
      {messages.length === 0 && (
        <div style={{ textAlign: 'center', color: '#9ca3af', marginTop: 60, fontSize: 14 }}>
          Envía un mensaje para comenzar a chatear con el proxy de IA.
        </div>
      )}
      {messages.map((msg, i) => <MessageBubble key={i} message={msg} />)}
      {loading && <LoadingSpinner />}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatWindow;
