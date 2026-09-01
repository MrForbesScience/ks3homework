const summerApi = window.homeworkQuizApi;

const summerLinks = {
  lab: [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/articles/z794g7h" }],
  cells: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_iTRySzZY" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zkm7wnb" }
  ],
  healthy: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_BLNdPqCH" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zmwvgdm" }
  ],
  body: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zf339j6/articles/zv8m7yc" }
  ],
  photosynthesis: [
    { label: "Cognito 1", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_TfygDZkL" },
    { label: "Cognito 2", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_fUWaxxkL" }
  ],
  respiration: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_VJJQQxmF" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zvrrd2p/articles/zdqx2v4" }
  ],
  periodic: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_RKmiqHDW" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zmsk4xs" }
  ],
  compounds: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pbwuBYej" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3" }
  ],
  displacement: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_cyHbVprZ" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/z9sptrd" }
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
  equations: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_rLtursPy" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/zxgwwnb" }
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
  mixed: [
    { label: "BBC Bitesize Science", href: "https://www.bbc.co.uk/bitesize/subjects/zng4d2p" }
  ],
  variables: [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zrwvf82/articles/zyc9r2p" }],
  planning: [{ label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zrwvf82/articles/zxn896f" }],
  specialised: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/b1-ks3-default_OiGtBmTM" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zfj3rwx" }
  ],
  states: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/p1-ks3-default_pnXzuGSU" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zkr4jxs/articles/zvh44xs" }
  ],
  atoms: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_ECwNbDnK" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zc86m39" }
  ],
  pure: [
    { label: "Cognito", href: "https://cognitoedu.org/coursesubtopic/c1-ks3-default_pMQeIqSg" },
    { label: "BBC Bitesize", href: "https://www.bbc.co.uk/bitesize/topics/zych6g8/articles/zhjptrd#zn7sp4j" }
  ]
};

const summerImages = {
  lab7: "assets/year7/week-1-lab-safety.png",
  lab8: "assets/year8/week-1-lab-safety.png",
  cells: "assets/year7/week-2-cells.png",
  healthy: "assets/year8/week-2-healthy-lifestyle.png",
  working7: "assets/year7/week-3-working-scientifically.png",
  working8: "assets/year8/week-3-working-scientifically.png",
  specialised: "assets/year7/week-4-specialised-cells.png",
  periodic: "assets/year8/week-4-periodic-table.png",
  states: "assets/year7/week-5-states-of-matter.png",
  digestive: "assets/year8/week-5-digestive-system.png",
  body: "assets/year7/week-6-body-systems.png",
  photosynthesis: "assets/year8/week-6-photosynthesis.png",
  atoms: "assets/year7/week-7-atoms-elements.png",
  respiration: "assets/year8/week-7-respiration.png",
  compounds: "assets/year7/week-8-compounds-mixtures.png",
  separation: "assets/year8/week-8-separation-techniques.png",
  equations: "assets/year9/week-8-writing-equations.png",
  light: "assets/spring/light.png",
  circuits: "assets/spring/series-parallel-circuits.png",
  speed: "assets/spring/speed-distance-time.png",
  displacement: "assets/spring/displacement-reactions.png",
  ecology: "assets/spring/ecosystems-natural-selection.png"
};

window.homeworkExtraKeywordSets = {
  ...window.homeworkExtraKeywordSets,
  mixed: [
    ["Evidence", "Information used to support a scientific answer."],
    ["Model", "A simplified way to explain a science idea."],
    ["Pattern", "A trend or link in data."],
    ["Explain", "Use science ideas to say why something happens."]
  ],
  gcseBiology: [
    ["Diffusion", "Net movement of particles from high to low concentration."],
    ["Enzyme", "A biological catalyst."],
    ["Active transport", "Movement against a concentration gradient using energy."],
    ["Homeostasis", "Keeping internal conditions stable."]
  ],
  gcseChemistry: [
    ["Ion", "A charged particle."],
    ["Relative formula mass", "The total relative atomic mass of a compound."],
    ["Oxidation", "Loss of electrons or gain of oxygen."],
    ["Electrolysis", "Using electricity to split an ionic compound."]
  ],
  gcsePhysics: [
    ["Resultant force", "The single force with the same effect as all forces acting."],
    ["Efficiency", "Useful energy output divided by total energy input."],
    ["Resistance", "How much a component opposes current."],
    ["Specific heat capacity", "Energy needed to raise 1 kg by 1 degree Celsius."]
  ]
};

function summerRotate(question, shift) {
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

function summerSourceBank(source) {
  if (source.startsWith("lab:")) {
    return summerApi.labQuizBanks[source.slice(4)] || [];
  }
  return summerApi.topicQuizBanks[source] || [];
}

function summerCloneBank(targetKey, source, shift = 1) {
  const bank = summerSourceBank(source);
  summerApi.topicQuizBanks[targetKey] = bank.slice(0, 30).map((question, index) => summerRotate(question, shift + index));
}

function summerCombineBank(targetKey, sources, shift = 1) {
  const bank = [];
  sources.forEach(({ source, start = 0, count = 10 }, sourceIndex) => {
    const sourceBank = summerSourceBank(source);
    for (let index = 0; index < count; index += 1) {
      const question = sourceBank[(start + index) % sourceBank.length];
      if (question) {
        bank.push(summerRotate(question, shift + sourceIndex + index));
      }
    }
  });
  summerApi.topicQuizBanks[targetKey] = bank.slice(0, 30);
}

function addSummerBank(key, rows) {
  summerApi.topicQuizBanks[key] = summerApi.makeQuestionBank(rows);
}

summerCloneBank("summer1-year7-lab", "lab:year7", 1);
summerCloneBank("summer1-year8-lab", "lab:year8", 2);
summerCloneBank("summer1-year9-lab", "lab:year9", 3);
summerCloneBank("summer1-year7-working", "variables-year7", 2);
summerCloneBank("summer1-year8-working", "variables-year8", 2);
summerCloneBank("summer1-year9-working", "planning-year9", 2);

summerCombineBank("summer1-year7-biology-a", [
  { source: "cells-year7", count: 15 },
  { source: "specialised-cells-year7", count: 15 }
], 1);
summerCombineBank("summer1-year7-biology-b", [
  { source: "body-systems-year7", count: 15 },
  { source: "food-chains-year7", count: 15 }
], 2);
summerCombineBank("summer1-year7-chemistry-a", [
  { source: "atoms-elements-year7", count: 15 },
  { source: "compounds-mixtures-year7", count: 15 }
], 3);
summerCombineBank("summer1-year7-chemistry-b", [
  { source: "compounds-mixtures-year7", start: 8, count: 15 },
  { source: "displacement-year7", count: 15 }
], 4);
summerCombineBank("summer1-year7-physics-a", [
  { source: "states-matter-year7", count: 15 },
  { source: "light-year7", count: 15 }
], 5);
summerCombineBank("summer1-year7-physics-b", [
  { source: "light-year7", start: 8, count: 15 },
  { source: "states-matter-year7", start: 8, count: 15 }
], 6);

summerCombineBank("summer1-year8-biology-a", [
  { source: "healthy-year8", count: 15 },
  { source: "digestive-system-year8", count: 15 }
], 1);
summerCombineBank("summer1-year8-biology-b", [
  { source: "photosynthesis-year8", count: 15 },
  { source: "respiration-year8", count: 15 }
], 2);
summerCombineBank("summer1-year8-chemistry-a", [
  { source: "periodic-table-year8", count: 15 },
  { source: "pure-impure-year8", count: 15 }
], 3);
summerCombineBank("summer1-year8-chemistry-b", [
  { source: "displacement-year8", count: 15 },
  { source: "pure-impure-year8", start: 10, count: 15 }
], 4);
summerCombineBank("summer1-year8-physics-a", [
  { source: "series-parallel-year8", count: 15 },
  { source: "speed-distance-time-year8", count: 15 }
], 5);
summerCombineBank("summer1-year8-physics-b", [
  { source: "speed-distance-time-year8", start: 8, count: 15 },
  { source: "series-parallel-year8", start: 8, count: 15 }
], 6);

summerCombineBank("summer1-year9-biology-a", [
  { source: "cells-year9", count: 15 },
  { source: "reproduction-year9", count: 15 }
], 1);
summerCombineBank("summer1-year9-biology-b", [
  { source: "variation-year9", count: 15 },
  { source: "food-chains-year9", count: 15 }
], 2);
summerCombineBank("summer1-year9-chemistry-a", [
  { source: "word-equations-year9", count: 15 },
  { source: "displacement-year9", count: 15 }
], 3);
summerCombineBank("summer1-year9-chemistry-b", [
  { source: "compounds-mixtures-year9", count: 15 },
  { source: "word-equations-year9", start: 8, count: 15 }
], 4);
summerCombineBank("summer1-year9-physics-a", [
  { source: "light-year9", count: 15 },
  { source: "speed-distance-time-year8", count: 15 }
], 5);
summerCombineBank("summer1-year9-physics-b", [
  { source: "series-parallel-year8", count: 15 },
  { source: "light-year9", start: 8, count: 15 }
], 6);

["year7", "year8", "year9"].forEach((year, yearIndex) => {
  summerCombineBank(`summer2-${year}-mixed-1`, [
    { source: `summer1-${year}-biology-a`, count: 10 },
    { source: `summer1-${year}-chemistry-a`, count: 10 },
    { source: `summer1-${year}-physics-a`, count: 10 }
  ], yearIndex + 1);
  summerCombineBank(`summer2-${year}-mixed-2`, [
    { source: `summer1-${year}-biology-b`, count: 10 },
    { source: `summer1-${year}-chemistry-b`, count: 10 },
    { source: `summer1-${year}-physics-b`, count: 10 }
  ], yearIndex + 2);
  summerCombineBank(`summer2-${year}-mixed-3`, [
    { source: `summer1-${year}-working`, count: 10 },
    { source: `summer1-${year}-chemistry-a`, start: 10, count: 10 },
    { source: `summer1-${year}-biology-b`, start: 10, count: 10 }
  ], yearIndex + 3);
  summerCombineBank(`summer2-${year}-mixed-4`, [
    { source: `summer2-${year}-mixed-1`, start: 5, count: 10 },
    { source: `summer2-${year}-mixed-2`, start: 5, count: 10 },
    { source: `summer2-${year}-mixed-3`, start: 5, count: 10 }
  ], yearIndex + 4);
});

summerCloneBank("summer2-year7-prep-healthy", "healthy-year8", 2);
summerCloneBank("summer2-year7-prep-periodic", "periodic-table-year8", 3);
summerCloneBank("summer2-year7-prep-respiration", "respiration-year8", 4);
summerCloneBank("summer2-year8-prep-cells", "cells-year9", 2);
summerCloneBank("summer2-year8-prep-equations", "word-equations-year9", 3);
summerCloneBank("summer2-year8-prep-displacement", "displacement-year9", 4);

addSummerBank("summer2-year9-gcse-biology", [
  ["Which structure controls what enters and leaves a cell?", "Cell membrane", ["Cell wall", "Nucleus", "Ribosome"]],
  ["What is diffusion?", "Net movement from high to low concentration", ["Movement using energy", "Water movement only", "Making glucose"]],
  ["Which factor increases diffusion rate?", "Larger concentration difference", ["Lower temperature", "Thicker membrane", "Smaller surface area"]],
  ["What is osmosis?", "Diffusion of water through a partially permeable membrane", ["Diffusion of oxygen only", "Active transport of glucose", "Protein synthesis"]],
  ["What is active transport?", "Movement against a concentration gradient using energy", ["Movement down a gradient", "Movement of water only", "Random movement in air"]],
  ["Where is genetic information stored in animal cells?", "Nucleus", ["Cell wall", "Cytoplasm only", "Vacuole only"]],
  ["What do enzymes do?", "Speed up biological reactions", ["Get used up as fuel", "Store genetic information", "Make cell walls"]],
  ["What can denature an enzyme?", "High temperature", ["Correct pH only", "Low substrate concentration", "A balanced diet"]],
  ["What is the lock and key model about?", "Substrate fitting the active site", ["Cells fitting tissues", "Bones fitting joints", "Light fitting chloroplasts"]],
  ["What does the digestive enzyme amylase break down?", "Starch", ["Protein", "Lipids", "DNA"]],
  ["What does protease break down?", "Protein", ["Starch", "Fats", "Water"]],
  ["What does lipase break down?", "Lipids", ["Protein", "Starch", "Oxygen"]],
  ["What is the word equation for photosynthesis?", "Carbon dioxide + water -> glucose + oxygen", ["Glucose + oxygen -> carbon dioxide + water", "Protein -> amino acids", "Water -> hydrogen + oxygen"]],
  ["Which organelle is the site of photosynthesis?", "Chloroplast", ["Mitochondrion", "Nucleus", "Ribosome"]],
  ["Which factor can limit photosynthesis?", "Light intensity", ["Blood type", "Sound volume", "Shoe size"]],
  ["What is aerobic respiration?", "Glucose reacting with oxygen to release energy", ["Making glucose in plants", "Breathing only", "Digestion in the stomach"]],
  ["Where does aerobic respiration mainly happen?", "Mitochondria", ["Cell wall", "Vacuole", "Starch grain"]],
  ["What is produced by anaerobic respiration in muscles?", "Lactic acid", ["Oxygen", "Starch", "Bile"]],
  ["What is homeostasis?", "Maintaining a stable internal environment", ["Making gametes", "Changing species", "Breaking down starch"]],
  ["Which organ controls blood glucose using hormones?", "Pancreas", ["Lung", "Stomach", "Bladder"]],
  ["Which hormone lowers blood glucose?", "Insulin", ["Adrenaline", "Oestrogen", "Testosterone"]],
  ["What is a pathogen?", "A microorganism that causes disease", ["A useful nutrient", "A type of enzyme", "A blood vessel"]],
  ["What do white blood cells help with?", "Defence against pathogens", ["Carrying oxygen only", "Making bile", "Producing eggs"]],
  ["What is vaccination used for?", "Stimulating immune memory", ["Killing all cells", "Replacing digestion", "Making oxygen"]],
  ["What is an allele?", "A version of a gene", ["A cell organelle", "A type of tissue", "A digestive enzyme"]],
  ["What is genotype?", "The alleles an organism has", ["The visible feature only", "The habitat", "The food chain level"]],
  ["What is phenotype?", "Observable characteristics", ["Only inherited alleles", "Only chromosomes", "Only gametes"]],
  ["What is natural selection?", "Better adapted organisms are more likely to survive and reproduce", ["All organisms survive equally", "A plant making glucose", "A chemical test"]],
  ["What is biodiversity?", "The variety of living organisms", ["One species only", "A single habitat factor", "A food molecule"]],
  ["What can reduce biodiversity?", "Deforestation", ["Conservation", "Habitat creation", "Reducing pollution"]]
]);

addSummerBank("summer2-year9-gcse-chemistry", [
  ["What is an atom?", "The smallest part of an element", ["A compound", "A mixture", "A solution"]],
  ["What is an ion?", "A charged particle", ["A neutral atom only", "A mixture", "A molecule with no charge"]],
  ["What is the atomic number?", "Number of protons", ["Number of neutrons", "Mass of sample", "Number of shells only"]],
  ["What is the mass number?", "Protons plus neutrons", ["Electrons only", "Groups plus periods", "Neutrons minus protons"]],
  ["Where are electrons found?", "In shells around the nucleus", ["Only in the nucleus", "Between atoms only", "In the beaker"]],
  ["What type of bonding happens between a metal and non-metal?", "Ionic bonding", ["Covalent bonding", "Metallic bonding only", "No bonding"]],
  ["What type of bonding happens between non-metals?", "Covalent bonding", ["Ionic bonding", "Metallic bonding", "Filtering"]],
  ["What is a compound?", "Elements chemically joined", ["Substances physically mixed", "One element only", "A pure metal only"]],
  ["What is a mixture?", "Substances not chemically joined", ["Atoms chemically bonded", "One type of atom", "A fixed formula"]],
  ["What is relative formula mass?", "Total relative atomic masses in a formula", ["Mass of a beaker", "Number of products", "Temperature change"]],
  ["What is the Mr of CO2 if C=12 and O=16?", "44", ["28", "32", "40"]],
  ["What is conservation of mass?", "Mass is not created or destroyed", ["Mass disappears", "Products have no atoms", "Reactants always weigh more"]],
  ["What does a balanced equation show?", "Same number of each atom on both sides", ["Same number of words", "Only products", "Only gases"]],
  ["What is oxidation in terms of oxygen?", "Gain of oxygen", ["Loss of oxygen", "Loss of water", "Gain of salt"]],
  ["What is reduction in terms of oxygen?", "Loss of oxygen", ["Gain of oxygen", "Gain of water", "Making a mixture"]],
  ["Which metal is more reactive: magnesium or copper?", "Magnesium", ["Copper", "They are equal", "Neither reacts"]],
  ["What is displacement?", "A more reactive metal replaces a less reactive metal", ["A solution evaporates", "A solid melts", "A gas condenses"]],
  ["What forms when an acid reacts with an alkali?", "Salt and water", ["Metal and oxygen", "Hydrogen and oxygen", "Carbon and water"]],
  ["What is neutralisation?", "Acid reacting with alkali", ["Metal reacting with oxygen", "Water freezing", "Salt dissolving only"]],
  ["What is pH 7?", "Neutral", ["Strong acid", "Strong alkali", "Corrosive metal"]],
  ["What does electrolysis use?", "Electricity to break down ionic compounds", ["Heat to filter mixtures", "Light to make glucose", "Sound to separate liquids"]],
  ["Why must ionic compounds be molten or dissolved for electrolysis?", "Ions must be free to move", ["Atoms must be frozen", "Electrons must vanish", "Compounds must be pure gases"]],
  ["What is crude oil?", "A mixture of hydrocarbons", ["A pure element", "A compound only", "A salt solution"]],
  ["What is a hydrocarbon?", "A compound containing hydrogen and carbon only", ["Any fuel", "A metal oxide", "A salt and water"]],
  ["What does combustion need?", "Oxygen", ["Nitrogen only", "Argon", "Helium"]],
  ["What are products of complete combustion of hydrocarbons?", "Carbon dioxide and water", ["Carbon monoxide only", "Hydrogen and oxygen", "Salt and water"]],
  ["What is chromatography used for?", "Separating substances in a mixture", ["Balancing equations", "Measuring current", "Making atoms"]],
  ["What is potable water?", "Water safe to drink", ["Pure water only", "Salt water", "Water with no molecules"]],
  ["What does endothermic mean?", "Takes in energy", ["Releases energy", "No energy change", "Makes mass"]],
  ["What does exothermic mean?", "Releases energy", ["Takes in energy", "Destroys atoms", "Stops reactions"]]
]);

addSummerBank("summer2-year9-gcse-physics", [
  ["What is speed?", "Distance travelled per unit time", ["Time divided by distance", "Mass times gravity", "Force times distance"]],
  ["What is acceleration?", "Change in velocity per unit time", ["Distance only", "Weight divided by mass", "Energy transferred"]],
  ["What is a resultant force?", "The overall force on an object", ["Only gravity", "Only friction", "A stored energy"]],
  ["What happens if resultant force is zero?", "Motion stays the same", ["Object must speed up", "Object must heat up", "Mass becomes zero"]],
  ["What is weight?", "Force due to gravity", ["Amount of matter", "Energy stored", "Speed of an object"]],
  ["What is the unit of force?", "Newton", ["Joule", "Watt", "Volt"]],
  ["What is work done?", "Force multiplied by distance moved in direction of force", ["Power divided by time", "Mass divided by volume", "Current times resistance"]],
  ["What is power?", "Energy transferred per second", ["Energy stored only", "Force per metre", "Charge per volt"]],
  ["Which is an energy store?", "Kinetic", ["Voltage", "Current", "Amplitude"]],
  ["What is efficiency?", "Useful output divided by total input", ["Input plus output", "Wasted energy only", "Power times current"]],
  ["What happens to wasted energy?", "It is usually dissipated to the surroundings", ["It disappears", "It becomes mass", "It returns to the battery"]],
  ["What is current?", "Rate of flow of charge", ["Energy per charge", "Opposition to current", "Power per second"]],
  ["What is potential difference?", "Energy transferred per unit charge", ["Charge per second", "Resistance per metre", "Force per area"]],
  ["What is resistance?", "Opposition to current", ["Stored charge", "Energy source", "Magnetic field"]],
  ["What is Ohm's law?", "V = I x R", ["P = E x t", "F = m x g", "v = f x wavelength"]],
  ["What is power in an electrical circuit?", "P = V x I", ["P = I / V", "P = R / V", "P = m x g"]],
  ["What is a series circuit?", "Components in one loop", ["Components on separate branches", "No complete path", "A circuit with no current"]],
  ["What happens to current in a series circuit?", "It is the same everywhere", ["It splits at each component", "It is always zero", "It only flows backwards"]],
  ["What is a parallel circuit?", "Components on separate branches", ["Components one after another only", "A broken circuit", "No power supply"]],
  ["What happens to potential difference in parallel branches?", "It is the same across each branch", ["It is always zero", "It only appears in wires", "It halves every second"]],
  ["What is frequency?", "Number of waves per second", ["Height of a wave", "Distance travelled only", "Energy store"]],
  ["What is wavelength?", "Distance between matching points on a wave", ["Number of waves per second", "Speed divided by time", "Loudness only"]],
  ["What is the wave speed equation?", "Wave speed = frequency x wavelength", ["Speed = distance x time", "Power = current x voltage", "Force = mass / acceleration"]],
  ["What is amplitude linked to for sound?", "Loudness", ["Pitch", "Speed only", "Wavelength only"]],
  ["What is reflection?", "Waves bouncing off a surface", ["Waves changing speed in a material", "Waves being produced", "Current flowing"]],
  ["What is refraction?", "Change in direction when entering a different material", ["Bouncing off a mirror", "Charge building up", "Energy disappearing"]],
  ["What is radiation?", "Energy transfer by waves", ["Energy transfer only by particles touching", "Current in a wire", "Force through a spring"]],
  ["What is half-life?", "Time for radioactive count rate to halve", ["Time for speed to double", "Time for current to stop", "Distance for a wave to reflect"]],
  ["What is pressure in a fluid caused by?", "Particles colliding with surfaces", ["Electrons in wires only", "Light reflecting", "Gravity disappearing"]],
  ["Which equation links force, pressure and area?", "Pressure = force / area", ["Pressure = force x area", "Pressure = area / force", "Pressure = mass x speed"]]
]);

const summerConfigs = {
  summer1: {
    year7: {
      1: ["summer1-year7-lab", "Lab Safety", "year7", "lab", summerLinks.lab, summerImages.lab7],
      2: ["summer1-year7-biology-a", "Biology Review", "year7", "cells", summerLinks.cells, summerImages.cells],
      3: ["summer1-year7-chemistry-a", "Chemistry Review", "year7", "atoms", summerLinks.compounds, summerImages.atoms],
      4: ["summer1-year7-physics-a", "Physics Review", "year7", "states", summerLinks.light, summerImages.light],
      5: ["summer1-year7-working", "Working Scientifically", "year7", "variables", summerLinks.mixed, summerImages.working7],
      6: ["summer1-year7-biology-b", "Biology Review", "year7", "foodChains", summerLinks.body, summerImages.body],
      7: ["summer1-year7-chemistry-b", "Chemistry Review", "year7", "displacement", summerLinks.displacement, summerImages.displacement],
      8: ["summer1-year7-physics-b", "Physics Review", "year7", "light", summerLinks.light, summerImages.states]
    },
    year8: {
      1: ["summer1-year8-lab", "Lab Safety", "year8", "lab", summerLinks.lab, summerImages.lab8],
      2: ["summer1-year8-biology-a", "Biology Review", "year8", "body", summerLinks.healthy, summerImages.healthy],
      3: ["summer1-year8-chemistry-a", "Chemistry Review", "year8", "periodic", summerLinks.periodic, summerImages.periodic],
      4: ["summer1-year8-physics-a", "Physics Review", "year8", "circuits", summerLinks.circuits, summerImages.circuits],
      5: ["summer1-year8-working", "Working Scientifically", "year8", "variables", summerLinks.mixed, summerImages.working8],
      6: ["summer1-year8-biology-b", "Biology Review", "year8", "photosynthesis", summerLinks.respiration, summerImages.respiration],
      7: ["summer1-year8-chemistry-b", "Chemistry Review", "year8", "displacement", summerLinks.displacement, summerImages.displacement],
      8: ["summer1-year8-physics-b", "Physics Review", "year8", "speed", summerLinks.speed, summerImages.speed]
    },
    year9: {
      1: ["summer1-year9-lab", "Lab Safety", "year9", "lab", summerLinks.lab, summerImages.lab8],
      2: ["summer1-year9-biology-a", "Biology Review", "year9", "reproduction", summerLinks.cells, summerImages.cells],
      3: ["summer1-year9-chemistry-a", "Chemistry Review", "year9", "equations", summerLinks.equations, summerImages.equations],
      4: ["summer1-year9-physics-a", "Physics Review", "year9", "light", summerLinks.light, summerImages.light],
      5: ["summer1-year9-working", "Working Scientifically", "year9", "variables", summerLinks.mixed, summerImages.working8],
      6: ["summer1-year9-biology-b", "Biology Review", "year9", "variation", summerLinks.mixed, summerImages.ecology],
      7: ["summer1-year9-chemistry-b", "Chemistry Review", "year9", "equations", summerLinks.displacement, summerImages.displacement],
      8: ["summer1-year9-physics-b", "Physics Review", "year9", "circuits", summerLinks.circuits, summerImages.circuits]
    }
  },
  summer2: {
    year7: {
      1: ["summer2-year7-mixed-1", "Mixed Science Review", "year7", "mixed", summerLinks.mixed, summerImages.cells],
      2: ["summer2-year7-mixed-2", "Mixed Science Review", "year7", "mixed", summerLinks.mixed, summerImages.compounds],
      3: ["summer2-year7-prep-healthy", "Preparing for Year 8: Healthy Lifestyle", "year7", "body", summerLinks.healthy, summerImages.healthy],
      4: ["summer2-year7-prep-periodic", "Preparing for Year 8: Periodic Table", "year7", "periodic", summerLinks.periodic, summerImages.periodic],
      5: ["summer2-year7-prep-respiration", "Preparing for Year 8: Respiration", "year7", "body", summerLinks.respiration, summerImages.respiration]
    },
    year8: {
      1: ["summer2-year8-mixed-1", "Mixed Science Review", "year8", "mixed", summerLinks.mixed, summerImages.healthy],
      2: ["summer2-year8-mixed-2", "Mixed Science Review", "year8", "mixed", summerLinks.mixed, summerImages.periodic],
      3: ["summer2-year8-prep-cells", "Preparing for Year 9: Cells", "year8", "cells", summerLinks.cells, summerImages.cells],
      4: ["summer2-year8-prep-equations", "Preparing for Year 9: Writing Equations", "year8", "equations", summerLinks.equations, summerImages.equations],
      5: ["summer2-year8-prep-displacement", "Preparing for Year 9: Displacement", "year8", "displacement", summerLinks.displacement, summerImages.displacement]
    },
    year9: {
      1: ["summer2-year9-mixed-1", "Mixed Science Review", "year9", "mixed", summerLinks.mixed, summerImages.ecology],
      2: ["summer2-year9-mixed-2", "Mixed Science Review", "year9", "mixed", summerLinks.mixed, summerImages.equations],
      3: ["summer2-year9-gcse-biology", "Preparing for GCSE: Combined Science Biology", "year9", "gcseBiology", summerLinks.mixed, summerImages.cells],
      4: ["summer2-year9-gcse-chemistry", "Preparing for GCSE: Combined Science Chemistry", "year9", "gcseChemistry", summerLinks.mixed, summerImages.displacement],
      5: ["summer2-year9-gcse-physics", "Preparing for GCSE: Combined Science Physics", "year9", "gcsePhysics", summerLinks.mixed, summerImages.circuits]
    }
  }
};

const termWeekDates = {
  autumn1: [
    "w/c Tue 1 Sep 2026",
    "w/c Mon 7 Sep 2026",
    "w/c Mon 14 Sep 2026",
    "w/c Mon 21 Sep 2026",
    "w/c Mon 28 Sep 2026",
    "w/c Mon 5 Oct 2026",
    "w/c Mon 12 Oct 2026",
    "w/c Mon 19 Oct 2026"
  ],
  autumn2: [
    "w/c Mon 2 Nov 2026",
    "w/c Mon 9 Nov 2026",
    "w/c Mon 16 Nov 2026",
    "w/c Mon 23 Nov 2026",
    "w/c Mon 30 Nov 2026",
    "w/c Mon 7 Dec 2026",
    "w/c Mon 14 Dec 2026"
  ],
  spring1: [
    "w/c Mon 4 Jan 2027",
    "w/c Mon 11 Jan 2027",
    "w/c Mon 18 Jan 2027",
    "w/c Mon 25 Jan 2027",
    "w/c Mon 1 Feb 2027",
    "w/c Mon 8 Feb 2027"
  ],
  spring2: [
    "w/c Mon 22 Feb 2027",
    "w/c Mon 1 Mar 2027",
    "w/c Mon 8 Mar 2027",
    "w/c Mon 15 Mar 2027",
    "w/c Mon 22 Mar 2027"
  ],
  summer1: [
    "w/c Mon 12 Apr 2027",
    "w/c Mon 19 Apr 2027",
    "w/c Mon 26 Apr 2027",
    "w/c Mon 3 May 2027",
    "w/c Mon 10 May 2027",
    "w/c Mon 17 May 2027",
    "w/c Mon 24 May 2027"
  ],
  summer2: [
    "w/c Mon 7 Jun 2027",
    "w/c Mon 14 Jun 2027",
    "w/c Mon 21 Jun 2027",
    "w/c Mon 28 Jun 2027",
    "w/c Mon 5 Jul 2027",
    "w/c Mon 12 Jul 2027",
    "w/c Mon 19 Jul 2027"
  ]
};

const termDateRanges = {
  autumn1: "Tuesday 1 September - Friday 23 October 2026",
  autumn2: "Monday 2 November - Friday 18 December 2026",
  spring1: "Monday 4 January - Friday 12 February 2027",
  spring2: "Monday 22 February - Thursday 25 March 2027",
  summer1: "Monday 12 April - Friday 28 May 2027",
  summer2: "Monday 7 June - Wednesday 21 July 2027"
};

function c(key, title, year, keywordSet, links, image) {
  return [key, title, year, keywordSet, links, image];
}

const calendarConfigs = {
  autumn1: {
    year7: {
      1: c("lab", "Lab Safety", "year7", "lab", summerLinks.lab, summerImages.lab7),
      2: c("cells-year7", "Plant and Animal Cells", "year7", "cells", summerLinks.cells, summerImages.cells),
      3: c("variables-year7", "Working Scientifically", "year7", "variables", summerLinks.variables, summerImages.working7),
      4: c("specialised-cells-year7", "Specialised Cells", "year7", "specialised", summerLinks.specialised, summerImages.specialised),
      5: c("states-matter-year7", "States of Matter", "year7", "states", summerLinks.states, summerImages.states),
      6: c("body-systems-year7", "Body Systems", "year7", "body", summerLinks.body, summerImages.body),
      7: c("atoms-elements-year7", "Atoms and Elements", "year7", "atoms", summerLinks.atoms, summerImages.atoms),
      8: c("compounds-mixtures-year7", "Compounds and Mixtures", "year7", "compounds", summerLinks.compounds, summerImages.compounds)
    },
    year8: {
      1: c("lab", "Lab Safety", "year8", "lab", summerLinks.lab, summerImages.lab8),
      2: c("healthy-year8", "Healthy Lifestyle", "year8", "body", summerLinks.healthy, summerImages.healthy),
      3: c("variables-year8", "Working Scientifically", "year8", "variables", summerLinks.variables, summerImages.working8),
      4: c("periodic-table-year8", "Periodic Table", "year8", "periodic", summerLinks.periodic, summerImages.periodic),
      5: c("digestive-system-year8", "Digestive System", "year8", "body", summerLinks.body, summerImages.digestive),
      6: c("photosynthesis-year8", "Photosynthesis", "year8", "photosynthesis", summerLinks.photosynthesis, summerImages.photosynthesis),
      7: c("respiration-year8", "Aerobic and Anaerobic Respiration", "year8", "body", summerLinks.respiration, summerImages.respiration),
      8: c("pure-impure-year8", "Pure and Impure Substances", "year8", "compounds", summerLinks.pure, summerImages.separation)
    },
    year9: {
      1: c("lab", "Lab Safety", "year9", "lab", summerLinks.lab, summerImages.lab8),
      2: c("cells-year9", "Plant and Animal Cells", "year9", "cells", summerLinks.cells, summerImages.cells),
      3: c("planning-year9", "Planning Experiments", "year9", "variables", summerLinks.planning, summerImages.working8),
      4: c("specialised-cells-year9", "Specialised Cells", "year9", "specialised", summerLinks.specialised, summerImages.specialised),
      5: c("states-matter-year9", "States of Matter", "year9", "states", summerLinks.states, summerImages.states),
      6: c("body-systems-year9", "Body Systems", "year9", "body", summerLinks.body, summerImages.body),
      7: c("compounds-mixtures-year9", "Elements, Compounds and Mixtures", "year9", "compounds", summerLinks.compounds, summerImages.compounds),
      8: c("word-equations-year9", "Writing Equations", "year9", "equations", summerLinks.equations, summerImages.equations)
    }
  },
  autumn2: {},
  spring1: {
    year7: {
      1: c("light-year7", "Light", "year7", "light", summerLinks.light, summerImages.light),
      2: c("reproduction-year7", "The Reproductive Cycle", "year7", "reproduction", summerLinks.reproduction, summerImages.ecology),
      3: c("food-chains-year7", "Food Chains", "year7", "foodChains", summerLinks.foodChains, summerImages.ecology),
      4: c("variation-year7", "Variation and Natural Selection", "year7", "variation", summerLinks.variation, summerImages.ecology),
      5: c("variables-year7", "Working Scientifically", "year7", "variables", summerLinks.variables, summerImages.working7),
      6: c("displacement-year7", "Displacement Reactions", "year7", "displacement", summerLinks.displacement, summerImages.displacement)
    },
    year8: {
      1: c("series-parallel-year8", "Series and Parallel Circuits", "year8", "circuits", summerLinks.circuits, summerImages.circuits),
      2: c("speed-distance-time-year8", "Speed, Distance and Time", "year8", "speed", summerLinks.speed, summerImages.speed),
      3: c("variables-year8", "Working Scientifically", "year8", "variables", summerLinks.variables, summerImages.working8),
      4: c("periodic-table-year8", "Periodic Table", "year8", "periodic", summerLinks.periodic, summerImages.periodic),
      5: c("respiration-year8", "Aerobic and Anaerobic Respiration", "year8", "body", summerLinks.respiration, summerImages.respiration),
      6: c("displacement-year8", "Displacement Reactions", "year8", "displacement", summerLinks.displacement, summerImages.displacement)
    },
    year9: {
      1: c("light-year9", "Light", "year9", "light", summerLinks.light, summerImages.light),
      2: c("reproduction-year9", "The Reproductive Cycle", "year9", "reproduction", summerLinks.reproduction, summerImages.ecology),
      3: c("food-chains-year9", "Food Chains", "year9", "foodChains", summerLinks.foodChains, summerImages.ecology),
      4: c("variation-year9", "Variation and Natural Selection", "year9", "variation", summerLinks.variation, summerImages.ecology),
      5: c("planning-year9", "Planning Experiments", "year9", "variables", summerLinks.planning, summerImages.working8),
      6: c("displacement-year9", "Displacement Reactions", "year9", "displacement", summerLinks.displacement, summerImages.displacement)
    }
  },
  spring2: {
    year7: {
      1: c("light-year7", "Light", "year7", "light", summerLinks.light, summerImages.light),
      2: c("reproduction-year7", "The Reproductive Cycle", "year7", "reproduction", summerLinks.reproduction, summerImages.ecology),
      3: c("food-chains-year7", "Food Chains", "year7", "foodChains", summerLinks.foodChains, summerImages.ecology),
      4: c("variation-year7", "Variation and Natural Selection", "year7", "variation", summerLinks.variation, summerImages.ecology),
      5: c("displacement-year7", "Displacement Reactions", "year7", "displacement", summerLinks.displacement, summerImages.displacement)
    },
    year8: {
      1: c("series-parallel-year8", "Series and Parallel Circuits", "year8", "circuits", summerLinks.circuits, summerImages.circuits),
      2: c("speed-distance-time-year8", "Speed, Distance and Time", "year8", "speed", summerLinks.speed, summerImages.speed),
      3: c("variables-year8", "Working Scientifically", "year8", "variables", summerLinks.variables, summerImages.working8),
      4: c("respiration-year8", "Aerobic and Anaerobic Respiration", "year8", "body", summerLinks.respiration, summerImages.respiration),
      5: c("displacement-year8", "Displacement Reactions", "year8", "displacement", summerLinks.displacement, summerImages.displacement)
    },
    year9: {
      1: c("light-year9", "Light", "year9", "light", summerLinks.light, summerImages.light),
      2: c("reproduction-year9", "The Reproductive Cycle", "year9", "reproduction", summerLinks.reproduction, summerImages.ecology),
      3: c("food-chains-year9", "Food Chains", "year9", "foodChains", summerLinks.foodChains, summerImages.ecology),
      4: c("variation-year9", "Variation and Natural Selection", "year9", "variation", summerLinks.variation, summerImages.ecology),
      5: c("displacement-year9", "Displacement Reactions", "year9", "displacement", summerLinks.displacement, summerImages.displacement)
    }
  },
  summer1: {},
  summer2: {}
};

calendarConfigs.autumn2 = {
  year7: Object.fromEntries(Object.entries(calendarConfigs.autumn1.year7).filter(([week]) => Number(week) <= 7)),
  year8: Object.fromEntries(Object.entries(calendarConfigs.autumn1.year8).filter(([week]) => Number(week) <= 7)),
  year9: Object.fromEntries(Object.entries(calendarConfigs.autumn1.year9).filter(([week]) => Number(week) <= 7))
};

calendarConfigs.summer1 = {
  year7: Object.fromEntries(Object.entries(summerConfigs.summer1.year7).filter(([week]) => Number(week) <= 7)),
  year8: Object.fromEntries(Object.entries(summerConfigs.summer1.year8).filter(([week]) => Number(week) <= 7)),
  year9: Object.fromEntries(Object.entries(summerConfigs.summer1.year9).filter(([week]) => Number(week) <= 7))
};
calendarConfigs.summer2 = summerConfigs.summer2;

window.homeworkTermWeekDates = termWeekDates;
window.homeworkCalendarConfigs = calendarConfigs;
window.homeworkSummerConfigs = summerConfigs;

function insertCalendarQuizzes() {
  const sectionIds = { year7: "year-7", year8: "year-8", year9: "year-9" };
  const termIndexes = { autumn1: 1, autumn2: 2, spring1: 3, spring2: 4, summer1: 5, summer2: 6 };
  const termLabels = {
    autumn1: "Autumn 1",
    autumn2: "Autumn 2",
    spring1: "Spring 1",
    spring2: "Spring 2",
    summer1: "Summer 1",
    summer2: "Summer 2"
  };

  Object.entries(calendarConfigs).forEach(([termKey, yearConfigs]) => {
    Object.entries(yearConfigs).forEach(([year, weeks]) => {
      const list = document.querySelector(`#${sectionIds[year]} .term-card:nth-child(${termIndexes[termKey]}) .week-list`);
      if (!list) return;

      const termCard = list.closest(".term-card");
      termCard.querySelector(".term-date-note")?.remove();
      termCard.querySelector("h3")?.insertAdjacentHTML("afterend", `<p class="term-date-note">${termDateRanges[termKey]}</p>`);
      list.innerHTML = "";

      termWeekDates[termKey].forEach((dateLabel, index) => {
        const week = index + 1;
        const config = weeks[week];
        const item = document.createElement("li");
        list.append(item);
        if (!config) {
          item.textContent = termKey === "summer2" && week >= 6
            ? `Week ${week}: No homework set.`
            : `Week ${week} homework will be added here.`;
          return;
        }

        const title = config[1];
        item.innerHTML = `
          <section class="quiz-card">
            <div class="quiz-heading">
              <div>
                <strong>Week ${week}: ${title} Quiz</strong>
                <p>${dateLabel}. Open this quiz on its own page.</p>
              </div>
              <a href="quiz.html?year=${year}&term=${termKey}&week=${week}">Open quiz</a>
            </div>
          </section>
        `;
      });
    });
  });
}

insertCalendarQuizzes();
