const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.role === 'error';

  const bubbleStyle = {
    maxWidth: '75%',
    padding: '10px 14px',
    borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
    background: isError ? '#fee2e2' : isUser ? '#7c3aed' : '#f3f4f6',
    color: isError ? '#dc2626' : isUser ? '#fff' : '#111827',
    fontSize: 14,
    lineHeight: 1.5,
    alignSelf: isUser ? 'flex-end' : 'flex-start',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: isUser ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
      <div style={bubbleStyle}>{message.text}</div>
      <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>
        {message.timestamp?.toLocaleTimeString()}
        {message.tokensUsed && ` · ${message.tokensUsed} tokens`}
      </div>
    </div>
  );
};

export default MessageBubble;
