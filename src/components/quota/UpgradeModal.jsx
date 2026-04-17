import { useState } from 'react';
import { PLAN_CONFIG } from '../../constants/planConfig';
import ApiClient from '../../api/ApiClient';

const UpgradeModal = ({ userId, currentPlan, onClose, onUpgraded }) => {
  const [selected, setSelected] = useState('PRO');
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      await ApiClient.upgradePlan(userId, selected);
      onUpgraded(selected);
      onClose();
    } catch {
      alert('Upgrade failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 32, width: 360, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Upgrade Plan</h2>
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>Your monthly quota is exhausted. Upgrade to continue.</p>

        {['PRO', 'ENTERPRISE'].map((plan) => (
          <div key={plan} onClick={() => setSelected(plan)}
            style={{ border: `2px solid ${selected === plan ? PLAN_CONFIG[plan].color : '#e5e7eb'}`, borderRadius: 8, padding: '12px 16px', marginBottom: 10, cursor: 'pointer', transition: 'border 0.2s' }}>
            <div style={{ fontWeight: 700, color: PLAN_CONFIG[plan].color }}>{PLAN_CONFIG[plan].label}</div>
            <div style={{ fontSize: 12, color: '#6b7280' }}>
              {PLAN_CONFIG[plan].monthlyTokens === Infinity ? 'Unlimited tokens' : `${PLAN_CONFIG[plan].monthlyTokens.toLocaleString()} tokens/month`}
              {' · '}{PLAN_CONFIG[plan].requestsPerMinute === Infinity ? 'Unlimited req/min' : `${PLAN_CONFIG[plan].requestsPerMinute} req/min`}
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '10px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', background: '#fff' }}>Cancel</button>
          <button onClick={handleUpgrade} disabled={loading}
            style={{ flex: 1, padding: '10px', background: PLAN_CONFIG[selected].color, color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>
            {loading ? 'Upgrading...' : `Upgrade to ${PLAN_CONFIG[selected].label}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
