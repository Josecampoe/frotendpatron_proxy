import { PLAN_CONFIG } from '../../constants/planConfig';

const PlanBadge = ({ plan }) => {
  const cfg = PLAN_CONFIG[plan] || PLAN_CONFIG.FREE;
  return (
    <span style={{
      background: cfg.color + '22',
      color: cfg.color,
      border:`1px solid ${cfg.color}55`,
      padding:'3px 10px', borderRadius:99,
      fontSize:10, fontWeight:700, letterSpacing:0.8, textTransform:'uppercase',
    }}>
      {cfg.label}
    </span>
  );
};

export default PlanBadge;
