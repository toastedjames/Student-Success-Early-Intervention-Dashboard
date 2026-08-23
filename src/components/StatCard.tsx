import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}

function StatCard({
  title,
  value,
  change,
  icon,
  variant = "default",
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${variant}`}>
        {icon}
      </div>

      <div className="stat-content">
        <span className="stat-title">{title}</span>

        <div className="stat-value-row">
          <h2>{value}</h2>

          {change && (
            <span className={`stat-change ${variant}`}>
              {change}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default StatCard;