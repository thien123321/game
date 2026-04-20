export default function LevelSelect({
  levels,
  progress,
  onSelectLevel,
  onBack,
}) {
  return (
    <div className="screen screen-select">
      <div className="screen-glow screen-glow-left" />
      <div className="screen-glow screen-glow-right" />

      <div className="select-shell glass-panel">
        <div className="select-header">
          <div>
            <p className="eyebrow">Campaign Mode</p>
            <h2>Chọn màn học</h2>
            <p className="screen-copy">
              5 cấp độ đi từ nguồn gốc giá trị thặng dư đến các hình thái biểu
              hiện trong kinh tế thị trường.
            </p>
          </div>
          <button className="ghost-button" onClick={onBack}>
            Quay lại menu
          </button>
        </div>

        <div className="campaign-legend">
          <span className="legend-chip success">Đã mở khóa</span>
          <span className="legend-chip warning">Khóa</span>
          <span className="legend-chip info">1 sao = qua</span>
          <span className="legend-chip info">3 sao = tối ưu</span>
        </div>

        <div className="level-grid">
          {levels.map((level, index) => {
            const unlocked = index <= progress.unlockedIndex;
            const stars = progress.bestStars[level.id] || 0;
            return (
              <button
                key={level.id}
                className={`level-card ${unlocked ? "unlocked" : "locked"}`}
                onClick={() => unlocked && onSelectLevel(index)}
                disabled={!unlocked}
              >
                <div className="level-card-top">
                  <div>
                    <p className="level-number">Màn {level.id}</p>
                    <h3>{level.title}</h3>
                  </div>
                  <div className={`level-lock ${unlocked ? "open" : "closed"}`}>
                    {unlocked ? "Mở" : "Khóa"}
                  </div>
                </div>

                <p className="level-topic">{level.theoryTopic}</p>
                <p className="level-mission">{level.mission}</p>

                <div className="level-meta">
                  <span>{level.maxAttempts} lượt thử</span>
                  <span>{level.conceptTag}</span>
                </div>

                <div className="level-stars">
                  {Array.from({ length: 3 }).map((_, starIndex) => (
                    <span
                      key={starIndex}
                      className={`star ${starIndex < stars ? "filled" : ""}`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <div className="level-conditions">
                  <strong>Điều kiện qua màn</strong>
                  <ul>
                    {level.passConditions.map((condition) => (
                      <li key={condition}>{condition}</li>
                    ))}
                  </ul>
                </div>

                {!unlocked && (
                  <div className="level-overlay">
                    Mở khóa bằng cách hoàn thành màn trước.
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
