const api = window.homeworkQuizApi;

const sharedLinks = {
  lab: [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/articles/z794g7h" }],
  cells: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_iTRySzZY" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zkm7wnb" }
  ],
  variables: [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zrwvf82/articles/zyc9r2p" }],
  specialised: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_OiGtBmTM" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zfj3rwx" }
  ],
  states: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_pnXzuGSU" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zkr4jxs/articles/zvh44xs" }
  ],
  body: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zv8m7yc" }
  ],
  atoms: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_ECwNbDnK" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zc86m39" }
  ],
  compounds: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pbwuBYej" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3" }
  ],
  light: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_xGVXGyHu" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zw982hv/articles/z7rckty" }
  ],
  circuits: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_OohnAJcf" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zgy39j6/articles/z34yf82" }
  ],
  speed: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_DTXFZDsA" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/z4brd2p/articles/zw9qwnb" }
  ],
  reproduction: [
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zybbkqt/articles/zwb6xbk" }
  ],
  foodChains: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_qQYSlpuq" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zxhhvcw/articles/zjh4r2p" }
  ],
  variation: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_ZLlVKVws" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zxhhvcw/articles/zvscr2p" }
  ],
  displacement: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_cyHbVprZ" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/z9sptrd" }
  ]
};

const year7Images = {
  1: "assets/year7/week-1-lab-safety.png",
  2: "assets/year7/week-2-cells.png",
  3: "assets/year7/week-3-working-scientifically.png",
  4: "assets/year7/week-4-specialised-cells.png",
  5: "assets/year7/week-5-states-of-matter.png",
  6: "assets/year7/week-6-body-systems.png",
  7: "assets/year7/week-7-atoms-elements.png",
  8: "assets/year7/week-8-compounds-mixtures.png"
};

const year8Images = {
  1: "assets/year8/week-1-lab-safety.png",
  2: "assets/year8/week-2-healthy-lifestyle.png",
  3: "assets/year8/week-3-working-scientifically.png",
  4: "assets/year8/week-4-periodic-table.png",
  5: "assets/year8/week-5-digestive-system.png",
  6: "assets/year8/week-6-photosynthesis.png",
  7: "assets/year8/week-7-respiration.png",
  8: "assets/year8/week-8-separation-techniques.png"
};

const year9Images = {
  1: year8Images[1],
  2: year7Images[2],
  3: year8Images[3],
  4: year7Images[4],
  5: year7Images[5],
  6: year7Images[6],
  7: year7Images[8],
  8: "assets/year9/week-8-writing-equations.png"
};

const quizImages = {
  year7: year7Images,
  year8: year8Images,
  year9: year9Images
};

const springImages = {
  light: "assets/spring/light.png",
  circuits: "assets/spring/series-parallel-circuits.png",
  speed: "assets/spring/speed-distance-time.png",
  reproduction: "assets/spring/reproductive-cycle.png",
  ecology: "assets/spring/ecosystems-natural-selection.png",
  displacement: "assets/spring/displacement-reactions.png"
};

const keywordSets = {
  lab: [
    ["Hazard", "Something that could cause harm."],
    ["Risk", "The chance that a hazard will cause harm."],
    ["Goggles", "Eye protection worn during practical work."],
    ["Corrosive", "Able to burn skin or damage materials."]
  ],
  cells: [
    ["Cell membrane", "Controls what enters and leaves the cell."],
    ["Cytoplasm", "Jelly-like substance where reactions happen."],
    ["Nucleus", "Controls cell activities and contains genetic information."],
    ["Chloroplast", "Absorbs light for photosynthesis in plant cells."]
  ],
  variables: [
    ["Independent variable", "The variable you change."],
    ["Dependent variable", "The variable you measure."],
    ["Control variable", "A variable you keep the same."],
    ["Fair test", "An investigation where only one variable is changed."]
  ],
  specialised: [
    ["Specialised cell", "A cell adapted for a particular job."],
    ["Adaptation", "A feature that helps a cell do its job."],
    ["Tissue", "A group of similar cells working together."],
    ["Function", "The job something does."]
  ],
  states: [
    ["Particle", "A tiny piece of matter."],
    ["Melting", "Solid changing to liquid."],
    ["Condensation", "Gas changing to liquid."],
    ["Sublimation", "Solid changing directly to gas."]
  ],
  body: [
    ["Organ system", "A group of organs working together."],
    ["Digestion", "Breaking food into small soluble molecules."],
    ["Absorption", "Digested molecules passing into the blood."],
    ["Respiration", "A reaction in cells that releases energy."]
  ],
  atoms: [
    ["Atom", "The smallest particle of an element."],
    ["Element", "A substance made of one type of atom."],
    ["Proton", "A positively charged particle in the nucleus."],
    ["Electron", "A negatively charged particle around the nucleus."]
  ],
  compounds: [
    ["Compound", "Two or more elements chemically joined."],
    ["Mixture", "Substances together but not chemically joined."],
    ["Solute", "The substance that dissolves."],
    ["Solvent", "The liquid that dissolves a solute."]
  ],
  photosynthesis: [
    ["Photosynthesis", "The process plants use to make glucose."],
    ["Chlorophyll", "Green pigment that absorbs light."],
    ["Stomata", "Tiny pores in leaves for gas exchange."],
    ["Limiting factor", "Something that slows a process if in short supply."]
  ],
  periodic: [
    ["Periodic table", "A chart that organises elements."],
    ["Group", "A vertical column in the periodic table."],
    ["Period", "A horizontal row in the periodic table."],
    ["Noble gas", "An unreactive element in Group 0."]
  ],
  equations: [
    ["Reactant", "A substance present at the start of a reaction."],
    ["Product", "A substance made in a reaction."],
    ["Word equation", "A reaction written using substance names."],
    ["Balanced equation", "An equation with the same number of each atom on both sides."]
  ],
  light: [
    ["Light source", "Something that produces light."],
    ["Ray", "A straight line showing the direction light travels."],
    ["Reflect", "When light bounces off a surface."],
    ["Refract", "When light changes direction entering another material."]
  ],
  circuits: [
    ["Circuit", "A complete loop through which current can flow."],
    ["Series", "Components connected one after another."],
    ["Parallel", "Components connected across separate paths."],
    ["Current", "The flow of electric charge around a circuit."]
  ],
  speed: [
    ["Speed", "How fast something is moving."],
    ["Distance", "How far something travels."],
    ["Time", "How long something takes."],
    ["Metres per second", "A common science unit for speed."]
  ],
  reproduction: [
    ["Ovulation", "When an egg is released from an ovary."],
    ["Fertilisation", "When a sperm and egg join together."],
    ["Uterus", "Where a baby can grow if an egg is fertilised."],
    ["Menstruation", "When the womb lining is shed if fertilisation does not happen."]
  ],
  foodChains: [
    ["Ecosystem", "Living things interacting with their non-living environment."],
    ["Producer", "An organism that makes its own food."],
    ["Consumer", "An organism that gets energy by eating other organisms."],
    ["Food web", "A network of connected food chains."]
  ],
  variation: [
    ["Variation", "Differences between individuals."],
    ["Adaptation", "A feature that helps an organism survive."],
    ["Natural selection", "Better adapted organisms survive and reproduce."],
    ["Inheritance", "Passing features from parents to offspring."]
  ],
  displacement: [
    ["Displacement", "When a more reactive metal takes the place of a less reactive metal."],
    ["Reactivity", "How easily a substance reacts."],
    ["Reactant", "A starting substance in a reaction."],
    ["Product", "A new substance made in a reaction."]
  ]
};

const configs = {
  year7: [
    ["lab", "Lab Safety", "year7", "lab", sharedLinks.lab],
    ["cells-year7", "Plant and Animal Cells", "year7", "cells", sharedLinks.cells],
    ["variables-year7", "Working Scientifically", "year7", "variables", sharedLinks.variables],
    ["specialised-cells-year7", "Specialised Cells", "year7", "specialised", sharedLinks.specialised],
    ["states-matter-year7", "States of Matter", "year7", "states", sharedLinks.states],
    ["body-systems-year7", "Body Systems", "year7", "body", sharedLinks.body],
    ["atoms-elements-year7", "Atoms and Elements", "year7", "atoms", sharedLinks.atoms],
    ["compounds-mixtures-year7", "Compounds and Mixtures", "year7", "compounds", sharedLinks.compounds]
  ],
  year8: [
    ["lab", "Lab Safety", "year8", "lab", sharedLinks.lab],
    ["healthy-year8", "Healthy Lifestyle", "year8", "body", [
      { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_BLNdPqCH" },
      { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zmwvgdm" }
    ]],
    ["variables-year8", "Working Scientifically", "year8", "variables", sharedLinks.variables],
    ["periodic-table-year8", "Periodic Table", "year8", "periodic", [
      { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_RKmiqHDW" },
      { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zmsk4xs" }
    ]],
    ["digestive-system-year8", "Digestive System", "year8", "body", sharedLinks.body],
    ["photosynthesis-year8", "Photosynthesis", "year8", "photosynthesis", [
      { label: "Cognito 1", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
      { label: "Cognito 2", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_fUWaxxkL" }
    ]],
    ["respiration-year8", "Aerobic and Anaerobic Respiration", "year8", "body", [
      { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_VJJQQxmF" },
      { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zvrrd2p/articles/zdqx2v4" }
    ]],
    ["pure-impure-year8", "Pure and Impure Substances", "year8", "compounds", [
      { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pMQeIqSg" },
      { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zych6g8/articles/zhjptrd#zn7sp4j" }
    ]]
  ],
  year9: [
    ["lab", "Lab Safety", "year9", "lab", sharedLinks.lab],
    ["cells-year9", "Plant and Animal Cells", "year9", "cells", sharedLinks.cells],
    ["planning-year9", "Planning Experiments", "year9", "variables", [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zrwvf82/articles/zxn896f" }]],
    ["specialised-cells-year9", "Specialised Cells", "year9", "specialised", sharedLinks.specialised],
    ["states-matter-year9", "States of Matter", "year9", "states", sharedLinks.states],
    ["body-systems-year9", "Body Systems", "year9", "body", sharedLinks.body],
    ["compounds-mixtures-year9", "Elements, Compounds and Mixtures", "year9", "compounds", sharedLinks.compounds],
    ["word-equations-year9", "Writing Equations", "year9", "equations", [
      { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_rLtursPy" },
      { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/zxgwwnb" }
    ]]
  ]
};

const springConfigs = {
  spring1: {
    year7: {
      1: ["light-year7", "Light", "year7", "light", sharedLinks.light, springImages.light],
      4: ["reproduction-year7", "The Reproductive Cycle", "year7", "reproduction", sharedLinks.reproduction, springImages.reproduction],
      6: ["displacement-year7", "Displacement Reactions", "year7", "displacement", sharedLinks.displacement, springImages.displacement],
      7: ["food-chains-year7", "Food Chains", "year7", "foodChains", sharedLinks.foodChains, springImages.ecology],
      8: ["variation-year7", "Variation and Natural Selection", "year7", "variation", sharedLinks.variation, springImages.ecology]
    },
    year8: {
      1: ["series-parallel-year8", "Series and Parallel Circuits", "year8", "circuits", sharedLinks.circuits, springImages.circuits],
      3: ["speed-distance-time-year8", "Speed, Distance and Time", "year8", "speed", sharedLinks.speed, springImages.speed],
      6: ["displacement-year8", "Displacement Reactions", "year8", "displacement", sharedLinks.displacement, springImages.displacement]
    },
    year9: {
      1: ["light-year9", "Light", "year9", "light", sharedLinks.light, springImages.light],
      4: ["reproduction-year9", "The Reproductive Cycle", "year9", "reproduction", sharedLinks.reproduction, springImages.reproduction],
      6: ["displacement-year9", "Displacement Reactions", "year9", "displacement", sharedLinks.displacement, springImages.displacement],
      7: ["food-chains-year9", "Food Chains", "year9", "foodChains", sharedLinks.foodChains, springImages.ecology],
      8: ["variation-year9", "Variation and Natural Selection", "year9", "variation", sharedLinks.variation, springImages.ecology]
    }
  },
  spring2: {
    year7: {
      3: ["light-year7", "Light", "year7", "light", sharedLinks.light, springImages.light],
      4: ["reproduction-year7", "The Reproductive Cycle", "year7", "reproduction", sharedLinks.reproduction, springImages.reproduction],
      6: ["displacement-year7", "Displacement Reactions", "year7", "displacement", sharedLinks.displacement, springImages.displacement],
      7: ["food-chains-year7", "Food Chains", "year7", "foodChains", sharedLinks.foodChains, springImages.ecology],
      8: ["variation-year7", "Variation and Natural Selection", "year7", "variation", sharedLinks.variation, springImages.ecology]
    },
    year8: {
      2: ["series-parallel-year8", "Series and Parallel Circuits", "year8", "circuits", sharedLinks.circuits, springImages.circuits],
      3: ["speed-distance-time-year8", "Speed, Distance and Time", "year8", "speed", sharedLinks.speed, springImages.speed],
      6: ["displacement-year8", "Displacement Reactions", "year8", "displacement", sharedLinks.displacement, springImages.displacement]
    },
    year9: {
      3: ["light-year9", "Light", "year9", "light", sharedLinks.light, springImages.light],
      4: ["reproduction-year9", "The Reproductive Cycle", "year9", "reproduction", sharedLinks.reproduction, springImages.reproduction],
      6: ["displacement-year9", "Displacement Reactions", "year9", "displacement", sharedLinks.displacement, springImages.displacement],
      7: ["food-chains-year9", "Food Chains", "year9", "foodChains", sharedLinks.foodChains, springImages.ecology],
      8: ["variation-year9", "Variation and Natural Selection", "year9", "variation", sharedLinks.variation, springImages.ecology]
    }
  }
};

function rotateQuestionOptions(question, shift) {
  const amount = shift % question.options.length;
  const options = [
    ...question.options.slice(-amount),
    ...question.options.slice(0, -amount)
  ];

  return {
    text: question.text,
    options,
    answer: (question.answer + amount) % question.options.length
  };
}

function ensureAutumn2Quiz(baseQuizKey, quizYear, week) {
  const variantKey = baseQuizKey === "lab"
    ? `lab-${quizYear}-autumn2`
    : `${baseQuizKey}-autumn2`;

  if (api.topicQuizBanks[variantKey]) {
    return variantKey;
  }

  const baseBank = baseQuizKey === "lab"
    ? api.labQuizBanks[quizYear]
    : api.topicQuizBanks[baseQuizKey];

  api.topicQuizBanks[variantKey] = baseBank.map((question, index) => {
    const shift = ((index + week) % 3) + 1;
    return rotateQuestionOptions(question, shift);
  });

  return variantKey;
}

function renderKeywords(setKey) {
  const panel = document.querySelector("[data-keyword-panel]");
  const grid = document.querySelector("[data-keyword-grid]");
  const terms = keywordSets[setKey] || window.homeworkExtraKeywordSets?.[setKey] || [];
  if (terms.length === 0) return;
  panel.hidden = false;
  grid.innerHTML = "";
  terms.forEach(([term, definition]) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "keyword-chip";
    item.title = definition;
    item.innerHTML = `<strong>${term}</strong><span>${definition}</span>`;
    item.addEventListener("click", () => item.classList.toggle("active"));
    grid.append(item);
  });
}

function setupImageZoom(imageSource, altText) {
  const wrap = document.querySelector("[data-quiz-image-wrap]");
  const image = document.querySelector("[data-quiz-image]");
  const openButton = document.querySelector("[data-open-image]");
  const modal = document.querySelector("[data-image-modal]");
  const modalImage = document.querySelector("[data-modal-image]");
  const stage = document.querySelector("[data-image-stage]");
  const closeButton = document.querySelector("[data-close-image]");
  const zoomIn = document.querySelector("[data-zoom-in]");
  const zoomOut = document.querySelector("[data-zoom-out]");
  const zoomReset = document.querySelector("[data-zoom-reset]");
  let zoom = 1;

  if (!imageSource || !wrap || !image || !modal || !modalImage) {
    return;
  }

  function applyZoom() {
    modalImage.style.transform = `scale(${zoom})`;
  }

  function openModal() {
    zoom = 1;
    modalImage.src = imageSource;
    modalImage.alt = altText;
    applyZoom();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeButton.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    openButton.focus();
  }

  image.src = imageSource;
  image.alt = altText;
  wrap.hidden = false;

  openButton.addEventListener("click", openModal);
  image.addEventListener("click", openModal);
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal();
    }
  });
  image.tabIndex = 0;
  closeButton.addEventListener("click", closeModal);
  zoomIn.addEventListener("click", () => {
    zoom = Math.min(zoom + 0.25, 3);
    applyZoom();
  });
  zoomOut.addEventListener("click", () => {
    zoom = Math.max(zoom - 0.25, 0.75);
    applyZoom();
  });
  zoomReset.addEventListener("click", () => {
    zoom = 1;
    if (stage) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
    applyZoom();
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function loadQuizPage() {
  const params = new URLSearchParams(window.location.search);
  const year = params.get("year") || "year7";
  const requestedTerm = params.get("term");
  const validTerms = ["autumn1", "autumn2", "spring1", "spring2", "summer1", "summer2"];
  const term = validTerms.includes(requestedTerm) ? requestedTerm : "autumn1";
  const week = Number.parseInt(params.get("week") || "1", 10);
  const calendarTerm = window.homeworkCalendarConfigs?.[term];
  const calendarConfig = calendarTerm?.[year]?.[week];
  const config = calendarTerm ? calendarConfig : (term.startsWith("spring")
    ? springConfigs[term]?.[year]?.[week]
    : term.startsWith("summer")
      ? window.homeworkSummerConfigs?.[term]?.[year]?.[week]
      : configs[year]?.[week - 1]);
  const quizCard = document.querySelector("[data-page-quiz]");

  if (!config || !quizCard) {
    document.querySelector("[data-quiz-error]").hidden = false;
    quizCard.hidden = true;
    return;
  }

  const [baseQuizKey, title, quizYear, keywordSet, links, configImage] = config;
  const termLabels = {
    autumn1: "Autumn 1",
    autumn2: "Autumn 2",
    spring1: "Spring 1",
    spring2: "Spring 2",
    summer1: "Summer 1",
    summer2: "Summer 2"
  };
  const termLabel = termLabels[term];
  const quizKey = term === "autumn2"
    ? ensureAutumn2Quiz(baseQuizKey, quizYear, week)
    : baseQuizKey;

  document.querySelector("[data-quiz-year-label]").textContent = `${quizYear.replace("year", "Year ")} - ${termLabel} Week ${week}`;
  document.querySelector("[data-quiz-title]").textContent = title;
  document.querySelector("[data-card-title]").textContent = `${termLabel} Week ${week}: ${title} Quiz`;
  document.querySelector("[data-quiz-subtitle]").textContent = "Use the organiser and keyword definitions before starting.";

  const imageSource = configImage || quizImages[year]?.[week];
  if (imageSource) {
    setupImageZoom(imageSource, `${quizYear.replace("year", "Year ")} Week ${week} ${title} knowledge organiser`);
  }

  const linkBox = document.querySelector("[data-resource-links]");
  linkBox.innerHTML = links.map((link) => `<a href="${link.href}" target="_blank" rel="noopener">${link.label}</a>`).join("");
  quizCard.dataset.quizYear = quizYear;
  quizCard.dataset.weekKey = `${term}-week${week}`;
  quizCard.dataset.weekTitle = `${termLabel} Week ${week}: ${title}`;
  if (term === "autumn1" && quizKey === "lab") {
    quizCard.dataset.labQuiz = quizYear;
  } else {
    quizCard.dataset.topicQuiz = quizKey;
  }
  api.populateClassSelect(quizCard.querySelector("[data-quiz-class]"), quizYear);

  renderKeywords(keywordSet);
  quizCard.querySelector("[data-start-quiz]").addEventListener("click", () => api.renderQuiz(quizCard));
}

loadQuizPage();
