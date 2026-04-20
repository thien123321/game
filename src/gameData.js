export const LEVEL_COUNT = 5;

export const BASE_PARAMS = {
  workers: 6,
  workHours: 8,
  wagePerWorker: 100,
  productivity: 3,
  machineInvestment: 0,
  loanAmount: 0,
  rentCost: 0,
  socialAvgProductivity: 3,
  pricePerUnit: 16,
};

export const CONTROL_SECTIONS = [
  {
    title: "Lực lượng lao động",
    items: [
      {
        key: "workers",
        label: "Số công nhân",
        min: 1,
        max: 20,
        step: 1,
        unit: "người",
      },
      {
        key: "workHours",
        label: "Giờ làm / ngày",
        min: 4,
        max: 16,
        step: 1,
        unit: "giờ",
      },
      {
        key: "wagePerWorker",
        label: "Lương / công nhân",
        min: 50,
        max: 500,
        step: 10,
        unit: "$",
      },
    ],
  },
  {
    title: "Công nghệ & sản xuất",
    items: [
      {
        key: "productivity",
        label: "Năng suất",
        min: 1,
        max: 10,
        step: 0.1,
        unit: "x",
      },
      {
        key: "machineInvestment",
        label: "Đầu tư máy móc",
        min: 0,
        max: 100,
        step: 5,
        unit: "$",
      },
      {
        key: "socialAvgProductivity",
        label: "Năng suất TB xã hội",
        min: 1,
        max: 10,
        step: 0.1,
        unit: "x",
      },
    ],
  },
  {
    title: "Thị trường & phân phối",
    items: [
      {
        key: "loanAmount",
        label: "Khoản vay",
        min: 0,
        max: 5000,
        step: 100,
        unit: "$",
      },
      {
        key: "rentCost",
        label: "Tiền thuê đất",
        min: 0,
        max: 1000,
        step: 25,
        unit: "$",
      },
      {
        key: "pricePerUnit",
        label: "Giá bán / đơn vị",
        min: 5,
        max: 40,
        step: 1,
        unit: "$",
      },
    ],
  },
];

export const LEVELS = [
  {
    id: 1,
    title: "Origin of Surplus Value",
    theoryTopic: "Giá trị thặng dư bắt đầu từ sản xuất",
    conceptTag: "Surplus Value",
    mission: "Tạo ra giá trị thặng dư dương bằng lao động sản xuất.",
    objective: "Hãy làm cho giá trị tạo ra lớn hơn tiền lương phải trả.",
    allowedControls: ["workers", "workHours", "wagePerWorker"],
    lockedNotice:
      "Năng suất công nghệ được giữ ở mức cơ sở để tập trung vào mối quan hệ giữa lao động và tiền lương.",
    passConditions: ["surplus_value > 0"],
    failConditions: ["surplus_value <= 0 sau các lượt thử cho phép"],
    completionExplanation:
      "Giá trị thặng dư xuất hiện khi người lao động tạo ra nhiều giá trị hơn số tiền lương họ nhận được.",
    maxAttempts: 4,
    targetSurplus: 300,
    baseParams: {
      ...BASE_PARAMS,
      workers: 5,
      wagePerWorker: 115,
      pricePerUnit: 16,
      productivity: 3,
      machineInvestment: 0,
      loanAmount: 0,
      rentCost: 0,
      socialAvgProductivity: 3,
    },
    ranges: {
      workers: { min: 1, max: 20, step: 1 },
      workHours: { min: 4, max: 16, step: 1 },
      wagePerWorker: { min: 50, max: 500, step: 10 },
    },
  },
  {
    id: 2,
    title: "Absolute Surplus Value",
    theoryTopic: "Kéo dài ngày lao động để tăng thặng dư",
    conceptTag: "Absolute Surplus",
    mission: "Gia tăng giá trị thặng dư chủ yếu bằng cách tăng giờ làm.",
    objective: "Giữ năng suất ở mức cơ sở và tăng giờ làm vượt chuẩn 8 giờ.",
    allowedControls: ["workHours", "wagePerWorker"],
    lockedNotice:
      "Năng suất được khóa ở mức cơ sở. Bài toán này chỉ kiểm tra việc kéo dài thời gian lao động.",
    passConditions: [
      "work_hours > 8",
      "productivity = baseline",
      "surplus_value reaches target",
    ],
    failConditions: [
      "không tăng giờ làm",
      "không đạt ngưỡng giá trị thặng dư trong số lượt thử giới hạn",
    ],
    completionExplanation:
      "Khi kéo dài ngày lao động mà không tăng lương tương ứng, nhà tư bản tạo ra giá trị thặng dư tuyệt đối.",
    maxAttempts: 4,
    targetSurplus: 1800,
    baseParams: {
      ...BASE_PARAMS,
      workers: 6,
      workHours: 8,
      wagePerWorker: 95,
      productivity: 3,
      machineInvestment: 0,
      loanAmount: 0,
      rentCost: 0,
      socialAvgProductivity: 3,
      pricePerUnit: 16,
    },
    ranges: {
      workHours: { min: 8, max: 16, step: 1 },
      wagePerWorker: { min: 60, max: 180, step: 5 },
    },
  },
  {
    id: 3,
    title: "Relative Surplus Value",
    theoryTopic: "Tăng năng suất trong cùng thời gian lao động",
    conceptTag: "Relative Surplus",
    mission:
      "Tăng giá trị thặng dư bằng công nghệ và năng suất, không tăng giờ làm.",
    objective:
      "Giữ giờ làm ở mức 8 giờ hoặc thấp hơn, nhưng làm cho năng suất vượt mức cơ sở.",
    allowedControls: ["productivity", "machineInvestment", "wagePerWorker"],
    lockedNotice:
      "Giờ làm được khóa ở 8 giờ để nhấn mạnh việc tăng năng suất chứ không kéo dài ngày lao động.",
    passConditions: [
      "work_hours <= 8",
      "productivity > baseline",
      "surplus_value reaches target",
    ],
    failConditions: [
      "giờ làm vượt mức cho phép",
      "năng suất chưa đủ để đạt ngưỡng",
    ],
    completionExplanation:
      "Tăng năng suất trong cùng khoảng thời gian lao động là cách tạo ra giá trị thặng dư tương đối.",
    maxAttempts: 4,
    targetSurplus: 2300,
    baseParams: {
      ...BASE_PARAMS,
      workers: 6,
      workHours: 8,
      wagePerWorker: 95,
      productivity: 3,
      machineInvestment: 15,
      loanAmount: 0,
      rentCost: 0,
      socialAvgProductivity: 3,
      pricePerUnit: 16,
    },
    ranges: {
      productivity: { min: 1, max: 10, step: 0.1 },
      machineInvestment: { min: 0, max: 100, step: 5 },
      wagePerWorker: { min: 60, max: 180, step: 5 },
      workHours: { min: 8, max: 8, step: 1 },
    },
  },
  {
    id: 4,
    title: "Extra Surplus Profit",
    theoryTopic: "Lợi nhuận siêu ngạch nhờ năng suất cao hơn xã hội",
    conceptTag: "Extra Profit",
    mission:
      "Tạo lợi thế sản xuất vượt mức trung bình xã hội để thu lợi nhuận siêu ngạch.",
    objective:
      "Đưa năng suất cao hơn mức xã hội và giữ lợi nhuận công nghiệp dương.",
    allowedControls: [
      "workers",
      "productivity",
      "machineInvestment",
      "socialAvgProductivity",
    ],
    lockedNotice:
      "Mức lương và giá bán được giữ cố định để người học tập trung vào chênh lệch năng suất giữa cá biệt và xã hội.",
    passConditions: [
      "productivity > social_average",
      "extra_profit > 0",
      "industrial_profit reaches target",
    ],
    failConditions: [
      "năng suất không vượt mức xã hội",
      "đầu tư máy móc quá lớn làm lợi nhuận bị bào mòn",
    ],
    completionExplanation:
      "Khi năng suất cá biệt cao hơn năng suất xã hội, doanh nghiệp có thể thu lợi nhuận siêu ngạch trước khi mức giá thị trường điều chỉnh.",
    maxAttempts: 4,
    targetSurplus: 2500,
    baseParams: {
      ...BASE_PARAMS,
      workers: 7,
      workHours: 8,
      wagePerWorker: 100,
      productivity: 4.2,
      machineInvestment: 20,
      loanAmount: 0,
      rentCost: 0,
      socialAvgProductivity: 3.8,
      pricePerUnit: 16,
    },
    ranges: {
      workers: { min: 4, max: 16, step: 1 },
      productivity: { min: 1, max: 10, step: 0.1 },
      machineInvestment: { min: 0, max: 100, step: 5 },
      socialAvgProductivity: { min: 1, max: 10, step: 0.1 },
    },
  },
  {
    id: 5,
    title: "Forms of Appearance in Market Economy",
    theoryTopic: "Thặng dư biểu hiện thành lợi nhuận, lợi tức và địa tô",
    conceptTag: "Market Forms",
    mission:
      "Vận hành nhà máy để giá trị thặng dư phân phối thành ba hình thái thị trường.",
    objective:
      "Đảm bảo có lợi nhuận công nghiệp, trả lãi ngân hàng và trả địa tô.",
    allowedControls: [
      "workers",
      "workHours",
      "wagePerWorker",
      "productivity",
      "loanAmount",
      "rentCost",
      "pricePerUnit",
    ],
    lockedNotice:
      "Đây là màn phân phối cuối cùng: lợi nhuận, lãi suất và địa tô đều phải xuất hiện rõ ràng.",
    passConditions: [
      "surplus_value > 0",
      "interest > 0",
      "rent_cost > 0",
      "industrial_profit > 0",
    ],
    failConditions: [
      "không vay ngân hàng nên không có lợi tức",
      "không thuê đất nên không có địa tô",
      "lợi nhuận công nghiệp âm",
    ],
    completionExplanation:
      "Trong kinh tế thị trường, giá trị thặng dư không hiện ra trực tiếp mà đi qua các hình thái biểu hiện như lợi nhuận, lợi tức và địa tô.",
    maxAttempts: 4,
    targetSurplus: 2800,
    baseParams: {
      ...BASE_PARAMS,
      workers: 8,
      workHours: 8,
      wagePerWorker: 110,
      productivity: 4,
      machineInvestment: 0,
      loanAmount: 1200,
      rentCost: 250,
      socialAvgProductivity: 3.5,
      pricePerUnit: 18,
    },
    ranges: {
      workers: { min: 3, max: 16, step: 1 },
      workHours: { min: 6, max: 16, step: 1 },
      wagePerWorker: { min: 60, max: 300, step: 5 },
      productivity: { min: 1, max: 10, step: 0.1 },
      loanAmount: { min: 0, max: 5000, step: 100 },
      rentCost: { min: 0, max: 1000, step: 25 },
      pricePerUnit: { min: 8, max: 40, step: 1 },
    },
  },
];

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function round(value, digits = 0) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function getLevelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function getInitialParams(level) {
  return { ...BASE_PARAMS, ...level.baseParams };
}

export function sanitizeParams(level, params) {
  const base = getInitialParams(level);
  const sanitized = { ...base };

  Object.entries(level.ranges).forEach(([key, range]) => {
    const rawValue = params[key];
    const numericValue = Number.isFinite(Number(rawValue))
      ? Number(rawValue)
      : base[key];
    sanitized[key] = round(
      clamp(numericValue, range.min, range.max),
      range.step < 1 ? 1 : 0,
    );
  });

  return sanitized;
}

export function calculateEconomy(params) {
  const workers = Math.max(0, Number(params.workers) || 0);
  const workHours = Math.max(0, Number(params.workHours) || 0);
  const wagePerWorker = Math.max(0, Number(params.wagePerWorker) || 0);
  const productivity = Math.max(0, Number(params.productivity) || 0);
  const machineInvestment = Math.max(0, Number(params.machineInvestment) || 0);
  const loanAmount = Math.max(0, Number(params.loanAmount) || 0);
  const rentCost = Math.max(0, Number(params.rentCost) || 0);
  const socialAvgProductivity = Math.max(
    0,
    Number(params.socialAvgProductivity) || 0,
  );
  const pricePerUnit = Math.max(0, Number(params.pricePerUnit) || 0);

  const totalLaborHours = workers * workHours;
  const machineBoost = 1 + machineInvestment / 180;
  const effectiveProductivity = productivity * machineBoost;
  const unitsProduced = round(workers * workHours * effectiveProductivity, 1);
  const revenue = round(unitsProduced * pricePerUnit, 2);
  const wagesTotal = round(workers * wagePerWorker, 2);
  const machineCost = round(productivity * 12 + machineInvestment * 0.65, 2);
  const interest = round(loanAmount * 0.05, 2);
  const surplusValue = round(revenue - wagesTotal - machineCost, 2);
  const industrialProfit = round(surplusValue - interest - rentCost, 2);
  const extraProfit = round(
    Math.max(
      0,
      (effectiveProductivity - socialAvgProductivity) * workers * 36 -
        machineInvestment * 0.22,
    ),
    2,
  );

  const necessaryLaborTime =
    totalLaborHours > 0
      ? round((wagesTotal / Math.max(revenue, 1)) * totalLaborHours, 1)
      : 0;

  const surplusLaborTime = round(
    Math.max(0, totalLaborHours - necessaryLaborTime),
    1,
  );

  return {
    workers,
    workHours,
    wagePerWorker,
    productivity,
    machineInvestment,
    loanAmount,
    rentCost,
    socialAvgProductivity,
    pricePerUnit,
    effectiveProductivity: round(effectiveProductivity, 2),
    totalLaborHours: round(totalLaborHours, 1),
    unitsProduced,
    revenue,
    wagesTotal,
    machineCost,
    interest,
    surplusValue,
    industrialProfit,
    extraProfit,
    necessaryLaborTime,
    surplusLaborTime,
    necessaryLaborShare:
      revenue > 0 ? round((wagesTotal / revenue) * 100, 1) : 0,
    surplusLaborShare:
      revenue > 0 ? round((surplusValue / revenue) * 100, 1) : 0,
    profitMargin:
      revenue > 0 ? round((industrialProfit / revenue) * 100, 1) : 0,
  };
}

export function evaluateLevel(level, params, economy, attemptsUsed) {
  const attemptLimitReached = attemptsUsed >= level.maxAttempts;
  const base = getInitialParams(level);
  let passed = false;
  let headline = "";
  let summary = "";
  let explanation = "";
  const reasons = [];

  if (level.id === 1) {
    passed = economy.surplusValue > 0;
    headline = passed
      ? "Giá trị thặng dư đã xuất hiện"
      : "Giá trị thặng dư chưa dương";
    summary = passed
      ? "Người lao động tạo ra nhiều giá trị hơn tiền lương nhận được."
      : "Tiền lương và chi phí hiện vẫn hấp thụ toàn bộ giá trị tạo ra.";
    explanation = passed
      ? "Sản xuất đã tạo ra giá trị vượt trên chi phí tiền lương, nên giá trị thặng dư xuất hiện."
      : "Hãy tăng số công nhân, kéo dài giờ làm hoặc hạ lương vừa đủ để tạo ra phần giá trị vượt lên trên chi phí.";
    if (!passed) reasons.push("surplus_value chưa lớn hơn 0");
  }

  if (level.id === 2) {
    const hoursExtended = economy.workHours > 8;
    const productivityBaseline =
      round(economy.productivity, 1) === round(base.productivity, 1);
    passed =
      hoursExtended &&
      productivityBaseline &&
      economy.surplusValue >= level.targetSurplus;
    headline = passed
      ? "Giá trị thặng dư tuyệt đối"
      : "Chưa tạo ra thặng dư tuyệt đối đủ mạnh";
    summary = passed
      ? "Bạn tăng ngày lao động vượt chuẩn 8 giờ trong khi năng suất vẫn giữ nguyên."
      : "Bài này đòi hỏi tăng giờ làm, không phải tăng công nghệ.";
    explanation = passed
      ? "Đây là giá trị thặng dư tuyệt đối: kéo dài thời gian lao động để phần lao động không được trả công tăng lên."
      : "Hãy tăng giờ làm vượt mốc 8 giờ, giữ năng suất nền và đẩy surplus_value lên trên ngưỡng mục tiêu.";
    if (!hoursExtended) reasons.push("Giờ làm chưa vượt 8");
    if (!productivityBaseline) reasons.push("Năng suất đã lệch khỏi mức cơ sở");
    if (economy.surplusValue < level.targetSurplus)
      reasons.push("Giá trị thặng dư chưa chạm ngưỡng mục tiêu");
  }

  if (level.id === 3) {
    const hoursLocked = economy.workHours <= 8;
    const productivityRaised = economy.productivity > base.productivity;
    passed =
      hoursLocked &&
      productivityRaised &&
      economy.surplusValue >= level.targetSurplus;
    headline = passed
      ? "Giá trị thặng dư tương đối"
      : "Chưa đạt thặng dư tương đối";
    summary = passed
      ? "Năng suất tăng lên trong cùng khoảng thời gian lao động, nên thặng dư tăng mà không cần kéo dài ngày làm."
      : "Giữ giờ làm ở 8 giờ hoặc thấp hơn và tăng năng suất bằng công nghệ.";
    explanation = passed
      ? "Đây là giá trị thặng dư tương đối: cùng một thời lượng lao động nhưng nhiều giá trị hơn được tạo ra nhờ năng suất cao hơn."
      : "Hãy giữ giờ làm trong giới hạn 8 giờ, tăng năng suất và đầu tư máy móc vừa đủ để vượt mốc thặng dư mục tiêu.";
    if (!hoursLocked) reasons.push("Giờ làm vượt giới hạn 8 giờ");
    if (!productivityRaised) reasons.push("Năng suất chưa vượt mức cơ sở");
    if (economy.surplusValue < level.targetSurplus)
      reasons.push("Giá trị thặng dư chưa đủ cao");
  }

  if (level.id === 4) {
    const aboveSocialAverage =
      economy.effectiveProductivity > economy.socialAvgProductivity;
    const extraProfitPositive = economy.extraProfit > 0;
    passed =
      aboveSocialAverage &&
      extraProfitPositive &&
      economy.industrialProfit >= level.targetSurplus;
    headline = passed
      ? "Lợi nhuận siêu ngạch đã hình thành"
      : "Chưa vượt được mức trung bình xã hội";
    summary = passed
      ? "Nhà máy của bạn sản xuất hiệu quả hơn mặt bằng xã hội nên có lợi thế lợi nhuận."
      : "Cần vượt năng suất xã hội mà không để chi phí máy móc ăn hết lợi nhuận.";
    explanation = passed
      ? "Do năng suất cá biệt cao hơn năng suất xã hội, doanh nghiệp có thể thu được lợi nhuận siêu ngạch trước khi thị trường điều chỉnh."
      : "Hãy tăng hiệu quả sản xuất vừa đủ, đồng thời tránh đầu tư máy móc quá tay khiến industrial_profit bị bào mòn.";
    if (!aboveSocialAverage) reasons.push("Năng suất chưa vượt mức xã hội");
    if (!extraProfitPositive) reasons.push("Extra profit chưa dương");
    if (economy.industrialProfit < level.targetSurplus)
      reasons.push("Lợi nhuận công nghiệp chưa đạt mục tiêu");
  }

  if (level.id === 5) {
    const hasSurplus = economy.surplusValue > 0;
    const hasInterest = economy.interest > 0;
    const hasRent = economy.rentCost > 0;
    const hasProfit = economy.industrialProfit > 0;
    passed = hasSurplus && hasInterest && hasRent && hasProfit;
    headline = passed
      ? "Các hình thái biểu hiện đã đầy đủ"
      : "Phân phối giá trị thặng dư chưa hoàn chỉnh";
    summary = passed
      ? "Giá trị thặng dư đã hiện ra thành lợi nhuận công nghiệp, lợi tức và địa tô."
      : "Bài này yêu cầu đủ cả ba hình thái: lợi nhuận, lãi và địa tô.";
    explanation = passed
      ? "Trong kinh tế thị trường, giá trị thặng dư không hiện ra trực tiếp mà đi qua các hình thái biểu hiện như lợi nhuận, lợi tức và địa tô."
      : "Hãy đảm bảo có khoản vay để xuất hiện interest, có địa tô để xuất hiện rent, và giữ industrial_profit dương.";
    if (!hasSurplus) reasons.push("surplus_value chưa dương");
    if (!hasInterest) reasons.push("Không có khoản vay nên interest = 0");
    if (!hasRent) reasons.push("Không có rent nên chưa thấy hình thái địa tô");
    if (!hasProfit) reasons.push("Lợi nhuận công nghiệp đang âm");
  }

  const failed = !passed && attemptLimitReached;

  return {
    passed,
    failed,
    headline,
    summary,
    explanation,
    reasons,
    conceptTag: level.conceptTag,
    theoryTopic: level.theoryTopic,
    completionExplanation: level.completionExplanation,
    passConditions: level.passConditions,
    failConditions: level.failConditions,
    targetSurplus: level.targetSurplus,
  };
}

export function calculateStars(level, attemptsUsed, economy, passed) {
  if (!passed) return 0;
  if (attemptsUsed === 1 && economy.surplusValue >= level.targetSurplus * 1.2) {
    return 3;
  }
  if (attemptsUsed <= 2) {
    return 2;
  }
  return 1;
}

export function createHistoryEntry({
  day,
  level,
  economy,
  evaluation,
  attemptsLeft,
}) {
  return {
    day,
    levelId: level.id,
    levelTitle: level.title,
    status: evaluation.passed
      ? "passed"
      : attemptsLeft > 0
        ? "retry"
        : "failed",
    revenue: economy.revenue,
    surplusValue: economy.surplusValue,
    industrialProfit: economy.industrialProfit,
    wagesTotal: economy.wagesTotal,
    machineCost: economy.machineCost,
    interest: economy.interest,
    rentCost: economy.rentCost,
    extraProfit: economy.extraProfit,
    note: evaluation.summary,
  };
}

export function loadCampaignProgress() {
  if (typeof window === "undefined") {
    return { unlockedIndex: 0, bestStars: {}, clearedLevels: [] };
  }

  try {
    const raw = window.localStorage.getItem("surplus-campaign-progress");
    if (!raw) {
      return { unlockedIndex: 0, bestStars: {}, clearedLevels: [] };
    }

    const parsed = JSON.parse(raw);
    return {
      unlockedIndex: Number.isFinite(parsed.unlockedIndex)
        ? parsed.unlockedIndex
        : 0,
      bestStars: parsed.bestStars || {},
      clearedLevels: Array.isArray(parsed.clearedLevels)
        ? parsed.clearedLevels
        : [],
    };
  } catch {
    return { unlockedIndex: 0, bestStars: {}, clearedLevels: [] };
  }
}

export function saveCampaignProgress(progress) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    "surplus-campaign-progress",
    JSON.stringify(progress),
  );
}
