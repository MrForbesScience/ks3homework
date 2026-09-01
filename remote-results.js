(function () {
  const config = window.KS3_REMOTE_RESULTS_CONFIG || {};

  function endpoint() {
    return String(config.endpoint || "").trim();
  }

  function enabled() {
    return endpoint().startsWith("http");
  }

  function field(name, fallback) {
    return config.fields?.[name] || fallback;
  }

  function excelPayload(record) {
    const total = Number(record.total || 10);
    const score = Number(record.score || 0);
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const quizId = record.quizId || `${record.year || ""}:${record.weekKey || ""}`;
    const topic = record.topic || record.weekTitle || record.weekKey || "Science quiz";

    return {
      [field("studentName", "Student Name")]: record.studentName || "",
      [field("className", "Class")]: record.className || "",
      [field("topic", "Topic")]: topic,
      [field("score", "Score")]: score,
      [field("total", "Total")]: total,
      [field("percentage", "Percentage")]: percentage,
      [field("dateTime", "Date/Time")]: record.dateTime || new Date().toISOString(),
      [field("quizId", "Quiz ID")]: quizId,
      token: config.token || "",
      year: record.year || "",
      weekKey: record.weekKey || "",
      studentKey: record.studentKey || ""
    };
  }

  function submitScore(record) {
    if (!enabled()) return;

    const payload = excelPayload(record);
    const callbackName = `ks3SubmitCallback_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const script = document.createElement("script");
    const separator = endpoint().includes("?") ? "&" : "?";

    window[callbackName] = () => {
      delete window[callbackName];
      script.remove();
    };

    script.src = `${endpoint()}${separator}action=submit&callback=${encodeURIComponent(callbackName)}&token=${encodeURIComponent(config.token || "")}&payload=${encodeURIComponent(JSON.stringify(payload))}`;
    script.onerror = () => {
      delete window[callbackName];
      script.remove();
    };
    document.body.appendChild(script);
  }

  function fetchRecords() {
    if (!enabled()) return Promise.resolve(null);

    return new Promise((resolve, reject) => {
      const callbackName = `ks3ResultsCallback_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const script = document.createElement("script");
      const timeout = window.setTimeout(() => {
        cleanup();
        reject(new Error("Could not load shared Google Sheets results."));
      }, 12000);

      function cleanup() {
        window.clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
      }

      window[callbackName] = (data) => {
        cleanup();
        resolve(Array.isArray(data) ? data : []);
      };

      const separator = endpoint().includes("?") ? "&" : "?";
      script.src = `${endpoint()}${separator}callback=${encodeURIComponent(callbackName)}&token=${encodeURIComponent(config.token || "")}`;
      script.onerror = () => {
        cleanup();
        reject(new Error("Could not load shared Google Sheets results."));
      };
      document.body.appendChild(script);
    });
  }

  function jsonpRequest(params) {
    if (!enabled()) return Promise.resolve(null);

    return new Promise((resolve, reject) => {
      const callbackName = `ks3ActionCallback_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const script = document.createElement("script");
      const timeout = window.setTimeout(() => {
        cleanup();
        reject(new Error("The shared Google Sheets action timed out."));
      }, 12000);

      function cleanup() {
        window.clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
      }

      window[callbackName] = (data) => {
        cleanup();
        resolve(data);
      };

      const separator = endpoint().includes("?") ? "&" : "?";
      const query = new URLSearchParams({
        ...params,
        callback: callbackName,
        token: config.token || ""
      });
      script.src = `${endpoint()}${separator}${query.toString()}`;
      script.onerror = () => {
        cleanup();
        reject(new Error("Could not complete the shared Google Sheets action."));
      };
      document.body.appendChild(script);
    });
  }

  function deleteStudents({ year, students }) {
    return jsonpRequest({
      action: "deleteStudents",
      year,
      payload: JSON.stringify({ students })
    });
  }

  function deleteFiltered({ year, className }) {
    return jsonpRequest({
      action: "deleteFiltered",
      year,
      className: className || "all"
    });
  }

  window.RemoteResults = {
    enabled,
    excelPayload,
    deleteFiltered,
    deleteStudents,
    fetchRecords,
    submitScore
  };
})();
