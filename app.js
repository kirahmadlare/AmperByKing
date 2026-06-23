const sampleRows = [
  {
    task_id: "AMP-05-100",
    task_title: "24-month structural zonal inspection - lower fuselage bay",
    ata: "05",
    aircraft: "RP-C1001",
    mandatory: "yes",
    criticality: "high",
    due_hours: "4800",
    completed_hours: "4800",
    due_cycles: "3200",
    completed_cycles: "3200",
    due_date: "2026-04-15",
    completed_date: "2026-04-15",
    flights: "340",
    technical_delays: "2",
    departures: "340",
    technical_events: "4",
    engine_flight_hours: "0",
    engine_shutdowns: "0",
    flight_hours: "720",
    unscheduled_removals: "0",
    qpa: "1",
    oem_mtbur: "1800",
    task_performed: "1",
    tasks_with_findings: "1",
    findings: "2",
    significant_findings: "1",
    no_fault_found: "0",
    total_defects: "6",
    repeat_defects: "0",
    standard_mh: "6",
    actual_mh: "6.5",
    maintenance_manhours: "6.5",
    planned_downtime_hours: "5",
    actual_downtime_hours: "5.5",
    scheduled_maintenance_cost: "1350",
    unscheduled_maintenance_cost: "0",
    material_standard_cost: "150",
    material_actual_cost: "165",
    maintenance_errors: "0",
    reopened_work_orders: "0",
    post_check_defects: "0",
    aog_events: "0",
    cancellations: "0",
    in_service_failures: "0",
    escalated_task: "no",
    post_escalation_failures: "0",
    signature: "J Dela Cruz",
    cert_number: "AMT-10294",
    work_order: "WO-260415-001"
  },
  {
    task_id: "AMP-21-220",
    task_title: "Air conditioning pack filter condition inspection",
    ata: "21",
    aircraft: "RP-C1002",
    mandatory: "no",
    criticality: "medium",
    due_hours: "1500",
    completed_hours: "1502",
    due_cycles: "980",
    completed_cycles: "981",
    due_date: "2026-05-07",
    completed_date: "2026-05-07",
    flights: "380",
    technical_delays: "1",
    departures: "380",
    technical_events: "2",
    engine_flight_hours: "0",
    engine_shutdowns: "0",
    flight_hours: "810",
    unscheduled_removals: "0",
    qpa: "1",
    oem_mtbur: "1200",
    task_performed: "1",
    tasks_with_findings: "1",
    findings: "5",
    significant_findings: "1",
    no_fault_found: "0",
    total_defects: "7",
    repeat_defects: "0",
    standard_mh: "1.5",
    actual_mh: "1.4",
    maintenance_manhours: "1.4",
    planned_downtime_hours: "1",
    actual_downtime_hours: "1",
    scheduled_maintenance_cost: "420",
    unscheduled_maintenance_cost: "0",
    material_standard_cost: "85",
    material_actual_cost: "88",
    maintenance_errors: "0",
    reopened_work_orders: "0",
    post_check_defects: "0",
    aog_events: "0",
    cancellations: "0",
    in_service_failures: "0",
    escalated_task: "no",
    post_escalation_failures: "0",
    signature: "L Ramos",
    cert_number: "AMT-20971",
    work_order: "WO-260507-006"
  },
  {
    task_id: "AMP-32-450",
    task_title: "Main landing gear actuator operational test",
    ata: "32",
    aircraft: "RP-C1003",
    mandatory: "yes",
    criticality: "high",
    due_hours: "6000",
    completed_hours: "6075",
    due_cycles: "4200",
    completed_cycles: "4255",
    due_date: "2026-05-12",
    completed_date: "2026-05-18",
    flights: "305",
    technical_delays: "8",
    departures: "305",
    technical_events: "16",
    engine_flight_hours: "0",
    engine_shutdowns: "0",
    flight_hours: "690",
    unscheduled_removals: "2",
    qpa: "2",
    oem_mtbur: "1800",
    task_performed: "1",
    tasks_with_findings: "1",
    findings: "1",
    significant_findings: "1",
    no_fault_found: "2",
    total_defects: "14",
    repeat_defects: "3",
    standard_mh: "5",
    actual_mh: "9",
    maintenance_manhours: "9",
    planned_downtime_hours: "4",
    actual_downtime_hours: "14",
    scheduled_maintenance_cost: "1600",
    unscheduled_maintenance_cost: "1120",
    material_standard_cost: "350",
    material_actual_cost: "1120",
    maintenance_errors: "1",
    reopened_work_orders: "1",
    post_check_defects: "2",
    aog_events: "1",
    cancellations: "1",
    in_service_failures: "2",
    escalated_task: "yes",
    post_escalation_failures: "1",
    signature: "",
    cert_number: "",
    work_order: "WO-260518-007"
  }
];

const state = {
  rows: [],
  results: []
};

const fields = [
  "task_id",
  "task_title",
  "ata",
  "aircraft",
  "mandatory",
  "ad_sb",
  "criticality",
  "due_hours",
  "completed_hours",
  "due_cycles",
  "completed_cycles",
  "due_date",
  "completed_date",
  "flights",
  "technical_delays",
  "departures",
  "technical_events",
  "engine_flight_hours",
  "engine_shutdowns",
  "flight_hours",
  "unscheduled_removals",
  "qpa",
  "oem_mtbur",
  "task_performed",
  "tasks_with_findings",
  "findings",
  "significant_findings",
  "no_fault_found",
  "total_defects",
  "repeat_defects",
  "standard_mh",
  "actual_mh",
  "maintenance_manhours",
  "planned_downtime_hours",
  "actual_downtime_hours",
  "scheduled_maintenance_cost",
  "unscheduled_maintenance_cost",
  "material_standard_cost",
  "material_actual_cost",
  "maintenance_errors",
  "reopened_work_orders",
  "post_check_defects",
  "aog_events",
  "cancellations",
  "in_service_failures",
  "escalated_task",
  "post_escalation_failures",
  "signature",
  "cert_number",
  "work_order"
];

const el = {
  fileInput: document.querySelector("#fileInput"),
  dropZone: document.querySelector("#dropZone"),
  resultsBody: document.querySelector("#resultsBody"),
  searchInput: document.querySelector("#searchInput"),
  taskCount: document.querySelector("#taskCount"),
  effectiveCount: document.querySelector("#effectiveCount"),
  reviewCount: document.querySelector("#reviewCount"),
  averageScore: document.querySelector("#averageScore"),
  analyzerView: document.querySelector("#analyzerView"),
  guideView: document.querySelector("#guideView"),
  analyzerViewBtn: document.querySelector("#analyzerViewBtn"),
  guideViewBtn: document.querySelector("#guideViewBtn"),
  themeToggleBtn: document.querySelector("#themeToggleBtn"),
  loadSampleBtn: document.querySelector("#loadSampleBtn"),
  downloadTemplateBtn: document.querySelector("#downloadTemplateBtn"),
  exportBtn: document.querySelector("#exportBtn")
};

const controls = {
  reliabilityWeight: document.querySelector("#reliabilityWeight"),
  taskWeight: document.querySelector("#taskWeight"),
  costWeight: document.querySelector("#costWeight"),
  operationalWeight: document.querySelector("#operationalWeight"),
  effectiveThreshold: document.querySelector("#effectiveThreshold"),
  reviewThreshold: document.querySelector("#reviewThreshold"),
  tdrTarget: document.querySelector("#tdrTarget"),
  repeatDefectLimit: document.querySelector("#repeatDefectLimit"),
  nffLimit: document.querySelector("#nffLimit"),
  significantFindingTarget: document.querySelector("#significantFindingTarget"),
  slippageLimit: document.querySelector("#slippageLimit"),
  aogLimit: document.querySelector("#aogLimit")
};

function num(value, fallback = 0) {
  const parsed = Number(String(value ?? "").replace(/,/g, "").trim());
  return Number.isFinite(parsed) ? parsed : fallback;
}

function hasValue(row, field) {
  if (row?._availableFields instanceof Set) return row._availableFields.has(field);
  return row[field] !== undefined && row[field] !== null && String(row[field]).trim() !== "";
}

function hasAnyValue(row, fieldsToCheck) {
  return fieldsToCheck.some((field) => hasValue(row, field));
}

function yes(value) {
  return ["yes", "y", "true", "1", "ad", "sb", "mandatory"].includes(String(value ?? "").trim().toLowerCase());
}

function cleanKey(key) {
  return String(key).trim().toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "");
}

function parseDelimited(text, delimiter) {
  const rows = [];
  let current = "";
  let row = [];
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && quoted && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(current);
      current = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(current);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      current = "";
    } else {
      current += char;
    }
  }

  row.push(current);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  const headers = rows.shift()?.map(cleanKey) ?? [];
  return rows.map((values) =>
    headers.reduce((record, header, index) => {
      record[header] = values[index] ?? "";
      return record;
    }, {})
  );
}

function parseFileContent(fileName, text) {
  if (fileName.toLowerCase().endsWith(".json")) {
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : parsed.rows ?? parsed.tasks ?? [];
  }

  const delimiter = fileName.toLowerCase().endsWith(".tsv") ? "\t" : ",";
  return parseDelimited(text, delimiter);
}

function dateSlipDays(row) {
  if (!row.due_date || !row.completed_date) return 0;
  const due = new Date(row.due_date);
  const completed = new Date(row.completed_date);
  if (Number.isNaN(due.getTime()) || Number.isNaN(completed.getTime())) return 0;
  return Math.max(0, Math.round((completed - due) / 86400000));
}

function percentOver(actual, planned) {
  if (planned <= 0) return actual > 0 ? 100 : 0;
  return Math.max(0, ((actual - planned) / planned) * 100);
}

function percent(part, whole) {
  if (whole <= 0) return 0;
  return (part / whole) * 100;
}

function perRate(events, base, multiplier) {
  if (base <= 0) return 0;
  return (events / base) * multiplier;
}

function rowSlippage(row) {
  const hoursSlipPercent = percentOver(num(row.completed_hours), num(row.due_hours));
  const cycleSlipPercent = percentOver(num(row.completed_cycles), num(row.due_cycles));
  return Math.max(hoursSlipPercent, cycleSlipPercent, dateSlipDays(row));
}

function traceabilityPercent(row) {
  const traceItems = [row.signature, row.cert_number, row.work_order].filter((value) => String(value ?? "").trim()).length;
  return (traceItems / 3) * 100;
}

function aggregateRows(rows) {
  const numericFields = fields.filter(
    (field) => !["task_id", "task_title", "ata", "aircraft", "mandatory", "ad_sb", "criticality", "due_date", "completed_date", "escalated_task", "signature", "cert_number", "work_order"].includes(field)
  );
  const groups = new Map();

  rows.forEach((row, index) => {
    const key = String(row.task_id || `row-${index + 1}`).trim();
    if (!groups.has(key)) {
      groups.set(key, {
        ...row,
        task_id: key,
        aircraft_set: new Set(),
        execution_count: 0,
        _slippageMax: 0,
        _traceabilitySum: 0,
        _escalatedCount: 0,
        _oemMtburValues: [],
        _availableFields: new Set()
      });
      numericFields.forEach((field) => {
        groups.get(key)[field] = 0;
      });
    }

    const task = groups.get(key);
    task.execution_count += 1;
    Object.entries(row).forEach(([field, value]) => {
      if (value !== undefined && value !== null && String(value).trim() !== "") task._availableFields.add(field);
    });
    if (row.aircraft) task.aircraft_set.add(row.aircraft);
    task._slippageMax = Math.max(task._slippageMax, rowSlippage(row));
    task._traceabilitySum += traceabilityPercent(row);
    if (yes(row.escalated_task)) task._escalatedCount += 1;
    if (num(row.oem_mtbur) > 0) task._oemMtburValues.push(num(row.oem_mtbur));
    numericFields.forEach((field) => {
      task[field] += num(row[field]);
    });
    if (!num(row.task_performed)) task.task_performed += 1;
    if (!num(row.tasks_with_findings) && num(row.findings) > 0) task.tasks_with_findings += 1;
  });

  return [...groups.values()].map((task) => {
    const aircraft = [...task.aircraft_set];
    return {
      ...task,
      aircraft: aircraft.length > 3 ? `${aircraft.slice(0, 3).join(", ")} +${aircraft.length - 3}` : aircraft.join(", "),
      escalated_task: task._escalatedCount > 0 ? "yes" : "no",
      oem_mtbur: task._oemMtburValues.length
        ? task._oemMtburValues.reduce((sum, value) => sum + value, 0) / task._oemMtburValues.length
        : num(task.oem_mtbur),
      _traceabilityPercent: task._traceabilitySum / task.execution_count
    };
  });
}

function getSettings() {
  const weights = {
    reliability: num(controls.reliabilityWeight.value, 40),
    task: num(controls.taskWeight.value, 30),
    cost: num(controls.costWeight.value, 20),
    operational: num(controls.operationalWeight.value, 10)
  };
  const total = weights.reliability + weights.task + weights.cost + weights.operational || 100;
  return {
    weights: {
      reliability: weights.reliability / total,
      task: weights.task / total,
      cost: weights.cost / total,
      operational: weights.operational / total
    },
    effectiveThreshold: num(controls.effectiveThreshold.value, 80),
    reviewThreshold: num(controls.reviewThreshold.value, 65),
    tdrTarget: num(controls.tdrTarget.value, 99),
    repeatDefectLimit: num(controls.repeatDefectLimit.value, 5),
    nffLimit: num(controls.nffLimit.value, 30),
    significantFindingTarget: num(controls.significantFindingTarget.value, 20),
    slippageLimit: num(controls.slippageLimit.value, 5),
    aogLimit: num(controls.aogLimit.value, 1)
  };
}

function updateWeightOutputs() {
  document.querySelector("#reliabilityWeightOut").textContent = `${controls.reliabilityWeight.value}%`;
  document.querySelector("#taskWeightOut").textContent = `${controls.taskWeight.value}%`;
  document.querySelector("#costWeightOut").textContent = `${controls.costWeight.value}%`;
  document.querySelector("#operationalWeightOut").textContent = `${controls.operationalWeight.value}%`;
}

function scaleAbove(value, target, floor) {
  if (target <= 0 || value >= target) return 100;
  if (value <= floor) return 0;
  return ((value - floor) / (target - floor)) * 100;
}

function scaleBelow(value, target, ceiling) {
  if (value <= target) return 100;
  if (value >= ceiling) return 0;
  return 100 - ((value - target) / (ceiling - target)) * 100;
}

function scoreFindingRate(rate) {
  if (rate >= 5 && rate <= 15) return 100;
  if (rate >= 1 && rate < 5) return 78 + ((rate - 1) / 4) * 17;
  if (rate < 1) return 45 + rate * 25;
  return Math.max(35, 100 - (rate - 15) * 4);
}

function metric(name, value, available) {
  return available && Number.isFinite(value) ? { name, value: clamp(value) } : null;
}

function metricAverage(metrics) {
  const usable = metrics.filter(Boolean);
  if (!usable.length) return { score: null, used: 0, total: metrics.length };
  return {
    score: usable.reduce((sum, item) => sum + item.value, 0) / usable.length,
    used: usable.length,
    total: metrics.length
  };
}

function weightedAvailable(groups, settings) {
  const usable = groups.filter((group) => Number.isFinite(group.score));
  const totalWeight = usable.reduce((sum, group) => sum + settings.weights[group.key], 0);
  if (!usable.length || totalWeight <= 0) return 0;
  return usable.reduce((sum, group) => sum + group.score * (settings.weights[group.key] / totalWeight), 0);
}

function scoreRow(row, settings) {
  const slippage = num(row._slippageMax, rowSlippage(row));
  const traceability = num(row._traceabilityPercent, traceabilityPercent(row));
  const isMandatory = yes(row.mandatory) || yes(row.ad_sb);
  const taskPerformed = Math.max(1, num(row.task_performed, row.execution_count || 1));
  const findings = num(row.findings);
  const tasksWithFindings = num(row.tasks_with_findings, findings > 0 ? 1 : 0);
  const significantFindings = num(row.significant_findings);
  const nff = num(row.no_fault_found);
  const totalDefects = num(row.total_defects, findings + nff);
  const repeatDefects = num(row.repeat_defects);
  const removals = num(row.unscheduled_removals);
  const qpa = Math.max(1, num(row.qpa, 1));
  const flightHours = num(row.flight_hours);
  const oemMtbur = num(row.oem_mtbur, 1000);
  const hasTdr = hasValue(row, "flights") && hasValue(row, "technical_delays") && num(row.flights) > 0;
  const hasTir = hasValue(row, "departures") && hasValue(row, "technical_events") && num(row.departures) > 0;
  const hasIfsd = hasValue(row, "engine_flight_hours") && hasValue(row, "engine_shutdowns") && num(row.engine_flight_hours) > 0;
  const hasMtbur = hasValue(row, "flight_hours") && hasValue(row, "unscheduled_removals") && hasValue(row, "oem_mtbur") && flightHours > 0;
  const hasFindingRate = (hasValue(row, "task_performed") || row.execution_count > 0) && (hasValue(row, "tasks_with_findings") || hasValue(row, "findings"));
  const hasSignificantFindingRate = hasValue(row, "findings") && hasValue(row, "significant_findings") && findings > 0;
  const hasNffRate = hasValue(row, "no_fault_found") && (hasValue(row, "findings") || hasValue(row, "tasks_with_findings")) && findings + nff > 0;
  const hasRepeatDefectRate = hasValue(row, "total_defects") && hasValue(row, "repeat_defects") && totalDefects > 0;
  const hasMaintenanceErrorRate = hasValue(row, "maintenance_manhours") && hasAnyValue(row, ["maintenance_errors", "reopened_work_orders", "post_check_defects"]) && num(row.maintenance_manhours) > 0;
  const hasCostPerFlightHour = hasValue(row, "scheduled_maintenance_cost") && hasValue(row, "flight_hours") && flightHours > 0;
  const hasMhPerFlightHour = hasValue(row, "maintenance_manhours") && hasValue(row, "flight_hours") && flightHours > 0;
  const hasMhVariance = hasValue(row, "actual_mh") && hasValue(row, "standard_mh") && num(row.standard_mh) > 0;
  const hasScheduledCostShare = hasAnyValue(row, ["scheduled_maintenance_cost", "unscheduled_maintenance_cost"]);
  const hasAogEvents = hasValue(row, "aog_events");
  const hasAogHours = hasValue(row, "actual_downtime_hours") && hasValue(row, "planned_downtime_hours");
  const hasCancellations = hasValue(row, "cancellations");
  const hasEscalation = hasValue(row, "escalated_task") && yes(row.escalated_task);
  const hasSlippage = hasAnyValue(row, ["due_hours", "completed_hours", "due_cycles", "completed_cycles", "due_date", "completed_date"]);
  const hasTraceability = hasAnyValue(row, ["signature", "cert_number", "work_order"]);
  const tdr = hasTdr ? percent(num(row.flights) - num(row.technical_delays), num(row.flights)) : null;
  const tir = hasTir ? perRate(num(row.technical_events), num(row.departures), 100) : null;
  const ifsd = hasIfsd ? perRate(num(row.engine_shutdowns), num(row.engine_flight_hours), 1000) : null;
  const mtbur = hasMtbur ? (removals > 0 ? flightHours / (removals * qpa) : Math.max(flightHours, oemMtbur)) : null;
  const findingRate = hasFindingRate ? percent(tasksWithFindings, taskPerformed) : null;
  const significantFindingRate = hasSignificantFindingRate ? percent(significantFindings, findings) : null;
  const nffRate = hasNffRate ? percent(nff, findings + nff) : null;
  const repeatDefectRate = hasRepeatDefectRate ? percent(repeatDefects, totalDefects) : null;
  const maintenanceErrorRate = hasMaintenanceErrorRate ? perRate(num(row.maintenance_errors) + num(row.reopened_work_orders) + num(row.post_check_defects), num(row.maintenance_manhours), 1000) : null;
  const costPerFlightHour = hasCostPerFlightHour ? num(row.scheduled_maintenance_cost) / flightHours : null;
  const mhPerFlightHour = hasMhPerFlightHour ? num(row.maintenance_manhours) / flightHours : null;
  const totalCost = num(row.scheduled_maintenance_cost) + num(row.unscheduled_maintenance_cost);
  const scheduledCostShare = hasScheduledCostShare && totalCost > 0 ? percent(num(row.scheduled_maintenance_cost), totalCost) : null;
  const aogEvents = num(row.aog_events);
  const aogHours = hasAogHours ? Math.max(0, num(row.actual_downtime_hours) - num(row.planned_downtime_hours)) : null;
  const escalationSuccess = hasEscalation ? num(row.post_escalation_failures) === 0 && num(row.in_service_failures) === 0 && num(row.cancellations) === 0 : null;

  const reliabilityGroup = metricAverage([
    metric("TDR", scaleAbove(tdr, settings.tdrTarget, 95), hasTdr),
    metric("TIR", scaleBelow(tir, 1.5, 8), hasTir),
    metric("IFSD", scaleBelow(ifsd, 0.01, 0.08), hasIfsd),
    metric("MTBUR", scaleAbove(mtbur, oemMtbur, oemMtbur * 0.25), hasMtbur)
  ]);
  const taskGroup = metricAverage([
    metric("Finding rate", scoreFindingRate(findingRate), hasFindingRate),
    metric("Significant findings", scaleAbove(significantFindingRate, settings.significantFindingTarget, 0), hasSignificantFindingRate),
    metric("Repeat defects", scaleBelow(repeatDefectRate, settings.repeatDefectLimit, 25), hasRepeatDefectRate),
    metric("NFF", scaleBelow(nffRate, settings.nffLimit, 90), hasNffRate)
  ]);
  const costGroup = metricAverage([
    metric("Scheduled cost share", scaleAbove(scheduledCostShare, 75, 35), hasScheduledCostShare && totalCost > 0),
    metric("Cost/FH", scaleBelow(costPerFlightHour, 8, 25), hasCostPerFlightHour),
    metric("MH/FH", scaleBelow(mhPerFlightHour, 0.08, 0.25), hasMhPerFlightHour),
    metric("MH variance", scaleBelow(percentOver(num(row.actual_mh), num(row.standard_mh)), 20, 100), hasMhVariance)
  ]);
  const operationalGroup = metricAverage([
    metric("AOG events", scaleBelow(aogEvents, settings.aogLimit, 5), hasAogEvents),
    metric("AOG hours", scaleBelow(aogHours, 4, 24), hasAogHours),
    metric("Cancellations", scaleBelow(num(row.cancellations), 0, 3), hasCancellations),
    metric("Escalation success", escalationSuccess ? 100 : 35, hasEscalation)
  ]);
  const reliability = reliabilityGroup.score;
  const taskEffectiveness = taskGroup.score;
  const cost = costGroup.score;
  const operational = operationalGroup.score;

  let compliancePenalty = 0;
  if (hasSlippage && slippage > settings.slippageLimit) compliancePenalty += Math.min(12, (slippage - settings.slippageLimit) * 0.7);
  if (hasTraceability && traceability < 100) compliancePenalty += (100 - traceability) * (isMandatory ? 0.12 : 0.06);
  if (hasTraceability && isMandatory && traceability < 67) compliancePenalty += 8;

  const groups = [
    { key: "reliability", score: reliability, used: reliabilityGroup.used, total: reliabilityGroup.total },
    { key: "task", score: taskEffectiveness, used: taskGroup.used, total: taskGroup.total },
    { key: "cost", score: cost, used: costGroup.used, total: costGroup.total },
    { key: "operational", score: operational, used: operationalGroup.used, total: operationalGroup.total }
  ];
  const rawScore = weightedAvailable(groups, settings);
  const score = Math.round(clamp(rawScore - compliancePenalty));
  const availableMetrics = groups.reduce((sum, group) => sum + group.used, 0) + (hasSlippage ? 1 : 0) + (hasTraceability ? 1 : 0);
  const totalMetrics = groups.reduce((sum, group) => sum + group.total, 0) + 2;
  const dataCoverage = Math.round((availableMetrics / totalMetrics) * 100);

  const drivers = [];
  if (hasTdr && tdr < settings.tdrTarget) drivers.push(`TDR ${tdr.toFixed(2)}%`);
  if (hasTir && tir > 1.5) drivers.push(`TIR ${tir.toFixed(1)}/100 departures`);
  if (hasIfsd && ifsd > 0.01) drivers.push(`IFSD ${ifsd.toFixed(3)}/1000 EFH`);
  if (hasMtbur && mtbur < oemMtbur) drivers.push(`MTBUR ${Math.round(mtbur)} below OEM ${Math.round(oemMtbur)}`);
  if (hasFindingRate && findingRate < 1) drivers.push(`finding rate ${findingRate.toFixed(1)}% suggests over-maintenance`);
  if (hasFindingRate && findingRate > 15) drivers.push(`finding rate ${findingRate.toFixed(1)}% may mean interval too long`);
  if (hasSignificantFindingRate && significantFindingRate < settings.significantFindingTarget) drivers.push(`significant findings ${Math.round(significantFindingRate)}%`);
  if (hasRepeatDefectRate && repeatDefectRate > settings.repeatDefectLimit) drivers.push(`repeat defects ${Math.round(repeatDefectRate)}%`);
  if (hasNffRate && nffRate > settings.nffLimit) drivers.push(`NFF ${Math.round(nffRate)}%`);
  if (hasMaintenanceErrorRate && maintenanceErrorRate > 0) drivers.push(`maintenance-induced events ${maintenanceErrorRate.toFixed(1)}/1000 MH`);
  if (hasScheduledCostShare && scheduledCostShare < 75) drivers.push(`planned cost share ${Math.round(scheduledCostShare)}%`);
  if ((hasAogEvents && aogEvents > settings.aogLimit) || (hasAogHours && aogHours > 4)) drivers.push(`AOG impact ${hasAogEvents ? aogEvents : "n/a"} events, ${hasAogHours ? aogHours.toFixed(1) : "n/a"}h`);
  if (hasSlippage && slippage > settings.slippageLimit) drivers.push(`slippage ${slippage.toFixed(1)} over limit`);
  if (hasTraceability && traceability < 100) drivers.push(`traceability ${Math.round(traceability)}%`);
  if (dataCoverage < 60) drivers.push(`limited data coverage ${dataCoverage}%`);
  if (!drivers.length) drivers.push("within selected airline scorecard limits");

  return {
    ...row,
    score,
    reliability: formatScore(reliability),
    taskEffectiveness: formatScore(taskEffectiveness),
    cost: formatScore(cost),
    operational: formatScore(operational),
    dataCoverage,
    tdr: hasTdr ? tdr.toFixed(2) : "",
    tir: hasTir ? tir.toFixed(2) : "",
    ifsd: hasIfsd ? ifsd.toFixed(3) : "",
    mtbur: hasMtbur ? Math.round(mtbur) : "",
    findingRate: hasFindingRate ? findingRate.toFixed(1) : "",
    significantFindingRate: hasSignificantFindingRate ? significantFindingRate.toFixed(1) : "",
    repeatDefectRate: hasRepeatDefectRate ? repeatDefectRate.toFixed(1) : "",
    costPerFlightHour: hasCostPerFlightHour ? costPerFlightHour.toFixed(2) : "",
    mhPerFlightHour: hasMhPerFlightHour ? mhPerFlightHour.toFixed(3) : "",
    recommendation:
      dataCoverage < 35
        ? "Limited data - preliminary score"
        : recommend(score, reliability, taskEffectiveness, cost, operational, hasTraceability ? traceability : null, isMandatory, findingRate, repeatDefectRate, mtbur, oemMtbur),
    drivers: drivers.join("; ")
  };
}

function formatScore(value) {
  return Number.isFinite(value) ? Math.round(clamp(value)) : "n/a";
}

function average(values) {
  const usable = values.filter((value) => Number.isFinite(value));
  return usable.length ? usable.reduce((sum, value) => sum + value, 0) / usable.length : 0;
}

function clamp(value) {
  return Math.max(0, Math.min(100, value));
}

function recommend(score, reliability, taskEffectiveness, cost, operational, traceability, isMandatory, findingRate, repeatDefectRate, mtbur, oemMtbur) {
  if (isMandatory && Number.isFinite(traceability) && traceability < 67) return "Compliance action";
  if ((Number.isFinite(reliability) && reliability < 65) || (Number.isFinite(mtbur) && mtbur < oemMtbur * 0.7)) return "Escalate reliability review";
  if (Number.isFinite(findingRate) && findingRate < 1 && (!Number.isFinite(reliability) || reliability >= 80)) return "Candidate for interval escalation";
  if ((Number.isFinite(findingRate) && findingRate > 15) || (Number.isFinite(repeatDefectRate) && repeatDefectRate > 10)) return "Review interval or task content";
  if (Number.isFinite(cost) && cost < 65 && Number.isFinite(taskEffectiveness) && taskEffectiveness < 70) return "Optimize task cost";
  if (Number.isFinite(operational) && operational < 65) return "Reduce AOG impact";
  if (score >= getSettings().effectiveThreshold) return "Effective AMP task";
  if (score >= getSettings().reviewThreshold) return "Monitor next review";
  return "Investigate AMP effectiveness";
}

function analyze() {
  updateWeightOutputs();
  const settings = getSettings();
  state.results = aggregateRows(state.rows).map((row) => scoreRow(row, settings)).sort((a, b) => a.score - b.score);
  render();
}

function render() {
  const query = el.searchInput.value.trim().toLowerCase();
  const filtered = state.results.filter((row) =>
    [row.task_id, row.task_title, row.ata, row.aircraft, row.recommendation].join(" ").toLowerCase().includes(query)
  );

  el.resultsBody.innerHTML = "";
  if (!filtered.length) {
    el.resultsBody.innerHTML = `<tr><td class="empty-row" colspan="9">Load a sample or upload a file to begin measuring AMP task effectiveness.</td></tr>`;
  } else {
    const fragment = document.createDocumentFragment();
    filtered.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div class="task-title">${escapeHtml(row.task_id || "Unidentified task")}</div>
          <div>${escapeHtml(row.task_title || "No title supplied")}</div>
          <div class="task-meta">ATA ${escapeHtml(row.ata || "-")} | ${escapeHtml(row.aircraft || "fleet")} | ${row.execution_count || 1} execution${(row.execution_count || 1) === 1 ? "" : "s"}</div>
        </td>
        <td><span class="score-pill ${scoreClass(row.score)}">${row.score}</span></td>
        <td>${row.reliability}</td>
        <td>${row.taskEffectiveness}</td>
        <td>${row.cost}</td>
        <td>${row.operational}</td>
        <td>${row.dataCoverage}%</td>
        <td><span class="status-pill ${scoreClass(row.score, "status")}">${escapeHtml(row.recommendation)}</span></td>
        <td class="drivers">${escapeHtml(row.drivers)}</td>
      `;
      fragment.appendChild(tr);
    });
    el.resultsBody.appendChild(fragment);
  }

  const total = state.results.length;
  const averageScore = total ? Math.round(state.results.reduce((sum, row) => sum + row.score, 0) / total) : 0;
  const settings = getSettings();
  el.taskCount.textContent = total;
  el.effectiveCount.textContent = state.results.filter((row) => row.score >= settings.effectiveThreshold).length;
  el.reviewCount.textContent = state.results.filter((row) => row.score < settings.reviewThreshold).length;
  el.averageScore.textContent = averageScore;
}

function scoreClass(score, prefix = "score") {
  const settings = getSettings();
  if (score >= settings.effectiveThreshold) return `${prefix}-good`;
  if (score >= settings.reviewThreshold) return `${prefix}-watch`;
  return `${prefix}-bad`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function toCsv(rows) {
  return [
    fields.join(","),
    ...rows.map((row) =>
      fields
        .map((field) => {
          const value = String(row[field] ?? "");
          return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
        })
        .join(",")
    )
  ].join("\n");
}

function download(name, content, type = "text/csv") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

function showView(viewName) {
  const showGuide = viewName === "guide";
  el.guideView.hidden = !showGuide;
  el.analyzerView.hidden = showGuide;
  el.guideViewBtn.classList.toggle("active", showGuide);
  el.analyzerViewBtn.classList.toggle("active", !showGuide);
}

function applyTheme(theme) {
  const useDark = theme === "dark";
  document.body.classList.toggle("dark-theme", useDark);
  el.themeToggleBtn.textContent = useDark ? "Light mode" : "Dark mode";
  try {
    localStorage.setItem("amper-theme", useDark ? "dark" : "light");
  } catch {
    // Theme persistence is optional; private browser modes may block storage.
  }
}

function initTheme() {
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("amper-theme") || "light";
  } catch {
    savedTheme = "light";
  }
  applyTheme(savedTheme === "dark" ? "dark" : "light");
}

async function loadFile(file) {
  const text = await file.text();
  state.rows = parseFileContent(file.name, text).map((row) =>
    Object.entries(row).reduce((record, [key, value]) => {
      record[cleanKey(key)] = value;
      return record;
    }, {})
  );
  analyze();
}

el.fileInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) loadFile(file);
});

el.dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  el.dropZone.classList.add("dragging");
});

el.dropZone.addEventListener("dragleave", () => {
  el.dropZone.classList.remove("dragging");
});

el.dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  el.dropZone.classList.remove("dragging");
  const file = event.dataTransfer.files?.[0];
  if (file) loadFile(file);
});

Object.values(controls).forEach((control) => control.addEventListener("input", analyze));
el.searchInput.addEventListener("input", render);
el.analyzerViewBtn.addEventListener("click", () => showView("analyzer"));
el.guideViewBtn.addEventListener("click", () => showView("guide"));
el.themeToggleBtn.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
});
el.loadSampleBtn.addEventListener("click", () => {
  state.rows = sampleRows;
  analyze();
  showView("analyzer");
});
el.downloadTemplateBtn.addEventListener("click", () => download("amp-effectiveness-template.csv", toCsv(sampleRows)));
el.exportBtn.addEventListener("click", () => {
  const exportFields = [
    "score",
    "reliability",
    "taskEffectiveness",
    "cost",
    "operational",
    "dataCoverage",
    "recommendation",
    "drivers",
    "tdr",
    "tir",
    "ifsd",
    "mtbur",
    "findingRate",
    "significantFindingRate",
    "repeatDefectRate",
    "costPerFlightHour",
    "mhPerFlightHour",
    ...fields
  ];
  const content = [
    exportFields.join(","),
    ...state.results.map((row) =>
      exportFields
        .map((field) => {
          const value = String(row[field] ?? "");
          return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
        })
        .join(",")
    )
  ].join("\n");
  download("amp-effectiveness-results.csv", content);
});

initTheme();
analyze();
