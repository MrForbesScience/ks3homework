const buttons = document.querySelectorAll("[data-year-target]");
const sections = document.querySelectorAll("[data-year-section]");
const TEACHER_PASSWORD = "Act1vate!";
const classOptionsByYear = {
  year7: ["GU/DB", "DB/RF", "WF"],
  year8: ["WF", "GU/DB", "RF/AS"],
  year9: ["BM/DB", "WF", "RF/MSL", "GU/RF"]
};
let homepageUsesRemoteScores = false;
let homepageRemoteRecords = [];

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.yearTarget;

    buttons.forEach((item) => item.classList.toggle("active", item === button));
    sections.forEach((section) => {
      const isActive = section.id === targetId;
      section.hidden = !isActive;
      section.classList.toggle("active", isActive);
    });

    document.getElementById(targetId).scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelector("[data-teacher-results]")?.addEventListener("click", () => {
  if (checkTeacherPassword()) {
    sessionStorage.setItem("ks3ScienceTeacherAccess", "true");
    window.location.href = "results.html";
  } else {
    window.alert("Password incorrect.");
  }
});

function storageKey(year) {
  return `ks3ScienceHomeworkLeaderboard:${year}`;
}

function weeklyStorageKey(year, weekKey) {
  return `ks3ScienceHomeworkWeekly:${year}:${weekKey}`;
}

function getScores(year) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(year))) || {};
  } catch (error) {
    return {};
  }
}

function saveScores(year, scores) {
  localStorage.setItem(storageKey(year), JSON.stringify(scores));
}

function getWeeklyScores(year, weekKey) {
  try {
    return JSON.parse(localStorage.getItem(weeklyStorageKey(year, weekKey))) || {};
  } catch (error) {
    return {};
  }
}

function saveWeeklyScores(year, weekKey, scores) {
  localStorage.setItem(weeklyStorageKey(year, weekKey), JSON.stringify(scores));
}

function normaliseName(name) {
  return name.trim().replace(/\s+/g, " ");
}

function parseStudentKey(key) {
  const match = key.match(/^(.*) \(Class (.+)\)$/);
  if (!match) {
    return { name: key, className: "" };
  }
  return { name: match[1], className: match[2] };
}

function firstNameOnly(name) {
  return normaliseName(name).split(" ")[0] || name;
}

function publicLeaderboardName(studentKey) {
  return firstNameOnly(parseStudentKey(studentKey).name);
}

function remoteStudentKey(record) {
  const fallback = parseStudentKey(record.studentKey || "");
  const name = normaliseName(record.studentName || fallback.name || "");
  const className = normaliseName(record.className || fallback.className || "");
  return className ? `${name} (Class ${className})` : name;
}

function getRemoteScores(year, weekKey) {
  return homepageRemoteRecords.reduce((scores, record) => {
    if (record.year !== year || (weekKey && record.weekKey !== weekKey)) {
      return scores;
    }

    const studentKey = remoteStudentKey(record);
    const score = Number(record.score || 0);

    if (!studentKey || Number.isNaN(score)) {
      return scores;
    }

    scores[studentKey] = (scores[studentKey] || 0) + score;
    return scores;
  }, {});
}

function getLeaderboardScores(year) {
  return homepageUsesRemoteScores ? getRemoteScores(year) : getScores(year);
}

function getLeaderboardWeeklyScores(year, weekKey) {
  return homepageUsesRemoteScores ? getRemoteScores(year, weekKey) : getWeeklyScores(year, weekKey);
}

function renderAllLeaderboards() {
  document.querySelectorAll("[data-leaderboard]").forEach((panel) => {
    renderLeaderboard(panel);
    renderWeeklyLeaderboards(panel);
  });
}

function checkTeacherPassword() {
  return window.prompt("Enter teacher password") === TEACHER_PASSWORD;
}

function classOptionsHtml(year) {
  const options = classOptionsByYear[year] || [];
  return `<option value="">Choose class</option>${options.map((className) => `<option value="${className}">${className}</option>`).join("")}`;
}

function populateClassSelect(select, year) {
  if (!select) return;
  const currentValue = select.value;
  select.innerHTML = classOptionsHtml(year);
  if ([...select.options].some((option) => option.value === currentValue)) {
    select.value = currentValue;
  }
}

function setMessage(panel, message) {
  panel.querySelector("[data-control-message]").textContent = message;
}

function renderLeaderboard(panel) {
  const year = panel.dataset.leaderboard;
  const scores = getLeaderboardScores(year);
  const list = panel.querySelector("[data-leaderboard-list]");
  const emptyMessage = panel.querySelector("[data-empty-message]");
  const entries = Object.entries(scores).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  list.innerHTML = "";
  emptyMessage.hidden = entries.length > 0;

  entries.forEach(([name, score], index) => {
    const item = document.createElement("li");
    const student = document.createElement("span");
    const total = document.createElement("span");

    student.textContent = `${index + 1}. ${publicLeaderboardName(name)}`;
    total.className = "leaderboard-score";
    total.textContent = `${score} correct`;

    item.append(student, total);
    list.append(item);
  });
}

document.querySelectorAll("[data-leaderboard]").forEach((panel) => {
  const year = panel.dataset.leaderboard;
  const nameInput = panel.querySelector("[data-student-name]");
  const scoreInput = panel.querySelector("[data-score-value]");
  const removeInput = panel.querySelector("[data-remove-name]");

  panel.querySelector("[data-add-score]").addEventListener("click", () => {
    const name = normaliseName(nameInput.value);
    const score = Number.parseInt(scoreInput.value, 10);

    if (!name || Number.isNaN(score) || score < 0) {
      setMessage(panel, "Enter a student name and a score of 0 or more.");
      return;
    }

    const scores = getScores(year);
    scores[name] = (scores[name] || 0) + score;
    saveScores(year, scores);
    nameInput.value = "";
    scoreInput.value = "";
    setMessage(panel, `${name}'s score has been updated.`);
    renderLeaderboard(panel);
  });

  panel.querySelector("[data-remove-student]").addEventListener("click", () => {
    const name = normaliseName(removeInput.value);

    if (!name) {
      setMessage(panel, "Enter the name you want to remove.");
      return;
    }

    if (!checkTeacherPassword()) {
      setMessage(panel, "Password incorrect. Nothing was removed.");
      return;
    }

    const scores = getScores(year);
    if (!Object.prototype.hasOwnProperty.call(scores, name)) {
      setMessage(panel, `${name} is not on this leaderboard.`);
      return;
    }

    delete scores[name];
    saveScores(year, scores);
    knownWeeksForYear(year).forEach((week) => {
      const weeklyScores = getWeeklyScores(year, week.key);
      delete weeklyScores[name];
      saveWeeklyScores(year, week.key, weeklyScores);
    });
    removeInput.value = "";
    setMessage(panel, `${name} has been removed.`);
    renderLeaderboard(panel);
    renderWeeklyLeaderboards(panel);
  });

  panel.querySelector("[data-clear-leaderboard]").addEventListener("click", () => {
    if (!checkTeacherPassword()) {
      setMessage(panel, "Password incorrect. Scores were not cleared.");
      return;
    }

    if (!window.confirm("Clear all scores for this year group?")) {
      return;
    }

    saveScores(year, {});
    knownWeeksForYear(year).forEach((week) => {
      saveWeeklyScores(year, week.key, {});
    });
    setMessage(panel, "All scores for this year group have been cleared.");
    renderLeaderboard(panel);
    renderWeeklyLeaderboards(panel);
  });

  renderLeaderboard(panel);
});

function labQuestion(text, correct, distractors, answer) {
  const options = [...distractors];
  options.splice(answer, 0, correct);
  return { text, options, answer };
}

const answerPattern = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1];

const labQuizBanks = {
  year7: [
    labQuestion("What should you wear to protect your eyes during practical work?", "Safety goggles", ["A scarf", "A lab coat only", "Outdoor glasses"], answerPattern[0]),
    labQuestion("What should you do if you spill a chemical?", "Tell the teacher straight away", ["Hide it with paper towels", "Touch it to check what it is", "Leave it until the end"], answerPattern[1]),
    labQuestion("Why should long hair be tied back in a lab?", "To keep it away from flames and chemicals", ["To make writing easier", "To stop it getting wet in rain", "To help hear instructions"], answerPattern[2]),
    labQuestion("What does a hazard symbol warn you about?", "A possible danger", ["A reward for good work", "The colour of the chemical", "The name of the teacher"], answerPattern[3]),
    labQuestion("Which action is safest when heating a test tube?", "Point it away from people", ["Point it at your partner", "Seal it with your thumb", "Shake it near your face"], answerPattern[4]),
    labQuestion("What should you do before starting a practical?", "Listen to the instructions", ["Start as fast as possible", "Mix the chemicals first", "Move around the room"], answerPattern[5]),
    labQuestion("Why should bags be kept under benches?", "To stop people tripping over them", ["To make the room darker", "To keep books hidden", "To save electricity"], answerPattern[6]),
    labQuestion("What should you do if glass breaks?", "Tell the teacher and do not pick it up", ["Pick it up with your hands", "Kick it under the bench", "Put it in your pocket"], answerPattern[7]),
    labQuestion("What is the safest way to smell a chemical if told to do so?", "Waft it gently towards your nose", ["Put your nose over the tube", "Taste a tiny amount", "Breathe in strongly"], answerPattern[8]),
    labQuestion("What should you never do with chemicals in a school lab?", "Taste them", ["Read the label", "Use a spatula", "Wear goggles"], answerPattern[9]),
    labQuestion("What should you do if something gets in your eye?", "Tell the teacher immediately", ["Rub your eye hard", "Ignore it", "Wait until break"], answerPattern[10]),
    labQuestion("Which item is used to hold a hot test tube?", "Test tube holder", ["Pencil sharpener", "Ruler", "Glue stick"], answerPattern[11]),
    labQuestion("Why should you walk, not run, in a lab?", "Running can cause spills and accidents", ["Walking makes experiments faster", "Running uses too much oxygen", "Walking changes temperature"], answerPattern[12]),
    labQuestion("Where should you put waste chemicals?", "Where the teacher tells you", ["Back in the original bottle", "In your bag", "On the floor"], answerPattern[13]),
    labQuestion("What should you check on a chemical bottle before using it?", "The label", ["The price", "The shape of the lid", "The date on your planner"], answerPattern[14]),
    labQuestion("What should you do with hot equipment?", "Leave it to cool and warn others", ["Put it straight in your bag", "Touch it to see if it is hot", "Pass it quickly to a friend"], answerPattern[15]),
    labQuestion("Which behaviour is unsafe during practical work?", "Pushing or messing around", ["Reading instructions", "Using a measuring cylinder", "Standing behind the bench"], answerPattern[16]),
    labQuestion("Why are safety rules used in science?", "To reduce the chance of harm", ["To make lessons silent", "To stop experiments working", "To make equipment heavier"], answerPattern[17]),
    labQuestion("What should you do when carrying scissors or sharp tools?", "Carry them carefully with points down", ["Wave them in the air", "Throw them to a partner", "Hide them in your sleeve"], answerPattern[18]),
    labQuestion("What is the first thing to do if your sleeve catches fire?", "Tell the teacher and follow emergency instructions", ["Run around the room", "Blow on it only", "Keep working"], answerPattern[19]),
    labQuestion("Which footwear is safest in a lab?", "Closed shoes", ["Bare feet", "Loose flip-flops", "Socks only"], answerPattern[20]),
    labQuestion("When should you touch electrical equipment with wet hands?", "Never", ["Only at the end", "Only if it is new", "Only if your friend says it is safe"], answerPattern[21]),
    labQuestion("Why should you keep your bench tidy?", "So equipment is easier and safer to use", ["So chemicals evaporate faster", "So goggles are not needed", "So flames become hotter"], answerPattern[22]),
    labQuestion("Who should you ask if you are unsure what to do?", "The teacher", ["A random website", "Someone in the corridor", "No one"], answerPattern[23]),
    labQuestion("What should you do after handling chemicals?", "Wash your hands", ["Eat a snack", "Rub your eyes", "Put hands in pockets"], answerPattern[24]),
    labQuestion("Which symbol often means a substance can catch fire easily?", "Flammable", ["Recycle", "Wi-Fi", "Volume"], answerPattern[25]),
    labQuestion("What does corrosive mean?", "It can burn skin or damage materials", ["It is safe to drink", "It is always cold", "It is magnetic"], answerPattern[26]),
    labQuestion("What should you do with goggles after a practical?", "Return them as instructed", ["Take them home", "Drop them on the floor", "Use them as a ruler"], answerPattern[27]),
    labQuestion("Why should stools be tucked under benches?", "To stop trips and blocked walkways", ["To make the room colder", "To hide equipment", "To make chemicals safer"], answerPattern[28]),
    labQuestion("What is the safest rule for eating in a lab?", "Do not eat or drink in the lab", ["Eat only dry food", "Drink only water", "Eat if the bench looks clean"], answerPattern[29])
  ],
  year8: [
    labQuestion("What is a risk assessment used for before practical work?", "To identify hazards and reduce risk", ["To choose who finishes first", "To decorate the results table", "To replace teacher instructions"], answerPattern[0]),
    labQuestion("What is the difference between a hazard and a risk?", "A hazard can cause harm; risk is the chance of harm", ["They mean exactly the same thing", "A risk is always a chemical", "A hazard is always safe"], answerPattern[1]),
    labQuestion("Why should goggles be worn when heating liquids?", "Hot liquid could spit or splash into eyes", ["They make the flame hotter", "They stop all smells", "They measure temperature"], answerPattern[2]),
    labQuestion("Which control measure reduces the risk from loose hair near a Bunsen burner?", "Tie hair back", ["Open all cupboards", "Use more chemical", "Turn off the lights"], answerPattern[3]),
    labQuestion("What is the safest way to dilute an acid in school?", "Add acid to water slowly as instructed", ["Add water to acid quickly", "Mix acid with unknown chemicals", "Heat acid first"], answerPattern[4]),
    labQuestion("Why should test tubes be pointed away from people when heated?", "Pressure or splashes could send liquid out", ["It makes readings more accurate", "It cools the tube faster", "It changes the colour"], answerPattern[5]),
    labQuestion("What should you do if a chemical touches your skin?", "Rinse with water and tell the teacher", ["Wipe it on your blazer", "Smell it carefully", "Keep it secret"], answerPattern[6]),
    labQuestion("Why are flammable chemicals kept away from flames?", "They can catch fire easily", ["They become heavier", "They stop evaporating", "They turn into water"], answerPattern[7]),
    labQuestion("What does irritant usually mean on a hazard label?", "It may cause soreness or inflammation", ["It is harmless", "It is radioactive", "It is always explosive"], answerPattern[8]),
    labQuestion("Why should chemical bottle lids be replaced quickly?", "To reduce spills, evaporation and contamination", ["To make the bottle lighter", "To hide the label", "To cool the room"], answerPattern[9]),
    labQuestion("Which action helps prevent cross-contamination?", "Use clean spatulas for different chemicals", ["Put spare chemicals back in the bottle", "Use one dirty spoon for everything", "Mix all leftovers together"], answerPattern[10]),
    labQuestion("Why should you not return unused chemicals to stock bottles?", "They may contaminate the original supply", ["They disappear instantly", "They become safer", "They stop being chemicals"], answerPattern[11]),
    labQuestion("What is the correct response to an unexpected reaction?", "Step back and tell the teacher", ["Lean closer to watch", "Add more reactants", "Carry it to another bench"], answerPattern[12]),
    labQuestion("Why should electrical circuits be checked before switching on?", "Incorrect wiring can overheat or cause short circuits", ["It makes bulbs brighter forever", "It removes all resistance", "It charges the bench"], answerPattern[13]),
    labQuestion("Which piece of equipment protects a flame from draughts?", "Heatproof mat and careful burner setup", ["Paper towel", "Plastic ruler", "Exercise book"], answerPattern[14]),
    labQuestion("What does toxic mean?", "Poisonous or harmful if swallowed, breathed in or absorbed", ["Very colourful", "Safe for skin", "Useful for cleaning only"], answerPattern[15]),
    labQuestion("Why should glassware be checked before use?", "Cracks can break and cause cuts or spills", ["Cracks make it more accurate", "Old glass is always safer", "Glass changes mass"], answerPattern[16]),
    labQuestion("Why use a heatproof mat under hot equipment?", "To protect the bench from heat damage", ["To speed up evaporation only", "To make flames invisible", "To store chemicals"], answerPattern[17]),
    labQuestion("What should you do before moving around with hot apparatus?", "Check the route is clear and warn others", ["Run quickly", "Hold it close to your face", "Ask someone to catch it"], answerPattern[18]),
    labQuestion("Why are measuring cylinders not used for heating?", "They are not designed to be heated", ["They are too accurate", "They contain magnets", "They are always made of metal"], answerPattern[19]),
    labQuestion("What is the safest way to insert glass tubing into a bung if instructed?", "Use lubricant and teacher guidance", ["Push hard with dry hands", "Twist until it cracks", "Hit it with a ruler"], answerPattern[20]),
    labQuestion("What should be done with broken glass?", "Placed in the correct broken-glass container by staff", ["Put in normal paper bin", "Wrap in a worksheet", "Leave on the bench"], answerPattern[21]),
    labQuestion("Why should gas taps be turned off after using a Bunsen burner?", "To prevent gas leaks", ["To cool the water", "To increase oxygen", "To clean the flame"], answerPattern[22]),
    labQuestion("What does a blue Bunsen flame show?", "A hot roaring flame with the air hole open", ["A cool safety flame", "No gas is flowing", "The burner is broken"], answerPattern[23]),
    labQuestion("What does the yellow Bunsen flame help with?", "It is easier to see when not heating", ["It heats most strongly", "It removes all hazards", "It means the gas is off"], answerPattern[24]),
    labQuestion("Why should you stand during practical work?", "You can move away quickly in an emergency", ["It makes chemicals react faster", "It stops all splashes", "It makes goggles unnecessary"], answerPattern[25]),
    labQuestion("What is a control measure?", "An action that reduces risk", ["The final result", "A type of stopwatch", "A chemical product"], answerPattern[26]),
    labQuestion("Why should equipment be placed away from bench edges?", "To reduce the chance of it falling", ["To make it invisible", "To make readings smaller", "To stop labels working"], answerPattern[27]),
    labQuestion("Which is safest when using scalpels or sharp blades?", "Cut away from fingers on a suitable surface", ["Cut towards your hand", "Carry it point first", "Leave it under paper"], answerPattern[28]),
    labQuestion("What should you do at the end of a practical?", "Clear up, wash hands and return equipment safely", ["Leave everything for the next class", "Pour everything into one beaker", "Take leftover chemicals home"], answerPattern[29])
  ],
  year9: [
    labQuestion("In a risk assessment, what is residual risk?", "The risk left after control measures are used", ["A hazard that has disappeared", "The amount of chemical left over", "A score for neat handwriting"], answerPattern[0]),
    labQuestion("Which statement best links hazard, risk and control measure?", "Hazards can cause harm; risks are likelihood; controls reduce risk", ["Hazards are always banned; risks are always useful", "Controls increase risk to test reactions", "Risk means the same as result"], answerPattern[1]),
    labQuestion("Why might concentration affect chemical risk?", "More concentrated solutions can cause more harm", ["Concentration only changes colour", "Dilute solutions are always deadly", "Concentration has no effect"], answerPattern[2]),
    labQuestion("Which control is most suitable when using a volatile liquid?", "Keep lids on and work in a ventilated area as instructed", ["Heat it with a roaring flame", "Smell it directly", "Pour it near the bench edge"], answerPattern[3]),
    labQuestion("Why should acid be added to water rather than water to acid?", "It reduces the chance of a violent splash from heat release", ["It makes the acid stronger", "It removes the need for goggles", "It stops neutralisation"], answerPattern[4]),
    labQuestion("What does COSHH guidance help manage in a school lab?", "Risks from substances hazardous to health", ["The order of seating plans", "The speed of a stopwatch", "The colour of exercise books"], answerPattern[5]),
    labQuestion("Which response is best after inhaling irritating fumes?", "Move away, tell the teacher and follow first-aid instructions", ["Lean closer to identify the gas", "Drink from the beaker", "Open another chemical bottle"], answerPattern[6]),
    labQuestion("Why should flammable liquids not be heated with a naked flame?", "Vapours can ignite", ["Liquids cannot get hot", "Flames make them less reactive", "The glass will always melt first"], answerPattern[7]),
    labQuestion("What does contamination mean in practical work?", "Unwanted substance mixing with a sample or stock", ["A correct reading", "A labelled beaker", "A clean measuring cylinder"], answerPattern[8]),
    labQuestion("Why should a pipette filler be used instead of mouth pipetting?", "It prevents chemicals entering the mouth", ["It makes chemicals sweeter", "It removes the meniscus", "It makes all volumes exact"], answerPattern[9]),
    labQuestion("Which action best reduces error and risk when measuring liquids?", "Read the meniscus at eye level using suitable equipment", ["Hold the cylinder above your head", "Estimate from across the room", "Use cracked glassware"], answerPattern[10]),
    labQuestion("Why is a water bath safer than a Bunsen burner for some heating?", "It avoids direct flame and gives gentler heating", ["It makes all substances non-flammable", "It removes the need for labels", "It stops boiling forever"], answerPattern[11]),
    labQuestion("What is the safest action if a Bunsen flame goes out but gas is still on?", "Turn off the gas tap immediately", ["Relight it without telling anyone", "Wave paper over it", "Leave the room silently"], answerPattern[12]),
    labQuestion("Why should the air hole be closed before lighting a Bunsen burner?", "A visible safety flame is easier to manage at first", ["It makes the flame hottest", "It blocks all gas", "It cools the burner instantly"], answerPattern[13]),
    labQuestion("What makes a roaring blue flame more hazardous than a yellow flame?", "It is hotter and less visible", ["It is colder", "It contains no gas", "It cannot burn skin"], answerPattern[14]),
    labQuestion("Which statement about electrical safety is most accurate?", "Low-voltage school circuits can still overheat if shorted", ["All school circuits are impossible to damage", "Wet hands make circuits safer", "Metal jewellery improves safety"], answerPattern[15]),
    labQuestion("Why should power supplies be set correctly before connecting a circuit?", "Too high a voltage can damage components or cause overheating", ["Voltage has no effect", "It makes wires invisible", "It removes current"], answerPattern[16]),
    labQuestion("What should happen to biological samples after use?", "They should be disposed of using the teacher's instructions", ["They should be kept in pockets", "They should be mixed with food", "They should be poured anywhere"], answerPattern[17]),
    labQuestion("Why is aseptic technique used with microbes?", "To reduce contamination and exposure to microorganisms", ["To make microbes larger", "To remove all variables", "To make agar taste safe"], answerPattern[18]),
    labQuestion("What is the main reason for disinfecting benches after microbial work?", "To reduce the spread of microorganisms", ["To cool the room", "To increase light intensity", "To make glassware heavier"], answerPattern[19]),
    labQuestion("Which is the safest way to handle unknown powders?", "Avoid inhaling dust and follow teacher instructions", ["Blow them into the air", "Taste them for identification", "Rub them into skin"], answerPattern[20]),
    labQuestion("Why should reaction vessels not be sealed when gas may be produced?", "Pressure can build up and cause bursting", ["Gas makes them lighter", "Sealing makes all reactions stop", "Pressure improves accuracy"], answerPattern[21]),
    labQuestion("Why should a delivery tube not be blocked during gas collection?", "Pressure could build up in the apparatus", ["Gas would become harmless", "The beaker would freeze", "The reaction would reverse safely"], answerPattern[22]),
    labQuestion("Which is the best first response to a small bench fire?", "Alert the teacher immediately and follow emergency procedures", ["Carry it to the sink", "Fan it with paper", "Add more fuel to test it"], answerPattern[23]),
    labQuestion("What is the purpose of using the smallest practical amount of chemical?", "It lowers risk and reduces waste", ["It makes hazards disappear", "It guarantees perfect results", "It stops the need for goggles"], answerPattern[24]),
    labQuestion("Why should hazard symbols be checked alongside teacher instructions?", "Symbols warn generally, while instructions explain safe use in context", ["Symbols replace all instructions", "Instructions are only for homework", "Symbols show the answer to the experiment"], answerPattern[25]),
    labQuestion("What should you do if equipment is faulty before use?", "Do not use it; tell the teacher", ["Repair it secretly", "Use it quickly before it breaks", "Pass it to another group"], answerPattern[26]),
    labQuestion("Which control best reduces trip hazards in a practical room?", "Keep bags, stools and wires out of walkways", ["Dim the lights", "Use bigger beakers", "Open every cupboard"], answerPattern[27]),
    labQuestion("Why should practical results not be prioritised over safety?", "Unsafe actions can cause harm even if they collect data faster", ["Safety only matters after results", "Fast results remove hazards", "Marks are awarded for taking risks"], answerPattern[28]),
    labQuestion("What is the best summary of good lab safety?", "Plan, follow instructions, use controls and report problems quickly", ["Work fast, guess hazards and tidy later", "Only wear goggles for chemistry", "Let confident students ignore controls"], answerPattern[29])
  ]
};

const topicQuizBanks = {
  "cells-year7": [
    labQuestion("What is the job of the cell membrane?", "It controls what enters and leaves the cell", ["It makes food using light", "It stores genetic information", "It gives a plant cell a fixed shape"], answerPattern[0]),
    labQuestion("Which part of a cell controls its activities?", "Nucleus", ["Cytoplasm", "Cell wall", "Vacuole"], answerPattern[1]),
    labQuestion("Where do many chemical reactions happen inside a cell?", "Cytoplasm", ["Cell wall", "Chloroplast", "Starch grain"], answerPattern[2]),
    labQuestion("Which cell part is found in plant cells but not animal cells?", "Cell wall", ["Nucleus", "Cytoplasm", "Cell membrane"], answerPattern[3]),
    labQuestion("Which cell part helps plants make food by photosynthesis?", "Chloroplast", ["Nucleus", "Ribosome", "Mitochondrion"], answerPattern[4]),
    labQuestion("What is stored in the nucleus?", "Genetic information", ["Water only", "Glucose only", "Air"], answerPattern[5]),
    labQuestion("What is the large permanent vacuole in a plant cell mainly filled with?", "Cell sap", ["Blood", "Oil", "Air"], answerPattern[6]),
    labQuestion("What do mitochondria release energy from?", "Food molecules", ["Light waves", "Cell walls", "Vacuoles"], answerPattern[7]),
    labQuestion("Which cell is specialised to carry messages around the body?", "Nerve cell", ["Red blood cell", "Root hair cell", "Palisade cell"], answerPattern[8]),
    labQuestion("Which cell is specialised to absorb water and minerals from soil?", "Root hair cell", ["Sperm cell", "Egg cell", "Muscle cell"], answerPattern[9]),
    labQuestion("Why do red blood cells have a biconcave shape?", "To give a large surface area for carrying oxygen", ["To help them photosynthesise", "To trap soil particles", "To make them divide faster"], answerPattern[10]),
    labQuestion("What does a sperm cell use its tail for?", "Swimming towards an egg cell", ["Making sugar", "Absorbing water from soil", "Holding a plant upright"], answerPattern[11]),
    labQuestion("Which part of a plant cell is rigid and made of cellulose?", "Cell wall", ["Cell membrane", "Nucleus", "Cytoplasm"], answerPattern[12]),
    labQuestion("What is a tissue?", "A group of similar cells working together", ["One single cell part", "A whole organ system", "A chemical in a cell"], answerPattern[13]),
    labQuestion("What is an organ?", "Different tissues working together", ["Only one cell", "Only one nucleus", "A type of microscope"], answerPattern[14]),
    labQuestion("Which sequence goes from smallest to largest?", "Cell, tissue, organ, organ system", ["Organ system, organ, tissue, cell", "Tissue, cell, organ, organ system", "Organ, cell, tissue, organ system"], answerPattern[15]),
    labQuestion("Which instrument is used to see most cells clearly?", "Microscope", ["Stopwatch", "Voltmeter", "Measuring cylinder"], answerPattern[16]),
    labQuestion("What should you place on top of a microscope slide specimen?", "Coverslip", ["Beaker", "Thermometer", "Bunsen burner"], answerPattern[17]),
    labQuestion("What is magnification?", "How many times larger an image appears", ["How hot a sample is", "How much water a cell contains", "How heavy a microscope is"], answerPattern[18]),
    labQuestion("Which cell part is present in both plant and animal cells?", "Cell membrane", ["Chloroplast", "Cell wall", "Large permanent vacuole"], answerPattern[19]),
    labQuestion("Why are palisade cells near the top of leaves?", "To absorb lots of light", ["To pump blood", "To swim quickly", "To carry nerve impulses"], answerPattern[20]),
    labQuestion("Which part of a cell is jelly-like?", "Cytoplasm", ["Cell wall", "Chloroplast", "Nucleus"], answerPattern[21]),
    labQuestion("What is a specialised cell?", "A cell adapted for a particular job", ["A cell with no parts", "A cell that is always dead", "A cell outside the body"], answerPattern[22]),
    labQuestion("Which type of cell contracts to cause movement?", "Muscle cell", ["Palisade cell", "Root hair cell", "Skin cell only"], answerPattern[23]),
    labQuestion("Which cell structure is only partly permeable?", "Cell membrane", ["Cell wall", "Nucleus", "Chloroplast"], answerPattern[24]),
    labQuestion("What do all animal cells have?", "Nucleus, cytoplasm and cell membrane", ["Cell wall, chloroplast and vacuole only", "Chloroplasts only", "A cell wall but no membrane"], answerPattern[25]),
    labQuestion("Why do root hair cells have a long extension?", "To increase surface area", ["To make food with light", "To carry oxygen in blood", "To contract quickly"], answerPattern[26]),
    labQuestion("What is the function of an egg cell?", "To join with a sperm cell in fertilisation", ["To carry oxygen", "To absorb minerals from soil", "To send electrical impulses"], answerPattern[27]),
    labQuestion("Which part lets a plant cell stay firm?", "Large vacuole", ["Nerve ending", "Tail", "Red pigment"], answerPattern[28]),
    labQuestion("What does the cell wall do?", "Supports and strengthens the cell", ["Controls all activities", "Carries oxygen", "Breaks down food in the stomach"], answerPattern[29])
  ],
  "healthy-year8": [
    labQuestion("What is a balanced diet?", "Eating the right amounts of different nutrients", ["Eating only protein", "Eating no carbohydrates", "Eating the same food every day"], answerPattern[0]),
    labQuestion("Which nutrient is mainly used for growth and repair?", "Protein", ["Fibre", "Water", "Vitamins"], answerPattern[1]),
    labQuestion("Which nutrient is a main source of energy?", "Carbohydrate", ["Minerals", "Fibre", "Water"], answerPattern[2]),
    labQuestion("Why does the body need fibre?", "To help food move through the gut", ["To build bones by itself", "To carry oxygen", "To make muscles contract"], answerPattern[3]),
    labQuestion("What can happen if energy intake is higher than energy used for a long time?", "Body mass may increase", ["Bones disappear", "Lungs stop exchanging gases", "Blood becomes water"], answerPattern[4]),
    labQuestion("What can regular exercise strengthen?", "The heart and muscles", ["Only hair", "Only teeth", "Only fingernails"], answerPattern[5]),
    labQuestion("Which lifestyle choice damages the lungs and blood vessels?", "Smoking", ["Drinking water", "Sleeping enough", "Eating vegetables"], answerPattern[6]),
    labQuestion("What does alcohol mainly affect in the short term?", "The brain and reaction time", ["The colour of bones", "The number of teeth", "Photosynthesis"], answerPattern[7]),
    labQuestion("Why is sleep important for health?", "It helps the body recover and supports concentration", ["It replaces all food", "It removes the need for exercise", "It makes oxygen"], answerPattern[8]),
    labQuestion("Which vitamin helps prevent scurvy?", "Vitamin C", ["Vitamin D only", "Calcium", "Iron"], answerPattern[9]),
    labQuestion("Which mineral is important for strong bones and teeth?", "Calcium", ["Fibre", "Starch", "Oxygen"], answerPattern[10]),
    labQuestion("Which mineral helps red blood cells carry oxygen?", "Iron", ["Sodium only", "Calcium only", "Fibre"], answerPattern[11]),
    labQuestion("What does deficiency mean?", "Not getting enough of a nutrient", ["Getting exactly the right amount", "Eating too quickly", "Doing exercise after school"], answerPattern[12]),
    labQuestion("What is dehydration?", "Not having enough water in the body", ["Too much protein", "Too much sleep", "A lack of fibre only"], answerPattern[13]),
    labQuestion("Why should sugary drinks be limited?", "They can add lots of energy and harm teeth", ["They contain no atoms", "They stop all digestion", "They are always medicines"], answerPattern[14]),
    labQuestion("What does pulse rate measure?", "Heartbeats per minute", ["Breaths per day", "Food in grams", "Water temperature"], answerPattern[15]),
    labQuestion("Why does pulse rate rise during exercise?", "Muscles need more oxygen and glucose", ["Bones need less calcium", "Skin stops working", "The stomach makes light"], answerPattern[16]),
    labQuestion("What is respiration in body cells?", "A process that releases energy from glucose", ["Breathing in only", "Making food in leaves", "Breaking bones"], answerPattern[17]),
    labQuestion("Which organ pumps blood around the body?", "Heart", ["Stomach", "Kidney", "Brain only"], answerPattern[18]),
    labQuestion("Which organs exchange oxygen and carbon dioxide?", "Lungs", ["Small intestine", "Bladder", "Liver only"], answerPattern[19]),
    labQuestion("Why is too much saturated fat a health risk?", "It can increase the risk of heart disease", ["It always strengthens arteries", "It cures dehydration", "It replaces vitamins"], answerPattern[20]),
    labQuestion("What is one benefit of warming up before exercise?", "It prepares muscles and reduces injury risk", ["It stops sweating forever", "It removes the need for water", "It makes bones bendy"], answerPattern[21]),
    labQuestion("Which is an example of aerobic exercise?", "Jogging for several minutes", ["Sitting still", "Holding breath only", "Reading quietly"], answerPattern[22]),
    labQuestion("What does BMI compare?", "Mass and height", ["Pulse and breathing rate", "Vitamins and minerals", "Sleep and water"], answerPattern[23]),
    labQuestion("Why is BMI not a perfect measure of health?", "It does not show body composition or fitness", ["It measures temperature", "It only works for plants", "It counts red blood cells"], answerPattern[24]),
    labQuestion("What is a drug?", "A substance that affects how the body works", ["Only a food group", "A type of exercise", "A cell structure"], answerPattern[25]),
    labQuestion("What can caffeine do to the body?", "Increase alertness and heart rate", ["Make bones invisible", "Stop digestion permanently", "Turn glucose into fibre"], answerPattern[26]),
    labQuestion("Why are vaccines used?", "To help protect against some diseases", ["To provide all nutrients", "To replace sleep", "To strengthen tooth enamel only"], answerPattern[27]),
    labQuestion("What is mental wellbeing?", "How someone feels, copes and functions", ["Only muscle strength", "Only height", "Only lung size"], answerPattern[28]),
    labQuestion("Which habit supports a healthy lifestyle?", "Balanced diet, exercise, sleep and avoiding harmful substances", ["No water and no rest", "Only sugary foods", "Smoking to improve lungs"], answerPattern[29])
  ],
  "cells-year9": [
    labQuestion("Which statement best describes the cell membrane?", "A selectively permeable boundary controlling exchange", ["A rigid cellulose layer in all cells", "A fluid that stores only DNA", "A structure that traps light in animal cells"], answerPattern[0]),
    labQuestion("How are mitochondria linked to cell function?", "They release energy by aerobic respiration", ["They make cellulose walls", "They store cell sap", "They control light intensity"], answerPattern[1]),
    labQuestion("Why do palisade cells contain many chloroplasts?", "To maximise light absorption for photosynthesis", ["To carry oxygen around the body", "To send impulses quickly", "To absorb minerals from blood"], answerPattern[2]),
    labQuestion("What is the role of ribosomes?", "Protein synthesis", ["Photosynthesis", "Oxygen transport", "Water storage"], answerPattern[3]),
    labQuestion("Which adaptation helps root hair cells absorb minerals efficiently?", "Large surface area and thin cell wall", ["Biconcave shape and haemoglobin", "Tail and many mitochondria only", "No membrane"], answerPattern[4]),
    labQuestion("Why do sperm cells contain many mitochondria?", "To provide energy for movement", ["To store cell sap", "To absorb light", "To make a cellulose wall"], answerPattern[5]),
    labQuestion("What does differentiation mean?", "Cells becoming specialised for different functions", ["Cells losing all organelles", "Cells turning into tissues only after death", "Cells becoming smaller atoms"], answerPattern[6]),
    labQuestion("Which level of organisation comes directly after tissue?", "Organ", ["Cell", "Organism", "Organelle"], answerPattern[7]),
    labQuestion("Which structure contains chromosomes?", "Nucleus", ["Cell wall", "Vacuole", "Cytoplasm only"], answerPattern[8]),
    labQuestion("Why do red blood cells lack a nucleus?", "To provide more space for haemoglobin", ["To photosynthesise faster", "To strengthen cellulose", "To form a cell wall"], answerPattern[9]),
    labQuestion("What is the function of haemoglobin?", "Binding and transporting oxygen", ["Digesting starch", "Controlling entry to a plant cell", "Producing cell sap"], answerPattern[10]),
    labQuestion("Which organelle is found in plant cells and some algae but not animal cells?", "Chloroplast", ["Nucleus", "Mitochondrion", "Cell membrane"], answerPattern[11]),
    labQuestion("Why does a plant cell become turgid?", "Water enters the vacuole and pushes against the wall", ["The nucleus leaves the cell", "Chloroplasts turn into mitochondria", "The membrane disappears"], answerPattern[12]),
    labQuestion("What is resolution in microscopy?", "The ability to distinguish two close points as separate", ["How many slides are used", "The colour of the stain", "The mass of the microscope"], answerPattern[13]),
    labQuestion("How do you calculate total magnification?", "Eyepiece magnification multiplied by objective magnification", ["Image size divided by time", "Objective plus slide thickness", "Cell count minus tissue count"], answerPattern[14]),
    labQuestion("Why might a stain be added to a slide?", "To make transparent structures easier to see", ["To heat the cell", "To make living cells always divide", "To remove the cell membrane"], answerPattern[15]),
    labQuestion("Which feature is shared by eukaryotic plant and animal cells?", "A nucleus containing genetic material", ["A cellulose cell wall", "Chloroplasts", "No membrane-bound organelles"], answerPattern[16]),
    labQuestion("Which cells are prokaryotic?", "Bacterial cells", ["Animal nerve cells", "Plant palisade cells", "Fungal hyphae only"], answerPattern[17]),
    labQuestion("How are bacterial cells different from animal cells?", "They lack a true nucleus", ["They always have chloroplasts", "They have no cell membrane", "They are always larger"], answerPattern[18]),
    labQuestion("What is the main function of the cytoplasm?", "Site of many enzyme-controlled reactions", ["Rigid support made of cellulose", "Absorbing light energy", "Pumping blood"], answerPattern[19]),
    labQuestion("Why are epithelial cells in the small intestine adapted with microvilli?", "To increase surface area for absorption", ["To carry nerve impulses", "To make them waterproof only", "To store oxygen"], answerPattern[20]),
    labQuestion("Which adaptation helps a nerve cell transmit impulses over long distances?", "A long axon", ["A large vacuole", "Many chloroplasts", "No cytoplasm"], answerPattern[21]),
    labQuestion("What do muscle cells need energy for?", "Contraction", ["Photosynthesis", "Cellulose production", "Storing starch only"], answerPattern[22]),
    labQuestion("Why are ciliated cells useful in airways?", "They move mucus and trapped particles", ["They absorb mineral ions", "They carry eggs in blood", "They produce oxygen"], answerPattern[23]),
    labQuestion("Which cell part maintains the shape of most plant cells?", "Cell wall", ["Cell membrane only", "Ribosome", "Nucleus only"], answerPattern[24]),
    labQuestion("What does a permanent vacuole do in a plant cell?", "Stores cell sap and helps maintain turgor", ["Carries oxygen", "Controls all reactions", "Makes protein"], answerPattern[25]),
    labQuestion("Which sample preparation step reduces air bubbles?", "Lowering the coverslip at an angle", ["Dropping it flat from high up", "Using no liquid", "Heating the slide strongly"], answerPattern[26]),
    labQuestion("What is an organ system?", "Groups of organs working together", ["A group of organelles only", "A single specialised cell", "A type of microscope"], answerPattern[27]),
    labQuestion("Which example is tissue?", "Muscle tissue", ["Heart", "Digestive system", "Whole organism"], answerPattern[28]),
    labQuestion("Why does cell specialisation improve multicellular organisms?", "Different cells perform jobs more efficiently", ["Every cell does every job equally", "Cells lose all DNA", "Organ systems become unnecessary"], answerPattern[29])
  ],
  "variables-year7": [
    labQuestion("What is the independent variable?", "The thing you change in an investigation", ["The thing you measure", "The thing you keep the same", "The final conclusion"], answerPattern[0]),
    labQuestion("What is the dependent variable?", "The thing you measure or observe", ["The thing you change on purpose", "The safety rule", "The equipment list"], answerPattern[1]),
    labQuestion("What is a control variable?", "A thing kept the same to make a test fair", ["A prediction", "A graph title", "The result you measure"], answerPattern[2]),
    labQuestion("In a test of light and plant growth, what could be the independent variable?", "Amount of light", ["Plant height", "Type of plant pot", "Final graph"], answerPattern[3]),
    labQuestion("In a test of light and plant growth, what could be the dependent variable?", "Plant growth", ["Amount of light", "Colour of the ruler", "Day of the week"], answerPattern[4]),
    labQuestion("Why should only one variable be changed at a time?", "So you know what caused the result", ["So the test finishes instantly", "So no measuring is needed", "So the results are always identical"], answerPattern[5]),
    labQuestion("Which variable should be kept the same when testing different paper towels?", "Amount of water used", ["Type of paper towel", "Water absorbed", "Final result"], answerPattern[6]),
    labQuestion("What is a fair test?", "A test where only the independent variable changes", ["A test with no results", "A test done without equipment", "A test where everything changes"], answerPattern[7]),
    labQuestion("Which tool is best for measuring length?", "Ruler", ["Stopwatch", "Thermometer", "Measuring cylinder"], answerPattern[8]),
    labQuestion("Which tool is best for measuring temperature?", "Thermometer", ["Timer", "Ruler", "Balance"], answerPattern[9]),
    labQuestion("Which tool is best for measuring time?", "Stopwatch", ["Beaker", "Microscope", "Spring balance"], answerPattern[10]),
    labQuestion("Which tool is best for measuring liquid volume?", "Measuring cylinder", ["Ruler", "Stopwatch", "Magnet"], answerPattern[11]),
    labQuestion("What is a prediction?", "A sensible idea about what might happen", ["A list of apparatus", "A safety symbol", "A final mark"], answerPattern[12]),
    labQuestion("What should results be recorded in?", "A table", ["A random sentence only", "A lunch box", "A hazard sign"], answerPattern[13]),
    labQuestion("What should a graph have on each axis?", "A label and unit", ["A drawing only", "A teacher's name", "A conclusion only"], answerPattern[14]),
    labQuestion("What does repeat mean in science?", "Do the test again", ["Change every variable", "Ignore the result", "Throw away the equipment"], answerPattern[15]),
    labQuestion("Why do scientists repeat measurements?", "To make results more reliable", ["To make the lesson longer only", "To avoid using tables", "To change the hypothesis"], answerPattern[16]),
    labQuestion("What is an anomaly?", "A result that does not fit the pattern", ["The first result only", "The safest result", "A control variable"], answerPattern[17]),
    labQuestion("If you test how temperature affects dissolving, what might you change?", "Temperature of the water", ["The result", "The stopwatch colour", "The graph title"], answerPattern[18]),
    labQuestion("If you test how temperature affects dissolving, what might you measure?", "Time taken to dissolve", ["The independent variable", "The room name", "The pencil length"], answerPattern[19]),
    labQuestion("Which should be controlled when testing dissolving at different temperatures?", "Mass of solute", ["Temperature", "Time taken", "Conclusion"], answerPattern[20]),
    labQuestion("What is data?", "Information collected during an investigation", ["Only a guess", "Only the apparatus", "Only the title"], answerPattern[21]),
    labQuestion("What does accurate mean?", "Close to the true value", ["Always very fast", "Always colourful", "Written in pen"], answerPattern[22]),
    labQuestion("What does reliable mean?", "Repeat results are similar", ["The result is the biggest", "The graph has no title", "The method has no steps"], answerPattern[23]),
    labQuestion("What should a method explain?", "What to do step by step", ["Only the final answer", "Only the date", "Only the graph colour"], answerPattern[24]),
    labQuestion("Why should units be written with measurements?", "They show what scale was used", ["They make data disappear", "They replace numbers", "They are only decoration"], answerPattern[25]),
    labQuestion("Which unit could be used for length?", "Centimetres", ["Seconds", "Degrees Celsius", "Millilitres"], answerPattern[26]),
    labQuestion("Which unit could be used for time?", "Seconds", ["Grams", "Centimetres", "Degrees Celsius"], answerPattern[27]),
    labQuestion("Which unit could be used for temperature?", "Degrees Celsius", ["Millilitres", "Seconds", "Metres"], answerPattern[28]),
    labQuestion("What should a conclusion use?", "Results from the investigation", ["Only a guess", "Only the title", "Only the equipment list"], answerPattern[29])
  ],
  "variables-year8": [
    labQuestion("What is the independent variable in an investigation?", "The variable deliberately changed", ["The variable measured", "A variable kept constant", "An unexpected result"], answerPattern[0]),
    labQuestion("What is the dependent variable?", "The variable measured to see the effect", ["The variable changed deliberately", "The risk assessment", "The control group only"], answerPattern[1]),
    labQuestion("What is a control variable?", "A variable kept constant for a fair test", ["The main variable changed", "The final pattern", "The conclusion"], answerPattern[2]),
    labQuestion("Why is controlling variables important?", "It makes it easier to link cause and effect", ["It means no results are needed", "It makes anomalies impossible", "It removes all risk"], answerPattern[3]),
    labQuestion("In testing fertiliser concentration and plant growth, what is the independent variable?", "Fertiliser concentration", ["Plant growth", "Height measured", "Average result"], answerPattern[4]),
    labQuestion("In testing fertiliser concentration and plant growth, what is the dependent variable?", "Increase in plant height", ["Fertiliser concentration", "Type of ruler", "Number of headings"], answerPattern[5]),
    labQuestion("Which is a suitable control variable for testing fertiliser and growth?", "Species of plant", ["Fertiliser concentration", "Plant height change", "Conclusion"], answerPattern[6]),
    labQuestion("What does repeatable mean?", "The same person gets similar results using the same method", ["A result is always large", "The test uses no equipment", "The graph is a bar chart"], answerPattern[7]),
    labQuestion("What does reproducible mean?", "Different people or methods get similar results", ["Only one result exists", "A result is copied from a book", "All variables are changed"], answerPattern[8]),
    labQuestion("Why calculate a mean average?", "To summarise repeat measurements", ["To remove the independent variable", "To avoid drawing tables", "To make data less reliable"], answerPattern[9]),
    labQuestion("What should you usually do with a clear anomaly before calculating a mean?", "Consider leaving it out and explain why", ["Always include it without comment", "Change it to match the pattern", "Delete all the results"], answerPattern[10]),
    labQuestion("Which type of graph is often best for continuous data?", "Line graph", ["Pie chart only", "Word cloud", "Flow chart"], answerPattern[11]),
    labQuestion("Which type of graph is often best for categories?", "Bar chart", ["Line graph only", "Circuit diagram", "Food web"], answerPattern[12]),
    labQuestion("What does range mean in a set of repeats?", "Highest value minus lowest value", ["Mean divided by time", "The first value only", "The most common label"], answerPattern[13]),
    labQuestion("What does precise measurement mean?", "Measurements are close together", ["Measurements are always true", "There are no units", "The apparatus is colourful"], answerPattern[14]),
    labQuestion("What does validity mean?", "The method tests what it is meant to test", ["The test is the quickest", "The graph uses bright colours", "The conclusion is long"], answerPattern[15]),
    labQuestion("How can a method improve precision?", "Use equipment with smaller scale divisions", ["Use fewer repeats", "Change two variables", "Stop recording units"], answerPattern[16]),
    labQuestion("Why write a clear method?", "So someone else could repeat the investigation", ["So the title is shorter", "So variables do not matter", "So no safety is needed"], answerPattern[17]),
    labQuestion("What should a results table include?", "Headings with units", ["Only drawings", "Only a conclusion", "Only apparatus names"], answerPattern[18]),
    labQuestion("In testing surface area and cooling, what might be measured?", "Temperature change over time", ["Surface area changed", "Container colour only", "Hypothesis wording"], answerPattern[19]),
    labQuestion("Which is a control variable when testing surface area and cooling?", "Starting temperature", ["Surface area", "Cooling rate", "Dependent variable"], answerPattern[20]),
    labQuestion("What is a hypothesis?", "A testable scientific idea or prediction", ["A list of hazards only", "A final score", "A random guess with no science"], answerPattern[21]),
    labQuestion("What does correlation mean?", "A relationship between two variables", ["A mistake in equipment", "A safety rule", "A type of stopwatch"], answerPattern[22]),
    labQuestion("Why does correlation not always prove causation?", "Another variable may be causing the pattern", ["Graphs are never useful", "Measurements have no units", "Variables cannot be controlled"], answerPattern[23]),
    labQuestion("What is the best reason to include a control group?", "To compare with the changed condition", ["To avoid using repeats", "To remove dependent variables", "To make every result zero"], answerPattern[24]),
    labQuestion("What is the dependent variable in testing exercise time and pulse rate?", "Pulse rate", ["Exercise time", "Class name", "Stopwatch brand"], answerPattern[25]),
    labQuestion("What is the independent variable in testing exercise time and pulse rate?", "Exercise time", ["Pulse rate", "Average pulse", "Resting result"], answerPattern[26]),
    labQuestion("Which factor should be controlled in a pulse rate investigation?", "Type of exercise", ["Exercise time", "Measured pulse", "Graph trend"], answerPattern[27]),
    labQuestion("What makes evidence stronger?", "Repeated results that show a clear pattern", ["One result with no units", "Changing several variables", "Ignoring anomalies"], answerPattern[28]),
    labQuestion("What should an evaluation discuss?", "How good the method was and how to improve it", ["Only the student's opinion", "Only the title", "Only the apparatus colour"], answerPattern[29])
  ],
  "planning-year9": [
    labQuestion("What is the first step when planning an investigation?", "Decide the question or aim", ["Draw the final graph", "Write the conclusion", "Pack away equipment"], answerPattern[0]),
    labQuestion("What makes a hypothesis useful?", "It is testable and links variables", ["It is impossible to measure", "It has no science idea", "It changes after every result"], answerPattern[1]),
    labQuestion("What should a method include?", "Clear steps, measurements and controls", ["Only a title", "Only a prediction", "Only the final answer"], answerPattern[2]),
    labQuestion("Why identify the independent variable before starting?", "So you know what to change deliberately", ["So you can avoid measuring", "So you can ignore controls", "So the conclusion comes first"], answerPattern[3]),
    labQuestion("Why identify the dependent variable?", "So you know what data to collect", ["So no table is needed", "So every value is controlled", "So safety is optional"], answerPattern[4]),
    labQuestion("Why plan control variables?", "To make the investigation valid", ["To make results random", "To change everything at once", "To avoid repeats"], answerPattern[5]),
    labQuestion("What is validity in experimental planning?", "Whether the method tests the intended relationship", ["Whether the result is colourful", "Whether the title is short", "Whether the test is fast"], answerPattern[6]),
    labQuestion("What is reliability?", "Getting similar results when measurements are repeated", ["Getting one result only", "Getting the largest number", "Using no equipment"], answerPattern[7]),
    labQuestion("How can reliability be improved?", "Repeat measurements and calculate a mean", ["Use fewer results", "Change several variables", "Remove all units"], answerPattern[8]),
    labQuestion("What is accuracy?", "Closeness to the true value", ["Closeness between repeats only", "How big the value is", "How neat the table is"], answerPattern[9]),
    labQuestion("How can accuracy be improved?", "Use suitable calibrated equipment", ["Guess readings quickly", "Use a broken scale", "Round every result to zero"], answerPattern[10]),
    labQuestion("What does precision describe?", "How close repeated readings are to each other", ["Whether a method is safe", "Whether the hypothesis is long", "Whether the graph is colourful"], answerPattern[11]),
    labQuestion("Why should a plan include a risk assessment?", "To identify hazards and reduce risks", ["To replace the results table", "To make the test harder", "To choose the dependent variable"], answerPattern[12]),
    labQuestion("What should a results table be planned with?", "Clear headings and units", ["Only empty boxes", "Only graph paper", "Only a conclusion"], answerPattern[13]),
    labQuestion("Why decide the range of independent variable values?", "To collect enough data to see a pattern", ["To avoid measuring the dependent variable", "To make every result the same", "To remove controls"], answerPattern[14]),
    labQuestion("Why should intervals between values be sensible?", "They help show trends without unnecessary data", ["They guarantee a perfect result", "They replace repeats", "They remove anomalies"], answerPattern[15]),
    labQuestion("What is a pilot study?", "A small trial to check the method works", ["The final conclusion", "A safety symbol", "A graph with no data"], answerPattern[16]),
    labQuestion("Why might a pilot study be useful?", "It can reveal problems before the main experiment", ["It proves the hypothesis automatically", "It means no repeats are needed", "It replaces all measurements"], answerPattern[17]),
    labQuestion("What is an anomaly?", "A result that does not fit the pattern", ["The dependent variable", "The apparatus list", "The control variable"], answerPattern[18]),
    labQuestion("How should anomalies be handled?", "Check for errors and explain any decision to exclude them", ["Always change them to fit", "Always ignore the whole experiment", "Never mention them"], answerPattern[19]),
    labQuestion("What makes a conclusion strong?", "It uses data and links back to the hypothesis", ["It is based only on opinion", "It avoids numbers", "It ignores the aim"], answerPattern[20]),
    labQuestion("What should an evaluation include?", "Strengths, weaknesses and improvements", ["Only copied background information", "Only the apparatus list", "Only the student's name"], answerPattern[21]),
    labQuestion("Which improvement would reduce random error?", "Take more repeat readings", ["Use fewer readings", "Change the aim", "Remove the units"], answerPattern[22]),
    labQuestion("Which improvement would reduce systematic error?", "Check or calibrate the measuring equipment", ["Ignore zero errors", "Use only one repeat", "Change the dependent variable"], answerPattern[23]),
    labQuestion("What is a zero error?", "A measuring instrument does not read zero when it should", ["The result is exactly zero", "There is no independent variable", "The table has no title"], answerPattern[24]),
    labQuestion("Why should sample size be considered?", "Larger samples can make evidence more representative", ["Smaller samples always prove more", "Sample size changes units", "Sample size replaces safety"], answerPattern[25]),
    labQuestion("What is the purpose of a control group?", "To provide a comparison condition", ["To make every variable change", "To avoid a method", "To remove the dependent variable"], answerPattern[26]),
    labQuestion("Why should units be chosen before collecting data?", "So measurements are consistent and clear", ["So numbers are not needed", "So repeats are impossible", "So variables disappear"], answerPattern[27]),
    labQuestion("Which plan is best for testing temperature and reaction rate?", "Change temperature, measure rate, keep concentration the same", ["Change temperature and concentration together", "Measure only the colour of the room", "Do one result with no controls"], answerPattern[28]),
    labQuestion("What is the best description of a well-planned experiment?", "A valid, safe method that collects enough reliable data", ["A quick method with no repeats", "A colourful graph before data", "A hypothesis with no measurements"], answerPattern[29])
  ]
};

function makeQuestionBank(rows) {
  return rows.map((row, index) => labQuestion(row[0], row[1], row[2], answerPattern[index]));
}

window.homeworkQuizApi = {
  answerPattern,
  labQuestion,
  labQuizBanks,
  classOptionsHtml,
  makeQuestionBank,
  populateClassSelect,
  convertHomepageQuizzesToLinks,
  quizCardHtml,
  renderQuiz,
  renderWeeklyLeaderboards,
  topicQuizBanks
};

topicQuizBanks["light-year7"] = makeQuestionBank([
  ["What type of energy is light?", "A form of energy we can see", ["A type of sound", "A kind of force", "A liquid chemical"]],
  ["How does light travel from a source?", "In straight lines", ["In circles", "Only through wires", "Only around corners"]],
  ["What is a light source?", "Something that gives out light", ["Something that only reflects light", "A dark material", "A shadow"]],
  ["Which is a natural light source?", "The Sun", ["A mirror", "The Moon", "A window"]],
  ["Which is a man-made light source?", "A torch", ["The Sun", "A rainbow", "A shadow"]],
  ["What happens when light reflects?", "It bounces off a surface", ["It disappears forever", "It becomes sound", "It turns into water"]],
  ["Which object is best at reflecting light?", "A mirror", ["Black card", "A brick", "Soil"]],
  ["What is refraction?", "Light changing direction as it enters a new material", ["Light bouncing off a mirror", "Light being blocked", "A material making light"]],
  ["What causes a shadow?", "An opaque object blocking light", ["A transparent object making light", "Sound waves", "A magnet"]],
  ["What does transparent mean?", "Lets light pass through clearly", ["Blocks all light", "Lets some light through but not clearly", "Gives out heat only"]],
  ["What does translucent mean?", "Lets some light through but not clearly", ["Lets all light through clearly", "Blocks all light", "Reflects every colour"]],
  ["What does opaque mean?", "Does not let light pass through", ["Lets all light through", "Lets some light through", "Is always shiny"]],
  ["What do we call a straight line showing light direction?", "A ray", ["A circuit", "A cell", "A force arrow"]],
  ["What enters our eyes so we can see objects?", "Light", ["Sound", "Air", "Electricity"]],
  ["Why can we see the Moon?", "It reflects light from the Sun", ["It makes its own bright light", "It is transparent", "It absorbs all light"]],
  ["What colour is white light made from?", "All colours of the rainbow", ["Only red", "Only blue", "No colours",]],
  ["What can split white light into colours?", "A prism", ["A switch", "A magnet", "A thermometer"]],
  ["What is the correct order start for rainbow colours?", "Red then orange", ["Blue then red", "Green then violet", "Black then white"]],
  ["Which material is usually transparent?", "Clear glass", ["Wood", "Brick", "Metal"]],
  ["Which material is usually opaque?", "Wood", ["Clean water", "Clear glass", "Air"]],
  ["What happens to light when it hits a black surface?", "Much of it is absorbed", ["It all passes through", "It becomes louder", "It makes a circuit"]],
  ["What happens to light when it hits a white surface?", "Much of it is reflected", ["It always vanishes", "It becomes electricity", "It freezes"]],
  ["Which is needed to make a clear shadow?", "A light source and opaque object", ["A battery and wire", "A beaker and acid", "A magnet and metal"]],
  ["If an object moves closer to a torch, what often happens to its shadow?", "It gets bigger", ["It disappears every time", "It turns transparent", "It becomes a sound"]],
  ["What does the angle of incidence describe?", "The angle of the incoming ray", ["The brightness of a lamp", "The colour of a prism", "The size of a battery"]],
  ["In reflection, what is equal to the angle of incidence?", "The angle of reflection", ["The shadow length", "The voltage", "The mass"]],
  ["Why do sunglasses reduce glare?", "They let less light reach the eyes", ["They make light travel faster", "They create light", "They turn light into sound"]],
  ["Which statement about light is correct?", "Light can travel through air", ["Light needs wires to travel", "Light only travels at night", "Light cannot be reflected"]],
  ["What is absorb?", "Take in light energy", ["Give out light", "Bounce off light", "Measure current"]],
  ["Why does a pencil look bent in water?", "Light is refracted at the water surface", ["The pencil melts", "Water is magnetic", "Light stops moving"]]
]);

topicQuizBanks["light-year9"] = makeQuestionBank([
  ["Which model best represents how light travels?", "Straight rays from a source", ["Curved current loops", "Random particles only", "Sound vibrations"]],
  ["Why are shadows evidence that light travels in straight lines?", "Opaque objects block the rays behind them", ["Transparent objects make bigger shadows", "Light travels through walls", "Sound blocks light"]],
  ["What is the normal in a reflection diagram?", "A line at 90 degrees to the surface", ["The reflected ray", "The light source", "The colour spectrum"]],
  ["What does the law of reflection state?", "Angle of incidence equals angle of reflection", ["Light always bends towards air", "White light has no colours", "Opaque materials transmit light"]],
  ["What happens when light passes from air into glass at an angle?", "It refracts", ["It always reflects only", "It becomes a shadow", "It stops completely"]],
  ["Why does refraction happen?", "Light changes speed between materials", ["Light becomes sound", "Glass gives out electricity", "The ray gets heavier"]],
  ["In a ray diagram, what does an arrow show?", "Direction of travel", ["Temperature", "Mass", "Charge"]],
  ["What is a virtual image in a plane mirror?", "An image that appears behind the mirror", ["A real object behind glass", "A shadow on the wall", "A light source inside the mirror"]],
  ["Which surface gives the clearest reflection?", "Smooth shiny surface", ["Rough black surface", "Transparent gas only", "Cracked soil"]],
  ["Why do rough surfaces give diffuse reflection?", "Rays scatter in many directions", ["Rays all leave at the same angle", "No light reaches them", "They are all transparent"]],
  ["Which material transmits most visible light clearly?", "Transparent material", ["Opaque material", "Magnetic material", "Insulating material"]],
  ["Which material absorbs or reflects light but does not transmit it?", "Opaque material", ["Transparent material", "Clear water", "Clear glass"]],
  ["What is dispersion?", "White light splitting into colours", ["Light being blocked", "A circuit branching", "A chemical reaction"]],
  ["Why does a prism produce a spectrum?", "Different colours refract by different amounts", ["It absorbs all colours equally", "It contains batteries", "It reflects sound"]],
  ["Which colour is refracted most in a prism?", "Violet", ["Red", "White", "Black"]],
  ["Which colour is refracted least in a prism?", "Red", ["Violet", "Indigo", "Blue"]],
  ["What is the main difference between luminous and non-luminous objects?", "Luminous objects emit light", ["Luminous objects only reflect light", "Non-luminous objects emit more light", "Non-luminous objects are always transparent"]],
  ["Why can we see a book?", "Light reflects from it into our eyes", ["It produces its own light", "Sound from it enters our eyes", "It refracts all light away"]],
  ["What happens to a ray entering a glass block along the normal?", "It continues without changing direction", ["It bends sharply", "It reflects back completely", "It splits into sound"]],
  ["What does absorption of light usually transfer energy to?", "Thermal store of the material", ["Electrical current only", "Sound waves only", "Mass of the ray"]],
  ["Which object is likely to absorb most light?", "Matte black card", ["White paper", "Mirror", "Clear glass"]],
  ["Which object is likely to reflect most light regularly?", "Polished mirror", ["Black cloth", "Rough stone", "Frosted glass"]],
  ["Why are periscopes useful?", "They use reflection to see around obstacles", ["They use batteries to bend sound", "They absorb all light", "They make objects opaque"]],
  ["What does a convex lens do to parallel light rays?", "Converges them", ["Always blocks them", "Turns them into current", "Makes them opaque"]],
  ["What does a concave lens do to parallel light rays?", "Diverges them", ["Converges them to one point only", "Stops reflection", "Creates a shadow source"]],
  ["What is the incident ray?", "The ray arriving at a surface", ["The ray leaving the surface", "The normal line", "The shadow edge"]],
  ["What is the reflected ray?", "The ray leaving after reflection", ["The ray entering glass only", "The normal line", "The light source"]],
  ["What is the boundary in refraction?", "The surface between two materials", ["The battery terminal", "The darkest shadow", "The colour red"]],
  ["Why can a transparent object still be hard to see?", "Most light passes through it", ["It emits no light ever", "It blocks every ray", "It has no particles"]],
  ["Which statement is most accurate?", "Light behaviour can be modelled using ray diagrams", ["Light cannot be modelled", "Light always curves around opaque objects", "Light only travels in water"]]
]);

topicQuizBanks["series-parallel-year8"] = makeQuestionBank([
  ["What must a circuit have for current to flow?", "A complete loop", ["A gap", "Only one wire", "No power source"]],
  ["What provides energy in a simple circuit?", "Cell or battery", ["Lamp", "Switch only", "Ammeter"]],
  ["What does a lamp do in a circuit?", "Transfers electrical energy to light", ["Stores charge forever", "Measures current", "Opens the circuit"]],
  ["What is current?", "Flow of electric charge", ["Energy stored in a cell", "Length of a wire", "Brightness only"]],
  ["What unit is current measured in?", "Amps", ["Volts", "Ohms", "Watts per hour"]],
  ["What is voltage?", "Energy transferred per unit charge", ["Amount of wire", "Number of lamps", "Speed of sound"]],
  ["What unit is voltage measured in?", "Volts", ["Amps", "Newtons", "Degrees Celsius"]],
  ["What does a switch do?", "Opens or closes a circuit", ["Provides energy", "Measures voltage", "Makes charge disappear"]],
  ["What is a series circuit?", "Components in one loop", ["Components on separate branches", "A circuit with no cell", "A broken circuit"]],
  ["What is a parallel circuit?", "Components on separate branches", ["Components in one single line only", "A circuit with no current", "A circuit made only of switches"]],
  ["How many paths does current have in a series circuit?", "One path", ["Two or more paths", "No paths", "Infinite paths"]],
  ["How many paths does current have in a parallel circuit?", "More than one path", ["Only one path", "No path", "Only through the battery"]],
  ["What happens if one lamp breaks in a series circuit?", "All lamps go off", ["Other lamps stay on", "Current increases forever", "Battery becomes a switch"]],
  ["What happens if one lamp breaks in a parallel circuit?", "Other branches can still work", ["All branches must stop", "The circuit becomes series", "Voltage disappears"]],
  ["How does current behave in a simple series circuit?", "It is the same everywhere", ["It is used up by each lamp", "It only flows near the cell", "It is zero in wires"]],
  ["How does current behave at a parallel junction?", "It splits between branches", ["It disappears", "It all goes backwards", "It becomes voltage"]],
  ["How is voltage shared in a series circuit?", "Shared between components", ["Same full voltage across each branch", "Always zero", "Used up before the first lamp"]],
  ["How is voltage arranged in parallel branches?", "Same voltage across each branch", ["Shared equally between all wires only", "No voltage in branches", "Only one branch has voltage"]],
  ["Which circuit type is used for most home lighting?", "Parallel", ["Series", "Broken", "Single wire only"]],
  ["Why are home lights usually in parallel?", "One light can fail while others work", ["It uses no energy", "It needs no wires", "It has no voltage"]],
  ["What does a cell symbol show?", "A long and short line", ["A circle with a cross", "A zigzag only", "A triangle"]],
  ["What is the circuit symbol for a lamp?", "Circle with a cross", ["Long and short line", "Open gap only", "Straight line with A"]],
  ["What instrument measures current?", "Ammeter", ["Voltmeter", "Thermometer", "Balance"]],
  ["How is an ammeter connected?", "In series", ["In parallel only", "Not in the circuit", "Across the cell only"]],
  ["What instrument measures voltage?", "Voltmeter", ["Ammeter", "Stopwatch", "Measuring cylinder"]],
  ["How is a voltmeter connected?", "In parallel", ["In series only", "Inside the cell", "As a switch"]],
  ["If a switch is open, what happens?", "Current stops flowing", ["Current gets bigger", "Voltage turns into mass", "The circuit is complete"]],
  ["What is resistance?", "Opposition to current", ["Flow of water", "Energy source", "A circuit diagram"]],
  ["Adding more lamps in series usually makes lamps what?", "Dimmer", ["Brighter", "Invisible", "Hotter than the Sun"]],
  ["Adding another parallel branch usually gives current what?", "Another path to flow", ["No path", "Only one route", "No energy source"]]
]);

topicQuizBanks["speed-distance-time-year8"] = makeQuestionBank([
  ["What does speed tell us?", "How fast something is moving", ["How heavy something is", "How bright something is", "How hot something is"]],
  ["What does distance mean?", "How far something travels", ["How long something takes", "How fast something moves", "How much energy it has"]],
  ["What does time measure?", "How long something takes", ["How far it travels", "How fast it moves", "How much force acts"]],
  ["What is the formula for speed?", "Speed = distance divided by time", ["Speed = distance x time", "Speed = time divided by distance", "Speed = mass x time"]],
  ["What is the formula for distance?", "Distance = speed x time", ["Distance = speed divided by time", "Distance = time divided by speed", "Distance = speed plus time"]],
  ["What is the formula for time?", "Time = distance divided by speed", ["Time = speed divided by distance", "Time = distance x speed", "Time = speed plus distance"]],
  ["Which unit is often used for speed in science?", "Metres per second", ["Metres", "Seconds", "Kilograms"]],
  ["Which unit is used for distance?", "Metres", ["Seconds", "Metres per second", "Amps"]],
  ["Which unit is used for time?", "Seconds", ["Metres", "Newtons", "Kilometres per hour only"]],
  ["A car travels 100 m in 10 s. What is its speed?", "10 m/s", ["1000 m/s", "90 m/s", "1 m/s"]],
  ["A runner travels 50 m in 5 s. What is the speed?", "10 m/s", ["250 m/s", "45 m/s", "5 m/s"]],
  ["A cyclist travels at 4 m/s for 20 s. How far do they travel?", "80 m", ["5 m", "24 m", "16 m"]],
  ["A train travels at 30 m/s for 10 s. What distance does it travel?", "300 m", ["3 m", "40 m", "20 m"]],
  ["A dog runs 60 m at 5 m/s. How long does it take?", "12 s", ["300 s", "55 s", "65 s"]],
  ["A swimmer moves 25 m at 2.5 m/s. How long does it take?", "10 s", ["62.5 s", "22.5 s", "27.5 s"]],
  ["What does a horizontal line on a distance-time graph show?", "The object is stationary", ["The object is speeding up", "The object is returning home", "The object is getting heavier"]],
  ["What does a straight sloping line on a distance-time graph show?", "Constant speed", ["No movement", "Changing mass", "No time passing"]],
  ["What does a steeper line on a distance-time graph mean?", "Greater speed", ["Lower speed", "Shorter distance only", "Less time only"]],
  ["How do you convert hours to seconds?", "Multiply by 3600", ["Divide by 3600", "Multiply by 60 only", "Divide by 3.6"]],
  ["How do you convert minutes to seconds?", "Multiply by 60", ["Divide by 60", "Multiply by 3600", "Divide by 3.6"]],
  ["How do you convert m/s to km/h?", "Multiply by 3.6", ["Divide by 3.6", "Multiply by 3600", "Divide by 60"]],
  ["How do you convert km/h to m/s?", "Divide by 3.6", ["Multiply by 3.6", "Divide by 3600", "Multiply by 60"]],
  ["Why must units match before using a formula?", "So the calculation gives the correct unit", ["So the number is always bigger", "So time disappears", "So distance becomes mass"]],
  ["A car travels 180 m in 15 s. What is its speed?", "12 m/s", ["2700 m/s", "195 m/s", "165 m/s"]],
  ["A plane travels 960 km in 2 h. What is its speed?", "480 km/h", ["1920 km/h", "958 km/h", "962 km/h"]],
  ["A boat travels at 18 km/h for 0.5 h. How far does it travel?", "9 km", ["36 km", "18.5 km", "17.5 km"]],
  ["A cyclist travels 240 m at 8 m/s. How long does it take?", "30 s", ["1920 s", "248 s", "232 s"]],
  ["What is average speed?", "Total distance divided by total time", ["Total time divided by distance", "Fastest speed only", "Distance plus time"]],
  ["Why do road speed limits use speed?", "They tell drivers the maximum speed allowed", ["They measure car mass", "They show fuel type", "They measure tyre size"]],
  ["What is the best first step in a speed calculation?", "Identify distance and time with units", ["Guess the answer", "Ignore the units", "Draw a cell diagram"]]
]);

topicQuizBanks["reproduction-year7"] = makeQuestionBank([
  ["What is ovulation?", "An egg is released from an ovary", ["A baby is born", "Sperm are made", "The womb lining sheds"]],
  ["Where are eggs produced?", "Ovaries", ["Testes", "Penis", "Bladder"]],
  ["What is fertilisation?", "A sperm and egg join together", ["The womb lining leaves the body", "An egg leaves an ovary", "A hormone is made"]],
  ["Where does fertilisation usually happen?", "Oviduct", ["Stomach", "Bladder", "Lung"]],
  ["What is the uterus also called?", "Womb", ["Ovary", "Testis", "Sperm duct"]],
  ["What happens in the uterus if an egg is fertilised?", "An embryo can grow", ["Sperm are made", "Food is digested", "Air is breathed in"]],
  ["What happens if the egg is not fertilised?", "The womb lining is shed in a period", ["A baby always grows", "The ovaries disappear", "The sperm become eggs"]],
  ["What is menstruation?", "The lining of the womb leaving the body", ["Egg and sperm joining", "A sperm being made", "A baby being born"]],
  ["How long is one cycle often described as?", "About 28 days", ["About 2 days", "About 100 days", "About 1 year"]],
  ["Which cell is made in the testes?", "Sperm cell", ["Egg cell", "Red blood cell", "Root hair cell"]],
  ["What is the male gamete called?", "Sperm", ["Egg", "Embryo", "Hormone"]],
  ["What is the female gamete called?", "Egg", ["Sperm", "Testis", "Penis"]],
  ["What is an embryo?", "Early stage of a baby after fertilisation", ["An unfertilised egg", "A period", "A hormone only"]],
  ["What do hormones do?", "Send chemical messages around the body", ["Carry oxygen only", "Digest food", "Make bones move"]],
  ["Which hormone helps thicken the womb lining?", "Oestrogen", ["Oxygen", "Amylase", "Bile"]],
  ["Which hormone helps keep the womb lining thick?", "Progesterone", ["Insulin only", "Carbon dioxide", "Starch"]],
  ["What does LH help cause?", "Ovulation", ["Digestion", "Breathing", "Photosynthesis"]],
  ["What does FSH help do?", "Makes an egg start to grow", ["Breaks down starch", "Pumps blood", "Carries oxygen"]],
  ["What is the oviduct also called?", "Fallopian tube", ["Womb", "Ovary", "Vagina"]],
  ["What does the ovary produce?", "Eggs and hormones", ["Sperm only", "Urine", "Air"]],
  ["What is the role of sperm?", "Fertilise an egg", ["Make the womb lining", "Release eggs", "Digest food"]],
  ["What is contraception used for?", "To help prevent pregnancy", ["To make photosynthesis faster", "To increase speed", "To digest food"]],
  ["What is pregnancy?", "When a fertilised egg develops in the womb", ["When no egg is released", "When the womb lining sheds", "When sperm are made"]],
  ["Why do cycles vary between people?", "Everyone's body is different", ["All cycles are exactly 28 days", "Cycles are controlled by light only", "Cycles never change"]],
  ["What is puberty?", "A stage when the body changes towards adulthood", ["A type of cell", "A disease only", "A circuit part"]],
  ["Which organ releases an egg?", "Ovary", ["Uterus", "Vagina", "Sperm duct"]],
  ["What leaves the ovary during ovulation?", "An egg", ["A sperm", "A baby", "A hormone tablet"]],
  ["What happens after fertilisation?", "The fertilised egg can settle in the womb lining", ["The egg is always shed immediately", "Sperm are made in the ovary", "The uterus becomes a testis"]],
  ["Who should students talk to with worries about reproduction?", "A trusted adult or doctor", ["Only social media", "No one", "A stranger online"]],
  ["What is the reproductive cycle for?", "Preparing the body for possible pregnancy", ["Moving oxygen around the body", "Making electrical current", "Breaking down food"]]
]);

topicQuizBanks["reproduction-year9"] = makeQuestionBank([
  ["What is the role of ovulation in the reproductive cycle?", "It releases a mature egg from an ovary", ["It sheds the womb lining", "It produces sperm", "It breaks down hormones"]],
  ["Where does fertilisation most commonly occur?", "In the oviduct", ["In the ovary", "In the vagina", "In the bladder"]],
  ["What is produced when a sperm nucleus joins with an egg nucleus?", "A fertilised egg", ["A period", "A hormone", "An unfertilised egg"]],
  ["What is implantation?", "An embryo settling into the womb lining", ["An egg leaving the ovary", "The lining being shed", "Sperm being produced"]],
  ["Why does the womb lining thicken?", "To prepare for possible implantation", ["To make sperm", "To digest nutrients", "To release oxygen"]],
  ["What happens to the lining if fertilisation does not occur?", "It breaks down and is lost as menstruation", ["It becomes an embryo", "It turns into an ovary", "It makes sperm"]],
  ["What is a typical length for the menstrual cycle?", "About 28 days", ["About 2 hours", "About 7 months", "Exactly 365 days"]],
  ["Why is 'about 28 days' only a guide?", "Cycle length can vary between people", ["All cycles are identical", "Hormones are not involved", "Ovulation never changes"]],
  ["Which hormone is linked to egg maturation?", "FSH", ["Amylase", "Bile", "Haemoglobin"]],
  ["Which hormone surge triggers ovulation?", "LH", ["Oxygen", "Glucose", "Carbon dioxide"]],
  ["Which hormone thickens the uterus lining?", "Oestrogen", ["Lipase", "Pepsin", "Starch"]],
  ["Which hormone maintains the uterus lining?", "Progesterone", ["Chlorophyll", "Insulin only", "Water"]],
  ["What is the uterus?", "Where an embryo can develop", ["Where sperm are made", "Where urine is stored", "Where eggs are made"]],
  ["What is the ovary?", "An organ that produces eggs and hormones", ["A tube carrying sperm", "A place where gas exchange occurs", "A muscle in the arm"]],
  ["What is the oviduct?", "A tube where the egg travels and fertilisation may happen", ["A gland that makes sperm", "The lining shed in a period", "The male gamete"]],
  ["What is a gamete?", "A sex cell", ["A hormone", "A period", "A whole organ system"]],
  ["What is the male gamete?", "Sperm", ["Egg", "Embryo", "Uterus"]],
  ["What is the female gamete?", "Egg", ["Sperm", "Testis", "Sperm duct"]],
  ["Why are millions of sperm released?", "Only a small number reach the egg", ["All must fertilise the egg", "They become hormones", "They form the womb lining"]],
  ["What is an embryo?", "Early developing organism after fertilisation", ["A hormone from the ovary", "A sperm cell", "An unfertilised egg"]],
  ["What is menstruation?", "Loss of the uterus lining when no pregnancy occurs", ["Fusion of gametes", "Egg release from the ovary", "Growth of sperm in testes"]],
  ["What is contraception designed to do?", "Reduce the chance of pregnancy", ["Trigger ovulation every day", "Make all cycles identical", "Stop all hormones permanently"]],
  ["Why do hormones count as chemical messengers?", "They travel in blood and affect target organs", ["They are electrical wires", "They digest proteins", "They are light rays"]],
  ["What is the pituitary gland's role in the cycle?", "It releases hormones such as FSH and LH", ["It stores sperm", "It grows the embryo", "It sheds the uterus lining"]],
  ["What does ejaculation release?", "Semen containing sperm", ["Eggs", "The uterus lining", "Ovaries"]],
  ["Which structure carries sperm away from the testes?", "Sperm duct", ["Oviduct", "Ovary", "Uterus"]],
  ["What does fertilise mean?", "When sperm and egg join", ["When the lining sheds", "When an egg is released", "When a hormone is destroyed"]],
  ["What is pregnancy?", "Development of an embryo or fetus in the uterus", ["A period", "The production of sperm", "The release of an egg only"]],
  ["Which statement about reproductive cycles is correct?", "They are controlled by hormones and can vary", ["They are exactly the same for everyone", "They have no link to hormones", "They only happen in males"]],
  ["What is the best scientific summary of the cycle?", "It coordinates egg release and preparation of the uterus", ["It only makes sperm", "It is a digestion process", "It makes electrical energy"]]
]);

topicQuizBanks["food-chains-year7"] = makeQuestionBank([
  ["What is an ecosystem?", "Living things and their non-living environment", ["Only one animal", "A circuit diagram", "A chemical reaction"]],
  ["What is a habitat?", "The natural home of an organism", ["A food made by plants", "A type of predator", "A graph line"]],
  ["What is a producer?", "An organism that makes its own food", ["An animal that hunts", "An organism that eats plants", "A decomposer only"]],
  ["Which organism is usually a producer?", "Grass", ["Fox", "Snake", "Hawk"]],
  ["What is a consumer?", "An organism that gets energy by eating other organisms", ["A plant making glucose", "Sunlight", "A non-living factor"]],
  ["What do arrows in a food chain show?", "Direction of energy flow", ["Which animal is biggest", "Direction animals walk", "Where water flows"]],
  ["In grass -> rabbit -> fox, what is the producer?", "Grass", ["Rabbit", "Fox", "All of them"]],
  ["In grass -> rabbit -> fox, what is the primary consumer?", "Rabbit", ["Grass", "Fox", "Sunlight"]],
  ["In grass -> rabbit -> fox, what is the predator?", "Fox", ["Grass", "Rabbit", "Soil"]],
  ["What is prey?", "An animal hunted and eaten by another animal", ["An animal that always eats plants", "A plant that makes food", "A decomposer"]],
  ["What is a predator?", "An animal that hunts and eats other animals", ["An organism that makes sunlight", "A type of plant", "A non-living factor"]],
  ["What does a food web show?", "Many connected food chains", ["One straight food chain only", "Only producers", "Only rocks and water"]],
  ["Why are food webs more realistic than food chains?", "Organisms often eat more than one thing", ["They have no arrows", "They ignore energy", "They show only one organism"]],
  ["Where does most energy in a food chain originally come from?", "The Sun", ["The soil", "The top predator", "The moon"]],
  ["What happens to energy as it moves along a food chain?", "Some is lost at each stage", ["It all stays forever", "It doubles each time", "It becomes massless"]],
  ["What is a decomposer?", "An organism that breaks down dead organisms and waste", ["A top predator", "A plant that photosynthesises", "A herbivore"]],
  ["Which organisms can be decomposers?", "Bacteria and fungi", ["Only foxes", "Only birds", "Only green plants"]],
  ["Why are decomposers important?", "They return nutrients to the soil", ["They remove sunlight", "They stop all food chains", "They make predators extinct"]],
  ["What is interdependence?", "Living things depending on each other", ["Animals living alone with no links", "A type of battery", "A unit of speed"]],
  ["What might happen if producers are removed?", "Consumers may have less food", ["Consumers will all make their own food", "Energy flow increases", "Predators become plants"]],
  ["What is competition?", "Organisms needing the same limited resources", ["Organisms always helping each other", "A type of reflection", "A food test"]],
  ["Which resource might animals compete for?", "Food", ["Circuit symbols", "Glass", "Magnesium"]],
  ["Which resource might plants compete for?", "Light", ["Sperm", "Voltage", "Sound only"]],
  ["What is a population?", "All organisms of one species in an area", ["All non-living things", "Only one animal", "A single food chain"]],
  ["What is a community?", "All the populations living in an area", ["Only one population", "Only rocks and water", "A battery and wires"]],
  ["What is a top predator?", "A predator with no predators in that food chain", ["A producer", "A decomposer only", "A prey animal"]],
  ["What could pollution do to an ecosystem?", "Harm organisms and change food webs", ["Always increase biodiversity", "Make all animals producers", "Stop energy loss"]],
  ["What could overfishing remove?", "Too many fish from a food web", ["Sunlight", "All plants", "All decomposers"]],
  ["What is biodiversity?", "The variety of living organisms", ["The speed of an animal", "A circuit type", "A state of matter"]],
  ["Why is biodiversity useful?", "It helps ecosystems stay stable", ["It makes every organism identical", "It removes all competition", "It stops food chains"]]
]);

topicQuizBanks["food-chains-year9"] = makeQuestionBank([
  ["What is the best definition of an ecosystem?", "A community interacting with non-living environmental factors", ["One predator only", "A diagram with no living things", "A group of identical cells"]],
  ["Which pair includes biotic and abiotic factors?", "Plants and water", ["Two foxes", "Two rabbits", "Grass and algae"]],
  ["Why are producers essential in most food webs?", "They convert light energy into chemical energy", ["They hunt prey", "They recycle all toxins", "They are always top predators"]],
  ["What does biomass mean in a food chain?", "Mass of living material", ["Speed of movement", "Number of habitats only", "Amount of rainfall"]],
  ["Why does biomass usually decrease along a food chain?", "Energy is lost through respiration and waste", ["Energy is created at each stage", "Predators always weigh less", "Plants contain no energy"]],
  ["What does an arrow represent in a food chain?", "Energy transfer to the next organism", ["Movement direction of the predator", "Size of the organism", "Age of the organism"]],
  ["What is a trophic level?", "A feeding level in a food chain", ["A type of habitat", "A mutation", "A hormone level"]],
  ["Which trophic level is a producer?", "First trophic level", ["Second", "Third", "Fourth only"]],
  ["What is a primary consumer?", "An organism that eats producers", ["An organism eaten by plants", "A top predator", "A decomposer only"]],
  ["What is a secondary consumer?", "An organism that eats primary consumers", ["A plant", "Sunlight", "A fungus only"]],
  ["Why can a change in one population affect others?", "Food webs show interdependence", ["Populations never interact", "Energy starts with predators", "Abiotic factors do not matter"]],
  ["What could happen if a predator population falls?", "Prey numbers may increase", ["Prey always disappear instantly", "Producers stop photosynthesis", "Decomposers vanish"]],
  ["What could happen if prey numbers fall?", "Predators may have less food", ["Predators become producers", "Energy transfer increases forever", "The habitat becomes non-living"]],
  ["Why are decomposers vital in ecosystems?", "They recycle nutrients from dead material", ["They create sunlight", "They stop all decay", "They are always herbivores"]],
  ["Which would be an abiotic factor?", "Temperature", ["Fox", "Grass", "Bacteria"]],
  ["Which would be a biotic factor?", "Predators", ["Light intensity", "Water availability", "Soil pH"]],
  ["What is a niche?", "An organism's role in an ecosystem", ["A graph axis", "A unit of energy", "A type of circuit"]],
  ["What is competition between species called?", "Interspecific competition", ["Intraspecific competition", "Photosynthesis", "Fertilisation"]],
  ["What is competition within one species called?", "Intraspecific competition", ["Interdependence only", "Refraction", "Neutralisation"]],
  ["Why can invasive species affect food webs?", "They may outcompete native species", ["They are always decomposers", "They cannot reproduce", "They add unlimited energy"]],
  ["What does habitat destruction often reduce?", "Biodiversity", ["All competition", "All energy loss", "All consumers only"]],
  ["Why can pesticides affect top predators?", "Toxins can build up along food chains", ["Predators photosynthesise", "Pesticides become sunlight", "Top predators are abiotic"]],
  ["What is bioaccumulation?", "Build-up of substances in organisms over time", ["Energy being created", "Prey numbers doubling every hour", "Water turning to gas"]],
  ["What is conservation?", "Protecting species and habitats", ["Removing all producers", "Increasing pollution", "Stopping reproduction"]],
  ["Why are food webs useful models?", "They show multiple feeding relationships", ["They show exact population sizes always", "They remove decomposers", "They ignore energy flow"]],
  ["What is a limitation of food web diagrams?", "They do not show exact energy amounts", ["They cannot include animals", "They only show circuits", "They always show all organisms"]],
  ["Which process adds energy to most ecosystems?", "Photosynthesis", ["Combustion in animals", "Condensation", "Melting"]],
  ["Which process releases energy in consumers?", "Respiration", ["Photosynthesis only", "Freezing", "Evaporation"]],
  ["Why is a stable ecosystem balanced?", "Population changes are kept within limits by interactions", ["No organisms reproduce", "Abiotic factors never change", "Only one species exists"]],
  ["What is the best summary of a food web?", "A network of feeding relationships and energy transfers", ["A list of organs", "A circuit with branches", "A table of elements"]]
]);

topicQuizBanks["variation-year7"] = makeQuestionBank([
  ["What is variation?", "Differences between individuals", ["All organisms being identical", "A type of circuit", "A food chain arrow"]],
  ["Which is an example of variation?", "Different eye colours", ["All pupils having the same height", "A lamp lighting", "Water boiling"]],
  ["What can cause inherited variation?", "Genes from parents", ["Only exercise", "Only sunlight", "Only food webs"]],
  ["What can cause environmental variation?", "Diet or lifestyle", ["Only genes", "Only chromosomes", "Only gametes"]],
  ["Which variation is mainly inherited?", "Natural eye colour", ["Language spoken", "A scar", "A suntan"]],
  ["Which variation is mainly environmental?", "A scar", ["Blood group", "Inherited eye colour", "Natural hair colour"]],
  ["What is an adaptation?", "A feature that helps an organism survive", ["A type of food web", "A broken circuit", "A state change"]],
  ["Why does a cactus have spines?", "To reduce water loss and protect it", ["To swim faster", "To reflect sound", "To digest food"]],
  ["Why does a polar bear have thick fur?", "To keep warm", ["To fly", "To absorb soil", "To make eggs"]],
  ["What is natural selection?", "Better adapted organisms are more likely to survive and reproduce", ["All organisms survive equally", "A plant making food", "A chemical equation"]],
  ["What does survival of the fittest mean?", "Best adapted organisms survive and reproduce", ["Strongest muscles always win", "Only largest animals survive", "All prey disappear"]],
  ["Why is variation important for natural selection?", "Some individuals may be better suited to conditions", ["It makes all individuals identical", "It stops reproduction", "It removes adaptations"]],
  ["What is a species?", "Organisms that can reproduce to make fertile offspring", ["All animals in a habitat", "Only predators", "Only producers"]],
  ["What is inherited?", "Passed from parents to offspring", ["Always learned at school", "Always caused by diet", "Always temporary"]],
  ["What are offspring?", "The young of organisms", ["Predators only", "Dead leaves", "Non-living factors"]],
  ["What is competition?", "Organisms competing for limited resources", ["Organisms always sharing equally", "Light bending", "A hormone message"]],
  ["Which resource do animals often compete for?", "Food", ["Voltage", "Glass", "Symbols"]],
  ["Which resource do plants often compete for?", "Water", ["Sperm", "Sound", "Current"]],
  ["What could happen to organisms not well adapted?", "They may be less likely to survive", ["They always reproduce most", "They become non-living", "They stop needing food"]],
  ["Over many generations, what can natural selection change?", "The features common in a population", ["The speed of light", "The unit of time", "The definition of habitat"]],
  ["What is camouflage?", "Colouring that helps an organism blend in", ["A way to make light", "A type of battery", "A food test"]],
  ["Why is camouflage useful to prey?", "It can help them avoid predators", ["It helps them produce light", "It stops them needing food", "It makes them transparent"]],
  ["Why is a duck's oily feather adaptation useful?", "It helps repel water", ["It helps it breathe underwater only", "It makes it a producer", "It stops movement"]],
  ["What is biodiversity?", "Variety of living things", ["A single species", "A unit of speed", "A type of wire"]],
  ["What can reduce biodiversity?", "Habitat destruction", ["Conservation", "More habitats", "Protecting species"]],
  ["What is extinction?", "When a species no longer exists", ["When an animal sleeps", "When a plant grows", "When a circuit opens"]],
  ["Why might longer-necked giraffes survive better in some environments?", "They can reach more food", ["They are always invisible", "They need no water", "They are decomposers"]],
  ["What is selective pressure?", "An environmental factor affecting survival", ["A unit of distance", "A cell part", "A type of reflection"]],
  ["What is evolution?", "Change in inherited features over generations", ["A one-day change", "A change of state", "A light ray bending"]],
  ["Which statement is correct?", "Adaptations can help organisms survive in their habitats", ["Adaptations are always harmful", "Variation never happens", "All organisms are identical"]]
]);

topicQuizBanks["variation-year9"] = makeQuestionBank([
  ["What is variation within a population?", "Differences between individuals of the same species", ["Only differences between habitats", "The number of trophic levels", "A type of circuit"]],
  ["What is genetic variation caused by?", "Different alleles inherited from parents", ["Only diet", "Only rainfall", "Only exercise"]],
  ["What is environmental variation caused by?", "Conditions and experiences during life", ["Only inherited alleles", "Only chromosomes", "Only fertilisation"]],
  ["Which trait is strongly genetic?", "Blood group", ["Language spoken", "A scar", "Fitness from training"]],
  ["Which trait is strongly environmental?", "A suntan", ["Blood group", "Natural eye colour", "Inherited sex chromosomes"]],
  ["What is continuous variation?", "Variation with a range of values", ["Only two categories", "No differences", "Variation only in plants"]],
  ["What is discontinuous variation?", "Variation in distinct categories", ["A smooth range only", "No categories", "Only height"]],
  ["Which is continuous variation?", "Height", ["Blood group", "Eye colour categories", "Attached or unattached earlobes only"]],
  ["Which is discontinuous variation?", "Blood group", ["Mass", "Arm length", "Foot length"]],
  ["What is an adaptation?", "A feature increasing survival or reproductive success", ["A temporary mistake only", "A circuit component", "A food chain diagram"]],
  ["What is natural selection?", "Differential survival and reproduction due to advantageous features", ["All organisms reproducing equally", "A plant absorbing water", "A decomposer breaking waste"]],
  ["What is selection pressure?", "A factor that affects survival and reproduction", ["The number of atoms", "A measuring unit", "An electrical symbol"]],
  ["Why does variation matter for natural selection?", "Selection can act on differences between individuals", ["It makes all organisms identical", "It prevents inheritance", "It stops competition"]],
  ["What must happen for an adaptation to become more common?", "Organisms with it reproduce and pass it on", ["It must be learned by adults only", "It must be caused by weather only", "It must not be inherited"]],
  ["What is meant by survival of the fittest?", "Best adapted individuals leave more offspring", ["Largest individuals always survive", "Fastest organisms always win", "All organisms survive"]],
  ["Why can camouflage be advantageous?", "It can reduce detection by predators or prey", ["It makes animals photosynthesise", "It removes all variation", "It stops reproduction"]],
  ["Why can antibiotic resistance spread?", "Resistant bacteria survive and reproduce", ["Antibiotics create unlimited food", "All bacteria die equally", "Resistance is never inherited"]],
  ["What is overproduction in natural selection?", "More offspring are produced than can survive", ["No offspring are produced", "All offspring survive", "Only predators reproduce"]],
  ["What causes competition in populations?", "Limited resources", ["Unlimited food", "No predators", "No variation"]],
  ["Which resource might animals compete for?", "Mates", ["Circuit symbols", "Glassware", "State symbols"]],
  ["Which resource might plants compete for?", "Light", ["Sperm", "Voltage", "Amps"]],
  ["What is inheritance?", "Passing genetic information to offspring", ["Learning a language", "Getting a scar", "Changing state"]],
  ["What is evolution?", "Change in inherited characteristics over generations", ["An individual choosing to change", "A one-hour change", "A food web losing arrows"]],
  ["Why does natural selection take many generations?", "Inherited features change in frequency over reproduction", ["Adults instantly transform", "Genes disappear each day", "Habitats cannot change"]],
  ["What does extinction mean?", "No living members of a species remain", ["A species moves habitat", "A predator hunts", "A plant photosynthesises"]],
  ["What can make extinction more likely?", "Rapid environmental change", ["High variation and suitable adaptations", "Stable habitat", "Successful reproduction"]],
  ["Why is biodiversity important?", "It supports stable ecosystems and resources", ["It makes all organisms identical", "It prevents food webs", "It removes producers"]],
  ["How can humans reduce biodiversity?", "Deforestation and pollution", ["Creating habitats", "Conservation", "Reducing waste"]],
  ["What is a mutation?", "A change in genetic material", ["A type of food chain", "A habitat", "A circuit branch"]],
  ["Which summary best describes natural selection?", "Variation, competition, survival, reproduction and inheritance", ["Photosynthesis, digestion and breathing", "Melting, freezing and boiling", "Current, voltage and resistance"]]
]);

topicQuizBanks["displacement-year7"] = makeQuestionBank([
  ["What is a chemical reaction?", "A change that makes new substances", ["A change in shape only", "A substance melting only", "A mixture being stirred"]], 
  ["What is a reactant?", "A substance you start with in a reaction", ["A substance made at the end", "A piece of apparatus", "A safety symbol"]], 
  ["What is a product?", "A new substance made in a reaction", ["A starting substance", "A metal that never reacts", "A measuring unit"]], 
  ["What does reactivity mean?", "How easily a substance reacts", ["How heavy a substance is", "How shiny a substance is", "How cold a substance is"]], 
  ["What is a displacement reaction?", "A more reactive metal takes the place of a less reactive metal", ["A metal changes state", "A liquid evaporates", "Two gases are filtered"]], 
  ["Which metal is more reactive: zinc or copper?", "Zinc", ["Copper", "They are always equal", "Neither can react"]], 
  ["What happens when zinc is placed in copper sulfate solution?", "Copper can be displaced", ["Zinc turns into water", "No atoms are present", "The solution becomes a gas only"]], 
  ["Which metal is less reactive than zinc?", "Copper", ["Magnesium", "Calcium", "Potassium"]], 
  ["Why does copper not displace zinc from zinc sulfate?", "Copper is less reactive than zinc", ["Copper is a gas", "Zinc sulfate contains no zinc", "Copper is always magnetic"]], 
  ["Which sign might show a chemical reaction has happened?", "Bubbles are produced", ["The same substances stay unchanged", "Nothing changes at all", "The beaker label changes"]], 
  ["What does the law of conservation of mass say?", "Mass is not created or destroyed", ["Mass always disappears", "Products have no mass", "Reactants are always heavier"]], 
  ["In a word equation, where do reactants go?", "On the left", ["On the right", "Under the arrow", "Inside the thermometer"]], 
  ["In a word equation, where do products go?", "On the right", ["On the left", "Above the title", "Inside a magnet"]], 
  ["What does the arrow in a word equation mean?", "Reacts to make", ["Is colder than", "Is measured by", "Is filtered by"]], 
  ["Which metal is very reactive?", "Potassium", ["Copper", "Silver", "Gold"]], 
  ["Which metal is very unreactive?", "Gold", ["Potassium", "Sodium", "Calcium"]], 
  ["What is formed when a metal reacts with oxygen?", "A metal oxide", ["A metal chloride", "A metal sulfate", "A new element"]], 
  ["What gas can be made when some metals react with acids?", "Hydrogen", ["Oxygen", "Nitrogen", "Carbon dioxide every time"]], 
  ["Which pair could show displacement?", "Iron and copper sulfate", ["Copper and zinc sulfate", "Gold and water", "Silver and gold"]], 
  ["What happens if a metal is not reactive enough to displace another metal?", "No displacement happens", ["It always explodes", "It becomes a non-metal", "It disappears completely"]], 
  ["Which substance is a reactant in zinc + copper sulfate?", "Zinc", ["Copper", "Zinc sulfate", "A thermometer"]], 
  ["Which substance is a product in zinc + copper sulfate?", "Copper", ["Zinc", "Copper sulfate", "A Bunsen burner"]], 
  ["Why are displacement reactions useful to study?", "They show the order of metal reactivity", ["They prove all metals are identical", "They stop all reactions", "They only happen in plants"]], 
  ["What is an exothermic reaction?", "A reaction that releases energy", ["A reaction that takes in energy", "A reaction with no products", "A reaction with no atoms"]], 
  ["What is an endothermic reaction?", "A reaction that takes in energy", ["A reaction that releases energy", "A metal name", "A type of food chain"]], 
  ["Which word equation is correct for zinc displacing copper?", "zinc + copper sulfate -> zinc sulfate + copper", ["copper + zinc sulfate -> copper sulfate + zinc", "zinc -> copper + sulfate", "copper sulfate -> copper only"]], 
  ["What does 'more reactive' mean in displacement?", "More able to take another metal's place", ["Always more expensive", "Always heavier", "Always a liquid"]], 
  ["Which metal is above copper in the reactivity series?", "Iron", ["Gold", "Silver", "Copper itself"]], 
  ["What should you do when heating chemicals in a test tube?", "Point it away from people", ["Point it at your face", "Hold it with bare hands", "Seal it completely"]], 
  ["What is the best summary of displacement?", "A more reactive metal replaces a less reactive metal in a compound", ["A solid melts into a liquid", "A circuit gains more bulbs", "A plant makes glucose"]]
]);

topicQuizBanks["displacement-year8"] = makeQuestionBank([
  ["What type of reaction makes one or more new substances?", "Chemical reaction", ["Physical change", "Filtration", "Evaporation"]], 
  ["What is the name for substances present before a reaction?", "Reactants", ["Products", "Catalysts only", "Solvents"]], 
  ["What is the name for substances formed during a reaction?", "Products", ["Reactants", "Apparatus", "Hazards"]], 
  ["What is a displacement reaction?", "A more reactive element replaces a less reactive element in a compound", ["Two substances are mixed but unchanged", "A liquid separates by boiling", "A solid dissolves"]], 
  ["In displacement, what decides whether a reaction happens?", "The reactivity of the metals", ["The colour of the beaker", "The size of the room", "The day of the week"]], 
  ["Which metal can displace copper from copper sulfate?", "Zinc", ["Silver", "Gold", "Copper"]], 
  ["Why can iron displace copper from copper sulfate?", "Iron is more reactive than copper", ["Iron is less reactive than copper", "Copper is not an element", "Sulfate is a metal"]], 
  ["What happens when copper is added to zinc sulfate?", "No displacement reaction", ["Zinc is displaced", "Copper becomes potassium", "The sulfate disappears"]], 
  ["Which is the correct word equation?", "iron + copper sulfate -> iron sulfate + copper", ["copper + iron sulfate -> copper sulfate + iron", "iron sulfate + copper -> iron + copper sulfate", "iron + copper -> iron copper"]], 
  ["What colour solid may appear when copper is formed?", "Brown-orange", ["Bright green", "Pure white", "Colourless"]], 
  ["Which metal is highest in this list: magnesium, zinc, copper?", "Magnesium", ["Zinc", "Copper", "All equal"]], 
  ["Which metal is lowest in this list: magnesium, iron, gold?", "Gold", ["Magnesium", "Iron", "All equal"]], 
  ["What is the reactivity series?", "A list of metals ordered by how reactive they are", ["A list of colours", "A method for filtering mixtures", "A graph of speed"]], 
  ["What does copper sulfate contain?", "Copper ions and sulfate ions", ["Only copper metal", "Only water", "Only oxygen gas"]], 
  ["What does zinc sulfate contain?", "Zinc ions and sulfate ions", ["Copper atoms only", "Zinc metal only", "Hydrogen gas only"]], 
  ["What is oxidised when magnesium reacts with oxygen?", "Magnesium", ["Oxygen only", "The beaker", "No substance"]], 
  ["What product forms when magnesium reacts with oxygen?", "Magnesium oxide", ["Magnesium chloride", "Magnesium sulfate", "Copper oxide"]], 
  ["What does neutralisation make?", "A salt and water", ["Only oxygen", "A metal and a magnet", "Only a precipitate"]], 
  ["Which sign suggests a gas is produced?", "Bubbling", ["A ruler moving", "A switch opening", "A shadow forming"]], 
  ["Which sign suggests energy change?", "Temperature change", ["A unchanged label", "A heavier pencil", "A shorter table"]], 
  ["What does conservation of mass mean in a closed reaction?", "Total mass of reactants equals total mass of products", ["Products have no mass", "Reactants disappear", "Mass doubles every time"]], 
  ["Why should equations be balanced?", "Atoms are conserved in reactions", ["Atoms are destroyed", "Products need fewer elements", "Reactants are always gases"]], 
  ["Which metal would be best to displace copper?", "A metal above copper in the reactivity series", ["A metal below copper", "Any non-metal", "Copper itself"]], 
  ["Which reaction is unlikely?", "silver + copper sulfate -> silver sulfate + copper", ["magnesium + copper sulfate -> magnesium sulfate + copper", "zinc + copper sulfate -> zinc sulfate + copper", "iron + copper sulfate -> iron sulfate + copper"]], 
  ["What is a salt in chemistry?", "A compound formed when metal ions join with negative ions", ["Only table salt", "Only a metal", "A type of flame"]], 
  ["What is a precipitate?", "An insoluble solid formed in a solution", ["A gas in the air", "A light ray", "A battery"]], 
  ["What is meant by a metal being displaced?", "It is pushed out of its compound", ["It melts", "It becomes invisible", "It is measured in amps"]], 
  ["Why does zinc become zinc sulfate in copper sulfate solution?", "Zinc replaces copper in the compound", ["Copper replaces zinc", "Sulfate turns into oxygen", "No new substance forms"]], 
  ["Which observation supports zinc displacing copper?", "A copper-coloured coating forms", ["The zinc floats away unchanged", "The solution becomes pure water", "The test tube vanishes"]], 
  ["Which statement is correct?", "A more reactive metal can displace a less reactive metal from its compound", ["A less reactive metal always displaces a more reactive metal", "All metals react the same way", "Displacement needs no reactants"]]
]);

topicQuizBanks["displacement-year9"] = makeQuestionBank([
  ["What is the best definition of displacement in metal reactions?", "A more reactive metal removes a less reactive metal from its compound", ["A compound changes state", "A metal becomes a non-metal", "A solution is separated by filtration"]], 
  ["Why does magnesium displace copper from copper sulfate?", "Magnesium forms ions more readily than copper", ["Copper is above magnesium", "Sulfate is more reactive than magnesium", "No electron transfer occurs"]], 
  ["What is the correct prediction for copper added to magnesium sulfate?", "No reaction", ["Magnesium metal forms", "Copper sulfate always forms", "Oxygen is released"]], 
  ["Which order is most reactive to least reactive?", "magnesium, zinc, copper", ["copper, zinc, magnesium", "zinc, copper, magnesium", "copper, magnesium, zinc"]], 
  ["Which word equation is correct?", "magnesium + copper sulfate -> magnesium sulfate + copper", ["copper + magnesium sulfate -> copper sulfate + magnesium", "magnesium sulfate + copper -> magnesium + copper sulfate", "copper sulfate -> copper + sulfur"]], 
  ["What are the products when zinc reacts with copper sulfate?", "Zinc sulfate and copper", ["Copper sulfate and zinc", "Zinc oxide and copper", "Copper oxide and zinc sulfate"]], 
  ["What visible evidence may show copper has been displaced?", "A brown-orange solid coating", ["A purple gas", "A black flame", "No colour change possible"]], 
  ["Why is silver unlikely to displace copper?", "Silver is less reactive than copper", ["Silver is above magnesium", "Copper is a compound", "Silver has no atoms"]], 
  ["What is reduced in zinc plus copper sulfate?", "Copper ions", ["Zinc atoms", "Sulfate ions", "Water molecules only"]], 
  ["What is oxidised in zinc plus copper sulfate?", "Zinc atoms", ["Copper atoms", "Sulfate ions", "The glass"]], 
  ["Which ionic idea explains displacement?", "More reactive metals lose electrons more easily", ["Metals gain protons from water", "Sulfate ions become metals", "Atoms are destroyed"]], 
  ["What is the role of sulfate ions in zinc plus copper sulfate?", "Spectator ions", ["They are oxidised to copper", "They become zinc metal", "They disappear"]], 
  ["What is the balanced symbol equation for zinc plus copper sulfate?", "Zn + CuSO4 -> ZnSO4 + Cu", ["Zn + Cu -> ZnCu", "Cu + ZnSO4 -> CuSO4 + Zn", "ZnSO4 + CuSO4 -> ZnCu + SO4"]], 
  ["Which reaction would happen most readily?", "magnesium + copper sulfate", ["copper + magnesium sulfate", "silver + zinc sulfate", "gold + iron sulfate"]], 
  ["What does the reactivity series help chemists do?", "Predict whether displacement will occur", ["Measure speed only", "Name cell organelles", "Find light intensity only"]], 
  ["Why must chemical equations obey conservation of mass?", "Atoms are rearranged, not created or destroyed", ["Atoms vanish in reactions", "Products are always lighter", "Reactants contain no atoms"]], 
  ["What is a reactant in iron + copper sulfate?", "Iron", ["Copper", "Iron sulfate", "Copper metal coating"]], 
  ["What is a product in iron + copper sulfate?", "Copper", ["Iron", "Copper sulfate", "A catalyst"]], 
  ["What will happen to copper ions in a successful displacement reaction?", "They become copper atoms", ["They become sulfate ions", "They become zinc atoms", "They are destroyed"]], 
  ["Which metal is least likely to be displaced from its compound?", "Potassium", ["Copper", "Silver", "Gold"]], 
  ["Why is extracting very reactive metals harder?", "They are strongly bonded in compounds", ["They are already pure metals", "They never form compounds", "They are all gases"]], 
  ["Which method is used for very reactive metals such as aluminium?", "Electrolysis", ["Filtration", "Crystallisation only", "Decanting"]], 
  ["Which is a chemical change?", "Zinc reacting with copper sulfate", ["Ice melting", "Salt dissolving with no reaction", "Water evaporating"]], 
  ["Which observation suggests a new substance has formed?", "Colour change and a new solid", ["The same colour remains always", "The stopwatch starts", "The ruler moves"]], 
  ["What does exothermic mean?", "Energy is transferred to the surroundings", ["Energy is taken in from surroundings", "No energy transfer is possible", "Mass is destroyed"]], 
  ["What does endothermic mean?", "Energy is taken in from the surroundings", ["Energy is always released", "Products cannot form", "Reactants are not used"]], 
  ["What is the correct conclusion if no change is seen with copper and zinc sulfate?", "Copper cannot displace zinc", ["Copper is more reactive than zinc", "Zinc sulfate has no zinc ions", "The reaction is complete instantly"]], 
  ["Why should copper sulfate solution be handled carefully?", "Chemicals can be harmful and must be used safely", ["It is safe to taste", "It is pure water", "It is a food test only"]], 
  ["How could you compare metal reactivity in class?", "Add metals to salt solutions and observe displacement", ["Measure shoe size", "Shine light through glass", "Count leaves only"]], 
  ["Which statement best summarises displacement?", "Reactivity controls whether one metal replaces another in a compound", ["Metals are arranged by colour only", "All reactions produce the same products", "Only non-metals displace metals"]]
]);

topicQuizBanks["specialised-cells-year7"] = makeQuestionBank([
  ["What is a specialised cell?", "A cell adapted to do a particular job", ["A cell with no nucleus", "A cell that cannot work", "A cell found only in plants"]],
  ["Which cell is adapted to carry oxygen?", "Red blood cell", ["Root hair cell", "Palisade cell", "Sperm cell"]],
  ["Which cell is adapted to absorb water from soil?", "Root hair cell", ["Nerve cell", "Red blood cell", "Egg cell"]],
  ["Which cell sends messages around the body?", "Nerve cell", ["Palisade cell", "Root hair cell", "Red blood cell"]],
  ["Which cell is adapted for photosynthesis?", "Palisade cell", ["Sperm cell", "Nerve cell", "White blood cell"]],
  ["Why does a sperm cell have a tail?", "To help it swim", ["To absorb light", "To carry oxygen", "To store soil water"]],
  ["Why do root hair cells have a long extension?", "To increase surface area", ["To make them waterproof", "To help them contract", "To carry oxygen"]],
  ["What helps a red blood cell carry oxygen?", "Haemoglobin", ["Chlorophyll", "Cellulose", "Starch"]],
  ["Why are palisade cells packed with chloroplasts?", "To absorb light for photosynthesis", ["To move quickly", "To fight pathogens", "To carry impulses"]],
  ["Which cell can change shape to destroy microbes?", "White blood cell", ["Sperm cell", "Palisade cell", "Root hair cell"]],
  ["What is the job of an egg cell?", "To join with a sperm cell", ["To carry oxygen", "To absorb minerals", "To send impulses"]],
  ["Which specialised cell can contract?", "Muscle cell", ["Root hair cell", "Palisade cell", "Red blood cell"]],
  ["Why do red blood cells have no nucleus?", "To make more space for haemoglobin", ["To photosynthesise", "To absorb water", "To make a cell wall"]],
  ["Which cell is long and thin to carry signals?", "Nerve cell", ["Egg cell", "Palisade cell", "Root hair cell"]],
  ["What is an adaptation?", "A feature that helps something do its job", ["A mistake in a cell", "A type of graph", "A safety rule"]],
  ["What does a ciliated cell use tiny hairs for?", "Moving mucus along", ["Carrying oxygen", "Absorbing sunlight", "Making roots longer"]],
  ["Which specialised cell has a large food store?", "Egg cell", ["Red blood cell", "Nerve cell", "Root hair cell"]],
  ["Which cell is found in a leaf?", "Palisade cell", ["Sperm cell", "Red blood cell", "Nerve cell only"]],
  ["Which cell is found in roots?", "Root hair cell", ["Egg cell", "White blood cell", "Muscle cell"]],
  ["What do muscle cells need energy for?", "Contracting", ["Photosynthesis", "Absorbing minerals", "Carrying oxygen only"]],
  ["Which specialised cell is involved in reproduction?", "Sperm cell", ["Root hair cell", "Palisade cell", "Red blood cell"]],
  ["Which cell has a biconcave shape?", "Red blood cell", ["Nerve cell", "Root hair cell", "Palisade cell"]],
  ["Why is a biconcave shape useful?", "It gives a large surface area", ["It stores cell sap", "It makes food", "It makes a tail"]],
  ["What part of a sperm cell contains genetic information?", "Nucleus", ["Tail", "Cell wall", "Chloroplast"]],
  ["What do root hair cells absorb?", "Water and mineral ions", ["Oxygen and glucose from blood", "Light and carbon dioxide only", "Mucus"]],
  ["What is the main job of a nerve cell?", "Carry electrical messages", ["Absorb water", "Make food", "Carry oxygen"]],
  ["Which cell has many mitochondria for movement?", "Sperm cell", ["Palisade cell", "Root hair cell", "Red blood cell"]],
  ["Which cell type helps protect the body from disease?", "White blood cell", ["Palisade cell", "Root hair cell", "Sperm cell"]],
  ["Why are specialised cells useful in multicellular organisms?", "Different cells can do different jobs well", ["All cells do nothing", "They stop tissues forming", "They remove the need for organs"]],
  ["What do similar specialised cells form when grouped together?", "Tissue", ["Atom", "Chemical", "Hazard"]]
]);

topicQuizBanks["periodic-table-year8"] = makeQuestionBank([
  ["What is the periodic table?", "A chart of elements", ["A list of compounds", "A diagram of cells", "A food web"]],
  ["What is an element?", "A substance made of one type of atom", ["Two substances mixed physically", "A cell part", "A type of energy"]],
  ["What is an atom?", "The smallest particle of an element", ["A group of organs", "A type of solution", "A metal only"]],
  ["Where are metals mostly found in the periodic table?", "On the left and middle", ["Only on the far right", "Only in the top row", "Only outside the table"]],
  ["Where are non-metals mostly found?", "On the right", ["Only in the middle", "Only on the left", "Only below the table"]],
  ["What is a group in the periodic table?", "A vertical column", ["A horizontal row", "A single atom", "A chemical reaction"]],
  ["What is a period in the periodic table?", "A horizontal row", ["A vertical column", "A mixture", "A molecule"]],
  ["Which property is typical of many metals?", "Good conductor of electricity", ["Dull and brittle", "Poor conductor", "Always gas at room temperature"]],
  ["Which property is typical of many non-metals?", "Poor conductor of electricity", ["Shiny", "Malleable", "Good conductor"]],
  ["What does malleable mean?", "Can be hammered into shape", ["Can dissolve in water", "Can glow in the dark", "Can only be a gas"]],
  ["Which element is a metal?", "Iron", ["Oxygen", "Carbon", "Sulfur"]],
  ["Which element is a non-metal?", "Oxygen", ["Copper", "Aluminium", "Magnesium"]],
  ["What are elements in the same group likely to have?", "Similar properties", ["The same mass", "The same colour always", "No atoms"]],
  ["What is the chemical symbol for oxygen?", "O", ["Ox", "Og", "Om"]],
  ["What is the chemical symbol for sodium?", "Na", ["S", "So", "Sd"]],
  ["Which group contains the noble gases?", "Group 0", ["Group 1", "Group 2", "Group 7"]],
  ["Which group contains the alkali metals?", "Group 1", ["Group 0", "Group 7", "Group 4"]],
  ["Which group contains the halogens?", "Group 7", ["Group 1", "Group 2", "Group 0"]],
  ["What is a compound?", "Two or more elements chemically joined", ["One element only", "A physical mixture", "A cell part"]],
  ["What is a mixture?", "Substances not chemically joined", ["Atoms of one element only", "A pure compound", "A group on the periodic table"]],
  ["Who helped arrange elements by atomic mass?", "Mendeleev", ["Darwin", "Newton", "Hooke"]],
  ["Why did Mendeleev leave gaps?", "For elements not yet discovered", ["Because he ran out of paper", "For compounds", "For hazard symbols"]],
  ["What does the atomic number tell you?", "Number of protons", ["Number of compounds", "Number of shells only", "Mass of a sample"]],
  ["What is a proton?", "A positive particle in the nucleus", ["A negative particle in shells", "A neutral particle in shells", "A whole atom"]],
  ["What is an electron?", "A negative particle around the nucleus", ["A positive particle", "A neutral particle", "A compound"]],
  ["What is a neutron?", "A neutral particle in the nucleus", ["A negative shell", "A group", "A metal property"]],
  ["Which particles are in the nucleus?", "Protons and neutrons", ["Electrons only", "Compounds", "Mixtures"]],
  ["Why are noble gases unreactive?", "They have full outer electron shells", ["They are all metals", "They have no atoms", "They are always liquids"]],
  ["What happens to reactivity down Group 1?", "It increases", ["It decreases", "It stays impossible", "It becomes zero"]],
  ["What happens to reactivity down Group 7?", "It decreases", ["It increases", "It becomes metallic", "It stops being a group"]]
]);

topicQuizBanks["specialised-cells-year9"] = makeQuestionBank([
  ["What is cell differentiation?", "The process where cells become specialised", ["Cells losing all DNA", "Cells becoming atoms", "Cells stopping all reactions"]],
  ["Why do multicellular organisms need specialised cells?", "Different functions can be carried out efficiently", ["Every cell can avoid working", "It prevents tissue formation", "It removes organ systems"]],
  ["How does a red blood cell's shape support its function?", "It increases surface area for gas exchange", ["It makes chloroplasts work", "It stores cell sap", "It allows photosynthesis"]],
  ["Why do mature red blood cells lack a nucleus?", "To maximise space for haemoglobin", ["To divide more quickly", "To build a cell wall", "To absorb minerals"]],
  ["What is the role of haemoglobin?", "Bind and transport oxygen", ["Digest glucose", "Control cell activities", "Make cellulose"]],
  ["How does a root hair cell's shape help absorption?", "It provides a large surface area", ["It makes the cell swim", "It reflects light", "It contracts strongly"]],
  ["Why do root hair cells have many mitochondria?", "To provide energy for active transport", ["To store DNA", "To make chlorophyll", "To carry oxygen in blood"]],
  ["What do palisade cells contain in large numbers?", "Chloroplasts", ["Haemoglobin", "Cilia", "Tail fibres"]],
  ["Why are palisade cells column-shaped and near the leaf surface?", "To absorb more light", ["To carry impulses", "To absorb soil minerals", "To swim to an egg"]],
  ["How is a sperm cell adapted for fertilisation?", "Tail, enzymes and many mitochondria", ["Cell wall and chloroplasts", "Biconcave shape only", "Root hair and vacuole"]],
  ["What does the acrosome in a sperm cell contain?", "Enzymes to help enter the egg", ["Chlorophyll", "Haemoglobin", "Cell sap"]],
  ["Why is an egg cell large?", "It contains nutrients for early development", ["It carries oxygen", "It absorbs minerals", "It sends nerve impulses"]],
  ["What is the function of a nerve cell's long axon?", "Transmit impulses over long distances", ["Absorb light", "Carry oxygen", "Make glucose"]],
  ["Why are nerve cells insulated?", "To speed up impulse transmission", ["To absorb water", "To make cellulose", "To digest microbes"]],
  ["What do muscle cells contain to help contraction?", "Protein fibres and many mitochondria", ["Large chloroplasts", "No cytoplasm", "Cellulose walls only"]],
  ["Why do ciliated epithelial cells have cilia?", "To move mucus and trapped particles", ["To carry oxygen", "To absorb mineral ions", "To photosynthesise"]],
  ["How are white blood cells adapted to defend the body?", "They can change shape and engulf pathogens", ["They have chloroplasts", "They have no membrane", "They are biconcave for oxygen"]],
  ["What is phagocytosis?", "Engulfing and digesting pathogens", ["Making glucose", "Transporting oxygen", "Absorbing soil water"]],
  ["Which organelle is important when a cell needs lots of energy?", "Mitochondrion", ["Cell wall", "Vacuole", "Chloroplast in animal cells"]],
  ["What is the link between specialised cells and tissues?", "Similar specialised cells form tissues", ["Tissues form atoms", "Cells cannot form tissues", "Tissues are only chemicals"]],
  ["Which adaptation helps sperm cells reach an egg?", "Flagellum for movement", ["Biconcave disc", "Cellulose wall", "Large root hair"]],
  ["Why is active transport important in root hair cells?", "Mineral ions can be absorbed against a concentration gradient", ["Oxygen can be carried in blood", "Light can be absorbed by leaves", "Mucus can be moved"]],
  ["Which cell is specialised for gas exchange in blood?", "Red blood cell", ["Palisade cell", "Root hair cell", "Sperm cell"]],
  ["What does surface area affect in specialised cells?", "Rate of exchange with surroundings", ["The number of chromosomes only", "The colour of the nucleus", "Whether DNA exists"]],
  ["Which cell adaptation is most directly linked to photosynthesis?", "Many chloroplasts", ["Haemoglobin", "Cilia", "Acrosome"]],
  ["Which statement best explains adaptation?", "Structure is suited to function", ["All cells have the same structure", "Function never depends on structure", "Only plants have adaptations"]],
  ["Why do some specialised cells have many ribosomes?", "To make lots of protein", ["To store water", "To absorb light", "To carry oxygen only"]],
  ["What is the function of epithelial cells in the small intestine?", "Absorb digested food molecules", ["Carry nerve impulses", "Fertilise eggs", "Absorb light"]],
  ["Why do some epithelial cells have microvilli?", "To increase surface area for absorption", ["To make them move like sperm", "To store haemoglobin", "To make a cell wall"]],
  ["What would happen if cells did not specialise?", "Complex organisms would carry out jobs less efficiently", ["All organs would work better", "Cells would become elements", "Tissues would disappear into atoms"]]
]);

topicQuizBanks["states-matter-year7"] = makeQuestionBank([
  ["What are the three main states of matter?", "Solid, liquid and gas", ["Rock, metal and wood", "Hot, cold and warm", "Light, sound and heat"]],
  ["Which state has a fixed shape?", "Solid", ["Liquid", "Gas", "Steam"]],
  ["Which state has a fixed volume but no fixed shape?", "Liquid", ["Solid", "Gas", "Ice"]],
  ["Which state fills its container?", "Gas", ["Solid", "Liquid", "Ice"]],
  ["What are substances made from?", "Particles", ["Cells only", "Forces", "Circuits"]],
  ["How are particles arranged in a solid?", "Close together in a pattern", ["Far apart and random", "Only at the top", "Still with no vibration"]],
  ["How do solid particles move?", "They vibrate in fixed positions", ["They fly freely", "They do not move at all", "They swim past each other"]],
  ["How are liquid particles arranged?", "Close but able to move past each other", ["Far apart and fixed", "In neat rows only", "With no gaps ever"]],
  ["How are gas particles arranged?", "Far apart and moving randomly", ["Close and fixed", "In rows", "Packed in a solid shape"]],
  ["What is melting?", "Solid changing to liquid", ["Liquid changing to gas", "Gas changing to liquid", "Liquid changing to solid"]],
  ["What is freezing?", "Liquid changing to solid", ["Solid changing to gas", "Gas changing to solid", "Solid changing to liquid"]],
  ["What is evaporation?", "Liquid changing to gas at the surface", ["Gas changing to liquid", "Solid changing to liquid", "Liquid changing to solid"]],
  ["What is condensation?", "Gas changing to liquid", ["Liquid changing to gas", "Solid changing to liquid", "Liquid changing to solid"]],
  ["What is boiling?", "Liquid changing to gas throughout the liquid", ["Gas changing to solid", "Solid changing to liquid", "Solid changing to gas"]],
  ["What is sublimation?", "Solid changing directly to gas", ["Gas changing to liquid", "Liquid changing to solid", "Liquid evaporating at the surface"]],
  ["What happens to particles when heated?", "They gain energy and move more", ["They disappear", "They lose all mass", "They stop moving"]],
  ["What happens to particles when cooled?", "They lose energy and move less", ["They become larger atoms", "They vanish", "They always become gas"]],
  ["What is melting point?", "The temperature where a solid changes to a liquid", ["The mass of a liquid", "The colour of a gas", "The size of a particle"]],
  ["What is boiling point?", "The temperature where a liquid boils", ["The time taken to freeze", "The colour of a gas", "The mass of a solid"]],
  ["What forms droplets on a cold window?", "Condensation", ["Melting", "Freezing", "Sublimation"]],
  ["What forms ice cubes in a freezer?", "Freezing", ["Evaporation", "Condensation", "Boiling"]],
  ["Why can gases be compressed easily?", "Their particles are far apart", ["Their particles are fixed", "They have no particles", "They are always cold"]],
  ["Why do liquids flow?", "Particles move past each other", ["Particles are fixed", "Particles are in rows", "Particles do not move"]],
  ["Why do solids keep their shape?", "Particles are held in fixed positions", ["Particles are far apart", "Particles fill all space", "Particles move freely"]],
  ["Which particles usually have the most energy?", "Gas particles", ["Solid particles", "Frozen particles", "Particles with no movement"]],
  ["What changes during a change of state?", "Particle arrangement and movement", ["Atoms turn into new elements", "Particles are destroyed", "Mass always disappears"]],
  ["Is melting usually reversible?", "Yes, by freezing", ["No, never", "Only for gases", "Only if it burns"]],
  ["Which change is liquid to gas?", "Evaporation or boiling", ["Freezing", "Condensation", "Melting"]],
  ["Which change is gas to liquid?", "Condensation", ["Melting", "Boiling", "Sublimation"]],
  ["What happens to mass in a simple change of state?", "It stays the same", ["It disappears", "It always doubles", "It becomes temperature"]]
]);

topicQuizBanks["digestive-system-year8"] = makeQuestionBank([
  ["What is the main job of the digestive system?", "Break down food and absorb useful molecules", ["Pump blood", "Make bones", "Carry nerve impulses"]],
  ["Where does digestion begin?", "Mouth", ["Large intestine", "Rectum", "Liver"]],
  ["What do teeth do?", "Break food into smaller pieces", ["Absorb glucose", "Make bile", "Store faeces"]],
  ["What does saliva contain to start digesting starch?", "Amylase", ["Lipase", "Protease", "Bile"]],
  ["What is the oesophagus?", "Tube from mouth to stomach", ["Organ that makes bile", "End of the large intestine", "Part that absorbs water only"]],
  ["What happens in the stomach?", "Food is churned and mixed with acid and enzymes", ["Water is absorbed only", "Faeces are stored", "Bile is made"]],
  ["What does stomach acid help do?", "Kill bacteria and help enzymes work", ["Absorb all nutrients", "Make teeth stronger", "Turn food into oxygen"]],
  ["Where does most digestion and absorption happen?", "Small intestine", ["Mouth", "Large intestine", "Rectum"]],
  ["What does the large intestine absorb?", "Water", ["Oxygen", "Light", "Bile only"]],
  ["What is egestion?", "Removing undigested food as faeces", ["Absorbing glucose", "Breaking starch into sugar", "Making bile"]],
  ["What is an enzyme?", "A biological catalyst", ["A type of tooth", "A food group", "A blood cell"]],
  ["What does amylase break down?", "Starch", ["Protein", "Fat", "Fibre"]],
  ["What does protease break down?", "Protein", ["Starch", "Fat", "Water"]],
  ["What does lipase break down?", "Fat", ["Starch", "Protein", "Minerals"]],
  ["What are carbohydrates broken into?", "Simple sugars", ["Amino acids", "Fatty acids and glycerol", "Water only"]],
  ["What are proteins broken into?", "Amino acids", ["Glucose only", "Fatty acids", "Starch"]],
  ["What are fats broken into?", "Fatty acids and glycerol", ["Amino acids", "Simple sugars", "Fibre"]],
  ["What does the liver produce?", "Bile", ["Saliva", "Faeces", "Amylase only"]],
  ["Where is bile stored?", "Gall bladder", ["Stomach", "Mouth", "Rectum"]],
  ["What does bile do to fats?", "Emulsifies them into smaller droplets", ["Turns them into protein", "Destroys enzymes", "Makes them solid"]],
  ["Why is emulsification useful?", "It increases surface area for lipase", ["It stops digestion", "It makes acid stronger", "It makes starch larger"]],
  ["What does the pancreas produce?", "Digestive enzymes", ["Faeces", "Oxygen", "Teeth"]],
  ["What is absorption?", "Digested molecules passing into the blood", ["Food entering the mouth", "Chewing food", "Removing faeces"]],
  ["What helps the small intestine absorb quickly?", "Villi increase surface area", ["Thick enamel", "Hard bones", "Large air spaces"]],
  ["What is peristalsis?", "Muscle contractions moving food", ["Breaking fat with bile", "Absorbing water", "Making saliva"]],
  ["Why must large food molecules be digested?", "They are too large to pass into the blood", ["They contain no particles", "They are all poisonous", "They are already absorbed"]],
  ["What is mechanical digestion?", "Physical breakdown of food", ["Chemical breakdown by enzymes", "Absorption into blood", "Egestion"]],
  ["What is chemical digestion?", "Enzymes breaking large molecules into smaller ones", ["Chewing only", "Swallowing only", "Water absorption only"]],
  ["Where is faeces stored before leaving?", "Rectum", ["Small intestine", "Stomach", "Pancreas"]],
  ["Which organ removes faeces from the body?", "Anus", ["Liver", "Oesophagus", "Pancreas"]]
]);

topicQuizBanks["states-matter-year9"] = makeQuestionBank([
  ["How does the particle model explain a solid's fixed shape?", "Particles vibrate about fixed positions with strong attractions", ["Particles are far apart", "Particles move freely past each other", "Particles stop existing"]],
  ["Why does a liquid take the shape of its container?", "Particles move past each other while staying close", ["Particles are fixed in rows", "Particles are far apart", "Particles have no energy"]],
  ["Why can gas be compressed more than liquid?", "There is lots of space between gas particles", ["Gas particles have no mass", "Liquid particles are not real", "Gases are always colder"]],
  ["What happens to particle kinetic energy when temperature rises?", "It increases", ["It decreases", "It becomes zero", "It turns into mass"]],
  ["What happens during melting?", "Energy overcomes attractions between particles", ["Particles are destroyed", "New elements form", "Temperature must double"]],
  ["Why does temperature stay constant during a pure change of state?", "Energy changes arrangement rather than temperature", ["No energy is transferred", "Particles stop forever", "Mass is lost"]],
  ["What is internal energy?", "Energy stored by particles due to movement and position", ["Only a temperature reading", "Only chemical energy", "Only gravitational energy"]],
  ["During boiling, where does vaporisation occur?", "Throughout the liquid", ["Only at the surface", "Only in solids", "Only in the thermometer"]],
  ["During evaporation, where do particles escape from?", "The surface", ["The centre only", "The bottom only", "Nowhere"]],
  ["Why does evaporation cause cooling?", "Higher energy particles leave", ["Particles become heavier", "Temperature always increases", "No particles leave"]],
  ["What is sublimation?", "A solid changing directly into a gas", ["Gas changing to liquid", "Liquid changing to solid", "Solid changing to liquid"]],
  ["What is deposition?", "A gas changing directly into a solid", ["Solid to gas", "Liquid to gas", "Solid to liquid"]],
  ["How are particles in a gas arranged?", "Randomly with large gaps", ["Regular rows", "Close and fixed", "In a lattice only"]],
  ["Which state usually has the greatest particle kinetic energy?", "Gas", ["Solid", "Liquid at freezing point", "They all have none"]],
  ["What does diffusion show about particles?", "They move randomly", ["They are stationary", "They only move in solids", "They have no spaces"]],
  ["Why is diffusion fastest in gases?", "Particles move quickly with large spaces", ["Particles are fixed", "Gases are solid", "Particles are larger"]],
  ["What is Brownian motion evidence for?", "Tiny particles moving randomly due to collisions", ["Particles never moving", "Elements changing group", "Cells dividing"]],
  ["Why does gas pressure rise when temperature rises in a sealed container?", "Particles collide more often and harder", ["Particles become fewer", "The container always shrinks", "Mass disappears"]],
  ["Why does gas pressure rise if volume decreases?", "Particles collide with walls more often", ["Particles stop moving", "Particles become liquids", "Temperature is zero"]],
  ["What does conservation of mass mean in a change of state?", "Mass stays the same", ["Mass always increases", "Mass disappears", "Particles are created"]],
  ["Which process is endothermic?", "Melting", ["Freezing", "Condensation", "Deposition"]],
  ["Which process releases energy?", "Freezing", ["Melting", "Boiling", "Sublimation"]],
  ["Why does a solid expand when heated?", "Particles vibrate more and take slightly more space", ["Particles become new atoms", "Particles disappear", "Particles freeze"]],
  ["Why are liquids difficult to compress?", "Particles are already close together", ["Particles are far apart", "Liquids have no particles", "Liquids are always solid"]],
  ["What is a limitation of simple particle diagrams?", "They do not show forces or exact particle sizes", ["They show every atom perfectly", "They prove particles are square", "They show colour accurately"]],
  ["What is boiling point linked to?", "Strength of attractions between particles", ["Colour only", "Beaker shape only", "Name length"]],
  ["Why does steam condense on a cold surface?", "Particles lose energy and become liquid", ["Particles gain energy", "Water becomes an element", "The surface creates water"]],
  ["Which change makes particles more ordered?", "Freezing", ["Melting", "Boiling", "Evaporation"]],
  ["Which change makes particles less ordered?", "Melting", ["Freezing", "Condensation", "Deposition"]],
  ["What is the best particle explanation for boiling?", "Particles gain enough energy to separate and form gas bubbles", ["Particles become cells", "Particles stop moving", "Particles turn into light"]]
]);

topicQuizBanks["body-systems-year7"] = makeQuestionBank([
  ["What is an organ system?", "A group of organs working together", ["One cell", "A single chemical", "A type of energy"]],
  ["Which organ system breaks down food?", "Digestive system", ["Circulatory system", "Skeletal system", "Nervous system"]],
  ["Where does food enter the digestive system?", "Mouth", ["Stomach", "Small intestine", "Large intestine"]],
  ["What do teeth do?", "Break food into smaller pieces", ["Pump blood", "Make oxygen", "Store urine"]],
  ["What does saliva help with?", "Starting digestion and making food easier to swallow", ["Pumping blood", "Making bones", "Carrying nerve signals"]],
  ["What is the tube from the mouth to the stomach called?", "Oesophagus", ["Trachea", "Small intestine", "Rectum"]],
  ["What does the stomach do?", "Churns food and mixes it with acid", ["Absorbs most water", "Pumps blood", "Makes air"]],
  ["Where are most digested nutrients absorbed?", "Small intestine", ["Mouth", "Large intestine", "Rectum"]],
  ["What does the large intestine absorb?", "Water", ["Oxygen", "Light", "Sound"]],
  ["Where is faeces stored before leaving the body?", "Rectum", ["Mouth", "Stomach", "Liver"]],
  ["Which organ makes bile?", "Liver", ["Heart", "Lung", "Brain"]],
  ["Which organ stores bile?", "Gall bladder", ["Stomach", "Oesophagus", "Rectum"]],
  ["What is the job of enzymes in digestion?", "Break large food molecules into smaller ones", ["Carry oxygen", "Make bones", "Store water only"]],
  ["What is starch broken down into?", "Sugars", ["Amino acids", "Fatty acids", "Minerals"]],
  ["What are proteins broken down into?", "Amino acids", ["Sugars", "Water", "Oxygen"]],
  ["What are fats broken down into?", "Fatty acids and glycerol", ["Sugars only", "Amino acids", "Starch"]],
  ["What does the circulatory system move around the body?", "Blood", ["Food in the gut", "Air in the lungs only", "Bones"]],
  ["Which organ pumps blood?", "Heart", ["Stomach", "Liver", "Small intestine"]],
  ["Which body system helps you breathe?", "Respiratory system", ["Digestive system", "Skeletal system", "Reproductive system"]],
  ["Which organs are used for gas exchange?", "Lungs", ["Kidneys", "Stomach", "Large intestine"]],
  ["What gas do humans breathe in for respiration?", "Oxygen", ["Nitrogen only", "Carbon dioxide", "Hydrogen"]],
  ["What waste gas do humans breathe out?", "Carbon dioxide", ["Oxygen only", "Helium", "Chlorine"]],
  ["Which body system supports and protects the body?", "Skeletal system", ["Digestive system", "Circulatory system", "Respiratory system"]],
  ["What do muscles help the body do?", "Move", ["Digest starch", "Absorb water only", "Make bile"]],
  ["What does the nervous system send around the body?", "Messages", ["Bile", "Faeces", "Enzymes only"]],
  ["Which organ controls many body activities?", "Brain", ["Stomach", "Liver", "Anus"]],
  ["What is digestion?", "Breaking food into small soluble molecules", ["Breathing in air", "Pumping blood", "Moving bones"]],
  ["What is absorption?", "Small food molecules passing into the blood", ["Chewing food", "Removing faeces", "Making saliva"]],
  ["What is egestion?", "Removing undigested food from the body", ["Absorbing sugar", "Making bile", "Breathing out"]],
  ["Why do body systems need to work together?", "To keep the organism alive and healthy", ["To stop organs working", "To make cells disappear", "To avoid using energy"]]
]);

topicQuizBanks["photosynthesis-year8"] = makeQuestionBank([
  ["What is photosynthesis?", "The process plants use to make glucose", ["The process animals use to breathe", "The breakdown of food in the stomach", "The movement of blood"]],
  ["Which organelle carries out photosynthesis?", "Chloroplast", ["Nucleus", "Mitochondrion", "Ribosome"]],
  ["What green pigment absorbs light?", "Chlorophyll", ["Haemoglobin", "Bile", "Amylase"]],
  ["Which gas do plants take in for photosynthesis?", "Carbon dioxide", ["Oxygen", "Nitrogen", "Hydrogen"]],
  ["Which substance do roots absorb for photosynthesis?", "Water", ["Oxygen", "Protein", "Fat"]],
  ["What sugar is made in photosynthesis?", "Glucose", ["Starch only", "Amino acid", "Glycerol"]],
  ["Which gas is released in photosynthesis?", "Oxygen", ["Carbon dioxide", "Nitrogen", "Methane"]],
  ["What is the word equation for photosynthesis?", "Carbon dioxide + water -> glucose + oxygen", ["Glucose + oxygen -> carbon dioxide + water", "Protein + fat -> starch", "Water + oxygen -> carbon dioxide"]],
  ["What is the energy source for photosynthesis?", "Light", ["Sound", "Gravity", "Friction"]],
  ["Where does water enter most plants?", "Roots", ["Flowers only", "Stem surface only", "Seeds only"]],
  ["How does carbon dioxide enter a leaf?", "Through stomata", ["Through roots", "Through xylem only", "Through petals only"]],
  ["What are stomata?", "Tiny pores in leaves", ["Root hairs", "Green pigments", "Food stores"]],
  ["What do guard cells do?", "Open and close stomata", ["Carry oxygen in blood", "Digest starch", "Pump water only"]],
  ["What tissue carries water up the plant?", "Xylem", ["Phloem", "Muscle", "Nerve"]],
  ["What tissue transports sugars around a plant?", "Phloem", ["Xylem", "Bone", "Cartilage"]],
  ["What is a limiting factor?", "Something that slows photosynthesis if in short supply", ["A food made by plants", "A root hair", "A type of animal cell"]],
  ["Which is a limiting factor for photosynthesis?", "Light intensity", ["Sound level", "Number of petals", "Soil colour only"]],
  ["Which other factor can limit photosynthesis?", "Carbon dioxide concentration", ["Music volume", "Leaf age only", "Plant pot shape only"]],
  ["Which temperature effect is correct?", "Low temperature can slow photosynthesis", ["Temperature never matters", "Very high temperature always helps", "Cold plants make no cells"]],
  ["Why do plants need glucose?", "For respiration and making other substances", ["To breathe it out only", "To make sound", "To digest animals"]],
  ["How can plants store glucose?", "As starch", ["As oxygen", "As bile", "As carbon dioxide"]],
  ["How can starch be tested for?", "Iodine solution turns blue-black", ["Benedict's turns purple", "Limewater turns clear", "A magnet attracts it"]],
  ["Why is a leaf boiled before a starch test?", "To kill the leaf and stop reactions", ["To make it breathe", "To add starch", "To remove all water forever"]],
  ["Why is ethanol used in the starch test?", "To remove chlorophyll", ["To add glucose", "To make oxygen", "To dissolve iodine"]],
  ["Why are leaves thin?", "So gases can diffuse quickly", ["So they cannot absorb light", "So they store bones", "So they stop water movement"]],
  ["Why do leaves have a large surface area?", "To absorb more light", ["To reduce all gas exchange", "To make roots longer", "To pump blood"]],
  ["What happens if light intensity increases at first?", "The rate of photosynthesis increases", ["The rate always stops", "The plant dies instantly", "Nothing can change"]],
  ["Why does the rate eventually stop increasing?", "Another factor becomes limiting", ["Glucose disappears", "Water becomes oxygen instantly", "Leaves become animals"]],
  ["Which cells in a leaf contain many chloroplasts?", "Palisade cells", ["Root hair cells", "Red blood cells", "Sperm cells"]],
  ["Why is photosynthesis important for animals?", "It provides food and oxygen", ["It makes bones directly", "It removes all water", "It creates sound energy"]]
]);

topicQuizBanks["body-systems-year9"] = makeQuestionBank([
  ["What is the correct order of organisation in animals?", "Cell, tissue, organ, organ system, organism", ["Organism, cell, tissue, organ, organ system", "Tissue, cell, organ, organism, organ system", "Organ, cell, tissue, system, organism"]],
  ["How does the digestive system support respiration?", "It supplies glucose for cells", ["It pumps oxygen directly", "It makes red blood cells", "It removes the lungs"]],
  ["Why is mechanical digestion useful?", "It increases surface area for enzymes", ["It turns food into oxygen", "It absorbs all water", "It makes bile acidic"]],
  ["What is chemical digestion?", "Enzymes break large molecules into smaller soluble molecules", ["Chewing food only", "Food moving through the gut", "Water entering the blood only"]],
  ["What does amylase produce from starch?", "Maltose or simple sugars", ["Amino acids", "Fatty acids", "Bile"]],
  ["What do proteases produce?", "Amino acids", ["Glucose", "Glycerol", "Starch"]],
  ["What does lipase produce?", "Fatty acids and glycerol", ["Amino acids", "Glucose", "Protein"]],
  ["Why does stomach acid help digestion?", "It provides acidic conditions and kills many microbes", ["It emulsifies fats", "It absorbs glucose", "It neutralises bile"]],
  ["Why is bile alkaline?", "It neutralises stomach acid entering the small intestine", ["It makes the stomach more acidic", "It breaks starch into glucose", "It pumps blood"]],
  ["Why does bile emulsify fats?", "To increase surface area for lipase", ["To make fats into proteins", "To stop enzyme action", "To make water insoluble"]],
  ["Which organ produces bile?", "Liver", ["Pancreas", "Stomach", "Rectum"]],
  ["Which organ releases digestive enzymes into the small intestine?", "Pancreas", ["Heart", "Lung", "Brain"]],
  ["Why is the small intestine adapted with villi?", "To increase surface area for absorption", ["To make acid", "To store faeces", "To grind food"]],
  ["What feature of villi helps maintain a diffusion gradient?", "Good blood supply", ["Thick walls", "No capillaries", "Hard enamel"]],
  ["What is assimilation?", "Using absorbed molecules in cells", ["Removing faeces", "Chewing food", "Making bile only"]],
  ["How does circulation link with digestion?", "It transports absorbed nutrients", ["It produces enzymes", "It stores faeces", "It makes stomach acid"]],
  ["How does respiration link with circulation?", "Oxygen diffuses into blood in lungs", ["Blood is made in alveoli", "Food is absorbed in lungs", "Bile enters lungs"]],
  ["What is the function of red blood cells?", "Transport oxygen", ["Digest proteins", "Make bile", "Absorb water"]],
  ["What does plasma transport?", "Dissolved substances such as glucose and carbon dioxide", ["Only bones", "Only oxygen in haemoglobin", "Only faeces"]],
  ["Why does heart rate rise during exercise?", "Cells need more oxygen and glucose for respiration", ["Digestion stops forever", "Bones need more bile", "Lungs make glucose"]],
  ["What is an antagonistic muscle pair?", "Muscles that work in opposite ways at a joint", ["Two organs digesting starch", "Two enzymes with the same job", "Two bones that never move"]],
  ["What is the role of the skeleton?", "Support, protection and movement", ["Chemical digestion", "Absorbing glucose", "Making bile"]],
  ["Which system detects stimuli and coordinates responses?", "Nervous system", ["Digestive system", "Skeletal system", "Excretory system only"]],
  ["What is the role of receptors?", "Detect changes in the environment", ["Pump blood", "Digest fat", "Store faeces"]],
  ["Why are organ systems interdependent?", "Each relies on materials or functions from others", ["They never interact", "Each system has the same organs", "Only one system works at a time"]],
  ["What happens if absorption is reduced?", "Less useful food enters the blood", ["More oxygen enters lungs", "Bones stop being organs", "Bile becomes blood"]],
  ["What is egestion?", "Removal of undigested material from the gut", ["Removal of urea by kidneys", "Absorption of glucose", "Breathing out carbon dioxide"]],
  ["How is excretion different from egestion?", "Excretion removes metabolic waste from cells", ["They are exactly the same", "Egestion removes oxygen", "Excretion only means chewing"]],
  ["Why do enzymes need suitable conditions?", "Their active sites can be affected by pH and temperature", ["They are not proteins", "They work only in blood", "They need no shape"]],
  ["What is the best summary of body systems?", "Organs coordinate to keep cells supplied and wastes removed", ["Random organs doing separate jobs", "Only digestive organs", "Cells with no tissues"]]
]);

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function selectBalancedQuestions(bank) {
  const groups = [0, 1, 2, 3].map((answer) => shuffle(bank.filter((question) => question.answer === answer)));
  return shuffle([...groups[0].slice(0, 3), ...groups[1].slice(0, 3), ...groups[2].slice(0, 2), ...groups[3].slice(0, 2)]);
}

function quizCardHtml({ quizKey, year, weekKey, weekTitle, title, intro, links }) {
  const linkHtml = links.length === 1
    ? `<a href="${links[0].href}" target="_blank" rel="noopener">${links[0].label}</a>`
    : `<div class="link-pair">${links.map((link) => `<a href="${link.href}" target="_blank" rel="noopener">${link.label}</a>`).join("")}</div>`;

  return `<section class="quiz-card" data-topic-quiz="${quizKey}" data-quiz-year="${year}" data-week-key="${weekKey}" data-week-title="${weekTitle}"><div class="quiz-heading"><div><strong>${title}</strong><p>${intro}</p></div>${linkHtml}</div><div class="quiz-details"><label class="quiz-name">Class<select data-quiz-class>${classOptionsHtml(year)}</select></label><label class="quiz-name">Student name<input type="text" data-quiz-name placeholder="Type your name"></label></div><button type="button" data-start-quiz>Start quiz</button><div class="quiz-area" data-quiz-area></div></section>`;
}

function insertSpringWeek4Quizzes() {
  const quizzes = {
    "year-7": {
      quizKey: "specialised-cells-year7",
      year: "year7",
      weekKey: "spring1-week4",
      weekTitle: "Spring 1 Week 4: Specialised Cells",
      title: "Week 4: Specialised Cells Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_OiGtBmTM" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zfj3rwx" }
      ]
    },
    "year-8": {
      quizKey: "periodic-table-year8",
      year: "year8",
      weekKey: "spring1-week4",
      weekTitle: "Spring 1 Week 4: Periodic Table",
      title: "Week 4: Periodic Table Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_RKmiqHDW" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zmsk4xs" }
      ]
    },
    "year-9": {
      quizKey: "specialised-cells-year9",
      year: "year9",
      weekKey: "spring1-week4",
      weekTitle: "Spring 1 Week 4: Specialised Cells",
      title: "Week 4: Specialised Cells Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 harder questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_OiGtBmTM" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zfj3rwx" }
      ]
    }
  };

  Object.entries(quizzes).forEach(([sectionId, quiz]) => {
    const springTerm = document.querySelector(`#${sectionId} .term-card:nth-child(3) .week-list`);
    const week4 = springTerm?.children[3];
    if (week4) {
      week4.innerHTML = quizCardHtml(quiz);
    }
  });
}

function moveQuizzesToAutumn1() {
  ["year-7", "year-8", "year-9"].forEach((sectionId) => {
    const autumnTerm = document.querySelector(`#${sectionId} .term-card:nth-child(1) .week-list`);
    const springTerm = document.querySelector(`#${sectionId} .term-card:nth-child(3) .week-list`);

    if (!autumnTerm || !springTerm) {
      return;
    }

    for (let index = 0; index < 4; index += 1) {
      const springWeek = springTerm.children[index];
      const autumnWeek = autumnTerm.children[index];
      const quizCard = springWeek?.querySelector(".quiz-card");

      if (!quizCard || !autumnWeek) {
        continue;
      }

      const weekNumber = index + 1;
      quizCard.dataset.weekKey = `autumn1-week${weekNumber}`;
      quizCard.dataset.weekTitle = quizCard.dataset.weekTitle.replace("Spring 1", "Autumn 1");
      autumnWeek.innerHTML = "";
      autumnWeek.append(quizCard);
      springWeek.textContent = `Week ${weekNumber} homework will be added here.`;
    }
  });
}

function insertAutumnWeek5Quizzes() {
  const quizzes = {
    "year-7": {
      quizKey: "states-matter-year7",
      year: "year7",
      weekKey: "autumn1-week5",
      weekTitle: "Autumn 1 Week 5: States of Matter",
      title: "Week 5: States of Matter Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_pnXzuGSU" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zkr4jxs/articles/zvh44xs" }
      ]
    },
    "year-8": {
      quizKey: "digestive-system-year8",
      year: "year8",
      weekKey: "autumn1-week5",
      weekTitle: "Autumn 1 Week 5: Digestive System",
      title: "Week 5: Digestive System Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zv8m7yc" }
      ]
    },
    "year-9": {
      quizKey: "states-matter-year9",
      year: "year9",
      weekKey: "autumn1-week5",
      weekTitle: "Autumn 1 Week 5: States of Matter",
      title: "Week 5: States of Matter Quiz",
      intro: "Use Cognito and BBC Bitesize, then answer 10 harder questions.",
      links: [
        { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_pnXzuGSU" },
        { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zkr4jxs/articles/zvh44xs" }
      ]
    }
  };

  Object.entries(quizzes).forEach(([sectionId, quiz]) => {
    const autumnTerm = document.querySelector(`#${sectionId} .term-card:nth-child(1) .week-list`);
    const week5 = autumnTerm?.children[4];
    if (week5) {
      week5.innerHTML = quizCardHtml(quiz);
    }
  });
}

function insertAutumnWeek6Quizzes() {
  const digestiveLinks = [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zv8m7yc" }
  ];
  const quizzes = {
    "year-7": {
      quizKey: "body-systems-year7",
      year: "year7",
      weekKey: "autumn1-week6",
      weekTitle: "Autumn 1 Week 6: Body Systems",
      title: "Week 6: Body Systems Quiz",
      intro: "Use the digestive system resources, then answer 10 questions.",
      links: digestiveLinks
    },
    "year-8": {
      quizKey: "photosynthesis-year8",
      year: "year8",
      weekKey: "autumn1-week6",
      weekTitle: "Autumn 1 Week 6: Photosynthesis",
      title: "Week 6: Photosynthesis Quiz",
      intro: "Use the Cognito resources, then answer 10 questions.",
      links: [
        { label: "Cognito 1", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
        { label: "Cognito 2", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_fUWaxxkL" }
      ]
    },
    "year-9": {
      quizKey: "body-systems-year9",
      year: "year9",
      weekKey: "autumn1-week6",
      weekTitle: "Autumn 1 Week 6: Body Systems",
      title: "Week 6: Body Systems Quiz",
      intro: "Use the digestive system resources, then answer 10 harder questions.",
      links: digestiveLinks
    }
  };

  Object.entries(quizzes).forEach(([sectionId, quiz]) => {
    const autumnTerm = document.querySelector(`#${sectionId} .term-card:nth-child(1) .week-list`);
    const week6 = autumnTerm?.children[5];
    if (week6) {
      week6.innerHTML = quizCardHtml(quiz);
    }
  });
}

function knownWeeksForYear(year) {
  return Array.from(document.querySelectorAll(`[data-quiz-year="${year}"], [data-lab-quiz="${year}"]`))
    .map((quizCard) => ({
      key: quizCard.dataset.weekKey,
      title: quizCard.dataset.weekTitle
    }))
    .filter((week) => week.key && week.title);
}

function renderWeeklyLeaderboards(panel) {
  const year = panel.dataset.leaderboard;
  const container = panel.querySelector("[data-weekly-list]");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  knownWeeksForYear(year).forEach((week) => {
    const scores = getLeaderboardWeeklyScores(year, week.key);
    const entries = Object.entries(scores).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
    const card = document.createElement("section");
    const title = document.createElement("h5");

    card.className = "weekly-card";
    title.textContent = week.title;
    card.append(title);

    if (entries.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No scores yet.";
      card.append(empty);
    } else {
      const list = document.createElement("ol");
      entries.forEach(([name, score], index) => {
        const item = document.createElement("li");
        const student = document.createElement("span");
        const total = document.createElement("span");
        student.textContent = `${index + 1}. ${publicLeaderboardName(name)}`;
        total.textContent = `${score}`;
        item.append(student, total);
        list.append(item);
      });
      card.append(list);
    }

    container.append(card);
  });
}

function addQuizScore(year, weekKey, studentName, score, weekTitle) {
  const scores = getScores(year);
  scores[studentName] = (scores[studentName] || 0) + score;
  saveScores(year, scores);

  const weeklyScores = getWeeklyScores(year, weekKey);
  weeklyScores[studentName] = (weeklyScores[studentName] || 0) + score;
  saveWeeklyScores(year, weekKey, weeklyScores);

  const panel = document.querySelector(`[data-leaderboard="${year}"]`);
  if (panel) {
    renderLeaderboard(panel);
    renderWeeklyLeaderboards(panel);
  }

  if (window.RemoteResults) {
    const student = parseStudentKey(studentName);
    window.RemoteResults.submitScore({
      year,
      weekKey,
      weekTitle,
      studentKey: studentName,
      studentName: student.name,
      className: student.className,
      score
    });
  }
}

async function loadHomepageRemoteScores() {
  if (!window.RemoteResults?.enabled?.()) {
    homepageUsesRemoteScores = false;
    renderAllLeaderboards();
    return;
  }

  homepageUsesRemoteScores = true;
  homepageRemoteRecords = [];
  renderAllLeaderboards();

  try {
    homepageRemoteRecords = await window.RemoteResults.fetchRecords();
  } catch (error) {
    homepageRemoteRecords = [];
  }

  renderAllLeaderboards();
}

function getQuizBank(quizCard) {
  if (quizCard.dataset.labQuiz) {
    return labQuizBanks[quizCard.dataset.labQuiz];
  }

  return topicQuizBanks[quizCard.dataset.topicQuiz];
}

function getQuizYear(quizCard) {
  return quizCard.dataset.quizYear || quizCard.dataset.labQuiz;
}

function renderIdentityForm(quizCard) {
  const year = getQuizYear(quizCard);
  const classInput = quizCard.querySelector("[data-quiz-class]");
  const nameInput = quizCard.querySelector("[data-quiz-name]");
  const area = quizCard.querySelector("[data-quiz-area]");

  area.innerHTML = `
    <section class="identity-form">
      <p class="quiz-feedback">Choose your class and enter your name to begin.</p>
      <div class="quiz-details visible">
        <label class="quiz-name">Class
          <select data-entry-class>
            ${classOptionsHtml(year)}
          </select>
        </label>
        <label class="quiz-name">Student name
          <input type="text" data-entry-name placeholder="Type your name">
        </label>
      </div>
      <button type="button" data-begin-quiz>Begin questions</button>
    </section>
  `;

  const entryClass = area.querySelector("[data-entry-class]");
  const entryName = area.querySelector("[data-entry-name]");
  const beginButton = area.querySelector("[data-begin-quiz]");

  entryClass.value = classInput.value;
  entryName.value = nameInput.value;

  beginButton.addEventListener("click", () => {
    classInput.value = entryClass.value;
    nameInput.value = entryName.value;
    renderQuiz(quizCard);
  });

  entryClass.focus();
}

function renderQuiz(quizCard) {
  const year = getQuizYear(quizCard);
  const weekKey = quizCard.dataset.weekKey;
  const classInput = quizCard.querySelector("[data-quiz-class]");
  const nameInput = quizCard.querySelector("[data-quiz-name]");
  const area = quizCard.querySelector("[data-quiz-area]");
  const className = classInput.value;
  const studentName = normaliseName(nameInput.value);

  if (!className || !studentName) {
    renderIdentityForm(quizCard);
    return;
  }

  const leaderboardName = `${studentName} (Class ${className})`;
  const questions = selectBalancedQuestions(getQuizBank(quizCard));
  let answered = 0;
  let score = 0;
  let saved = false;

  area.innerHTML = "";

  questions.forEach((question, questionIndex) => {
    const questionBlock = document.createElement("section");
    const questionText = document.createElement("p");
    const answerGrid = document.createElement("div");
    const feedback = document.createElement("p");

    questionBlock.className = "quiz-question";
    questionText.textContent = `${questionIndex + 1}. ${question.text}`;
    answerGrid.className = "answer-grid";
    feedback.className = "quiz-feedback";

    question.options.forEach((option, optionIndex) => {
      const answerButton = document.createElement("button");
      answerButton.type = "button";
      answerButton.textContent = `${String.fromCharCode(65 + optionIndex)}. ${option}`;

      answerButton.addEventListener("click", () => {
        const buttonsInQuestion = answerGrid.querySelectorAll("button");
        buttonsInQuestion.forEach((button) => {
          button.disabled = true;
        });

        if (optionIndex === question.answer) {
          score += 1;
          answerButton.classList.add("correct");
          feedback.textContent = "Correct.";
        } else {
          answerButton.classList.add("incorrect");
          buttonsInQuestion[question.answer].classList.add("correct");
          feedback.textContent = `Not quite. The correct answer is ${String.fromCharCode(65 + question.answer)}.`;
        }

        answered += 1;

        if (answered === questions.length && !saved) {
          saved = true;
          addQuizScore(year, weekKey, leaderboardName, score, quizCard.dataset.weekTitle);
          const result = document.createElement("p");
          const tryAgain = document.createElement("button");

          result.className = "quiz-result";
          result.textContent = `${studentName}, you scored ${score} out of 10. Your score has been added to the weekly and overall ${year.replace("year", "Year ")} leaderboards.`;
          tryAgain.type = "button";
          tryAgain.textContent = "Try again";
          tryAgain.addEventListener("click", () => renderQuiz(quizCard));

          area.append(result, tryAgain);
        }
      });

      answerGrid.append(answerButton);
    });

    questionBlock.append(questionText, answerGrid, feedback);
    area.append(questionBlock);
  });
}

function insertAutumn2Quizzes() {
  const quizzesByYear = {
    "year-7": {
      year: "year7",
      quizzes: [
        ["lab-year7-autumn2", "Lab Safety"],
        ["cells-year7-autumn2", "Plant and Animal Cells"],
        ["variables-year7-autumn2", "Working Scientifically"],
        ["specialised-cells-year7-autumn2", "Specialised Cells"],
        ["states-matter-year7-autumn2", "States of Matter"],
        ["body-systems-year7-autumn2", "Body Systems"],
        ["atoms-elements-year7-autumn2", "Atoms and Elements"]
      ]
    },
    "year-8": {
      year: "year8",
      quizzes: [
        ["lab-year8-autumn2", "Lab Safety"],
        ["healthy-year8-autumn2", "Healthy Lifestyle"],
        ["variables-year8-autumn2", "Working Scientifically"],
        ["periodic-table-year8-autumn2", "Periodic Table"],
        ["digestive-system-year8-autumn2", "Digestive System"],
        ["photosynthesis-year8-autumn2", "Photosynthesis"],
        ["respiration-year8-autumn2", "Aerobic and Anaerobic Respiration"]
      ]
    },
    "year-9": {
      year: "year9",
      quizzes: [
        ["lab-year9-autumn2", "Lab Safety"],
        ["cells-year9-autumn2", "Plant and Animal Cells"],
        ["planning-year9-autumn2", "Planning Experiments"],
        ["specialised-cells-year9-autumn2", "Specialised Cells"],
        ["states-matter-year9-autumn2", "States of Matter"],
        ["body-systems-year9-autumn2", "Body Systems"],
        ["compounds-mixtures-year9-autumn2", "Elements, Compounds and Mixtures"]
      ]
    }
  };

  Object.entries(quizzesByYear).forEach(([sectionId, yearConfig]) => {
    const autumn2Term = document.querySelector(`#${sectionId} .term-card:nth-child(2) .week-list`);
    if (!autumn2Term) return;

    yearConfig.quizzes.forEach(([quizKey, topic], index) => {
      const week = index + 1;
      const item = autumn2Term.children[index];
      if (!item) return;

      item.innerHTML = `
        <section class="quiz-card" data-topic-quiz="${quizKey}" data-quiz-year="${yearConfig.year}" data-week-key="autumn2-week${week}" data-week-title="Autumn 2 Week ${week}: ${topic}">
          <div class="quiz-heading">
            <div>
              <strong>Week ${week}: ${topic} Quiz</strong>
              <p>Same resources as Autumn 1, with a fresh question order.</p>
            </div>
          </div>
        </section>
      `;
    });
  });
}

function insertSpringPhysicsQuizzes() {
  const quizzes = [
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 3,
      week: 1,
      termKey: "spring1",
      topic: "Light",
      quizKey: "light-year7"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 3,
      week: 1,
      termKey: "spring1",
      topic: "Series and Parallel Circuits",
      quizKey: "series-parallel-year8"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 3,
      week: 1,
      termKey: "spring1",
      topic: "Light",
      quizKey: "light-year9"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 3,
      week: 3,
      termKey: "spring1",
      topic: "Speed, Distance and Time",
      quizKey: "speed-distance-time-year8"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 3,
      week: 4,
      termKey: "spring1",
      topic: "The Reproductive Cycle",
      quizKey: "reproduction-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 3,
      week: 4,
      termKey: "spring1",
      topic: "The Reproductive Cycle",
      quizKey: "reproduction-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 3,
      week: 6,
      termKey: "spring1",
      topic: "Displacement Reactions",
      quizKey: "displacement-year7"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 3,
      week: 6,
      termKey: "spring1",
      topic: "Displacement Reactions",
      quizKey: "displacement-year8"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 3,
      week: 6,
      termKey: "spring1",
      topic: "Displacement Reactions",
      quizKey: "displacement-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 3,
      week: 7,
      termKey: "spring1",
      topic: "Food Chains",
      quizKey: "food-chains-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 3,
      week: 7,
      termKey: "spring1",
      topic: "Food Chains",
      quizKey: "food-chains-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 3,
      week: 8,
      termKey: "spring1",
      topic: "Variation and Natural Selection",
      quizKey: "variation-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 3,
      week: 8,
      termKey: "spring1",
      topic: "Variation and Natural Selection",
      quizKey: "variation-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 4,
      week: 3,
      termKey: "spring2",
      topic: "Light",
      quizKey: "light-year7"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 4,
      week: 2,
      termKey: "spring2",
      topic: "Series and Parallel Circuits",
      quizKey: "series-parallel-year8"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 4,
      week: 3,
      termKey: "spring2",
      topic: "Speed, Distance and Time",
      quizKey: "speed-distance-time-year8"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 4,
      week: 3,
      termKey: "spring2",
      topic: "Light",
      quizKey: "light-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 4,
      week: 4,
      termKey: "spring2",
      topic: "The Reproductive Cycle",
      quizKey: "reproduction-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 4,
      week: 4,
      termKey: "spring2",
      topic: "The Reproductive Cycle",
      quizKey: "reproduction-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 4,
      week: 6,
      termKey: "spring2",
      topic: "Displacement Reactions",
      quizKey: "displacement-year7"
    },
    {
      sectionId: "year-8",
      year: "year8",
      termIndex: 4,
      week: 6,
      termKey: "spring2",
      topic: "Displacement Reactions",
      quizKey: "displacement-year8"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 4,
      week: 6,
      termKey: "spring2",
      topic: "Displacement Reactions",
      quizKey: "displacement-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 4,
      week: 7,
      termKey: "spring2",
      topic: "Food Chains",
      quizKey: "food-chains-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 4,
      week: 7,
      termKey: "spring2",
      topic: "Food Chains",
      quizKey: "food-chains-year9"
    },
    {
      sectionId: "year-7",
      year: "year7",
      termIndex: 4,
      week: 8,
      termKey: "spring2",
      topic: "Variation and Natural Selection",
      quizKey: "variation-year7"
    },
    {
      sectionId: "year-9",
      year: "year9",
      termIndex: 4,
      week: 8,
      termKey: "spring2",
      topic: "Variation and Natural Selection",
      quizKey: "variation-year9"
    }
  ];

  quizzes.forEach((quiz) => {
    const term = document.querySelector(`#${quiz.sectionId} .term-card:nth-child(${quiz.termIndex}) .week-list`);
    const item = term?.children[quiz.week - 1];
    if (!item) return;

    const termLabel = quiz.termKey === "spring1" ? "Spring 1" : "Spring 2";
    item.innerHTML = `
      <section class="quiz-card" data-topic-quiz="${quiz.quizKey}" data-quiz-year="${quiz.year}" data-week-key="${quiz.termKey}-week${quiz.week}" data-week-title="${termLabel} Week ${quiz.week}: ${quiz.topic}">
        <div class="quiz-heading">
          <div>
            <strong>Week ${quiz.week}: ${quiz.topic} Quiz</strong>
            <p>Use the organiser, BBC Bitesize and Cognito, then answer 10 questions.</p>
          </div>
        </div>
      </section>
    `;
  });
}

function convertHomepageQuizzesToLinks() {
  if (document.querySelector("[data-page-quiz]")) {
    return;
  }

  document.querySelectorAll(".quiz-card").forEach((quizCard) => {
    const year = quizCard.dataset.quizYear || quizCard.dataset.labQuiz;
    const weekMatch = (quizCard.dataset.weekKey || "").match(/week(\d+)/);

    if (!year || !weekMatch) {
      return;
    }

    const week = weekMatch[1];
    const term = (quizCard.dataset.weekKey || "").match(/^([a-z]+\d)-week/)?.[1] || "autumn1";
    const title = quizCard.querySelector("strong")?.textContent || `Week ${week} Quiz`;

    quizCard.innerHTML = `
      <div class="quiz-heading">
        <div>
          <strong>${title}</strong>
          <p>Open this quiz on its own page.</p>
        </div>
        <a href="quiz.html?year=${year}&term=${term}&week=${week}">Open quiz</a>
      </div>
    `;
  });
}

insertSpringWeek4Quizzes();
moveQuizzesToAutumn1();
insertAutumnWeek5Quizzes();
insertAutumnWeek6Quizzes();
insertAutumn2Quizzes();
insertSpringPhysicsQuizzes();
convertHomepageQuizzesToLinks();

document.querySelectorAll("[data-lab-quiz], [data-topic-quiz]").forEach((quizCard) => {
  quizCard.querySelector("[data-start-quiz]")?.addEventListener("click", () => renderQuiz(quizCard));
});

loadHomepageRemoteScores();
