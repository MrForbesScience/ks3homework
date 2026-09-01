# Google Sheets Results Setup

Use this when the site is hosted on GitHub Pages and students complete quizzes at home or school.

## Google Sheet

1. Create a Google Sheet.
2. Name one tab `Results`.
3. Open **Extensions > Apps Script**.
4. Delete the starter code.
5. Paste in the code from `google-apps-script-results.gs`.
6. Click **Save**.

The script will create these headings automatically:

- `Student Name`
- `Class`
- `Topic`
- `Score`
- `Total`
- `Percentage`
- `Date/Time`
- `Quiz ID`
- `token`
- `year`
- `weekKey`
- `studentKey`

The first eight columns are the main results fields. The last four help the teacher results page group results by year, week and student.

## Deploy The Script

1. In Apps Script, click **Deploy > New deployment**.
2. Select type: **Web app**.
3. Description: `KS3 Homework Results`.
4. Execute as: **Me**.
5. Who has access: **Anyone**.
6. Click **Deploy**.
7. Authorise the script when Google asks.
8. Copy the **Web app URL**.
9. Paste it into `remote-results-config.js` as the `endpoint` value.

Example:

```js
endpoint: "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec",
```

## Update The Site

After adding the URL to `remote-results-config.js`, upload the updated folder to GitHub Pages.

New quiz results will be sent to Google Sheets. The password-protected teacher results page will also try to read the shared Google Sheet, so teachers can view results from students who completed quizzes at home.
