import { useState, useCallback } from 'react';
import ChatWindow from './components/chat/ChatWindow';
import PromptInput from './components/chat/PromptInput';
import QuotaBar from './components/quota/QuotaBar';
import PlanBadge from './components/quota/PlanBadge';
import UpgradeModal from './components/quota/UpgradeModal';
import RateLimitCounter from './components/stats/RateLimitCounter';
import UsageChart from './components/stats/UsageChart';
import useChat from './hooks/useChat';
import useQuota from './hooks/useQuota';
import useRateLimit from './hooks/useRateLimit';
import ApiClient from './api/ApiClient';

const DEFAULT_USER = 'user-demo';

const SectionCard = ({ title, children }) => (
  <div style={{
    background: 'var(--surface)', borderRadius: 'var(--radius)',
    border: '1px solid var(--border)', padding: '14px 16px',
    boxShadow: 'var(--shadow)',
  }}>
    {title && (
      <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
        {title}
      </p>
    )}
    {children}
  </div>
);

function App() {
  const [userId] = useState(DEFAULT_USER);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [history, setHistory] = useState([]);

  const { isLimited, countdown, triggerLimit } = useRateLimit(0);
  const { quota, refetch } = useQuota(userId);

  const onQuotaExceeded = useCallback(() => setShowUpgrade(true), []);
  const onRateLimited = useCallback((seconds) => triggerLimit(seconds), [triggerLimit]);
  const { messages, loading, sendMessage } = useChat(userId, onQuotaExceeded, onRateLimited);

  const handleUpgraded = () => refetch();

  useState(() => {
    ApiClient.getQuotaHistory(userId).then(setHistory).catch(() => {});
  });

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>

      {/* ── Sidebar ── */}
      <aside style={{
        width: 272, flexShrink: 0,
        background: 'var(--bg)',
        borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        padding: '20px 16px', gap: 12, overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ padding: '4px 0 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>🤖</div>
              <span style={{ fontWeight: 700, fontSize: 15 }}>Proxy IA</span>
            </div>
            {quota && <PlanBadge plan={quota.plan} />}
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-faint)' }}>
            <span style={{ fontWeight: 500 }}>Usuario:</span> {userId}
          </p>
        </div>

        {/* Quota */}
        {quota && (
          <SectionCard title="Cuota Mensual">
            <QuotaBar tokensUsed={quota.tokensUsed} tokensRemaining={quota.tokensRemaining} />
            <p style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 8 }}>
              Reinicia el {new Date(quota.resetDate).toLocaleDateString('es', { day: 'numeric', month: 'long' })}
            </p>
          </SectionCard>
        )}

        {/* Rate limit */}
        {quota && (
          <SectionCard title="Solicitudes / Minuto">
            <RateLimitCounter requestsThisMinute={quota.requestsThisMinute} requestsLimit={quota.requestsLimit} />
          </SectionCard>
        )}

        {/* Chart */}
        <SectionCard title="Últimos 7 Días">
          <UsageChart history={history} />
        </SectionCard>

        {/* Upgrade CTA */}
        {quota?.plan === 'FREE' && (
          <button onClick={() => setShowUpgrade(true)} style={{
            marginTop: 'auto', padding: '11px',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
            color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
            cursor: 'pointer', fontWeight: 700, fontSize: 13,
            boxShadow: 'var(--shadow-md)', letterSpacing: 0.3,
          }}>
            ⚡ Mejorar Plan
          </button>
        )}
      </aside>

      {/* ── Chat area ── */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#faf9ff' }}>
        {/* Top bar */}
        <div style={{
          padding: '14px 20px', borderBottom: '1px solid var(--border)',
          background: 'var(--surface)', display: 'flex', alignItems: 'center', gap: 10,
          boxShadow: '0 1px 0 var(--border)',
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%', background: '#22c55e',
            boxShadow: '0 0 0 3px #dcfce7',
          }} />
          <span style={{ fontWeight: 600, fontSize: 15 }}>Chat</span>
          <span style={{ fontSize: 12, color: 'var(--text-faint)', marginLeft: 2 }}>· Patrón Proxy activo</span>
        </div>

        <ChatWindow messages={messages} loading={loading} />
        <PromptInput onSend={sendMessage} loading={loading} isLimited={isLimited} countdown={countdown} />
      </main>

      {showUpgrade && (
        <UpgradeModal
          userId={userId}
          onClose={() => setShowUpgrade(false)}
          onUpgraded={handleUpgraded}
        />
      )}
    </div>
  );
}

export default App;
