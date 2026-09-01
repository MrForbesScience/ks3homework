# KS3 Science Homework

Static GitHub Pages homework page.

## Structure

- `index.html`
- `quiz.html`
- `results.html`
- `styles.css`
- `script.js`
- `week7-8.js`
- `quiz-page.js`
- `results.js`
- `assets/year7/`
- `assets/year8/`
- `assets/year9/`
- `assets/spring/`

The page currently contains Year 7, Year 8 and Year 9 homework buttons. Each year group has six half-term sections ready for content. Autumn quiz buttons open separate quiz pages using `quiz.html?year=year7&term=autumn1&week=1` style links.

Each year group has its own local leaderboard. Teacher controls can add scores, remove one name, or clear that year group. Removing and clearing require the password `Act1vate!`.

The homepage has a password-protected Teacher Results link. The results page shows overall leaderboard totals and student scores by week, with filters for year group and class. Weekly scores are colour coded: 0-4 red, 5-7 amber, 8-10 green. A weekly summary shows the percentage of students in each colour band for the selected year/class filter.

## Shared results from home

GitHub Pages cannot store shared results by itself. Browser `localStorage` only stores scores on the device that completed the quiz, so home results will not appear on a teacher computer unless a shared online store is configured.

This folder includes an optional Google Sheets collector using Google Apps Script:

- `google-sheets-setup.md`
- `google-apps-script-results.gs`
- `remote-results-config.js`
- `remote-results.js`

To send quiz results to Google Sheets:

1. Create a Google Sheet.
2. Open Extensions > Apps Script.
3. Paste in the code from `google-apps-script-results.gs`.
4. Deploy it as a Web App.
5. Copy the Web App URL.
6. Paste that URL into `remote-results-config.js` as the `endpoint` value.
7. Upload the updated folder to GitHub Pages.

Once configured, student scores submitted at home or school are sent to the shared Google Sheet. The password-protected teacher results page also reads the shared Google Sheet so teachers can see home and school results in one place.

The homework calendar follows the 2026-27 term dates. Autumn 1, Spring 1 and Summer 1 are the weeks before half term; Autumn 2, Spring 2 and Summer 2 are the weeks after half term. Students have one quiz per school week:

- Autumn 1: 8 weeks, Tuesday 1 September - Friday 23 October 2026
- Autumn 2: 7 weeks, Monday 2 November - Friday 18 December 2026
- Spring 1: 6 weeks, Monday 4 January - Friday 12 February 2027
- Spring 2: 5 weeks, Monday 22 February - Thursday 25 March 2027
- Summer 1: 7 weeks, Monday 12 April - Friday 28 May 2027
- Summer 2: 7 school weeks, Monday 7 June - Wednesday 21 July 2027, with homework set in Weeks 1-5 only

The homepage also includes revision website buttons for Activate 1, Activate 2 and Activate 3, plus the Queen Elizabeth High School logo in the top banner on the homepage, quiz page and teacher results page.

Autumn Half Term 2, Weeks 1-7 reuse the matching Autumn Half Term 1 images and resource links for each year group. The Autumn 2 quizzes use rotated answer options from the matching quiz bank so students see a fresh version while revising the same topic.

Spring quizzes added:

- Spring 1 has six quizzes before half term.
- Spring 2 has five quizzes after half term.
- Year 7 and Year 9 Spring quizzes include Light, The Reproductive Cycle, Food Chains, Variation and Displacement Reactions.
- Year 8 Spring quizzes include Series and Parallel Circuits, Speed Distance and Time, Working Scientifically, Respiration and Displacement Reactions.

Summer quizzes added:

- Summer Half Term 1 follows the weekly pattern for every year group: Lab Safety, Biology, Chemistry, Physics, Working Scientifically, Biology, Chemistry.
- Summer Half Term 2 Weeks 1-2 are Mixed Science review quizzes for every year group.
- Summer Half Term 2 Weeks 3-5 prepare Year 7 for Year 8 topics, using Healthy Lifestyle, Periodic Table and Respiration.
- Summer Half Term 2 Weeks 3-5 prepare Year 8 for Year 9 topics, using Cells, Writing Equations and Displacement Reactions.
- Summer Half Term 2 Weeks 3-5 prepare Year 9 for GCSE Combined Science, with Biology, Chemistry and Physics question banks.
- Summer Half Term 2 Weeks 6-7 have no homework set.

Autumn Half Term 1, Week 1 contains a Lab Safety quiz for Year 7, Year 8 and Year 9. Each year group has a separate 30-question bank, randomly shows 10 questions, links to BBC Bitesize, gives instant feedback and adds the final score to that year's leaderboard.

Autumn Half Term 1, Week 2 contains:

- Year 7: Plant and Animal Cells quiz
- Year 8: Healthy Lifestyle quiz
- Year 9: Plant and Animal Cells quiz

Students open a quiz page first, then choose their class and enter their name on the quiz screen. Scores are added to both the weekly leaderboard and the overall year-group leaderboard.

Class options are:

- Year 7: GU/DB, DB/RF, WF
- Year 8: WF, GU/DB, RF/AS
- Year 9: BM/DB, WF, RF/MSL, GU/RF

Year 7, Year 8 and the supplied Year 9 writing equations quiz page show the supplied organiser image at the top exactly as provided. Year 9 reuses the matching Year 7 or Year 8 organiser where the quiz topic is the same. Quiz pages also include key vocabulary chips with hover/tap definitions.

Autumn Half Term 1, Week 3 contains:

- Year 7: Working Scientifically quiz on variables
- Year 8: Working Scientifically quiz on variables and fair testing
- Year 9: Planning an Experiment quiz

Autumn Half Term 1, Week 4 contains:

- Year 7: Specialised Cells quiz
- Year 8: Periodic Table quiz
- Year 9: Specialised Cells quiz with harder questions

Autumn Half Term 1, Week 5 contains:

- Year 7: States of Matter quiz
- Year 8: Digestive System quiz
- Year 9: States of Matter quiz with harder questions

Autumn Half Term 1, Week 6 contains:

- Year 7: Body Systems quiz
- Year 8: Photosynthesis quiz
- Year 9: Body Systems quiz with harder questions

Autumn Half Term 1, Week 7 contains:

- Year 7: Atoms and Elements quiz
- Year 8: Aerobic and Anaerobic Respiration quiz
- Year 9: Elements, Compounds and Mixtures quiz

Autumn Half Term 1, Week 8 contains:

- Year 7: Compounds and Mixtures quiz
- Year 8: Pure and Impure Substances quiz
- Year 9: Writing Equations quiz
