const Avatar = ({ role }) => {
  const isUser = role === 'user';
  return (
    <div style={{
      width:32, height:32, borderRadius:'50%', flexShrink:0,
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:14, fontWeight:700,
      background: isUser
        ? 'linear-gradient(135deg,var(--primary-dark),var(--primary))'
        : 'linear-gradient(135deg,#ede9fe,#ddd6fe)',
      color: isUser ? '#fff' : 'var(--primary)',
      boxShadow: isUser ? 'var(--shadow-md)' : 'var(--shadow)',
    }}>
      {isUser ? 'J' : '🤖'}
    </div>
  );
};

const MessageBubble = ({ message }) => {
  const isUser  = message.role === 'user';
  const isError = message.role === 'error';

  return (
    <div style={{
      display:'flex', gap:10, marginBottom:18,
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems:'flex-end',
      animation:'fadeUp 0.25s ease',
    }}>
      {!isError && <Avatar role={message.role} />}

      <div style={{ display:'flex', flexDirection:'column', alignItems: isUser ? 'flex-end' : 'flex-start', maxWidth:'70%' }}>
        <div style={{
          padding:'12px 16px',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          background: isError
            ? 'var(--error-soft)'
            : isUser
            ? 'linear-gradient(135deg,var(--primary-dark) 0%,var(--primary) 100%)'
            : '#ffffff',
          color: isError ? 'var(--error)' : isUser ? '#fff' : 'var(--text)',
          fontSize:14, lineHeight:1.65,
          boxShadow: isUser ? 'var(--shadow-md)' : 'var(--shadow)',
          border: isError ? '1px solid #fecaca' : isUser ? 'none' : '1px solid var(--border)',
        }}>
          {message.text}
        </div>

        <div style={{ display:'flex', gap:8, marginTop:5, fontSize:11, color:'var(--text-faint)', alignItems:'center' }}>
          <span>{message.timestamp?.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'})}</span>
          {message.tokensUsed && (
            <span style={{
              background:'var(--surface-2)', border:'1px solid var(--border)',
              borderRadius:99, padding:'1px 8px', color:'var(--primary)', fontWeight:600,
            }}>
              {message.tokensUsed} tokens
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
