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

function App() {
  const [userId] = useState(DEFAULT_USER);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [history, setHistory] = useState([]);

  const { isLimited, countdown, triggerLimit } = useRateLimit(0);
  const { quota, refetch } = useQuota(userId);

  const onQuotaExceeded = useCallback(() => setShowUpgrade(true), []);
  const onRateLimited = useCallback((seconds) => triggerLimit(seconds), [triggerLimit]);

  const { messages, loading, sendMessage } = useChat(userId, onQuotaExceeded, onRateLimited);

  const handleUpgraded = () => { refetch(); };

  useState(() => {
    ApiClient.getQuotaHistory(userId).then(setHistory).catch(() => {});
  });

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif', background: '#f9fafb' }}>
      {/* Panel lateral */}
      <div style={{ width: 280, background: '#fff', borderRight: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', padding: 20, gap: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Proxy IA</span>
            {quota && <PlanBadge plan={quota.plan} />}
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>Usuario: {userId}</div>
        </div>

        {quota && (
          <>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Cuota Mensual</div>
              <QuotaBar tokensUsed={quota.tokensUsed} tokensRemaining={quota.tokensRemaining} />
              <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
                Reinicia el {new Date(quota.resetDate).toLocaleDateString('es')}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>Límite de Solicitudes</div>
              <RateLimitCounter requestsThisMinute={quota.requestsThisMinute} requestsLimit={quota.requestsLimit} />
            </div>
          </>
        )}

        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Últimos 7 Días</div>
          <UsageChart history={history} />
        </div>

        {quota?.plan === 'FREE' && (
          <button onClick={() => setShowUpgrade(true)}
            style={{ marginTop: 'auto', padding: '10px', background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>
            Mejorar Plan
          </button>
        )}
      </div>

      {/* Área de chat */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e5e7eb', background: '#fff', fontWeight: 600 }}>
          Chat
        </div>
        <ChatWindow messages={messages} loading={loading} />
        <PromptInput onSend={sendMessage} loading={loading} isLimited={isLimited} countdown={countdown} />
      </div>

      {showUpgrade && (
        <UpgradeModal
          userId={userId}
          currentPlan={quota?.plan}
          onClose={() => setShowUpgrade(false)}
          onUpgraded={handleUpgraded}
        />
      )}
    </div>
  );
}

export default App;
