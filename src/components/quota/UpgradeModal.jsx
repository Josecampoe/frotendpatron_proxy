import { useState } from 'react';
import { PLAN_CONFIG } from '../../constants/planConfig';
import ApiClient from '../../api/ApiClient';

const UpgradeModal = ({ userId, onClose, onUpgraded }) => {
  const [selected, setSelected] = useState('PRO');
  const [loading, setLoading]   = useState(false);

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
      position:'fixed', inset:0,
      background:'rgba(15,10,30,0.75)',
      backdropFilter:'blur(6px)',
      display:'flex', alignItems:'center', justifyContent:'center', zIndex:200,
      animation:'fadeIn 0.2s ease',
    }}>
      <div style={{
        background:'#fff', borderRadius:20, padding:32, width:400,
        boxShadow:'0 32px 80px rgba(0,0,0,0.25)',
        animation:'fadeUp 0.25s ease',
      }}>
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:28, marginBottom:10 }}>⚡</div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Mejorar Plan</h2>
          <p style={{ color:'var(--text-muted)', fontSize:14, lineHeight:1.6 }}>
            Tu cuota mensual está agotada. Elige un plan para continuar.
          </p>
        </div>

        {['PRO','ENTERPRISE'].map(plan => {
          const cfg = PLAN_CONFIG[plan];
          const sel = selected === plan;
          return (
            <div key={plan} onClick={() => setSelected(plan)} style={{
              border:`2px solid ${sel ? cfg.color : 'var(--border)'}`,
              borderRadius:12, padding:'14px 18px', marginBottom:10,
              cursor:'pointer', transition:'all 0.15s',
              background: sel ? cfg.color+'0a' : 'transparent',
              transform: sel ? 'scale(1.01)' : 'scale(1)',
            }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:4 }}>
                <span style={{ fontWeight:700, color:cfg.color, fontSize:15 }}>{cfg.label}</span>
                <div style={{
                  width:20, height:20, borderRadius:'50%',
                  border:`2px solid ${sel ? cfg.color : 'var(--border)'}`,
                  background: sel ? cfg.color : 'transparent',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'all 0.15s',
                }}>
                  {sel && <div style={{ width:8, height:8, borderRadius:'50%', background:'#fff' }}/>}
                </div>
              </div>
              <p style={{ fontSize:12, color:'var(--text-muted)' }}>
                {cfg.monthlyTokens===Infinity ? 'Tokens ilimitados' : `${cfg.monthlyTokens.toLocaleString('es')} tokens/mes`}
                {' · '}
                {cfg.requestsPerMinute===Infinity ? 'Solicitudes ilimitadas' : `${cfg.requestsPerMinute} solicitudes/min`}
              </p>
            </div>
          );
        })}

        <div style={{ display:'flex', gap:10, marginTop:24 }}>
          <button onClick={onClose} style={{
            flex:1, padding:'12px', border:'1.5px solid var(--border)',
            borderRadius:10, background:'transparent',
            fontWeight:600, fontSize:14, color:'var(--text-muted)',
            transition:'background 0.15s',
          }}>Cancelar</button>
          <button onClick={handleUpgrade} disabled={loading} style={{
            flex:2, padding:'12px',
            background:`linear-gradient(135deg,${PLAN_CONFIG[selected].color}dd,${PLAN_CONFIG[selected].color})`,
            color:'#fff', border:'none', borderRadius:10,
            fontWeight:700, fontSize:14,
            boxShadow:`0 4px 16px ${PLAN_CONFIG[selected].color}55`,
            transition:'all 0.2s',
            opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Actualizando...' : `Cambiar a ${PLAN_CONFIG[selected].label}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
