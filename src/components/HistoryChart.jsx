import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="tooltip-panel wide">
      <strong>Day {label}</strong>
      {payload.map((item) => (
        <div key={item.dataKey} className="tooltip-row">
          <span className="tooltip-dot" style={{ background: item.color }} />
          <span>{item.name}</span>
          <strong>${Number(item.value).toLocaleString()}</strong>
        </div>
      ))}
    </div>
  );
}

export default function HistoryChart({ history, currentLevel }) {
  return (
    <div className="history-shell glass-panel">
      <div className="chart-header">
        <div>
          <p className="eyebrow">Timeline</p>
          <h2>History chart</h2>
          <p className="screen-copy">{currentLevel.title}</p>
        </div>
        <div className="timeline-meta">
          <span className="mini-chip info">{history.length} runs</span>
          <span className="mini-chip success">Live log</span>
        </div>
      </div>

      <div className="chart-area">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height={190}>
            <LineChart
              data={history}
              margin={{ top: 8, right: 18, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                stroke="rgba(255,255,255,0.08)"
                strokeDasharray="4 4"
              />
              <XAxis
                dataKey="day"
                stroke="#7c8aa5"
                fontSize={11}
                tickFormatter={(value) => `D${value}`}
              />
              <YAxis
                stroke="#7c8aa5"
                fontSize={11}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ color: "#c7d2fe", fontSize: "0.75rem" }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                name="Doanh thu"
                stroke="#4ade80"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="surplusValue"
                name="Giá trị thặng dư"
                stroke="#38bdf8"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="industrialProfit"
                name="Lợi nhuận CN"
                stroke="#a855f7"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="wagesTotal"
                name="Tiền lương"
                stroke="#f59e0b"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="empty-history">
            <strong>Chưa có dữ liệu lịch sử</strong>
            <p>Chạy sản xuất một ngày để mở biểu đồ và nhật ký.</p>
          </div>
        )}
      </div>

      <div className="history-log">
        {history.slice(-4).map((entry) => (
          <article
            key={`${entry.levelId}-${entry.day}`}
            className={`history-log-item ${entry.status}`}
          >
            <div className="history-log-top">
              <strong>Day {entry.day}</strong>
              <span>{entry.levelTitle}</span>
            </div>
            <p>{entry.note}</p>
            <div className="history-log-stats">
              <span>Surplus ${entry.surplusValue.toLocaleString()}</span>
              <span>Profit ${entry.industrialProfit.toLocaleString()}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
