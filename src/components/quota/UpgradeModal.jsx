import { useState } from 'react';
import { PLAN_CONFIG } from '../../constants/planConfig';
import ApiClient from '../../api/ApiClient';

const UpgradeModal = ({ userId, onClose, onUpgraded }) => {
  const [selected, setSelected] = useState('PRO');
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      await ApiClient.upgradePlan(userId, selected);
      onUpgraded(selected);
      onClose();
    } catch {
      alert('Error al actualizar el plan. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 32, width: 360, boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 20 }}>Mejorar Plan</h2>
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>Tu cuota mensual está agotada. Mejora tu plan para continuar.</p>

        {['PRO', 'ENTERPRISE'].map((plan) => (
          <div key={plan} onClick={() => setSelected(plan)}
            style={{ border: `2px solid ${selected === plan ? PLAN_CONFIG[plan].color : '#e5e7eb'}`, borderRadius: 8, padding: '12px 16px', marginBottom: 10, cursor: 'pointer', transition: 'border 0.2s' }}>
            <div style={{ fontWeight: 700, color: PLAN_CONFIG[plan].color }}>{PLAN_CONFIG[plan].label}</div>
            <div style={{ fontSize: 12, color: '#6b7280' }}>
              {PLAN_CONFIG[plan].monthlyTokens === Infinity ? 'Tokens ilimitados' : `${PLAN_CONFIG[plan].monthlyTokens.toLocaleString()} tokens/mes`}
              {' · '}
              {PLAN_CONFIG[plan].requestsPerMinute === Infinity ? 'Solicitudes ilimitadas' : `${PLAN_CONFIG[plan].requestsPerMinute} solicitudes/min`}
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '10px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer', background: '#fff' }}>Cancelar</button>
          <button onClick={handleUpgrade} disabled={loading}
            style={{ flex: 1, padding: '10px', background: PLAN_CONFIG[selected].color, color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 700 }}>
            {loading ? 'Actualizando...' : `Cambiar a ${PLAN_CONFIG[selected].label}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
