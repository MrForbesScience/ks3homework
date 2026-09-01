window.KS3_REMOTE_RESULTS_CONFIG = {
  // Paste your Google Apps Script Web App URL here.
  // Leave blank to use browser-only local results.
  endpoint: "https://script.google.com/macros/s/AKfycbzfdAL6kR3vKCgW0rfuxca2EI2QIftdtXXQi8DyQt-CzPTFjY2tBsc4zdxgkURMj8MF/exec",

  // Optional shared key. The Google Apps Script can check this before saving rows.
  token: "Act1vate!",

  // These field names are sent to Google Sheets and should match your sheet headings.
  fields: {
    studentName: "Student Name",
    className: "Class",
    topic: "Topic",
    score: "Score",
    total: "Total",
    percentage: "Percentage",
    dateTime: "Date/Time",
    quizId: "Quiz ID"
  }
};
