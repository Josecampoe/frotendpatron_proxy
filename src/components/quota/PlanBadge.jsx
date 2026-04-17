import { PLAN_CONFIG } from '../../constants/planConfig';

const PlanBadge = ({ plan }) => {
  const config = PLAN_CONFIG[plan] || PLAN_CONFIG.FREE;
  return (
    <span style={{
      background: config.color + '18',
      color: config.color,
      border: `1px solid ${config.color}40`,
      padding: '3px 10px',
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
    }}>
      {config.label}
    </span>
  );
};

export default PlanBadge;
