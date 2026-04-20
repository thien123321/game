import { LEVELS } from "../gameData";

function Stars({ value }) {
  return (
    <div className="modal-stars">
      {Array.from({ length: 3 }).map((_, index) => (
        <span
          key={index}
          className={`modal-star ${index < value ? "filled" : ""}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function ResultModal({
  open,
  levelIndex,
  summary,
  attemptsUsed,
  attemptsLeft,
  stars,
  isPass,
  isFinalFail,
  result,
  onRetry,
  onNext,
  onClose,
}) {
  if (!open || !result) return null;

  const level = LEVELS[levelIndex];
  const title = isPass
    ? "Màn đã hoàn thành"
    : isFinalFail
      ? "Thất bại ở màn này"
      : "Lượt thử chưa đủ";
  const actionLabel = isPass
    ? levelIndex === LEVELS.length - 1
      ? "Kết thúc chiến dịch"
      : "Sang màn tiếp theo"
    : isFinalFail
      ? "Chơi lại màn"
      : "Tiếp tục điều chỉnh";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`result-modal ${isPass ? "success" : "warning"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="result-modal-top">
          <div>
            <p className="eyebrow">Day Report</p>
            <h2>{title}</h2>
            <p className="screen-copy">{level.title}</p>
          </div>
          <div className={`result-pill ${isPass ? "success" : "danger"}`}>
            {isPass ? "PASS" : isFinalFail ? "FAIL" : "TRY AGAIN"}
          </div>
        </div>

        <Stars value={stars} />

        <div className="result-grid">
          <div className="result-card">
            <span>Ngày sản xuất</span>
            <strong>{attemptsUsed}</strong>
          </div>
          <div className="result-card">
            <span>Lượt còn lại</span>
            <strong>{attemptsLeft}</strong>
          </div>
          <div className="result-card">
            <span>Giá trị thặng dư</span>
            <strong>${result.surplusValue.toLocaleString()}</strong>
          </div>
          <div className="result-card">
            <span>Lợi nhuận CN</span>
            <strong>${result.industrialProfit.toLocaleString()}</strong>
          </div>
        </div>

        <div className="result-message">
          <h3>{summary.headline}</h3>
          <p>{summary.summary}</p>
          <p>{summary.explanation}</p>
        </div>

        <div className="result-diagnostics">
          <div>
            <strong>Đã đạt</strong>
            <ul>
              {isPass
                ? summary.passConditions.map((condition) => (
                    <li key={condition}>{condition}</li>
                  ))
                : summary.reasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
            </ul>
          </div>
          <div>
            <strong>Mẹo học tập</strong>
            <p>{level.completionExplanation}</p>
          </div>
        </div>

        <div className="result-actions">
          {!isPass && (
            <button className="ghost-button" onClick={onRetry}>
              Chơi lại màn
            </button>
          )}
          {isPass ? (
            <button className="primary-button" onClick={onNext}>
              {actionLabel}
            </button>
          ) : (
            <button className="primary-button" onClick={onClose}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
