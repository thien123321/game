import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ControlPanel from "./components/ControlPanel";
import ExplanationPanel from "./components/ExplanationPanel";
import FactoryScene from "./components/FactoryScene";
import HistoryChart from "./components/HistoryChart";
import LevelSelect from "./components/LevelSelect";
import ResultModal from "./components/ResultModal";
import StatsPanel from "./components/StatsPanel";
import {
  LEVELS,
  calculateEconomy,
  calculateStars,
  createHistoryEntry,
  evaluateLevel,
  getInitialParams,
  loadCampaignProgress,
  sanitizeParams,
  saveCampaignProgress,
} from "./gameData";

function createProgressShell() {
  return loadCampaignProgress();
}

function App() {
  const [screen, setScreen] = useState("menu");
  const [progress, setProgress] = useState(createProgressShell);
  const [levelIndex, setLevelIndex] = useState(progress.unlockedIndex || 0);
  const [params, setParams] = useState(() => getInitialParams(LEVELS[0]));
  const [day, setDay] = useState(0);
  const [history, setHistory] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [resultModal, setResultModal] = useState(null);
  const timerRef = useRef(null);

  const currentLevel = LEVELS[levelIndex] || LEVELS[0];
  const liveEconomy = useMemo(() => calculateEconomy(params), [params]);
  const attemptsUsed = day;
  const attemptsLeft = Math.max(0, currentLevel.maxAttempts - attemptsUsed);
  const completedCount = progress.clearedLevels.length;
  const unlockedCount = Math.min(LEVELS.length, progress.unlockedIndex + 1);
  const currentStars = progress.bestStars[currentLevel.id] || 0;
  const campaignComplete = progress.clearedLevels.length === LEVELS.length;

  useEffect(() => {
    saveCampaignProgress(progress);
  }, [progress]);

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const startLevel = useCallback((index, nextScreen = "play") => {
    const nextLevel = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLevelIndex(nextLevel.id - 1);
    setParams(getInitialParams(nextLevel));
    setDay(0);
    setHistory([]);
    setIsRunning(false);
    setResultModal(null);
    setHelpOpen(false);
    setScreen(nextScreen);
  }, []);

  const goToMenu = useCallback(() => {
    setScreen("menu");
    setHelpOpen(false);
    setResultModal(null);
    setIsRunning(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetProgress = useCallback(() => {
    const cleared = { unlockedIndex: 0, bestStars: {}, clearedLevels: [] };
    setProgress(cleared);
    saveCampaignProgress(cleared);
    startLevel(0, "menu");
  }, [startLevel]);

  const updateParam = useCallback(
    (key, value) => {
      setParams((prev) => {
        const nextValue = Number(value);
        const next = {
          ...prev,
          [key]: Number.isFinite(nextValue) ? nextValue : prev[key],
        };
        return sanitizeParams(currentLevel, next);
      });
    },
    [currentLevel],
  );

  const handleRunProduction = useCallback(() => {
    if (isRunning || resultModal || screen !== "play") return;

    setIsRunning(true);
    timerRef.current = window.setTimeout(() => {
      const runDay = day + 1;
      const economy = calculateEconomy(params);
      const evaluation = evaluateLevel(currentLevel, params, economy, runDay);
      const stars = calculateStars(
        currentLevel,
        runDay,
        economy,
        evaluation.passed,
      );
      const nextAttemptsLeft = Math.max(0, currentLevel.maxAttempts - runDay);
      const isFinalFail = !evaluation.passed && nextAttemptsLeft === 0;

      setHistory((prev) => [
        ...prev,
        createHistoryEntry({
          day: runDay,
          level: currentLevel,
          economy,
          evaluation,
          attemptsLeft: nextAttemptsLeft,
        }),
      ]);

      setDay(runDay);
      setIsRunning(false);

      if (evaluation.passed) {
        setProgress((prev) => {
          const nextUnlocked = Math.max(
            prev.unlockedIndex,
            Math.min(LEVELS.length - 1, currentLevel.id),
          );
          const nextStars = Math.max(
            prev.bestStars[currentLevel.id] || 0,
            stars,
          );
          const clearedLevels = Array.from(
            new Set([...prev.clearedLevels, currentLevel.id]),
          );
          return {
            unlockedIndex: nextUnlocked,
            bestStars: {
              ...prev.bestStars,
              [currentLevel.id]: nextStars,
            },
            clearedLevels,
          };
        });
      }

      setResultModal({
        isPass: evaluation.passed,
        isFinalFail,
        attemptsUsed: runDay,
        attemptsLeft: nextAttemptsLeft,
        stars: evaluation.passed ? stars : 0,
        result: economy,
        summary: evaluation,
      });
    }, 1500);
  }, [currentLevel, day, isRunning, params, resultModal, screen]);

  const handleRetryLevel = useCallback(() => {
    startLevel(levelIndex, "play");
  }, [levelIndex, startLevel]);

  const handleNextLevel = useCallback(() => {
    const nextIndex = Math.min(levelIndex + 1, LEVELS.length - 1);
    if (levelIndex >= LEVELS.length - 1) {
      goToMenu();
      setScreen("select");
      return;
    }
    startLevel(nextIndex, "play");
  }, [goToMenu, levelIndex, startLevel]);

  const handleSelectLevel = useCallback(
    (index) => {
      startLevel(index, "play");
    },
    [startLevel],
  );

  const campaignProgress = useMemo(
    () =>
      LEVELS.map((level, index) => ({
        id: level.id,
        title: level.title,
        unlocked: index <= progress.unlockedIndex,
        completed: progress.clearedLevels.includes(level.id),
      })),
    [progress],
  );

  if (screen === "menu") {
    return (
      <div className="app-background app-landing">
        <div className="ambient ambient-a" />
        <div className="ambient ambient-b" />
        <div className="landing-shell glass-panel">
          <div className="landing-hero">
            <div>
              <p className="eyebrow">Surplus Value Campaign</p>
              <h1>The forms of appearance of surplus value</h1>
              <p className="screen-copy">
                Một mô phỏng 3D dạng game để học cách giá trị thặng dư được tạo
                ra trong sản xuất và xuất hiện dưới dạng lợi nhuận, lợi tức và
                địa tô.
              </p>
            </div>
            <div className="landing-badge-stack">
              <span className="hero-chip">5 levels</span>
              <span className="hero-chip">Classroom ready</span>
              <span className="hero-chip">3D factory</span>
            </div>
          </div>

          <div className="landing-grid">
            <section className="landing-card spotlight-card">
              <h2>Campaign goals</h2>
              <ul>
                <li>Hiểu giá trị thặng dư được tạo ra từ lao động</li>
                <li>Phân biệt absolute, relative và extra surplus profit</li>
                <li>
                  Thấy rõ các hình thái biểu hiện trong kinh tế thị trường
                </li>
              </ul>
            </section>

            <section className="landing-card status-card">
              <h2>Campaign status</h2>
              <div className="status-grid">
                <div>
                  <span>Unlocked</span>
                  <strong>
                    {unlockedCount}/{LEVELS.length}
                  </strong>
                </div>
                <div>
                  <span>Cleared</span>
                  <strong>{completedCount}</strong>
                </div>
                <div>
                  <span>Best star</span>
                  <strong>
                    {Math.max(0, ...Object.values(progress.bestStars)) || 0}
                  </strong>
                </div>
              </div>
            </section>

            <section className="landing-card roadmap-card">
              <h2>Campaign roadmap</h2>
              <div className="roadmap-list">
                {campaignProgress.map((step) => (
                  <div
                    key={step.id}
                    className={`roadmap-step ${step.completed ? "completed" : ""} ${step.unlocked ? "unlocked" : "locked"}`}
                  >
                    <span className="roadmap-dot">{step.id}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>
                        {step.completed
                          ? "Đã hoàn thành"
                          : step.unlocked
                            ? "Có thể chơi"
                            : "Đang khóa"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="landing-actions">
            <button
              className="primary-button large"
              onClick={() => startLevel(progress.unlockedIndex, "play")}
            >
              {campaignComplete ? "Chơi lại chiến dịch" : "Tiếp tục chiến dịch"}
            </button>
            <button
              className="ghost-button large"
              onClick={() => setScreen("select")}
            >
              Chọn màn
            </button>
            <button
              className="ghost-button large danger"
              onClick={resetProgress}
            >
              Reset tiến độ
            </button>
          </div>
        </div>

        <div className="landing-footer">
          <span>
            Biến kinh tế chính trị thành một bài học tương tác rõ ràng, có mục
            tiêu, có kết quả, có phản hồi.
          </span>
        </div>
      </div>
    );
  }

  if (screen === "select") {
    return (
      <LevelSelect
        levels={LEVELS}
        progress={progress}
        onSelectLevel={handleSelectLevel}
        onBack={goToMenu}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header glass-panel header-shell">
        <div className="brand-block">
          <div className="brand-mark">🏭</div>
          <div>
            <p className="eyebrow">Campaign Mode</p>
            <h1>Nhà máy giá trị thặng dư 3D</h1>
          </div>
        </div>

        <div className="header-center">
          <div className="header-level-chip">
            <span>Màn {currentLevel.id}</span>
            <strong>{currentLevel.title}</strong>
          </div>
          <div className="header-progress">
            {LEVELS.map((level) => (
              <span
                key={level.id}
                className={`progress-node ${level.id < currentLevel.id ? "done" : ""} ${level.id === currentLevel.id ? "active" : ""}`}
              >
                {level.id}
              </span>
            ))}
          </div>
        </div>

        <div className="header-actions">
          <button className="ghost-button" onClick={() => setHelpOpen(true)}>
            Help
          </button>
          <button className="ghost-button" onClick={() => setScreen("select")}>
            Menu
          </button>
          <button className="ghost-button danger" onClick={resetProgress}>
            Reset
          </button>
        </div>
      </header>

      <aside className="panel panel-left glass-panel">
        <ControlPanel
          level={currentLevel}
          params={params}
          economy={liveEconomy}
          attemptsUsed={attemptsUsed}
          attemptsLeft={attemptsLeft}
          isRunning={isRunning}
          onChange={updateParam}
          onRun={handleRunProduction}
          onHelp={() => setHelpOpen(true)}
          onMenu={() => setScreen("select")}
        />
      </aside>

      <main className="scene-stage glass-panel">
        <FactoryScene
          level={currentLevel}
          params={params}
          economy={liveEconomy}
          isRunning={isRunning}
        />

        <div className="scene-overlay">
          <div className="scene-status-card">
            <span>Production day</span>
            <strong>{day}</strong>
          </div>
          <div className="scene-status-card accent">
            <span>Mission</span>
            <strong>{currentLevel.conceptTag}</strong>
          </div>
        </div>
      </main>

      <aside className="panel panel-right glass-panel">
        <StatsPanel
          level={currentLevel}
          results={liveEconomy}
          history={history}
          attemptsLeft={attemptsLeft}
          stars={currentStars}
        />
      </aside>

      <section className="bottom-dock">
        <HistoryChart history={history} currentLevel={currentLevel} />
      </section>

      {helpOpen && (
        <ExplanationPanel
          level={currentLevel}
          results={liveEconomy}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {resultModal && (
        <ResultModal
          open={Boolean(resultModal)}
          levelIndex={levelIndex}
          summary={resultModal.summary}
          attemptsUsed={resultModal.attemptsUsed}
          attemptsLeft={resultModal.attemptsLeft}
          stars={resultModal.stars}
          isPass={resultModal.isPass}
          isFinalFail={resultModal.isFinalFail}
          result={resultModal.result}
          onRetry={handleRetryLevel}
          onNext={handleNextLevel}
          onClose={() => setResultModal(null)}
        />
      )}
    </div>
  );
}

export default App;
