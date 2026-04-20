import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function AnimatedValue({ value, prefix = "", suffix = "", decimals = 0 }) {
  const numericValue = Number.isFinite(Number(value)) ? Number(value) : 0;
  const formatted = numericValue.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function StatCard({
  label,
  value,
  icon,
  tone,
  prefix = "",
  suffix = "",
  decimals = 0,
}) {
  return (
    <div className={`stat-card ${tone}`}>
      <div className="stat-card-head">
        <span>{label}</span>
        <i>{icon}</i>
      </div>
      <strong className="stat-card-value">
        <AnimatedValue
          value={value}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
        />
      </strong>
    </div>
  );
}

function BreakdownTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="tooltip-panel">
      <strong>{item.payload.name}</strong>
      <span>${Number(item.value).toLocaleString()}</span>
    </div>
  );
}

export default function StatsPanel({
  level,
  results,
  history,
  attemptsLeft,
  stars,
}) {
  const breakdown = useMemo(
    () => [
      { name: "Tiền lương", value: results.wagesTotal, fill: "#4ade80" },
      { name: "Chi phí máy", value: results.machineCost, fill: "#38bdf8" },
      { name: "Lãi suất", value: results.interest, fill: "#f59e0b" },
      { name: "Địa tô", value: results.rentCost, fill: "#f97316" },
      {
        name: "Lợi nhuận CN",
        value: results.industrialProfit,
        fill: "#a855f7",
      },
    ],
    [results],
  );

  if (!results) {
    return null;
  }

  return (
    <div className="stats-shell">
      <div className="panel-heading compact">
        <p className="eyebrow">Live dashboard</p>
        <h2>Thống kê kinh tế</h2>
        <p className="panel-copy">{level.theoryTopic}</p>
      </div>

      <div className="live-badge-row">
        <span className="mini-chip success">{level.conceptTag}</span>
        <span className="mini-chip info">Attempts left {attemptsLeft}</span>
        <span className="mini-chip warning">{stars}★</span>
      </div>

      <div className="stat-grid">
        <StatCard
          label="Sản phẩm"
          value={results.unitsProduced}
          icon="📦"
          tone="cyan"
        />
        <StatCard
          label="Doanh thu"
          value={results.revenue}
          icon="💰"
          tone="success"
          prefix="$"
        />
        <StatCard
          label="Giá trị thặng dư"
          value={results.surplusValue}
          icon="⚡"
          tone={results.surplusValue >= 0 ? "highlight" : "danger"}
          prefix="$"
        />
        <StatCard
          label="Lợi nhuận công nghiệp"
          value={results.industrialProfit}
          icon="🏭"
          tone={results.industrialProfit >= 0 ? "highlight" : "danger"}
          prefix="$"
        />
        <StatCard
          label="Lãi suất"
          value={results.interest}
          icon="🏦"
          tone="warning"
          prefix="$"
          decimals={2}
        />
        <StatCard
          label="Địa tô"
          value={results.rentCost}
          icon="🌐"
          tone="orange"
          prefix="$"
        />
      </div>

      <div className="labor-card">
        <div className="labor-card-head">
          <h3>Necessary vs surplus labor</h3>
          <span>
            {results.necessaryLaborTime.toFixed(1)}h /{" "}
            {results.surplusLaborTime.toFixed(1)}h
          </span>
        </div>
        <div className="labor-bar">
          <span
            className="labor-bar-necessary"
            style={{ width: `${results.necessaryLaborShare}%` }}
          />
          <span
            className="labor-bar-surplus"
            style={{
              width: `${Math.max(0, 100 - results.necessaryLaborShare)}%`,
            }}
          />
        </div>
        <div className="labor-legend">
          <span>Necessary labor</span>
          <span>Surplus labor</span>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-card-head">
          <h3>Breakdown chart</h3>
          <span>Phân phối giá trị trong một ngày</span>
        </div>
        <ResponsiveContainer width="100%" height={210}>
          <BarChart
            data={breakdown}
            layout="vertical"
            margin={{ top: 8, right: 20, left: 6, bottom: 8 }}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="3 3"
            />
            <XAxis type="number" stroke="#7c8aa5" fontSize={11} />
            <YAxis
              dataKey="name"
              type="category"
              width={104}
              stroke="#7c8aa5"
              fontSize={11}
            />
            <Tooltip
              content={<BreakdownTooltip />}
              cursor={{ fill: "rgba(255,255,255,0.05)" }}
            />
            <Bar dataKey="value" radius={[0, 10, 10, 0]}>
              {breakdown.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="insight-card">
        <h3>Teacher note</h3>
        <p>
          {level.completionExplanation} Lượt thử còn lại và số sao sẽ giúp học
          sinh biết mức độ hiệu quả của phương án đã chọn.
        </p>
      </div>

      {history.length > 0 && (
        <div className="insight-card">
          <h3>Latest result</h3>
          <p>{history[history.length - 1].note}</p>
        </div>
      )}
    </div>
  );
}
