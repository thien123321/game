import { CONTROL_SECTIONS } from "../gameData";

function formatValue(item, value) {
  if (item.unit === "$") {
    return `$${Number(value).toLocaleString()}`;
  }

  if (Number.isInteger(Number(value))) {
    return `${Number(value).toLocaleString()}${item.unit ? ` ${item.unit}` : ""}`;
  }

  return `${Number(value).toFixed(1)}${item.unit ? ` ${item.unit}` : ""}`;
}

export default function ControlPanel({
  level,
  params,
  economy,
  attemptsUsed,
  attemptsLeft,
  isRunning,
  onChange,
  onRun,
  onHelp,
  onMenu,
}) {
  const allowed = new Set(level.allowedControls);
  const progress = Math.min(100, (attemptsUsed / level.maxAttempts) * 100);

  return (
    <div className="control-shell">
      <div className="panel-heading">
        <p className="eyebrow">Mission control</p>
        <h2>{level.title}</h2>
        <p className="panel-copy">{level.mission}</p>
      </div>

      <div className="mission-focus-card">
        <span className="focus-tag">{level.conceptTag}</span>
        <p>{level.objective}</p>
        <small>{level.lockedNotice}</small>
      </div>

      <div className="attempt-meter-card">
        <div className="attempt-meter-row">
          <strong>Lượt thử còn lại</strong>
          <span>
            {attemptsLeft}/{level.maxAttempts}
          </span>
        </div>
        <div className="attempt-meter-track">
          <span
            className="attempt-meter-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="attempt-meter-hint">Lượt đã dùng: {attemptsUsed}</div>
      </div>

      <div className="control-group-list">
        {CONTROL_SECTIONS.map((section) => (
          <section key={section.title} className="control-section">
            <div className="control-section-head">
              <h3>{section.title}</h3>
              <span>
                {section.items.filter((item) => allowed.has(item.key)).length}/
                {section.items.length} mở
              </span>
            </div>

            <div className="control-items">
              {section.items.map((item) => {
                const range = level.ranges[item.key] || item;
                const enabled = allowed.has(item.key);
                return (
                  <div
                    key={item.key}
                    className={`control-card ${enabled ? "enabled" : "locked"}`}
                  >
                    <div className="control-label-row">
                      <div>
                        <span className="control-label-title">
                          {item.label}
                        </span>
                        <p className="control-label-subtitle">
                          {enabled ? "Có thể điều chỉnh" : "Khóa trong màn này"}
                        </p>
                      </div>
                      <div className="control-value-badge">
                        {formatValue(item, params[item.key])}
                      </div>
                    </div>
                    <input
                      type="range"
                      min={range.min}
                      max={range.max}
                      step={range.step}
                      value={params[item.key]}
                      onChange={(event) =>
                        onChange(item.key, event.target.value)
                      }
                      disabled={!enabled || isRunning}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="mission-checklist">
        <h3>Điều kiện qua màn</h3>
        <ul>
          {level.passConditions.map((condition) => (
            <li key={condition}>{condition}</li>
          ))}
        </ul>
      </div>

      <div className="mission-radar">
        <div>
          <span>Surplus</span>
          <strong>${economy.surplusValue.toLocaleString()}</strong>
        </div>
        <div>
          <span>Profit</span>
          <strong>${economy.industrialProfit.toLocaleString()}</strong>
        </div>
        <div>
          <span>Output</span>
          <strong>{economy.unitsProduced.toLocaleString()}</strong>
        </div>
      </div>

      <div className="control-actions">
        <button
          className="primary-button"
          onClick={onRun}
          disabled={isRunning || attemptsLeft <= 0}
        >
          {isRunning ? "Đang chạy..." : "Chạy một ngày sản xuất"}
        </button>
        <div className="secondary-actions">
          <button className="ghost-button" onClick={onHelp}>
            Theory
          </button>
          <button className="ghost-button" onClick={onMenu}>
            Campaign map
          </button>
        </div>
      </div>
    </div>
  );
}
