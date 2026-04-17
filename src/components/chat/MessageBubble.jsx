const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.role === 'error';

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: isUser ? 'flex-end' : 'flex-start',
      marginBottom: 16,
    }}>
      {/* Label */}
      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-faint)', marginBottom: 4, letterSpacing: 0.5 }}>
        {isUser ? 'TÚ' : isError ? 'SISTEMA' : 'PROXY IA'}
      </span>

      {/* Bubble */}
      <div style={{
        maxWidth: '72%',
        padding: '12px 16px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isError
          ? 'var(--error-soft)'
          : isUser
          ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)'
          : 'var(--surface)',
        color: isError ? 'var(--error)' : isUser ? '#fff' : 'var(--text)',
        fontSize: 14,
        lineHeight: 1.6,
        boxShadow: isUser ? 'var(--shadow-md)' : 'var(--shadow)',
        border: isError ? '1px solid #fca5a5' : isUser ? 'none' : '1px solid var(--border)',
      }}>
        {message.text}
      </div>

      {/* Meta */}
      <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 4, display: 'flex', gap: 8 }}>
        <span>{message.timestamp?.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</span>
        {message.tokensUsed && (
          <span style={{ color: 'var(--primary-light)', fontWeight: 500 }}>· {message.tokensUsed} tokens</span>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
