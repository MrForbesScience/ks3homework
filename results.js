const TEACHER_PASSWORD = "Act1vate!";
const accessKey = "ks3ScienceTeacherAccess";
const yearLabels = {
  year7: "Year 7",
  year8: "Year 8",
  year9: "Year 9"
};
const classOptionsByYear = {
  year7: ["GU/DB", "DB/RF", "WF"],
  year8: ["WF", "GU/DB", "RF/AS"],
  year9: ["BM/DB", "WF", "RF/MSL", "GU/RF"]
};
const resultWeeks = [
  { key: "autumn1-week1", label: "A1 W1" },
  { key: "autumn1-week2", label: "A1 W2" },
  { key: "autumn1-week3", label: "A1 W3" },
  { key: "autumn1-week4", label: "A1 W4" },
  { key: "autumn1-week5", label: "A1 W5" },
  { key: "autumn1-week6", label: "A1 W6" },
  { key: "autumn1-week7", label: "A1 W7" },
  { key: "autumn1-week8", label: "A1 W8" },
  { key: "autumn2-week1", label: "A2 W1" },
  { key: "autumn2-week2", label: "A2 W2" },
  { key: "autumn2-week3", label: "A2 W3" },
  { key: "autumn2-week4", label: "A2 W4" },
  { key: "autumn2-week5", label: "A2 W5" },
  { key: "autumn2-week6", label: "A2 W6" },
  { key: "autumn2-week7", label: "A2 W7" },
  { key: "spring1-week1", label: "S1 W1" },
  { key: "spring1-week2", label: "S1 W2" },
  { key: "spring1-week3", label: "S1 W3" },
  { key: "spring1-week4", label: "S1 W4" },
  { key: "spring1-week5", label: "S1 W5" },
  { key: "spring1-week6", label: "S1 W6" },
  { key: "spring2-week1", label: "S2 W1" },
  { key: "spring2-week2", label: "S2 W2" },
  { key: "spring2-week3", label: "S2 W3" },
  { key: "spring2-week4", label: "S2 W4" },
  { key: "spring2-week5", label: "S2 W5" },
  { key: "summer1-week1", label: "Su1 W1" },
  { key: "summer1-week2", label: "Su1 W2" },
  { key: "summer1-week3", label: "Su1 W3" },
  { key: "summer1-week4", label: "Su1 W4" },
  { key: "summer1-week5", label: "Su1 W5" },
  { key: "summer1-week6", label: "Su1 W6" },
  { key: "summer1-week7", label: "Su1 W7" },
  { key: "summer2-week1", label: "Su2 W1" },
  { key: "summer2-week2", label: "Su2 W2" },
  { key: "summer2-week3", label: "Su2 W3" },
  { key: "summer2-week4", label: "Su2 W4" },
  { key: "summer2-week5", label: "Su2 W5" }
];

const app = document.querySelector("[data-results-app]");
const denied = document.querySelector("[data-access-denied]");
const yearFilter = document.querySelector("[data-year-filter]");
const classFilter = document.querySelector("[data-class-filter]");
const tableHead = document.querySelector("[data-results-head]");
const tableBody = document.querySelector("[data-results-body]");
const emptyResults = document.querySelector("[data-empty-results]");
const summaryGrid = document.querySelector("[data-summary-grid]");
const remoteStatus = document.querySelector("[data-remote-status]");
const removeOneSelect = document.querySelector("[data-remove-one-student]");
const deleteMessage = document.querySelector("[data-delete-message]");
let remoteRecords = null;
let remoteError = "";
let currentRows = [];

function weeklyStorageKey(year, weekKey) {
  return `ks3ScienceHomeworkWeekly:${year}:${weekKey}`;
}

function overallStorageKey(year) {
  return `ks3ScienceHomeworkLeaderboard:${year}`;
}

function readOverallScores(year) {
  try {
    return JSON.parse(localStorage.getItem(overallStorageKey(year))) || {};
  } catch (error) {
    return {};
  }
}

function readScores(year, weekKey) {
  try {
    return JSON.parse(localStorage.getItem(weeklyStorageKey(year, weekKey))) || {};
  } catch (error) {
    return {};
  }
}

function writeOverallScores(year, scores) {
  localStorage.setItem(overallStorageKey(year), JSON.stringify(scores));
}

function writeScores(year, weekKey, scores) {
  localStorage.setItem(weeklyStorageKey(year, weekKey), JSON.stringify(scores));
}

function parseStudentKey(key) {
  const match = key.match(/^(.*) \(Class (.+)\)$/);
  if (!match) {
    return { name: key, className: "" };
  }
  return { name: match[1], className: match[2] };
}

function populateClassFilter() {
  const year = yearFilter.value;
  const options = classOptionsByYear[year] || [];
  classFilter.innerHTML = `<option value="all">All classes</option>${options.map((className) => `<option value="${className}">${className}</option>`).join("")}`;
}

function scoreClass(score) {
  if (score === "" || score === null || score === undefined) return "";
  if (score <= 4) return "score-red";
  if (score <= 7) return "score-amber";
  return "score-green";
}

function scoreBand(score) {
  if (score === "" || score === null || score === undefined) return "";
  if (score <= 4) return "red";
  if (score <= 7) return "amber";
  return "green";
}

function percent(count, total) {
  if (total === 0) return "0%";
  return `${Math.round((count / total) * 100)}%`;
}

function studentKey(row) {
  return `${row.name} (Class ${row.className})`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function loadRemoteRecords() {
  if (!window.RemoteResults || !window.RemoteResults.enabled()) {
    remoteRecords = null;
    remoteError = "";
    if (remoteStatus) {
      remoteStatus.textContent = "Google Sheets results are not configured yet. Showing scores stored on this browser only.";
    }
    return;
  }

  if (remoteStatus) {
    remoteStatus.textContent = "Google Sheets is configured. Loading shared quiz results.";
  }

  try {
    remoteRecords = await window.RemoteResults.fetchRecords();
    remoteError = "";
    if (remoteStatus) {
      remoteStatus.textContent = Array.isArray(remoteRecords)
        ? "Showing shared online results from Google Sheets."
        : "Google Sheets is configured. New scores are being sent to the shared sheet.";
    }
  } catch (error) {
    remoteRecords = null;
    remoteError = error.message || "Could not load remote results.";
    if (remoteStatus) {
      remoteStatus.textContent = `${remoteError} Showing scores stored on this browser only.`;
    }
  }
}

function buildRowsFromRemote(year) {
  const students = new Map();

  (remoteRecords || [])
    .filter((record) => record.year === year)
    .forEach((record) => {
      const studentName = record.studentName || parseStudentKey(record.studentKey || "").name;
      const className = record.className || parseStudentKey(record.studentKey || "").className;
      const id = `${className}|${studentName}`;
      const weekIndex = resultWeeks.findIndex((week) => week.key === record.weekKey);
      const score = Number(record.score) || 0;

      if (!students.has(id)) {
        students.set(id, {
          id,
          name: studentName,
          className,
          total: 0,
          weeks: Array(resultWeeks.length).fill("")
        });
      }

      const row = students.get(id);
      row.total += score;
      if (weekIndex >= 0) {
        const current = row.weeks[weekIndex];
        row.weeks[weekIndex] = current === "" ? score : Math.max(Number(current), score);
      }
    });

  return Array.from(students.values()).sort((a, b) => {
    const classSort = a.className.localeCompare(b.className);
    return classSort || a.name.localeCompare(b.name);
  });
}

function buildRows(year) {
  if (Array.isArray(remoteRecords)) {
    return buildRowsFromRemote(year);
  }

  const students = new Map();
  const overallScores = readOverallScores(year);

  Object.entries(overallScores).forEach(([studentKey, total]) => {
    const student = parseStudentKey(studentKey);
    const id = `${student.className}|${student.name}`;
    students.set(id, {
      id,
      name: student.name,
      className: student.className,
      total,
      weeks: Array(resultWeeks.length).fill("")
    });
  });

  resultWeeks.forEach((week, index) => {
    const scores = readScores(year, week.key);
    Object.entries(scores).forEach(([studentKey, score]) => {
      const student = parseStudentKey(studentKey);
      const id = `${student.className}|${student.name}`;
      if (!students.has(id)) {
        students.set(id, {
          id,
          name: student.name,
          className: student.className,
          total: overallScores[studentKey] || "",
          weeks: Array(resultWeeks.length).fill("")
        });
      }
      students.get(id).weeks[index] = score;
    });
  });

  return Array.from(students.values()).sort((a, b) => {
    const classSort = a.className.localeCompare(b.className);
    return classSort || a.name.localeCompare(b.name);
  });
}

function renderTable() {
  const year = yearFilter.value;
  const selectedClass = classFilter.value;
  const rows = buildRows(year).filter((row) => selectedClass === "all" || row.className === selectedClass);
  currentRows = rows;

  tableHead.innerHTML = `
    <tr>
      <th>Select</th>
      <th>Student Name</th>
      <th>Class</th>
      <th>Overall</th>
      ${resultWeeks.map((week) => `<th>${week.label}</th>`).join("")}
    </tr>
  `;

  tableBody.innerHTML = "";
  emptyResults.hidden = rows.length > 0;

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    const selectCell = document.createElement("td");
    const name = document.createElement("td");
    const className = document.createElement("td");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.value = row.id;
    checkbox.setAttribute("data-student-check", "");
    checkbox.setAttribute("aria-label", `Select ${row.name}`);
    selectCell.append(checkbox);

    name.textContent = row.name;
    className.textContent = row.className || "-";
    tr.append(selectCell, name, className);

    const total = document.createElement("td");
    total.textContent = row.total === "" ? "-" : row.total;
    total.className = row.total === "" ? "" : "overall-score";
    tr.append(total);

    row.weeks.forEach((score) => {
      const td = document.createElement("td");
      td.textContent = score === "" ? "-" : score;
      td.className = scoreClass(score);
      tr.append(td);
    });

    tableBody.append(tr);
  });

  renderDeleteControls(rows);
  renderSummary(rows);
}

function renderDeleteControls(rows) {
  if (!removeOneSelect) return;

  removeOneSelect.innerHTML = `<option value="">Choose student</option>${rows.map((row) => {
    const label = `${row.name} (${row.className || "No class"})`;
    return `<option value="${escapeHtml(row.id)}">${escapeHtml(label)}</option>`;
  }).join("")}`;
}

function renderSummary(rows) {
  summaryGrid.innerHTML = "";

  resultWeeks.forEach((week, index) => {
    const counts = { red: 0, amber: 0, green: 0 };
    let total = 0;

    rows.forEach((row) => {
      const band = scoreBand(row.weeks[index]);
      if (!band) return;
      counts[band] += 1;
      total += 1;
    });

    const card = document.createElement("section");
    card.className = "summary-card";
    card.innerHTML = `
      <h4>${week.label}</h4>
      <p>${total} completed</p>
      <div class="summary-bars">
        <span class="score-red">Red ${percent(counts.red, total)}</span>
        <span class="score-amber">Amber ${percent(counts.amber, total)}</span>
        <span class="score-green">Green ${percent(counts.green, total)}</span>
      </div>
    `;
    summaryGrid.append(card);
  });
}

function selectedRows() {
  const checkedIds = Array.from(document.querySelectorAll("[data-student-check]:checked")).map((input) => input.value);
  return currentRows.filter((row) => checkedIds.includes(row.id));
}

function removeLocalStudents(year, rows) {
  const keys = new Set(rows.map(studentKey));
  const overallScores = readOverallScores(year);

  Array.from(keys).forEach((key) => {
    delete overallScores[key];
  });
  writeOverallScores(year, overallScores);

  resultWeeks.forEach((week) => {
    const scores = readScores(year, week.key);
    Array.from(keys).forEach((key) => {
      delete scores[key];
    });
    writeScores(year, week.key, scores);
  });
}

async function removeRemoteStudents(year, rows) {
  if (!window.RemoteResults || !window.RemoteResults.enabled() || !window.RemoteResults.deleteStudents) return;
  await window.RemoteResults.deleteStudents({
    year,
    students: rows.map((row) => ({
      studentName: row.name,
      className: row.className
    }))
  });
  await loadRemoteRecords();
}

async function removeRemoteFiltered(year, className) {
  if (!window.RemoteResults || !window.RemoteResults.enabled() || !window.RemoteResults.deleteFiltered) return;
  await window.RemoteResults.deleteFiltered({
    year,
    className
  });
  await loadRemoteRecords();
}

async function removeRows(rows, label) {
  const year = yearFilter.value;
  if (!rows.length) {
    deleteMessage.textContent = "Choose at least one student to remove.";
    return;
  }

  const confirmed = window.confirm(`Remove ${label}? This deletes all quiz results for the selected student(s).`);
  if (!confirmed) return;

  deleteMessage.textContent = "Removing results...";
  try {
    removeLocalStudents(year, rows);
    await removeRemoteStudents(year, rows);
    deleteMessage.textContent = `${label} removed.`;
    renderTable();
  } catch (error) {
    deleteMessage.textContent = "Could not remove shared Google Sheets results. Local browser results were removed.";
    renderTable();
  }
}

async function removeVisibleRows() {
  const year = yearFilter.value;
  const selectedClass = classFilter.value;
  const rows = currentRows;

  if (!rows.length) {
    deleteMessage.textContent = "There are no shown students to remove.";
    return;
  }

  const label = `all ${rows.length} shown student${rows.length === 1 ? "" : "s"}`;
  const confirmed = window.confirm(`Remove ${label}? This uses the current year/class filters and deletes all matching quiz results.`);
  if (!confirmed) return;

  deleteMessage.textContent = "Removing shown results...";
  try {
    removeLocalStudents(year, rows);
    await removeRemoteFiltered(year, selectedClass);
    deleteMessage.textContent = `${label} removed.`;
    renderTable();
  } catch (error) {
    deleteMessage.textContent = "Could not remove shared Google Sheets results. Local browser results were removed.";
    renderTable();
  }
}

function setupDeleteButtons() {
  document.querySelector("[data-remove-one]")?.addEventListener("click", () => {
    const row = currentRows.find((item) => item.id === removeOneSelect.value);
    removeRows(row ? [row] : [], "one student");
  });

  document.querySelector("[data-remove-selected]")?.addEventListener("click", () => {
    const rows = selectedRows();
    removeRows(rows, `${rows.length} selected student${rows.length === 1 ? "" : "s"}`);
  });

  document.querySelector("[data-remove-visible]")?.addEventListener("click", () => {
    removeVisibleRows();
  });
}

async function unlock() {
  app.hidden = false;
  denied.hidden = true;
  await loadRemoteRecords();
  renderTable();
}

function requestPassword() {
  if (window.prompt("Enter teacher password") === TEACHER_PASSWORD) {
    sessionStorage.setItem(accessKey, "true");
    unlock();
  } else {
    app.hidden = true;
    denied.hidden = false;
  }
}

document.querySelector("[data-unlock-results]").addEventListener("click", requestPassword);
setupDeleteButtons();
yearFilter.addEventListener("change", () => {
  populateClassFilter();
  renderTable();
});
classFilter.addEventListener("change", renderTable);
populateClassFilter();

if (sessionStorage.getItem(accessKey) === "true") {
  unlock();
} else {
  requestPassword();
}
