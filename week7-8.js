const quizApi = window.homeworkQuizApi;

function addBank(key, rows) {
  quizApi.topicQuizBanks[key] = quizApi.makeQuestionBank(rows);
}

function rows(baseRows) {
  return baseRows;
}

addBank("atoms-elements-year7", rows([
  ["What is an atom?", "The smallest particle of an element", ["A group of organs", "A type of cell", "A mixture"]],
  ["What is an element?", "A substance made of one type of atom", ["A compound", "A mixture", "A solution"]],
  ["What is a chemical symbol?", "A short way to represent an element", ["A hazard picture", "A food label", "A graph"]],
  ["Which symbol means oxygen?", "O", ["Ox", "Og", "On"]],
  ["Which symbol means carbon?", "C", ["Ca", "Co", "Cr"]],
  ["Which symbol means hydrogen?", "H", ["Hy", "He", "Hg"]],
  ["Which symbol means nitrogen?", "N", ["Na", "Ni", "Ne"]],
  ["Which is an element?", "Iron", ["Water", "Air", "Salt water"]],
  ["Which is not an element?", "Water", ["Gold", "Copper", "Oxygen"]],
  ["What is the periodic table?", "A chart of elements", ["A cell diagram", "A food chain", "A heating curve"]],
  ["Where are metals mostly found?", "Left and middle of the periodic table", ["Only far right", "Outside the table", "Only top row"]],
  ["Where are non-metals mostly found?", "Right side of the periodic table", ["Only left side", "Only middle", "Only bottom row"]],
  ["Which particle has a positive charge?", "Proton", ["Electron", "Neutron", "Molecule"]],
  ["Which particle has a negative charge?", "Electron", ["Proton", "Neutron", "Nucleus"]],
  ["Which particle has no charge?", "Neutron", ["Electron", "Proton", "Ion"]],
  ["Where is the nucleus in an atom?", "At the centre", ["In the shell only", "Outside the atom", "In the beaker"]],
  ["Where are electrons found?", "Around the nucleus", ["Only in the nucleus", "In compounds only", "Inside cells only"]],
  ["What does atomic number tell you?", "Number of protons", ["Number of compounds", "Mass of a sample", "Number of mixtures"]],
  ["What is a molecule?", "Two or more atoms joined together", ["A single organ", "A mixture only", "A graph"]],
  ["Which formula is oxygen gas?", "O2", ["O", "CO2", "H2O"]],
  ["Which formula is water?", "H2O", ["O2", "H2", "CO"]],
  ["What does Na stand for?", "Sodium", ["Nitrogen", "Nickel", "Neon"]],
  ["What does Fe stand for?", "Iron", ["Fluorine", "Francium", "Fermium"]],
  ["What does a formula show?", "Elements and numbers of atoms", ["Only colour", "Only state", "Only price"]],
  ["Which element is a metal?", "Aluminium", ["Oxygen", "Carbon dioxide", "Water"]],
  ["Which element is a non-metal?", "Sulfur", ["Copper", "Iron", "Magnesium"]],
  ["Why use symbols for elements?", "They are short and international", ["They are secret", "They replace tests", "They show cost"]],
  ["What is pure oxygen made from?", "Oxygen atoms only", ["Hydrogen and oxygen", "Air particles", "Salt particles"]],
  ["What is gold?", "An element", ["A compound", "A mixture", "A solution"]],
  ["Which statement is correct?", "Elements contain one type of atom", ["Elements are always mixtures", "Elements contain no atoms", "Elements are all gases"]]
]));

addBank("respiration-year8", rows([
  ["What is respiration?", "A process that releases energy in cells", ["Breathing in only", "Photosynthesis", "Digestion"]],
  ["Where does respiration happen?", "In cells", ["Only in lungs", "Only in stomach", "Only in leaves"]],
  ["Which gas is needed for aerobic respiration?", "Oxygen", ["Carbon dioxide", "Nitrogen", "Hydrogen"]],
  ["Which food molecule is used in respiration?", "Glucose", ["Bile", "Fibre", "Chlorophyll"]],
  ["What does respiration release?", "Energy", ["Starch", "Bile", "Light only"]],
  ["What are products of aerobic respiration?", "Carbon dioxide and water", ["Glucose and oxygen", "Protein and fat", "Nitrogen and starch"]],
  ["What is the aerobic respiration word equation?", "Glucose + oxygen -> carbon dioxide + water", ["Carbon dioxide + water -> glucose + oxygen", "Protein -> amino acids", "Water + oxygen -> glucose"]],
  ["Why do muscles respire more during exercise?", "They need more energy", ["They need less oxygen", "They stop working", "They make chlorophyll"]],
  ["Why does breathing rate increase during exercise?", "To take in more oxygen", ["To remove glucose", "To digest fibre", "To make bones"]],
  ["Why does heart rate increase during exercise?", "To deliver oxygen and glucose faster", ["To stop blood", "To digest food", "To make oxygen"]],
  ["What is anaerobic respiration?", "Respiration without oxygen", ["Respiration with lots of oxygen", "Photosynthesis", "Digestion"]],
  ["When may anaerobic respiration happen?", "During intense exercise", ["Only sleeping", "Only reading", "Only after eating"]],
  ["What builds up in muscles during anaerobic respiration?", "Lactic acid", ["Oxygen", "Bile", "Starch"]],
  ["What can lactic acid cause?", "Muscle pain or fatigue", ["Photosynthesis", "Stronger teeth", "More oxygen"]],
  ["What is oxygen debt?", "Extra oxygen needed after exercise", ["Stored oxygen in bones", "Oxygen in food", "A type of glucose"]],
  ["Which releases more energy?", "Aerobic respiration", ["Anaerobic respiration", "Neither", "Both release none"]],
  ["Which organelle releases energy?", "Mitochondrion", ["Cell wall", "Vacuole", "Chloroplast only"]],
  ["Which cells often have many mitochondria?", "Muscle cells", ["Dead cells", "Red blood cells only", "Skin flakes"]],
  ["What does digestion supply for respiration?", "Glucose", ["Bile", "Faeces", "Fibre"]],
  ["What does breathing supply for respiration?", "Oxygen", ["Starch", "Protein", "Lactic acid"]],
  ["What does blood carry to cells?", "Oxygen and glucose", ["Only bile", "Only fibre", "Only water"]],
  ["What waste gas does blood remove?", "Carbon dioxide", ["Chlorophyll", "Light", "Starch"]],
  ["Why is breathing not the same as respiration?", "Respiration is a chemical reaction", ["They are exactly the same", "Breathing happens in cells", "Respiration means inhaling only"]],
  ["Where does carbon dioxide go after cells make it?", "To the lungs to be breathed out", ["Into bones", "Into bile", "Stored forever"]],
  ["Which activity is most likely to cause anaerobic respiration?", "Sprinting", ["Sleeping", "Reading", "Slow walking"]],
  ["Why breathe heavily after sprinting?", "To repay oxygen debt", ["To make glucose", "To digest lactic acid in stomach", "To stop the heart"]],
  ["What is anaerobic respiration in humans?", "Glucose -> lactic acid", ["Glucose + oxygen -> water", "Carbon dioxide + water -> glucose", "Protein -> oxygen"]],
  ["Why does respiration happen all the time?", "Cells always need energy", ["Only lessons need energy", "Oxygen is waste", "Glucose is never used"]],
  ["What is respiration energy used for?", "Movement, warmth and building molecules", ["Making atoms", "Stopping enzymes", "Making humans photosynthesise"]],
  ["Which statement is correct?", "Plants and animals respire", ["Only animals respire", "Only plants respire", "No cells respire"]]
]));

addBank("compounds-mixtures-year9", rows([
  ["What is a compound?", "Elements chemically joined", ["Substances physically mixed", "One atom only", "A metal group"]],
  ["What is a mixture?", "Substances together but not chemically joined", ["One element only", "A fixed chemical compound", "A single atom"]],
  ["Which is a compound?", "Water", ["Oxygen", "Iron", "Air"]],
  ["Which is a mixture?", "Air", ["Copper", "Water", "Carbon dioxide"]],
  ["What does H2O show?", "Two hydrogen atoms and one oxygen atom", ["One hydrogen and two oxygen", "Two water atoms", "Only oxygen"]],
  ["Why are compounds hard to separate?", "Chemical bonds must be broken", ["They are always gases", "They contain no atoms", "They are physically mixed"]],
  ["How can mixtures often be separated?", "Physical methods", ["Only nuclear reactions", "Only making new atoms", "Never"]],
  ["Which method separates an insoluble solid from a liquid?", "Filtration", ["Evaporation only", "Chromatography only", "Distillation only"]],
  ["Which method separates a dissolved solid from solution?", "Evaporation", ["Filtering only", "Sieving", "Magnetism"]],
  ["Which method separates dyes?", "Chromatography", ["Freezing", "Neutralisation", "Combustion"]],
  ["Which method separates liquids with different boiling points?", "Distillation", ["Filtration", "Sieving", "Magnetism"]],
  ["What is a solution?", "A solute dissolved in a solvent", ["A pure element", "An insoluble solid", "A gas only"]],
  ["What is the solute?", "The substance that dissolves", ["The liquid doing dissolving", "Filter paper", "The insoluble solid"]],
  ["What is the solvent?", "The liquid that dissolves the solute", ["The solid left behind", "A gas produced", "A formula"]],
  ["What is saturated solution?", "A solution that cannot dissolve more solute at that temperature", ["No solute", "A pure element", "A gas mixture"]],
  ["Which is an element?", "Copper", ["Water", "Carbon dioxide", "Salt"]],
  ["What is chemically joined in sodium chloride?", "Sodium and chlorine", ["Salt and water", "Air and water", "Iron and sulfur unreacted"]],
  ["Which change forms a compound?", "Iron reacting with sulfur", ["Sand mixed with salt", "Sugar dissolving", "Air stirred"]],
  ["Which is a physical mixture?", "Sand and iron filings", ["Magnesium oxide", "Water", "Carbon dioxide"]],
  ["Why do compounds have different properties from elements?", "Atoms are chemically bonded in a new substance", ["They are only mixed", "They have no atoms", "They stay identical"]],
  ["What does CO2 contain?", "One carbon and two oxygen atoms", ["Two carbon and one oxygen", "Only oxygen", "Carbon physically mixed"]],
  ["What is conservation of atoms?", "Atoms are rearranged, not created or destroyed", ["Atoms disappear", "Atoms appear from nothing", "Only products have atoms"]],
  ["Why is sea water a mixture?", "Salts are dissolved but not chemically joined to water", ["It is one element", "It has no particles", "It is pure water"]],
  ["Which is pure?", "Distilled water", ["Sea water", "Air", "Muddy water"]],
  ["What does pure mean in chemistry?", "Only one substance present", ["Safe to drink", "Natural", "Transparent"]],
  ["Which technique obtains salt from filtered rock salt solution?", "Evaporation", ["Chromatography", "Magnetism", "Freezing"]],
  ["Why is chromatography useful?", "Substances move different distances", ["All substances move the same", "It creates elements", "It destroys dyes"]],
  ["Which is a compound formula?", "NaCl", ["Na and Cl mixed", "Air", "Sand + salt"]],
  ["Which is a mixture?", "Salt water", ["Sodium chloride crystal", "Oxygen", "Gold"]],
  ["Best comparison?", "Compounds are chemically joined; mixtures are not", ["Mixtures are chemically joined", "Both are always elements", "Neither has particles"]]
]));

quizApi.topicQuizBanks["compounds-mixtures-year7"] = quizApi.topicQuizBanks["compounds-mixtures-year9"].map((q) => ({ ...q }));

addBank("pure-impure-year8", rows([
  ["What does pure mean in chemistry?", "Only one substance is present", ["Safe to drink", "Natural", "Colourless"]],
  ["What is impure?", "Contains other substances mixed in", ["One element only", "One compound only", "No particles"]],
  ["Which is usually impure?", "Tap water", ["Distilled water", "Pure gold", "Oxygen"]],
  ["Which is pure?", "Distilled water", ["Sea water", "Air", "Muddy water"]],
  ["How can impurity affect melting point?", "It lowers and broadens it", ["It always raises it sharply", "No effect", "It stops melting"]],
  ["What is a formulation?", "A useful mixture designed for a purpose", ["A single atom", "A pure element", "A hazard sign"]],
  ["Which is a formulation?", "Paint", ["Pure oxygen", "Distilled water", "Copper"]],
  ["Why are medicines formulations?", "Ingredients are mixed in careful amounts", ["They are always elements", "No chemicals", "Never tested"]],
  ["What is chromatography used for?", "Separating substances in mixtures", ["Measuring force", "Heating metals", "Making atoms"]],
  ["In paper chromatography, what is the stationary phase?", "Paper", ["Solvent", "Pencil", "Lid"]],
  ["What is the mobile phase?", "Solvent", ["Paper", "Beaker", "Ruler"]],
  ["Why draw the start line in pencil?", "Pencil does not dissolve in solvent", ["Pencil is colourful", "Ink is heavy", "Pencil makes dots bigger"]],
  ["What if the spot is below solvent level?", "It may dissolve into the solvent", ["It separates perfectly", "It turns pure", "It freezes"]],
  ["What is Rf value?", "Distance moved by substance divided by distance moved by solvent", ["Mass divided by volume", "Time divided by temperature", "Boiling minus melting"]],
  ["Why are Rf values useful?", "They help identify substances", ["They make mixtures pure", "They change elements", "They measure pH only"]],
  ["What is distillation used for?", "Separating a solvent from a solution", ["Separating insoluble solids only", "Making compounds", "Measuring mass"]],
  ["What is fractional distillation used for?", "Separating liquids with different boiling points", ["Separating sand from water", "Removing iron", "Testing starch"]],
  ["Which method gets pure water from salt water?", "Distillation", ["Filtration only", "Chromatography only", "Sieving"]],
  ["Which method gets salt crystals from salt water?", "Evaporation or crystallisation", ["Filtering only", "Using a magnet", "Decanting only"]],
  ["What is crystallisation?", "Forming solid crystals from solution", ["Turning gas to plasma", "Breaking atoms", "Making a mixture invisible"]],
  ["Why is air a mixture?", "It contains gases not chemically joined", ["It is one element", "It is a compound", "It has no particles"]],
  ["What is potable water?", "Water safe to drink", ["Pure water only", "Salt water", "Water with no particles"]],
  ["Why is potable water not usually pure?", "It contains dissolved substances", ["It has no water", "It is only oxygen", "It is a compound"]],
  ["What is desalination?", "Removing salt from seawater", ["Adding salt", "Filtering sand only", "Making oxygen"]],
  ["Which property helps distillation?", "Boiling point", ["Colour only", "Magnetism only", "Shape only"]],
  ["What is a solvent?", "Liquid that dissolves a solute", ["Solid impurity", "Pure gas", "Filter paper"]],
  ["What is a solute?", "Substance dissolved in a solvent", ["Paper", "Thermometer", "Condenser"]],
  ["Why check purity in medicines?", "Impurities could be harmful or change dose", ["Pure means colourful", "Impurities always help", "Medicines are never mixtures"]],
  ["Which mixture can chromatography separate?", "Ink dyes", ["Iron filings from sand", "Stones from rice", "Salt crystals from water only"]],
  ["Which statement is correct?", "Mixtures can often be separated using physical properties", ["Mixtures cannot be separated", "Pure substances always contain many chemicals", "Impure means safe"]]
]));

addBank("word-equations-year9", rows([
  ["What does a word equation show?", "Reactants and products using names", ["Only symbols", "Only hazards", "Only masses"]],
  ["What are reactants?", "Substances you start with", ["Substances made", "Catalysts only", "Waste only"]],
  ["What are products?", "Substances formed", ["Starting substances", "Equipment", "Variables"]],
  ["In magnesium + oxygen -> magnesium oxide, what is a reactant?", "Magnesium", ["Magnesium oxide", "Heat", "Ash"]],
  ["What is the product in magnesium + oxygen -> magnesium oxide?", "Magnesium oxide", ["Magnesium", "Oxygen", "Air"]],
  ["What does the arrow mean?", "Reacts to make", ["Equals in mass only", "Is mixed but unchanged", "Is cooled by"]],
  ["Carbon burning word equation?", "Carbon + oxygen -> carbon dioxide", ["Carbon dioxide -> carbon + oxygen", "Carbon + water -> oxygen", "Oxygen + water -> carbon"]],
  ["What is combustion?", "Reaction with oxygen releasing energy", ["Reaction with water only", "Separating a mixture", "Changing state"]],
  ["What is oxidation?", "A reaction where oxygen is added", ["Water removed only", "Physical separation", "Freezing"]],
  ["What is thermal decomposition?", "Breaking down using heat", ["Joining by cooling", "Filtering", "Dissolving"]],
  ["Calcium carbonate decomposition?", "Calcium carbonate -> calcium oxide + carbon dioxide", ["Calcium + oxygen -> calcium carbonate", "Carbon dioxide + water -> calcium", "Calcium oxide -> calcium carbonate + oxygen"]],
  ["What happens in neutralisation?", "Acid reacts with alkali to make salt and water", ["Metal reacts with oxygen only", "Water evaporates", "Mixture filters"]],
  ["General acid + alkali equation?", "Acid + alkali -> salt + water", ["Acid + water -> alkali", "Salt + water -> acid", "Metal + acid -> water only"]],
  ["Metal + acid makes?", "Salt and hydrogen", ["Salt and oxygen", "Water and carbon dioxide", "Metal oxide only"]],
  ["Which gas is made by metal + acid?", "Hydrogen", ["Oxygen", "Carbon dioxide", "Nitrogen"]],
  ["Hydrogen test?", "Lighted splint gives squeaky pop", ["Turns limewater cloudy", "Relights glowing splint", "Turns iodine blue-black"]],
  ["Carbonate + acid makes which gas?", "Carbon dioxide", ["Hydrogen", "Oxygen", "Chlorine"]],
  ["Carbon dioxide test?", "Turns limewater cloudy", ["Relights glowing splint", "Squeaky pop", "Turns iodine blue-black"]],
  ["Which gas relights glowing splint?", "Oxygen", ["Carbon dioxide", "Hydrogen", "Nitrogen"]],
  ["What is a symbol equation?", "Reaction shown using formulae", ["Only words", "Food chain", "Graph"]],
  ["Why balance equations?", "Atoms are conserved", ["Mass disappears", "Products need extra atoms", "Reactants are heavier"]],
  ["Conservation of mass means?", "No atoms are lost or made", ["Atoms disappear", "Products have no mass", "Reactants vanish"]],
  ["What does 2H2 mean?", "Two hydrogen molecules", ["One hydrogen atom", "Two helium atoms", "Two water molecules"]],
  ["What does small 2 in H2O show?", "Two hydrogen atoms in each molecule", ["Two oxygen atoms", "Two water molecules", "A charge"]],
  ["Formula for carbon dioxide?", "CO2", ["CO", "C2O", "CaO"]],
  ["Formula for magnesium oxide?", "MgO", ["MgO2", "MnO", "MOg"]],
  ["Iron + sulfur product?", "Iron sulfide", ["Iron oxide", "Sulfur oxide", "Iron carbonate"]],
  ["Sodium + chlorine product?", "Sodium chloride", ["Sodium oxide", "Chlorine oxide", "Sodium carbonate"]],
  ["Zinc + hydrochloric acid equation?", "Zinc + hydrochloric acid -> zinc chloride + hydrogen", ["Zinc + hydrogen -> hydrochloric acid", "Zinc chloride -> zinc + oxygen", "Hydrochloric acid -> zinc chloride + oxygen"]],
  ["Best first step writing a word equation?", "Identify reactants and products", ["Balance symbols immediately", "Draw graph", "Measure temperature only"]]
]));

function insertAutumnWeek7And8Quizzes() {
  const configs = [
    ["year-7", 6, "atoms-elements-year7", "year7", "autumn1-week7", "Autumn 1 Week 7: Atoms and Elements", "Week 7: Atoms and Elements Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_ECwNbDnK"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zc86m39"]]],
    ["year-8", 6, "respiration-year8", "year8", "autumn1-week7", "Autumn 1 Week 7: Aerobic and Anaerobic Respiration", "Week 7: Respiration Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/b1-ks3-default_VJJQQxmF"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zvrrd2p/articles/zdqx2v4"]]],
    ["year-9", 6, "compounds-mixtures-year9", "year9", "autumn1-week7", "Autumn 1 Week 7: Elements, Compounds and Mixtures", "Week 7: Elements, Compounds and Mixtures Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pbwuBYej"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3"]]],
    ["year-7", 7, "compounds-mixtures-year7", "year7", "autumn1-week8", "Autumn 1 Week 8: Compounds and Mixtures", "Week 8: Compounds and Mixtures Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pbwuBYej"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3"]]],
    ["year-8", 7, "pure-impure-year8", "year8", "autumn1-week8", "Autumn 1 Week 8: Pure and Impure Substances", "Week 8: Pure and Impure Substances Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pMQeIqSg"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zych6g8/articles/zhjptrd#zn7sp4j"]]],
    ["year-9", 7, "word-equations-year9", "year9", "autumn1-week8", "Autumn 1 Week 8: Writing Equations", "Week 8: Writing Equations Quiz", "Use Cognito and BBC Bitesize, then answer 10 questions.", [["Cognito", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_rLtursPy"], ["BBC Bitesize", "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/zxgwwnb"]]]
  ];

  configs.forEach(([sectionId, weekIndex, quizKey, year, weekKey, weekTitle, title, intro, links]) => {
    const week = document.querySelector(`#${sectionId} .term-card:nth-child(1) .week-list`)?.children[weekIndex];
    if (!week) return;
    week.innerHTML = quizApi.quizCardHtml({
      quizKey,
      year,
      weekKey,
      weekTitle,
      title,
      intro,
      links: links.map(([label, href]) => ({ label, href }))
    });
    week.querySelector("[data-start-quiz]").addEventListener("click", () => quizApi.renderQuiz(week.querySelector(".quiz-card")));
  });

  document.querySelectorAll("[data-leaderboard]").forEach((panel) => quizApi.renderWeeklyLeaderboards(panel));
}

insertAutumnWeek7And8Quizzes();
quizApi.convertHomepageQuizzesToLinks?.();
