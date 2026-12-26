import type { ChapterId } from "./lessons";

export interface Comparison {
  id: string;
  chapter: ChapterId;
  title: string;
  note: string;
  a: string;
  b: string;
  rows: { k: string; a: string; b: string }[];
}

/* Comparisons compiled only from the two handouts. Where a table is derived from separate
   statements in the handout, the note says so. */

export const COMPARISONS: Comparison[] = [
  {
    id: "c-01", chapter: "intro",
    title: "Simple diffusion vs facilitated diffusion",
    note: "Both follow the concentration gradient and need no energy; they differ in the pathway.",
    a: "Simple diffusion", b: "Facilitated diffusion",
    rows: [
      { k: "Substances", a: "Lipid-soluble substances such as O₂ and N₂; water and ions (through channels)", b: "Large molecules such as glucose and amino acids" },
      { k: "Carrier protein", a: "Not needed; the substance does not bind a carrier", b: "Needs a specific carrier protein (carrier-mediated diffusion)" },
      { k: "Pathway", a: "Through the lipid bilayer or through protein channels", b: "Through a carrier protein in the membrane" },
      { k: "Energy", a: "Passive — no energy required", b: "Passive — no energy required" },
      { k: "Direction", a: "According to the concentration gradient", b: "According to the concentration gradient" },
    ],
  },
  {
    id: "c-02", chapter: "intro",
    title: "Passive transport vs active transport",
    note: "Compiled from the handout's sections on diffusion and active transport.",
    a: "Passive transport (simple + facilitated diffusion)", b: "Active transport (e.g. Na⁺/K⁺ pump)",
    rows: [
      { k: "Direction", a: "Along (down) the concentration / electro-chemical gradient", b: "Against the electro-chemical gradient" },
      { k: "Energy", a: "Not required", b: "Required — derived from ATP; the carrier has ATPase activity" },
      { k: "Carrier", a: "Not needed for simple diffusion; a specific carrier is needed for facilitated diffusion", b: "Specific carrier proteins are essential" },
      { k: "Example", a: "O₂ and N₂ through the lipid bilayer; glucose and amino acids by facilitated diffusion", b: "The Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in" },
      { k: "Effect of the Na⁺/K⁺ pump", a: "—", b: "Maintains high extracellular Na⁺ and high intracellular K⁺; electrogenic; controls cell volume" },
    ],
  },
  {
    id: "c-03", chapter: "intro",
    title: "Intracellular fluid vs extracellular fluid",
    note: "Compiled from the section on the body fluids and the composition table.",
    a: "Intracellular fluid (ICF)", b: "Extracellular fluid (ECF)",
    rows: [
      { k: "Position", a: "Water inside the cells", b: "Water outside the cells (plasma 5% + interstitial fluid 15% of body weight)" },
      { k: "Proportion", a: "2/3 of total body water = 40% of body weight", b: "1/3 of total body water = 20% of body weight" },
      { k: "Main cation", a: "Potassium (K⁺), in addition to magnesium (Mg²⁺)", b: "Sodium (Na⁺), in addition to calcium (Ca²⁺)" },
      { k: "Main anions", a: "Phosphates, in addition to proteins", b: "Chloride, in addition to bicarbonate" },
      { k: "Protein", a: "High (protein ratio 4)", b: "Low (protein ratio 1 in plasma, 0–1 in ISF)" },
      { k: "Osmolarity", a: "About 300 mOsm/L", b: "About 300 mOsm/L" },
    ],
  },
  {
    id: "c-04", chapter: "nerve",
    title: "Myelinated vs unmyelinated nerve fibres",
    note: "Compiled from the nerve-fibre section and the section on conduction.",
    a: "Myelinated fibres (A and B)", b: "Unmyelinated fibres (C)",
    rows: [
      { k: "Myelin sheath", a: "Present, formed by Schwann cells", b: "Absent" },
      { k: "Nodes of Ranvier", a: "Present; the membrane is exposed to extracellular fluid only at the nodes", b: "Absent" },
      { k: "Site of action potential generation", a: "Only at the nodes of Ranvier", b: "Along the axon membrane" },
      { k: "Type of conduction", a: "Saltatory — the positive charges jump from node to node", b: "Continuous, non-saltatory" },
      { k: "Velocity", a: "Fast: 20–120 m/sec for A fibres and 5–15 m/sec for B fibres", b: "Slow: 0.5–2 m/sec" },
      { k: "Energy", a: "Saltatory conduction conserves energy for the axon", b: "Relatively more energy is expended" },
    ],
  },
  {
    id: "c-05", chapter: "nerve",
    title: "Absolute vs relative refractory period",
    note: "Compiled from the section on excitability changes during the action potential.",
    a: "Absolute refractory period", b: "Relative refractory period",
    rows: [
      { k: "Definition", a: "A second action potential cannot be elicited no matter how strong the stimulus", b: "The nerve cannot be stimulated unless the stimulus is stronger than usual" },
      { k: "Excitability", a: "Zero", b: "Below normal" },
      { k: "Length", a: "From the firing level to the first half of repolarization", b: "From the end of the absolute period to the end of the action potential (second half of repolarization)" },
      { k: "Cause", a: "Inactivation of the Na⁺ channels", b: "Some Na⁺ channels are still inactivated, and K⁺ channels are open so the membrane is far from threshold" },
    ],
  },
  {
    id: "c-06", chapter: "nerve",
    title: "Action potential vs local response",
    note: "Compiled from the properties of the local response listed in the handout.",
    a: "Action potential", b: "Local response",
    rows: [
      { k: "Stimulus", a: "Threshold or supra-threshold stimulus", b: "Sub-threshold stimulus" },
      { k: "All-or-none law", a: "Obeys it: same maximal amplitude, constant duration and shape", b: "Does not obey it" },
      { k: "Grading", a: "Not graded", b: "Can be graded; magnitude and duration vary with the stimulus" },
      { k: "Summation", a: "—", b: "Can be summated with another simultaneous subthreshold stimulus" },
      { k: "Propagation", a: "Propagated along the fibre", b: "Non-propagated" },
      { k: "Excitability", a: "Followed by refractory periods", b: "Excitability is increased during it" },
    ],
  },
  {
    id: "c-07", chapter: "nerve",
    title: "End-plate potential vs muscle action potential",
    note: "Compiled from the mechanism of neuromuscular transmission (the EPP acts as a stimulus for the muscle fibre).",
    a: "End-plate potential (EPP)", b: "Muscle action potential",
    rows: [
      { k: "Nature", a: "Graded, non-propagated depolarization of the motor end plate", b: "All-or-none propagated impulse along the muscle fibre" },
      { k: "Cause", a: "ACh binding to its receptor opens a ligand-gated channel, with Na⁺ influx", b: "Depolarization of the muscle membrane to its firing level by the EPP" },
      { k: "Spread", a: "Does not propagate", b: "Propagated in both directions along the muscle fibre" },
      { k: "Result", a: "Acts as a stimulus for the muscle fibre", b: "Initiates muscle contraction" },
    ],
  },
  {
    id: "c-08", chapter: "nerve",
    title: "Slow vs fast skeletal muscle fibres",
    note: "Compiled from the factors affecting muscle contraction (type of muscle fibre).",
    a: "Slow fibres", b: "Fast fibres",
    rows: [
      { k: "Contraction / relaxation", a: "Slow contraction and relaxation", b: "Rapid contraction and relaxation" },
      { k: "Myoglobin", a: "Rich in myoglobin", b: "Poor in myoglobin" },
      { k: "Adapted for", a: "Prolonged weight-bearing contractions", b: "Fine skilled movements" },
      { k: "Example", a: "Soleus muscle", b: "Hand and extraocular muscles" },
    ],
  },
  {
    id: "c-09", chapter: "nerve",
    title: "Isometric vs isotonic contraction",
    note: "Compiled from the types of skeletal muscle contraction; lifting a heavy object with the biceps starts isometrically and completes isotonically.",
    a: "Isometric contraction", b: "Isotonic contraction",
    rows: [
      { k: "Tension", a: "Rises to its maximum", b: "Remains constant" },
      { k: "Muscle length", a: "Remains constant", b: "The muscle shortens" },
      { k: "Example", a: "The first stage of lifting a heavy object with the biceps", b: "The completion of the lift, when the muscle shortens" },
    ],
  },
  {
    id: "c-10", chapter: "ans",
    title: "Somatic vs autonomic nervous system",
    note: "Compiled from the handout's comparison of somatic and autonomic nerves.",
    a: "Somatic nervous system", b: "Autonomic nervous system",
    rows: [
      { k: "Effectors", a: "Skeletal muscles (voluntary)", b: "Plain muscles, cardiac muscle and secreting glands (involuntary)" },
      { k: "Origin from CNS", a: "Anterior horn cells of the spinal cord", b: "Cranial nerves and lateral horn cells of the spinal cord" },
      { k: "Efferent fibres", a: "One neuron", b: "Two neurons: preganglionic and postganglionic" },
      { k: "Myelination", a: "Mostly myelinated", b: "Preganglionic: myelinated B fibres; postganglionic: unmyelinated C fibres" },
      { k: "Chemical transmitter", a: "One type only: acetylcholine", b: "Two types: acetylcholine and noradrenaline" },
    ],
  },
  {
    id: "c-11", chapter: "ans",
    title: "Sympathetic vs parasympathetic division",
    note: "Compiled from the sections on the two divisions of the autonomic nervous system.",
    a: "Sympathetic", b: "Parasympathetic",
    rows: [
      { k: "Outflow", a: "Thoracolumbar: lateral horn cells of all thoracic and upper two lumbar segments", b: "Craniosacral: oculomotor (III), facial (VII), glossopharyngeal (IX), vagus (X) and the 2nd–4th sacral nerves" },
      { k: "Ganglia", a: "Paravertebral sympathetic chain and collateral ganglia", b: "Terminal ganglia near, close to, or inside the organ" },
      { k: "Fibre lengths", a: "Short preganglionic, long postganglionic", b: "Long preganglionic, very short postganglionic (1 mm to several cm)" },
      { k: "Divergence", a: "One preganglionic fibre synapses with 8–9 postganglionic neurons", b: "Preganglionic fibres end on short postganglionic neurons in terminal ganglia" },
      { k: "Action", a: "Discharges as one unit in emergencies: the alarm (stress) response", b: "Controls the visceral functions organ by organ" },
      { k: "Postganglionic transmitter", a: "Noradrenaline, except the cholinergic fibres to sweat glands and skeletal muscle vessels", b: "Acetylcholine" },
    ],
  },
  {
    id: "c-12", chapter: "ans",
    title: "Sympathetic vs parasympathetic effects on organs",
    note: "Compiled from the lists of functions of the sympathetic and parasympathetic divisions.",
    a: "Sympathetic effect", b: "Parasympathetic effect",
    rows: [
      { k: "Eye", a: "Dilatation of the pupil (mydriasis); relaxation of the ciliary muscle for far vision; widening of the palpebral fissure", b: "Constriction of the pupil (oculomotor III); contraction of the ciliary muscle, increasing lens power for near vision" },
      { k: "Heart", a: "Increases rate, force, excitability and conduction; coronary vasodilatation", b: "Vagus inhibits all properties of atrial muscle only; ventricles are not supplied; decreases coronary flow and O₂ consumption" },
      { k: "Lungs", a: "Dilatation of the whole bronchial tree; slight pulmonary vasoconstriction", b: "Constriction of bronchi and bronchioles; pulmonary vasodilatation; stimulation of bronchial glands" },
      { k: "Salivary glands", a: "Scanty, concentrated, viscid saliva", b: "Secretomotor and vasodilator fibres to the glands" },
      { k: "Gastrointestinal tract", a: "Inhibition of plain muscle; contraction of sphincters; vasoconstriction", b: "Motor to plain muscle of the upper tract; inhibition of sphincters; secretion" },
      { k: "Liver", a: "Stimulation of glycogenolysis, raising blood glucose", b: "Secretory to the liver and pancreas (vagus)" },
      { k: "Urinary bladder", a: "Inhibition of the wall; contraction of the internal urethral sphincter (retention)", b: "Contraction of the wall; relaxation of the internal urethral sphincter (micturition)" },
      { k: "Genital organs", a: "Vasoconstriction and ejaculation of semen; variable uterine effects", b: "Erection by vasodilatation; vasodilatation of female genital organs" },
      { k: "Sweat glands and skin", a: "Secretory to sweat glands; piloerection; cutaneous vasoconstriction", b: "Not supplied by parasympathetic fibres" },
    ],
  },
  {
    id: "c-13", chapter: "ans",
    title: "Cholinergic vs adrenergic fibres",
    note: "Compiled from the section on chemical transmission at autonomic junctions.",
    a: "Cholinergic fibres (release acetylcholine)", b: "Adrenergic fibres (release noradrenaline)",
    rows: [
      { k: "Preganglionic fibres", a: "All preganglionic fibres, sympathetic and parasympathetic", b: "None" },
      { k: "Postganglionic parasympathetic", a: "All", b: "None" },
      { k: "Postganglionic sympathetic", a: "Only the secretory fibres to sweat glands and the vasodilator fibres to skeletal muscle blood vessels", b: "All postganglionic sympathetic fibres except those two groups" },
      { k: "Adrenal medulla", a: "Stimulated by acetylcholine to release adrenaline and noradrenaline", b: "—" },
      { k: "Receptors", a: "Cholinergic receptors: muscarinic and nicotinic", b: "Adrenergic receptors: α₁, α₂ and β₁, β₂, β₃" },
    ],
  },
  {
    id: "c-14", chapter: "ans",
    title: "Muscarinic vs nicotinic receptors",
    note: "Compiled from the section on the cholinergic receptors.",
    a: "Muscarinic receptors", b: "Nicotinic receptors",
    rows: [
      { k: "Where stimulated", a: "All postganglionic neurons of the parasympathetic system; postganglionic cholinergic neurons of the sympathetic system", b: "Autonomic ganglia, on the membranes of the postganglionic neurons (sympathetic and parasympathetic)" },
      { k: "Transmitter", a: "Acetylcholine", b: "Acetylcholine" },
    ],
  },
  {
    id: "c-15", chapter: "blood",
    title: "Plasma vs serum",
    note: "Compiled from the composition of plasma in the handout.",
    a: "Plasma", b: "Serum",
    rows: [
      { k: "Definition", a: "The fluid part of blood; about 55% of blood volume", b: "The remnant left after plasma has clotted on standing" },
      { k: "Fibrinogen", a: "Present", b: "Removed with the clot" },
      { k: "Osmotic pressure", a: "Total about 5000 mmHg, of which 25 mmHg is oncotic pressure", b: "—" },
      { k: "Proteins", a: "Albumin, globulins, fibrinogen and prothrombin", b: "The plasma proteins remaining after clotting" },
    ],
  },
  {
    id: "c-16", chapter: "blood",
    title: "Microcytic hypochromic vs macrocytic hyperchromic anaemia",
    note: "Compiled from the classification of anaemias by red-cell size and hemoglobin content.",
    a: "Microcytic hypochromic anaemia", b: "Macrocytic hyperchromic (megaloblastic) anaemia",
    rows: [
      { k: "Red-cell size", a: "Smaller than normal", b: "Larger than normal (megalocytes)" },
      { k: "Hemoglobin content", a: "Less than normal", b: "More than normal" },
      { k: "Cause", a: "Iron deficiency", b: "Vitamin B12 or folic acid deficiency" },
      { k: "Mechanism", a: "Iron is needed for formation of hemoglobin, red cells and myoglobin", b: "Failure of nuclear maturation and division (DNA synthesis) → megaloblasts and megalocytes with a shorter life span" },
      { k: "Other features", a: "Iron deficiency may follow chronic blood loss or increased demand in pregnancy", b: "B12 deficiency also causes neurological symptoms because B12 is needed for myelination of nerves" },
    ],
  },
  {
    id: "c-17", chapter: "blood",
    title: "Intrinsic vs extrinsic pathway of blood clotting",
    note: "Compiled from the sections on the intrinsic, extrinsic and common pathways.",
    a: "Intrinsic pathway", b: "Extrinsic pathway",
    rows: [
      { k: "Initiation", a: "Blood contacts collagen fibres of the subendothelial layer (in vivo) or an electronegative charged wet surface such as glass (in vitro)", b: "Tissue thromboplastin released from the damaged vascular wall and connective tissues — only in vivo" },
      { k: "Sequence", a: "XII → XIIa; Xla; IXa with VIIIa activates X", b: "Tissue thromboplastin activates VII; VIIa directly activates X" },
      { k: "Speed", a: "Slow (1–6 min)", b: "Very rapid" },
      { k: "In the test tube", a: "Clotting occurs only by the intrinsic system", b: "Not initiated in vitro" },
      { k: "Common end", a: "Xa converts prothrombin to thrombin; thrombin converts fibrinogen to fibrin", b: "Xa converts prothrombin to thrombin; thrombin converts fibrinogen to fibrin" },
    ],
  },
  {
    id: "c-18", chapter: "blood",
    title: "Vitamin B12 vs folic acid",
    note: "Compiled from the section on the diet and erythropoiesis.",
    a: "Vitamin B12", b: "Folic acid",
    rows: [
      { k: "Source", a: "Animal origin: liver, meat and chicken; stored in the liver in big amounts (5 mg)", b: "One of the B complex vitamins; dietary deficiency is the most common cause of deficiency" },
      { k: "Absorption", a: "Needs intrinsic factor secreted by the parietal cells of the stomach; absorbed from the terminal ileum", b: "Absorbed from the upper part of the small intestine; GIT diseases interfere with absorption" },
      { k: "Function", a: "Needed for DNA synthesis, i.e. nuclear maturation and division of red cells; also needed for myelination of nerves", b: "Needed for DNA synthesis; required for division and maturation of RBCs" },
      { k: "Effect of deficiency", a: "Megaloblastic (macrocytic) anaemia with neurological manifestations", b: "Macrocytic anaemia" },
    ],
  },
  {
    id: "c-19", chapter: "blood",
    title: "Haemophilia A vs haemophilia B",
    note: "Compiled from the section on haemophilia; haemophilia C (factor XI, 5% of cases) is a third type.",
    a: "Haemophilia A", b: "Haemophilia B",
    rows: [
      { k: "Deficient factor", a: "Factor VIII", b: "Factor IX" },
      { k: "Share of cases", a: "85% of cases", b: "10% of cases" },
      { k: "Inheritance", a: "Congenital sex-linked recessive disease carried on the X chromosome", b: "Congenital sex-linked recessive disease carried on the X chromosome" },
      { k: "Pathway affected", a: "Intrinsic pathway (VIIIa forms a complex with IXa to activate X)", b: "Intrinsic pathway" },
      { k: "Manifestation", a: "Severe bleeding even after mild trauma; prolonged clotting time", b: "Severe bleeding even after mild trauma; prolonged clotting time" },
    ],
  },
  {
    id: "c-20", chapter: "blood",
    title: "Thrombocytopenic purpura vs haemophilia",
    note: "Compiled from the section on abnormalities of blood clotting (bleeding tendency).",
    a: "Thrombocytopenic purpura", b: "Haemophilia",
    rows: [
      { k: "Cause", a: "Decreased platelet count below the normal level", b: "Congenital deficiency of a clotting factor (VIII, IX or XI)" },
      { k: "Nature", a: "Platelet (primary haemostasis) defect", b: "Coagulation factor defect" },
      { k: "Bleeding features", a: "Subcutaneous haemorrhages", b: "Severe bleeding even after mild trauma" },
      { k: "Test", a: "Bleeding time is prolonged", b: "Clotting time is prolonged" },
    ],
  },
];
