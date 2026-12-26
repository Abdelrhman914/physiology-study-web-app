// Flashcard deck — every prompt and answer is drawn from the source book pages cited.
// `page` = scan page in "physiology 1 first term.pdf"; `book` = printed book page (page + offset).
export interface Flashcard { id: string; chapter: string; page: number; book: number | null; front: string; back: string; }

const f = (id: string, chapter: string, page: number, book: number | null, front: string, back: string): Flashcard =>
  ({ id, chapter, page, book, front, back });

export const FLASHCARDS: Flashcard[] = [
  f('c01', 'intro', 5, 8, 'Definition of simple diffusion?', 'Continual movement of molecules from regions of higher concentration to regions of lower concentration, passively, without carrier proteins.'),
  f('c02', 'intro', 7, 10, 'Facilitated diffusion — definition?', 'Carrier-mediated diffusion for large molecules such as glucose and amino acids; still down the concentration gradient, no ATP.'),
  f('c03', 'intro', 7, 10, 'Active transport — definition?', 'Transport across the membrane against an electrochemical gradient, requiring specific carriers and energy derived from ATP (ATPase).'),
  f('c04', 'intro', 8, 11, 'Na+/K+ pump — what ratio, which direction?', '3 Na+ out, 2 K+ in, per ATP hydrolyzed. Energy-dependent, electrogenic.'),
  f('c05', 'intro', 8, 11, 'Three importance points of the Na+/K+ pump?', 'Maintains high extracellular Na+ and intracellular K+; contributes to resting membrane potential (electrogenic); controls cell volume.'),
  f('c06', 'intro', 9, 12, 'TBW and the ICF/ECF split?', 'TBW = 60% of body weight. ICF = 40% of body weight (⅔ of TBW); ECF = 20% (5% intravascular, 15% interstitial).'),
  f('c07', 'intro', 10, 13, 'Normal adult male — how much of body weight is water, and where?', '60% of the body weight. Infants ~75%; females and obese people less than 60%.'),
  f('c08', 'intro', 11, 14, 'Dominant ion in each fluid compartment?', 'ICF: K+ inside (≈155 mmol/L). ECF: Na+ (≈145 mmol/L plasma). Chloride is the chief extracellular anion.'),
  f('c09', 'intro', 4, 7, 'Functions of membrane proteins (4 listed)?', 'Ion channels, transporters (carriers), receptors (e.g., hormones), and enzymes.'),
  f('c10', 'nerve', 13, 16, 'Three parts of the neuron?', 'Soma (cell body), dendrites (antenna-like receivers), and a single axon (from the axon hillock) ending in synaptic knobs.'),
  f('c11', 'nerve', 14, 17, 'What does myelin actually do?', 'It is a protein-lipid insulator made by Schwann cells that decreases ion flow ~5,000-fold; signals jump between nodes of Ranvier.'),
  f('c12', 'nerve', 15, 18, 'A vs B vs C fibers — conduction rate?', 'A: 20–120 m/sec (2–20 μm) · B: 5–15 m/sec (1–5 μm) · C: 0.5–2 m/sec (<1 μm, unmyelinated).'),
  f('c13', 'nerve', 18, 21, 'Absolute vs relative refractory period?', 'ARP: no second AP possible regardless of stimulus (Na+ channels inactivated) — firing level → first half of repolarization. RRP: stronger-than-usual stimulus needed — second half of repolarization and hyperpolarization.'),
  f('c14', 'nerve', 20, 22, 'RMP magnitudes to memorize?', '−90 mV large nerve fibers & skeletal muscle · −70 mV medium neurons · −20 to −40 mV less excitable cells.'),
  f('c15', 'nerve', 21, 23, 'Ionic basis of RMP — selective permeability?', 'Membrane is ~100× more permeable to K+ than Na+ at rest, through non-gated “leakage” channels; K+ leaves faster than Na+ enters.'),
  f('c16', 'nerve', 22, 24, 'How much does the pump vs K+ leakage contribute to RMP?', 'Selective permeability ≈ −86 mV (93%); the Na+/K+ pump ≈ −4 mV (7%). Total ≈ −90 mV.'),
  f('c17', 'nerve', 23, 25, 'Action potential — definition (as printed)?', 'A series of rapid changes in membrane potential following a threshold (adequate) stimulus.'),
  f('c18', 'nerve', 24, 26, 'Rate of conduction — formula and the worked example?', 'distance / time. Latent period 2 ms, distance 4 cm → 4 cm / 0.002 s = 20 m/sec.'),
  f('c19', 'nerve', 25, 27, 'Spike — what is it, and how long?', 'The sharp rise and rapid fall on a cathode-ray oscilloscope. The spike lasts ~2 ms; hyperpolarization lasts ~35–40 ms.'),
  f('c20', 'nerve', 26, 28, 'Two gates of the voltage-gated Na+ channel?', 'Outer activation gate (opens fast) and inner inactivation gate (closes after ~1 ms to inactivate).'),
  f('c21', 'nerve', 27, 29, 'Firing level (threshold) voltage?', '≈ −65 mV. At firing level all voltage-gated Na+ channels are open → rapid depolarization; no AP until depolarization reaches firing level.'),
  f('c22', 'nerve', 29, 31, 'All-or-None law — scope, as printed?', 'Applies to single units (fiber/unit). Above threshold the AP is same maximal amplitude, duration and shape; sub-threshold → nothing (local response).'),
  f('c23', 'nerve', 32, 34, 'Saltatory conduction?', 'Propagation in myelinated fibers: APs are regenerated only at the nodes of Ranvier; positive charges “jump” from node to node. Up to 50× faster and energy-conserving.'),
  f('c24', 'nerve', 35, 36, 'Local response — name 4 ways it differs from an AP?', 'Does not obey all-or-none; graded with stimulus size; can be summed; not propagated; excitability is increased (moves toward firing level).'),
  f('c25', 'nerve', 36, 37, 'Parts of the neuromuscular junction?', 'Terminal knobs (end feet) with ACh vesicles & mitochondria; synaptic cleft with acetylcholinesterase; motor end plate (thickened, folded, ACh receptors).'),
  f('c26', 'nerve', 37, 38, 'Seven steps of neuromuscular transmission (condensed)?', 'Impulse → voltage-gated Ca2+ channels open → Ca2+ enters → ACh vesicles rupture → ACh crosses cleft → ligand-gated receptor opens → Na+ influx → EPP → muscle AP → contraction; ACh then hydrolyzed.'),
  f('c27', 'nerve', 38, 39, 'Properties of neuromuscular transmission (top 3)?', 'Unidirectional (nerve → muscle); delay ≈ 0.5 ms; stimulation & exhaustion of vesicles with tetanus.'),
  f('c28', 'nerve', 38, 39, 'Effect of ions on NMT?', 'Ca2+↑ in ECF → ACh release↑; Mg2+↑ in ECF → ACh release↓ (competes with Ca2+); excess manifests as weakness.'),
  f('c29', 'nerve', 39, 40, 'Curare — what does it do?', 'Competes with ACh for its receptors on the motor end plate → not enough Na+ permeability → no end-plate depolarization.'),
  f('c30', 'nerve', 40, 41, 'Myasthenia gravis — mechanism & treatment?', 'Autoimmune antibodies attack ACh receptors → weak, fatiguing muscles. Neostigmine (anti-cholinesterase) lets more ACh accumulate and works, temporarily.'),
  f('c31', 'muscle', 41, 41, 'Sarcomere — definition?', 'The functional unit of skeletal muscle, extending between two Z lines. Thin filaments attached to the Z-line overlap with central thick filaments.'),
  f('c32', 'muscle', 42, 43, 'Three thin-filament proteins and their roles?', 'Actin (active sites), tropomyosin (covers sites at rest), troponin (C binds Ca2+, T binds tropomyosin, I inhibits actin binding).'),
  f('c33', 'muscle', 43, 44, 'RMP and AP duration in skeletal muscle fiber?', 'RMP ≈ −90 mV. AP lasts 2–4 ms and precedes the mechanical twitch by ~2 ms.'),
  f('c34', 'muscle', 43, 44, 'Excitation–contraction coupling — trigger path?', 'AP propagates along sarcolemma → T-tubules → terminal cisternae of SR release Ca2+ → Ca2+ binds troponin C → tropomyosin moves → myosin binding sites uncovered.'),
  f('c35', 'muscle', 44, 45, 'The 4 steps of the cross-bridge cycle?', 'Binding (actin–myosin) → Bending (power stroke; ATP hydrolysis) → Detachment (new ATP on head lowers affinity) → Return to upright position.'),
  f('c36', 'muscle', 45, 46, 'Isometric vs isotonic contraction?', 'Isometric: tension maximal, length constant. Isotonic: tension constant, muscle shortens. Load lifted = isotonic.'),
  f('c37', 'muscle', 47, 48, 'Slow (red) vs fast (pale) fibers?', 'Slow: slow twitch, rich in myoglobin, fatigue-resistant (soleus). Fast: rapid twitch, poor myoglobin, easily fatigued (hand, extraocular muscles).'),
  f('c38', 'muscle', 47, 48, 'Motor unit — definition?', 'One motor neuron and all the muscle fibers it innervates. Recruitment of more units grades contraction strength (maximal stimulus recruits all).'),
  f('c39', 'muscle', 48, 49, 'Treppe (staircase) phenomenon?', 'Progressive rise in twitch amplitude to a plateau with repeated stimulation, due to progressively rising free Ca2+ reaching continuous cross-bridge cycling.'),
  f('c40', 'ans', 50, 51, 'Two control systems & how they act?', 'Endocrine: hormones via blood, slow onset, prolonged. Nervous: rapid regulation, electrical + chemical, integrated in CNS.'),
  f('c41', 'ans', 51, 52, 'Spinal cord — segment counts?', '8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.'),
  f('c42', 'ans', 53, 54, 'Two structural differences: autonomic vs somatic?', 'Autonomic: two-neuron chain (pre + postganglionic) with a ganglion; somatic motor: single neuron from anterior horn to muscle.'),
  f('c43', 'ans', 54, 55, 'Somatic vs autonomic — fibers & transmitters?', 'One neuron vs two; somatic transmitter is acetylcholine only; autonomic uses acetylcholine (preganglionic) + acetylcholine/noradrenaline (postganglionic).'),
  f('c44', 'ans', 55, 56, 'Three ganglia types in the sympathetic outflow?', 'Paravertebral (paired beside column; 3 cervical ganglia), collateral (celiac / superior & inferior mesenteric), terminal (parasympathetic, near organs; postganglionic fibers mm–cm long).'),
  f('c45', 'ans', 56, 57, 'The adrenal medulla — what is it really?', 'A modified sympathetic ganglion. Preganglionic cholinergic fibers synapse on chromaffin cells, which release adrenaline (80%) and noradrenaline (20%) into the blood.'),
  f('c46', 'ans', 58, 59, 'Horner’s syndrome — 4 signs?', 'Lesion of one side of the cervical sympathetic chain → same-side ptosis (droopy lid), miosis (small pupil), anhidrosis (no sweating), vasodilation/warm red skin.'),
  f('c47', 'ans', 59, 60, 'Key sympathetic effects on eye, heart, lung, GIT?', 'Eye: pupil dilation (mydriasis). Heart: rate, force & conduction ↑. Lung: bronchodilation. GIT: ↓ motility; sphincters contracted.'),
  f('c48', 'ans', 61, 62, 'Parasympathetic supply: cranial outflow nerves?', 'Oculomotor (III), Facial (VII), Glossopharyngeal (IX), Vagus (X — ~75% of all parasympathetic fibers). Sacral outflow: pelvic nerves from S2–S4.'),
  f('c49', 'ans', 62, 63, 'Vagus — what it does NOT supply (as printed)?', 'The ventricles of the heart. It inhibits the atria (rate & force), reduces coronary flow, and bronchi-constricts.'),
  f('c50', 'ans', 68, 67, 'Where is acetylcholine released (as printed)?', 'All pre- and post-ganglionic parasympathetic fibers, all preganglionic sympathetic fibers, the adrenal medulla, and the special cases: sweat secretion fibers + vasodilator fibers to skeletal muscle.'),
  f('c51', 'ans', 69, 68, 'Where is noradrenaline released?', 'All postganglionic sympathetic fibers EXCEPT secretory fibers to sweat glands and vasodilator fibers to skeletal-muscle vessels.'),
  f('c52', 'ans', 71, 69, 'Cholinergic receptors — two types & locations?', 'Muscarinic: postganglionic parasympathetic organs. Nicotinic: in autonomic ganglia (between pre- and postganglionic neurons) + skeletal muscle.'),
  f('c53', 'blood', 74, 71, 'Blood composition snapshot?', 'Plasma 55% (≈3 L, yellow clear fluid, clots to serum) · formed elements 45% (RBCs, WBCs, platelets) · yellowish with 5.5 L total in average adult male.'),
  f('c54', 'blood', 75, 72, 'Plasma protein quantities?', 'Albumin 3.5–5.0 g/dL (MW ≈ 69,000) · Globulin 2.5 (90,000–156,000) · Fibrinogen 0.4 (340,000) · Prothrombin 0.01 (≈68,700). A/G ratio 1.2–1.6.'),
  f('c55', 'blood', 75, 72, 'Albumin vs globulins — main jobs?', 'Albumin: oncotic pressure (≈80% of oncotic pull), transport, carries free fatty acids. Globulins: immune (γ = antibodies) + transport (α, β).'),
  f('c56', 'blood', 76, 73, 'Plasma oncotic pressure — number?', 'Total osmotic pressure ≈ 5000 mmHg; proteins (mostly albumin) contribute only ≈ 25 mmHg, but it is the most effective part for capillary exchange.'),
  f('c57', 'blood', 77, 74, 'RBCs — count, Hb, size, lifespan?', 'Adult male 5.4 ×10⁶/mm³ · female 4.8 ×10⁶/mm³. Hb: male 15–16 g/dL, female 13–14. Life span 120 days. Biconcave, non-nucleated.'),
  f('c58', 'blood', 78, 75, 'Erythropoiesis sites — fetus vs after 20 y?', 'Fetus: liver (mainly) & spleen. After birth: red bone marrow of long bones. Adult >20 y: flat membranous bones (ribs, vertebrae, pelvis, sternum, skull).'),
  f('c59', 'blood', 79, 76, 'Erythropoietin — source & stimulus?', '85% kidney + 15% liver; secreted mainly in response to hypoxia (high altitude, athletes, blood loss, heart failure).'),
  f('c60', 'blood', 81, 78, 'Vitamin B12 deficiency — disease + signs?', 'Pernicious (megaloblastic, macrocytic) anemia + neurological manifestations (myelin loss). Absorption needs gastric intrinsic factor at terminal ileum.'),
  f('c61', 'blood', 82, 79, 'Iron absorption — helpers and enemies?', 'Helpers: Fe3+ → Fe2+ by gastric HCl / vitamin C. Enemies: phytic acid, oxalates, phosphates (insoluble complexes).'),
  f('c62', 'blood', 84, 81, 'Normocytic normochromic anemia — causes?', 'Acute blood loss (hemorrhagic), bone marrow depression (aplastic), hemolytic anemia (infections, chemicals, snake venom, transfusion).'),
  f('c63', 'blood', 87, 84, 'The fundamental clotting reaction (as printed)?', 'Soluble fibrinogen (clotting factor I) → converted to insoluble fibrin, stabilized by factor XIIIa cross-linking.'),
  f('c64', 'blood', 88, 85, 'Intrinsic vs extrinsic timing?', 'Extrinsic = very rapid (≈15 sec). Intrinsic = slow (1–6 min). Both converge on factor Xa → prothrombin → thrombin → fibrin.'),
  f('c65', 'blood', 90, 87, 'Hemophilia A/B/C — deficiency & prevalence?', 'A: Factor VIII — 85% of cases. B: Factor IX — 10%. C: Factor XI — 5%. All → prolonged clotting time. X-linked recessive; contact of factors IX with VIII prevents prothrombin formation.'),
  f('c66', 'blood', 89, 86, 'Vitamin K deficiency — causes & factor impact?', 'Newborns (no gut flora), bile duct obstruction (no bile → no fat-soluble vit K absorption), broad-spectrum antibiotics. Factors II, VII, IX, X.'),
];

// ───────── Matching questions — workbook PDF 22, printed p.136 (printed answers) ─────────
export type MatchSet = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I';
export interface MatchDef {
  id: MatchSet; title: string; columns: [string, string][];
  items: { id: number; text: string; answer: string }[];
  options: string[];  // lettered options a–e
  optionLabels: string[];
}

export const MATCH_SETS: MatchDef[] = [
  {
    id: 'A', title: 'Match A — Depolarization, muscle & refractory', 
    columns: [
      ['a', 'Depolarization phase of action potential of the nerve'],
      ['b', 'Tropomyosin'],
      ['c', 'End plate potential (EPP)'],
      ['d', 'Hyperpolarization of action potential of the nerve'],
      ['e', 'Absolute refractory period'],
    ],
    items: [
      { id: 1, text: 'During it no action potential can be elicited', answer: 'e' },
      { id: 2, text: 'Is due to slow closure of K+ channels', answer: 'd' },
      { id: 3, text: 'Is due to opening of activation gates of Na+ channels', answer: 'a' },
      { id: 4, text: 'Graded non propagated state of depolarization', answer: 'c' },
      { id: 5, text: 'Covers the active sites on actin', answer: 'b' },
    ],
    options: ['a', 'b', 'c', 'd', 'e'],
    optionLabels: ['a — Depolarization phase', 'b — Tropomyosin', 'c — End plate potential', 'd — Hyperpolarization', 'e — Absolute refractory period'],
  },
  {
    id: 'B', title: 'Match B — Sympathetic & parasympathetic',
    columns: [
      ['a', 'Paravertebral sympathetic chain includes;'],
      ['b', 'Lesion of one side of cervical sympathetic chain'],
      ['c', 'Postganglionic sympathetic to sweat glands'],
      ['d', 'Parasympathetic nervous system to pelvic viscera;'],
      ['e', 'The glossopharyngeal nerve'],
    ],
    items: [
      { id: 1, text: 'Results in Horner syndrome', answer: 'b' },
      { id: 2, text: 'Inferior cervical ganglion', answer: 'a' },
      { id: 3, text: 'Produces erection', answer: 'd' },
      { id: 4, text: 'Are cholinergic fibers', answer: 'c' },
      { id: 5, text: 'Secretomotor to parotid gland', answer: 'e' },
    ],
    options: ['a', 'b', 'c', 'd', 'e'],
    optionLabels: ['a — Paravertebral sympathetic chain', 'b — Cervical sympathetic lesion', 'c — Postganglionic to sweat glands', 'd — Pelvic parasympathetic', 'e — Glossopharyngeal nerve'],
  },
  {
    id: 'C', title: 'Match C — Blood & coagulation',
    columns: [
      ['a', 'Albumin /Globulin ratio'],
      ['b', 'Erythropoiesis'],
      ['c', 'Transferrin'],
      ['d', 'Aplastic anemia'],
      ['e', 'Intrinsic pathway of coagulation'],
    ],
    items: [
      { id: 1, text: 'increased in new born infants', answer: 'b' },
      { id: 2, text: 'due to bone marrow depression', answer: 'd' },
      { id: 3, text: 'decreased in infections', answer: 'a' },
      { id: 4, text: 'can occur in vivo and in vitro', answer: 'e' },
      { id: 5, text: 'plasma protein carried iron', answer: 'c' },
    ],
    options: ['a', 'b', 'c', 'd', 'e'],
    optionLabels: ['a — Albumin/Globulin ratio', 'b — Erythropoiesis', 'c — Transferrin', 'd — Aplastic anemia', 'e — Intrinsic pathway'],
  },
];

const addedMatchSet = (
  id: MatchSet,
  title: string,
  pairs: [string, string][],
): MatchDef => {
  const letters = "abcdef".slice(0, pairs.length).split("");
  return {
    id,
    title,
    columns: pairs.map(([left], i) => [letters[i], left]),
    items: pairs.map(([, right], i) => ({ id: i + 1, text: right, answer: letters[i] })),
    options: letters,
    optionLabels: pairs.map(([left], i) => `${letters[i]} — ${left}`),
  };
};

MATCH_SETS.push(
  addedMatchSet("D", "The neuron and its nerve fibres", [
    ["A fibres", "2–20 µ in diameter; 20–120 m/sec; somatic motor nerve fibres"],
    ["B fibres", "1–5 µ in diameter; 5–15 m/sec; preganglionic autonomic nerve fibres"],
    ["C fibres", "Less than 1 µ in diameter; 0.5–2 m/sec; postganglionic autonomic nerve fibres"],
    ["Node of Ranvier", "Interruption of the myelin sheath where ions cross with little resistance"],
    ["Axon hillock", "Thickened area of the cell body from which the axon originates"],
    ["Schwann cells", "Form the protein-lipid myelin sheath around the axon"],
  ]),
  addedMatchSet("E", "Plasma proteins and their functions", [
    ["Albumin", "Exerts most of the oncotic pressure of plasma"],
    ["Fibrinogen", "Contributes most to the viscosity of plasma"],
    ["Gamma globulins", "Antibodies that defend the body against microorganisms"],
    ["Alpha and beta globulins", "Carrier proteins that prevent loss of hormones and vitamins in urine"],
    ["Prothrombin", "Converted to thrombin by activated factor X"],
    ["Transferrin", "Carries iron in the plasma to the bone marrow"],
  ]),
  addedMatchSet("F", "Factors of the clotting cascade", [
    ["Factor XII", "Activated by contact with collagen or an electronegative charged surface"],
    ["Factor VIII", "Forms a complex with factor IXa and activates factor X"],
    ["Factor VII", "Activated by tissue thromboplastin"],
    ["Factor Xa", "Converts prothrombin to thrombin"],
    ["Thrombin", "Transforms soluble fibrinogen to insoluble fibrin"],
    ["Factor XIII", "Stabilizes the fibrin clot when activated by thrombin with Ca²⁺"],
  ]),
  addedMatchSet("G", "Muscle contraction: terms", [
    ["Isometric contraction", "Tension rises to its maximum while the muscle length remains constant"],
    ["Isotonic contraction", "Tension remains constant while the muscle shortens"],
    ["Motor unit", "One motor neuron and all the muscle fibres it innervates"],
    ["Treppe (staircase)", "Progressive increase of contraction to a plateau during repetitive stimulation after rest"],
    ["Tetanus", "Maintained contraction with no relaxation at high-frequency stimulation"],
    ["Fatigue", "Fall in contraction strength with accumulation of lactic acid and depletion of energy stores"],
  ]),
  addedMatchSet("H", "Body water compartments", [
    ["Total body water", "About 60% of body weight in the normal adult male"],
    ["Intracellular fluid", "40% of body weight — 2/3 of total body water"],
    ["Extracellular fluid", "20% of body weight — 1/3 of total body water"],
    ["Plasma (intravascular fluid)", "5% of body weight"],
    ["Interstitial fluid", "15% of body weight — the internal environment"],
    ["Osmolarity of the body fluids", "About 300 mOsm/L in all compartments"],
  ]),
  addedMatchSet("I", "Autonomic transmission and receptors", [
    ["Muscarinic receptors", "Stimulated by postganglionic parasympathetic neurons and by sympathetic cholinergic neurons"],
    ["Nicotinic receptors", "Found in the autonomic ganglia on the membranes of the postganglionic neurons"],
    ["Alpha and beta receptors", "Stimulated by postganglionic sympathetic neurons, except the secretory fibres to sweat glands"],
    ["All preganglionic fibres", "Release acetylcholine"],
    ["Postganglionic sympathetic fibres to sweat glands", "Cholinergic fibres"],
    ["Adrenal medulla", "Secretes adrenaline (80%) and noradrenaline (20%) into the blood"],
  ]),
);
