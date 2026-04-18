import { useState, useCallback } from 'react';
import ChatWindow   from './components/chat/ChatWindow';
import PromptInput  from './components/chat/PromptInput';
import QuotaBar     from './components/quota/QuotaBar';
import PlanBadge    from './components/quota/PlanBadge';
import UpgradeModal from './components/quota/UpgradeModal';
import RateLimitCounter from './components/stats/RateLimitCounter';
import UsageChart   from './components/stats/UsageChart';
import useChat      from './hooks/useChat';
import useQuota     from './hooks/useQuota';
import useRateLimit from './hooks/useRateLimit';
import ApiClient    from './api/ApiClient';

const DEFAULT_USER = 'user-demo';

const Divider = () => (
  <div style={{ height:1, background:'var(--sidebar-border)', margin:'4px 0' }}/>
);

const SideLabel = ({ children }) => (
  <p style={{ fontSize:10, fontWeight:700, color:'var(--text-sidebar-muted)', letterSpacing:1.2, textTransform:'uppercase', marginBottom:10 }}>
    {children}
  </p>
);

function App() {
  const [userId]      = useState(DEFAULT_USER);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [history,     setHistory]     = useState([]);

  const { isLimited, countdown, triggerLimit } = useRateLimit(0);
  const { quota, refetch } = useQuota(userId);

  const onQuotaExceeded = useCallback(() => setShowUpgrade(true), []);
  const onRateLimited   = useCallback(s => triggerLimit(s), [triggerLimit]);
  const { messages, loading, sendMessage } = useChat(userId, onQuotaExceeded, onRateLimited);

  useState(() => {
    ApiClient.getQuotaHistory(userId).then(setHistory).catch(() => {});
  });

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden', fontFamily:'Inter,system-ui,sans-serif' }}>

      {/* ══ DARK SIDEBAR ══ */}
      <aside style={{
        width:268, flexShrink:0,
        background:'var(--sidebar-bg)',
        display:'flex', flexDirection:'column',
        padding:'20px 16px', gap:16, overflowY:'auto',
        borderRight:'1px solid rgba(255,255,255,0.04)',
      }}>

        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'4px 0 16px', borderBottom:'1px solid var(--sidebar-border)' }}>
          <div style={{
            width:36, height:36, borderRadius:10,
            background:'linear-gradient(135deg,var(--primary-dark),var(--primary))',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:18, boxShadow:'var(--shadow-md)',
            animation:'glow 3s ease-in-out infinite',
          }}>🤖</div>
          <div>
            <p style={{ fontWeight:700, fontSize:15, color:'var(--text-sidebar)' }}>Proxy IA</p>
            <p style={{ fontSize:11, color:'var(--text-sidebar-muted)' }}>Patrón Proxy activo</p>
          </div>
        </div>

        {/* User + plan */}
        <div style={{ background:'var(--sidebar-card)', border:'1px solid var(--sidebar-border)', borderRadius:12, padding:'12px 14px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div style={{
                width:28, height:28, borderRadius:'50%',
                background:'linear-gradient(135deg,var(--primary-dark),var(--primary))',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:12, fontWeight:700, color:'#fff',
              }}>J</div>
              <span style={{ fontSize:13, fontWeight:600, color:'var(--text-sidebar)' }}>{userId}</span>
            </div>
            {quota && <PlanBadge plan={quota.plan}/>}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--success)', animation:'pulse 2s infinite' }}/>
            <span style={{ fontSize:11, color:'var(--text-sidebar-muted)' }}>Conectado al backend</span>
          </div>
        </div>

        <Divider/>

        {/* Quota */}
        {quota && (
          <div>
            <SideLabel>Cuota Mensual</SideLabel>
            <QuotaBar tokensUsed={quota.tokensUsed} tokensRemaining={quota.tokensRemaining}/>
            <p style={{ fontSize:11, color:'var(--text-sidebar-muted)', marginTop:8 }}>
              Reinicia el {new Date(quota.resetDate).toLocaleDateString('es',{day:'numeric',month:'long'})}
            </p>
          </div>
        )}

        {/* Rate limit */}
        {quota && (
          <div>
            <RateLimitCounter requestsThisMinute={quota.requestsThisMinute} requestsLimit={quota.requestsLimit}/>
          </div>
        )}

        <Divider/>

        {/* Chart */}
        <div>
          <SideLabel>Últimos 7 Días</SideLabel>
          <UsageChart history={history}/>
        </div>

        {/* Upgrade */}
        {quota?.plan === 'FREE' && (
          <button onClick={() => setShowUpgrade(true)} style={{
            marginTop:'auto', padding:'12px',
            background:'linear-gradient(135deg,var(--primary-dark),var(--primary))',
            color:'#fff', border:'none', borderRadius:10,
            fontWeight:700, fontSize:13, letterSpacing:0.3,
            boxShadow:'var(--shadow-md)',
            transition:'transform 0.15s, box-shadow 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform='translateY(-1px)'; e.currentTarget.style.boxShadow='var(--shadow-lg)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='var(--shadow-md)'; }}>
            ⚡ Mejorar Plan
          </button>
        )}
      </aside>

      {/* ══ CHAT AREA ══ */}
      <main style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', background:'var(--surface-2)' }}>

        {/* Top bar */}
        <div style={{
          padding:'14px 24px',
          background:'rgba(255,255,255,0.85)',
          backdropFilter:'blur(12px)',
          borderBottom:'1px solid var(--border)',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          boxShadow:'0 1px 0 var(--border)',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--success)', boxShadow:'0 0 0 3px #d1fae5', animation:'pulse 2s infinite' }}/>
            <span style={{ fontWeight:700, fontSize:15, color:'var(--text)' }}>Chat</span>
            <span style={{ fontSize:12, color:'var(--text-faint)', background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius:99, padding:'2px 10px' }}>
              RateLimit → Quota → MockAI
            </span>
          </div>
          {quota && (
            <span style={{ fontSize:12, color:'var(--text-muted)', fontWeight:500 }}>
              {quota.tokensUsed.toLocaleString('es')} tokens usados hoy
            </span>
          )}
        </div>

        <ChatWindow messages={messages} loading={loading}/>
        <PromptInput onSend={sendMessage} loading={loading} isLimited={isLimited} countdown={countdown}/>
      </main>

      {showUpgrade && (
        <UpgradeModal userId={userId} onClose={() => setShowUpgrade(false)} onUpgraded={() => refetch()}/>
      )}
    </div>
  );
}

export default App;
