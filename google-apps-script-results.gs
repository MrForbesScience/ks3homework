const TOKEN = "Act1vate!";
const SPREADSHEET_ID = "1aHXyLiHz98k7pjW0ncwbuL3c7MDEdbL0gBt9roLxjak";

const HEADERS = [
  "Student Name",
  "Class",
  "Topic",
  "Score",
  "Total",
  "Percentage",
  "Date/Time",
  "Quiz ID",
  "token",
  "year",
  "weekKey",
  "studentKey"
];

function doPost(e) {
  const sheet = getResultsSheet();
  const data = parseRequestBody(e);

  if (TOKEN && data.token !== TOKEN) {
    return jsonOutput({ ok: false, error: "Invalid token" });
  }

  sheet.appendRow(HEADERS.map((header) => data[header] || ""));
  return jsonOutput({ ok: true });
}

function testWriteRow() {
  const sheet = getResultsSheet();
  sheet.appendRow([
    "Test Student",
    "Test Class",
    "Connection Test",
    10,
    10,
    100,
    new Date().toISOString(),
    "test-quiz",
    TOKEN,
    "test-year",
    "test-week",
    "Test Student (Class Test Class)"
  ]);
}

function doGet(e) {
  if (TOKEN && e.parameter.token !== TOKEN) {
    return jsonpOutput(e, []);
  }

  if (e.parameter.action === "submit") {
    var sheet = getResultsSheet();
    var data = parseRequestBody(e);
    sheet.appendRow(HEADERS.map((header) => data[header] || ""));
    return jsonpOutput(e, { ok: true });
  }

  if (e.parameter.action === "deleteStudents") {
    var deleteData = parseRequestBody(e);
    var deleted = deleteStudentsFromSheet(e.parameter.year || "", deleteData.students || []);
    return jsonpOutput(e, { ok: true, deleted: deleted });
  }

  if (e.parameter.action === "deleteFiltered") {
    var filteredDeleted = deleteFilteredFromSheet(e.parameter.year || "", e.parameter.className || "all");
    return jsonpOutput(e, { ok: true, deleted: filteredDeleted });
  }

  const sheet = getResultsSheet();
  const values = sheet.getDataRange().getValues();
  const rows = values.slice(1).filter((row) => row.some((cell) => cell !== ""));
  const records = rows.map((row) => {
    const record = {};
    HEADERS.forEach((header, index) => {
      record[header] = row[index];
    });
    return {
      studentName: String(record["Student Name"] || ""),
      className: String(record["Class"] || ""),
      topic: String(record["Topic"] || ""),
      score: Number(record["Score"] || 0),
      total: Number(record["Total"] || 10),
      percentage: Number(record["Percentage"] || 0),
      dateTime: String(record["Date/Time"] || ""),
      quizId: String(record["Quiz ID"] || ""),
      year: String(record.year || ""),
      weekKey: String(record.weekKey || ""),
      studentKey: String(record.studentKey || "")
    };
  });

  return jsonpOutput(e, records);
}

function getResultsSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheets()[0];

  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const needsHeaders = HEADERS.some((header, index) => firstRow[index] !== header);

  if (needsHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function parseRequestBody(e) {
  if (e && e.parameter && e.parameter.payload) {
    try {
      return JSON.parse(e.parameter.payload);
    } catch (error) {
      return {};
    }
  }

  if (!e || !e.postData || !e.postData.contents) {
    return e && e.parameter ? e.parameter : {};
  }

  try {
    return JSON.parse(e.postData.contents);
  } catch (error) {
    return {};
  }
}

function deleteStudentsFromSheet(year, students) {
  if (!year || !students.length) return 0;

  const sheet = getResultsSheet();
  const values = sheet.getDataRange().getValues();
  let deleted = 0;

  for (let rowIndex = values.length - 1; rowIndex >= 1; rowIndex -= 1) {
    const row = values[rowIndex];
    const rowName = String(row[0] || "");
    const rowClass = String(row[1] || "");
    const rowYear = String(row[9] || "");

    const shouldDelete = rowYear === year && students.some((student) => {
      return String(student.studentName || "") === rowName && String(student.className || "") === rowClass;
    });

    if (shouldDelete) {
      sheet.deleteRow(rowIndex + 1);
      deleted += 1;
    }
  }

  return deleted;
}

function deleteFilteredFromSheet(year, className) {
  if (!year) return 0;

  const sheet = getResultsSheet();
  const values = sheet.getDataRange().getValues();
  let deleted = 0;

  for (let rowIndex = values.length - 1; rowIndex >= 1; rowIndex -= 1) {
    const row = values[rowIndex];
    const rowClass = String(row[1] || "");
    const rowYear = String(row[9] || "");
    const classMatches = className === "all" || rowClass === className;

    if (rowYear === year && classMatches) {
      sheet.deleteRow(rowIndex + 1);
      deleted += 1;
    }
  }

  return deleted;
}

function jsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonpOutput(e, data) {
  const callback = e.parameter.callback || "callback";
  return ContentService
    .createTextOutput(`${callback}(${JSON.stringify(data)});`)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
