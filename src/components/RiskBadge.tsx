type RiskLevel = "Low" | "Medium" | "High";

interface RiskBadgeProps {
  level: RiskLevel;
}

function RiskBadge({ level }: RiskBadgeProps) {
  return (
    <span className={`risk-badge ${level.toLowerCase()}`}>
      <span className="risk-dot" />
      {level} Risk
    </span>
  );
}

export default RiskBadge;