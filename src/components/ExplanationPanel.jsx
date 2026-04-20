import { LEVELS } from "../gameData";

export default function ExplanationPanel({ level, results, onClose }) {
  const levelIndex = LEVELS.findIndex((item) => item.id === level.id);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="theory-modal glass-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="result-modal-top">
          <div>
            <p className="eyebrow">Theory brief</p>
            <h2>{level.theoryTopic}</h2>
            <p className="screen-copy">
              Màn {level.id} / {levelIndex + 1}
            </p>
          </div>
          <button className="ghost-button" onClick={onClose}>
            Đóng
          </button>
        </div>

        <div className="theory-grid">
          <section className="theory-card">
            <h3>{level.mission}</h3>
            <p>{level.objective}</p>
            <div className="theory-badge-row">
              <span className="mini-chip info">{level.conceptTag}</span>
              <span className="mini-chip success">
                {level.maxAttempts} attempts
              </span>
            </div>
          </section>

          <section className="theory-card">
            <h3>Key formulas</h3>
            <ul className="formula-list">
              <li>units = workers × work hours × productivity</li>
              <li>revenue = units × price per unit</li>
              <li>surplus value = revenue - wages - machine cost</li>
              <li>industrial profit = surplus value - interest - rent</li>
            </ul>
          </section>

          <section className="theory-card">
            <h3>Current reading</h3>
            <p>
              {results.surplusValue >= 0
                ? `Hệ thống đang tạo ra surplus value ${results.surplusValue.toLocaleString()} USD trong ngày mô phỏng này.`
                : "Nhà máy vẫn chưa tạo ra surplus value dương."}
            </p>
            <p>
              Necessary labor: {results.necessaryLaborTime.toFixed(1)}h, surplus
              labor: {results.surplusLaborTime.toFixed(1)}h.
            </p>
          </section>

          <section className="theory-card wide">
            <h3>Student-friendly explanation</h3>
            <p>{level.completionExplanation}</p>
            <p>{level.lockedNotice}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
