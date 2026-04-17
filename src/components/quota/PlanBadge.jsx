import { PLAN_CONFIG } from '../../constants/planConfig';

const PlanBadge = ({ plan }) => {
  const config = PLAN_CONFIG[plan] || PLAN_CONFIG.FREE;
  return (
    <span style={{
      backgroundColor: config.color,
      color: '#fff',
      padding: '2px 10px',
      borderRadius: 12,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
    }}>
      {config.label}
    </span>
  );
};

export default PlanBadge;
