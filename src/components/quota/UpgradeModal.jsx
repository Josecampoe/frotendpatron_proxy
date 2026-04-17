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
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(17,24,39,0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <div style={{
        background: 'var(--surface)', borderRadius: 16, padding: 32, width: 380,
        boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
        animation: 'fadeUp 0.2s ease',
      }}>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Mejorar Plan</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.5 }}>
            Tu cuota mensual está agotada. Mejora tu plan para continuar usando el proxy.
          </p>
        </div>

        {['PRO', 'ENTERPRISE'].map((plan) => {
          const cfg = PLAN_CONFIG[plan];
          const isSelected = selected === plan;
          return (
            <div key={plan} onClick={() => setSelected(plan)} style={{
              border: `2px solid ${isSelected ? cfg.color : 'var(--border)'}`,
              borderRadius: 'var(--radius-sm)', padding: '14px 16px', marginBottom: 10,
              cursor: 'pointer', transition: 'all 0.15s',
              background: isSelected ? cfg.color + '08' : 'transparent',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontWeight: 700, color: cfg.color, fontSize: 15 }}>{cfg.label}</span>
                {isSelected && <span style={{ fontSize: 16 }}>✓</span>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {cfg.monthlyTokens === Infinity ? 'Tokens ilimitados' : `${cfg.monthlyTokens.toLocaleString('es')} tokens/mes`}
                {' · '}
                {cfg.requestsPerMinute === Infinity ? 'Solicitudes ilimitadas' : `${cfg.requestsPerMinute} solicitudes/min`}
              </div>
            </div>
          );
        })}

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: '11px', border: '1.5px solid var(--border)',
            borderRadius: 'var(--radius-sm)', cursor: 'pointer', background: 'transparent',
            fontWeight: 600, fontSize: 14, color: 'var(--text-muted)',
          }}>
            Cancelar
          </button>
          <button onClick={handleUpgrade} disabled={loading} style={{
            flex: 2, padding: '11px',
            background: `linear-gradient(135deg, ${PLAN_CONFIG[selected].color} 0%, ${PLAN_CONFIG[selected].color}cc 100%)`,
            color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)',
            cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: 14,
            boxShadow: 'var(--shadow-md)',
          }}>
            {loading ? 'Actualizando...' : `Cambiar a ${PLAN_CONFIG[selected].label}`}
          </button>
        </div>
      </div>
      <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
};

export default UpgradeModal;
