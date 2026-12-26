import type { ChapterId } from "./lessons";
import { ESSAYS_A as ARCHIVED_ESSAYS_A } from "./archivedEssaysA";
import { ESSAYS_B as ARCHIVED_ESSAYS_B } from "./archivedEssaysB";

export interface Essay {
  id: string;
  chapter: ChapterId;
  q: string;
  minutes: number;
  points: string[];
}

// Model answers are composed from the lesson text (the booklet has no printed essay key).
const ORIGINAL_ESSAYS: Essay[] = [
  // ── Introduction ──
  { id: "es-01", chapter: "intro", minutes: 6,
    q: "Describe the structure of the cell membrane and the functions of its lipid bilayer and membrane proteins.",
    points: [
      "The membrane is composed mainly of proteins and lipids; under the electron microscope its basic structure is a lipid bilayer (phospholipids) with globular masses of membrane proteins.",
      "The lipid bilayer gives the membrane its flexibility and its selective permeability.",
      "Membrane proteins serve as: ion channels, transporters (carriers), receptors (e.g. for hormones) and enzymes.",
      "Transport across the membrane occurs by simple diffusion, facilitated diffusion and active transport.",
    ] },
  { id: "es-02", chapter: "intro", minutes: 6,
    q: "Compare simple diffusion, facilitated diffusion and active transport, giving an example of each.",
    points: [
      "Simple diffusion: movement of molecules from higher to lower concentration, passively, down the gradient, without a carrier. Through the lipid bilayer (O₂, N₂, water) or through protein channels (ions, water).",
      "Facilitated diffusion: carrier-mediated diffusion for large molecules such as glucose and amino acids; still passive and down the gradient.",
      "Active transport: against an electrochemical gradient; needs a specific carrier protein and energy from ATP (the carrier has ATPase activity). Best example: the Na⁺/K⁺ pump.",
      "Only active transport can move a substance against its electrochemical gradient.",
    ] },
  { id: "es-03", chapter: "intro", minutes: 6,
    q: "Enumerate the body fluid compartments and their percentages of body weight, then outline the ionic composition of ICF and ECF.",
    points: [
      "Total body water = 60% of body weight (infants ~75%; females and obese people <60%).",
      "ICF = 2/3 of TBW = 40% of body weight. ECF = 1/3 of TBW = 20%, distributed as 5% intravascular (IVF) and 15% interstitial (ISF).",
      "ICF: main cation K⁺ (~155 mmol/L); main anions proteins and phosphates; little Na⁺.",
      "ECF: main cation Na⁺ (~145 mmol/L plasma); main anions Cl⁻ (~115) and bicarbonate (~28); little K⁺.",
      "Osmolarity is about 300 mOsm/L in all compartments; the protein ratio is high intracellularly (4) and low in ISF (0–1).",
    ] },
  { id: "es-04", chapter: "intro", minutes: 5,
    q: "Describe the structure, mechanism and importance of the Na⁺/K⁺ pump.",
    points: [
      "Structure: an ATP-binding site, two K⁺-binding sites on the outer side, three Na⁺-binding sites on the inner side, and ATPase activity that breaks ATP into ADP + P + energy.",
      "When all sites are saturated, the ATPase is activated; the energy causes conformational change in the carrier.",
      "3 Na⁺ are pumped out (against concentration and electrical gradients) and 2 K⁺ in (against concentration gradient only) per ATP.",
      "Importance: maintains high extracellular Na⁺ and high intracellular K⁺; is electrogenic (contributes about −4 mV, 7% of the RMP); controls cell volume and prevents rupture.",
    ] },

  // ── Nerve ──
  { id: "es-05", chapter: "nerve", minutes: 7,
    q: "Define the resting membrane potential and discuss its ionic basis.",
    points: [
      "Definition: the difference in electrical potential (mV) between the inner and outer surfaces of the membrane under resting (un-stimulated) conditions; recorded by two microelectrodes connected to a voltmeter.",
      "Normal values: −90 mV in large nerve fibres and large skeletal muscle fibres; −70 mV in medium neurons; −20 to −40 mV in less excitable cells.",
      "Selective permeability (main factor): the membrane is ~100× more permeable to K⁺ than Na⁺ due to more non-gated leakage channels; K⁺ outflow exceeds Na⁺ inflow; intracellular proteins cannot leave.",
      "Net effect: more positive charges outside and negative inside → about −86 mV (93% of the RMP).",
      "The Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in) is electrogenic → about −4 mV (7% of the RMP).",
      "The negative sign means the inside is negative relative to the outside.",
    ] },
  { id: "es-06", chapter: "nerve", minutes: 8,
    q: "Describe the phases of the nerve action potential and explain the ionic basis of each.",
    points: [
      "Definition: a series of rapid changes in membrane potential following a threshold stimulus, due to sequential changes in permeability through voltage-gated Na⁺ and K⁺ channels.",
      "At rest: both activation gates are closed, while Na⁺ inactivation gates are open; RMP is −90 mV.",
      "Depolarization (ascending limb): slow from −90 to −65 mV (firing level), then rapid up to +35 mV (overshoot). Basis: opening of the outer Na⁺ activation gates and Na⁺ influx, with positive feedback.",
      "At firing level all voltage-gated Na⁺ channels are open; then the inner Na⁺ gates close (inactivation), which limits Na⁺ influx and terminates depolarization.",
      "Repolarization (descending limb): K⁺ gates open → K⁺ efflux; a rapid phase (70%) then a slow phase (30%).",
      "Hyperpolarization (undershoot): due to slow closure of K⁺ channels; the resting potential is then regained; the spike lasts ~2 ms and hyperpolarization ~35–40 ms.",
    ] },
  { id: "es-07", chapter: "nerve", minutes: 6,
    q: "Explain the all-or-none law and compare the absolute and relative refractory periods.",
    points: [
      "All-or-none law: applies to units (a single nerve or muscle fibre). Above threshold, regardless of intensity, the action potential has the same maximal amplitude, constant duration and constant shape; sub-threshold stimuli produce no action potential, only a local response.",
      "Threshold or supra-threshold stimuli therefore all give the same action potential.",
      "Absolute refractory period: no second action potential can be elicited no matter how strong the stimulus (excitability zero); extends from the firing level to the first half of repolarization; cause: Na⁺ channels are inactivated.",
      "Relative refractory period: a stronger-than-usual stimulus is required (excitability below normal); extends from the end of the ARP to the end of the action potential; causes: some Na⁺ channels are still inactivated and K⁺ channels are open, keeping the membrane far from threshold.",
      "Importance: protects the nerve from extremely rapid repetitive stimulation.",
    ] },
  { id: "es-08", chapter: "nerve", minutes: 6,
    q: "Compare continuous and saltatory conduction of the action potential, and state the importance of saltatory conduction.",
    points: [
      "Unmyelinated fibres: the action potential at one site acts as a stimulus for the adjacent region; local currents flow between the depolarized and resting areas; adjacent areas reach threshold and generate a new action potential — slow, continuous propagation.",
      "Myelinated fibres: myelin insulates the internode; voltage-gated Na⁺ channels are numerous at the nodes of Ranvier; the action potential is generated only at the nodes, and positive charges jump from the activated node to the next — saltatory conduction.",
      "Speed ∝ axon diameter and internodal distance.",
      "Importance: increases the velocity of conduction up to 50-fold; conserves energy because only the nodes depolarize, so little energy is needed to restore the ionic gradients by the Na⁺/K⁺ pump.",
      "The local response, by contrast, is a graded, non-propagated slight depolarization from a sub-threshold stimulus, does not obey all-or-none, can be summated, and increases excitability.",
    ] },
  { id: "es-09", chapter: "nerve", minutes: 8,
    q: "Describe the neuromuscular junction and the steps of neuromuscular transmission.",
    points: [
      "It is the area between the terminal nerve endings of alpha motor neurons and skeletal muscle fibres.",
      "Terminal knobs (end feet) contain ACh vesicles and mitochondria; they fit into a depression of the muscle membrane called the motor end plate (MEP), whose thickened folded membrane carries ACh receptors; the synaptic cleft is rich in acetylcholinesterase.",
      "Steps: arrival of the impulse opens voltage-gated Ca²⁺ channels → Ca²⁺ enters and ruptures ACh vesicles → ACh crosses the cleft and binds its ligand-gated receptor on the MEP → Na⁺ influx produces the end-plate potential (EPP).",
      "The EPP is graded and non-propagated; it depolarizes the muscle membrane to the firing level → action potentials propagate in both directions and initiate contraction.",
      "ACh then dissociates and is hydrolysed by acetylcholinesterase; new vesicles are later refilled and reused.",
      "Properties: unidirectional (nerve → muscle), a delay of about 0.5 msec, and exhaustion of vesicles with tetanus.",
    ] },
  { id: "es-10", chapter: "nerve", minutes: 6,
    q: "Discuss the effect of ions and drugs on neuromuscular transmission, and explain the mechanism of myasthenia gravis.",
    points: [
      "↑ Ca²⁺ in the ECF increases ACh release; ↑ Mg²⁺ decreases ACh release (excess Mg²⁺ competes with Ca²⁺).",
      "ACh-like drugs (e.g. metacholine): give an ACh action and are not destroyed by cholinesterase → action persists for minutes to hours.",
      "Neostigmine and other anticholinesterases: large amounts of ACh accumulate in the synapse and repetitively stimulate the muscle fibre.",
      "Curare: competes with ACh for receptors on the MEP, so Na⁺ permeability cannot rise enough to depolarize the membrane.",
      "Myasthenia gravis (~1 in 20,000): autoimmune antibodies against the acetylcholine receptors → inability of the NMJ to transmit enough signals → muscle paralysis; may be fatal through respiratory muscle paralysis.",
      "Treatment: neostigmine, which raises synaptic ACh and restores function for hours until the next dose.",
    ] },

  // ── Muscle ──
  { id: "es-11", chapter: "muscle", minutes: 7,
    q: "Describe excitation–contraction coupling and the cross-bridge cycle, then explain how the muscle relaxes.",
    points: [
      "Excitation–contraction coupling: the action potential travels along the sarcolemma into the T tubules → Ca²⁺ channels of the terminal cisternae of the SR open → Ca²⁺ enters the cytoplasm.",
      "Ca²⁺ binds troponin C → troponin changes shape → tropomyosin moves away from the myosin-binding sites on actin → actin and myosin interact.",
      "Cross-bridge cycle: (1) binding of actin and myosin; (2) bending of the cross-bridges and sliding of the thin filament over the thick filament, powered by ATP hydrolysis by the myosin ATPase; (3) detachment, which needs a new ATP (without ATP, contracture); (4) return of the cross-bridge to its upright position.",
      "Cycling continues as long as Ca²⁺ is attached to troponin and ATP is available; the force is transmitted through actin to the Z discs, tendons and bones.",
      "Relaxation: Ca²⁺ is pumped back into the SR → troponin returns to its original state → tropomyosin covers the active sites again → cross-bridge cycling stops.",
    ] },
  { id: "es-12", chapter: "muscle", minutes: 7,
    q: "Differentiate isometric from isotonic contraction, and discuss the factors affecting skeletal muscle contraction.",
    points: [
      "Isometric: tension rises to maximum while the muscle length remains constant. Isotonic: tension remains constant while the muscle shortens.",
      "Contraction starts isometrically until tension overcomes the load, then continues isotonically (e.g. lifting a heavy object with the biceps).",
      "Fibre type: slow (red) fibres — slow, rich in myoglobin, not easily fatigued, for prolonged weight-bearing (soleus); rapid (pale) fibres — rapid, poor in myoglobin, easily fatigued, for fine skilled movement (hand, extraocular muscles).",
      "Stimulus strength: increasing strength increases the number of active motor units (recruitment), grading the response; a maximal stimulus activates all motor units. Motor unit = one motor neuron and all fibres it innervates.",
      "Stimulus frequency: low → separate twitches; medium → clonus; high → tetanus. Treppe is a progressive rise of twitch amplitude to a plateau due to rising free Ca²⁺.",
      "Fatigue: less ACh at the motor end plate, depletion of ATP, creatine phosphate and glycogen, reduced blood supply and accumulation of metabolites such as lactic acid.",
    ] },

  // ── Autonomic ──
  { id: "es-13", chapter: "ans", minutes: 8,
    q: "Compare the sympathetic and parasympathetic nervous systems: outflow, ganglia, and effects on the eye, heart and pelvic viscera.",
    points: [
      "Sympathetic: thoracolumbar outflow from the lateral horn cells of all thoracic and upper two lumbar segments; ganglia paravertebral or collateral; short preganglionic, long postganglionic fibres.",
      "Parasympathetic: cranio-sacral outflow — III, VII, IX, X (vagus carries about 75% of fibres) plus pelvic nerves S2–S4; terminal ganglia on or near the organ; long preganglionic, very short postganglionic fibres.",
      "Eye: sympathetic → mydriasis, far vision, widening of the palpebral fissure; parasympathetic (III) → miosis and accommodation for near vision.",
      "Heart: sympathetic → ↑ rate, force, excitability and conduction, with coronary vasodilatation; parasympathetic (vagus) → inhibition of atrial muscle only, ↓ coronary flow and O₂ consumption; the vagus does not supply the ventricles.",
      "Pelvic viscera: sympathetic → inhibition of the bladder wall and contraction of the internal urethral sphincter (retention of urine), contraction of the internal anal sphincter (retention of faeces), ejaculation; parasympathetic → micturition, defecation and erection.",
      "Both are two-neuron systems; the sympathetic discharges as a unit in the alarm response, while parasympathetic effects are discrete.",
    ] },
  { id: "es-14", chapter: "ans", minutes: 6,
    q: "Classify autonomic receptors and list the sites of acetylcholine and noradrenaline release.",
    points: [
      "Cholinergic receptors: muscarinic (stimulated by ACh; on the effectors of all postganglionic parasympathetic neurons and of the cholinergic sympathetic neurons — sweat glands and vasodilator fibres to skeletal muscle) and nicotinic (in autonomic ganglia on the membranes of the postganglionic neurons, sympathetic and parasympathetic).",
      "Adrenergic receptors: α (α₁ and α₂) and β (β₁, β₂, β₃); stimulated by the postganglionic sympathetic neurons except the secretory fibres to sweat glands.",
      "Acetylcholine is released by: all preganglionic fibres (sympathetic and parasympathetic), the adrenal medulla, all postganglionic parasympathetic fibres, the secretory fibres to sweat glands and the vasodilator fibres to skeletal-muscle blood vessels.",
      "Noradrenaline is released by all postganglionic sympathetic adrenergic fibres, except the secretory fibres to sweat glands and the vasodilator cholinergic fibres to skeletal-muscle blood vessels.",
    ] },
  { id: "es-15", chapter: "ans", minutes: 5,
    q: "Describe Horner's syndrome and the alarm (fight-or-flight) response of the sympathetic nervous system.",
    points: [
      "Horner's syndrome: lesion of one side of the cervical sympathetic chain supplying the head and neck.",
      "Effects on the same side: miosis (pupil persistently constricted), ptosis (drooping of the superior eyelid), anhidrosis (no sweating on that side of the face and head) and vasodilatation (warm, red skin).",
      "Alarm response: the sympathetic nervous system discharges as one unit in emergencies, preparing the individual for fight, fear or flight.",
      "It dilates the pupils, accelerates the heart and raises blood pressure, constricts skin vessels (limiting bleeding from wounds) and stimulates glycogenolysis to supply glucose.",
    ] },

  // ── Blood ──
  { id: "es-16", chapter: "blood", minutes: 7,
    q: "Describe plasma proteins: their types, sites of formation, functions and the clinical value of the albumin/globulin ratio.",
    points: [
      "Albumin 3.5–5 g/dL (MW 69,000); globulins 2.5 g/dL (90,000–156,000); fibrinogen 0.4 g/dL (340,000); prothrombin 0.01 g/dL (~68,700).",
      "Formation: albumin, fibrinogen and prothrombin in the liver; 50% of globulins (α and β) in the liver and 50% (γ) in the reticuloendothelial system.",
      "Osmotic function: proteins contribute only ~25 mmHg of the 5000 mmHg plasma osmotic pressure, but this colloidal (oncotic) pressure is the most effective part in capillary fluid exchange, due to the capillary impermeability to protein; mainly albumin.",
      "Transport (albumin, α and β globulins), defence (γ globulins = antibodies), clotting (prothrombin, fibrinogen), viscosity (fibrinogen contributes most), capillary permeability, buffering of pH at 7.4 and a source of amino acids for tissues.",
      "A/G ratio is normally 1.2–1.6; it decreases in liver disease (↓ albumin), kidney disease such as nephrosis (albumin lost in urine) and infections (↑ γ globulins).",
    ] },
  { id: "es-17", chapter: "blood", minutes: 7,
    q: "Discuss the factors regulating erythropoiesis and the causes and effects of vitamin B12 and iron deficiency.",
    points: [
      "Oxygen supply: hypoxia (high altitude, athletes, newborn infants, haemorrhage, heart failure, lung disease) → erythropoietin (85% kidney, 15% liver) → accelerates all steps of erythropoiesis in bone marrow; anaemia therefore develops in kidney disease.",
      "Diet: high biological value animal protein for globin; vitamins, especially C, B12 and folic acid. Hormones: thyroxine, androgens, cortisol. Healthy bone marrow (radiation, antibiotics and malignancy → aplastic anaemia) and a healthy liver (globin, stores B12 and iron, 15% of erythropoietin).",
      "Vitamin B12 needs intrinsic factor from gastric parietal cells and is absorbed in the terminal ileum. Deficiency (pernicious anaemia, terminal ileal disease, liver disease) → megaloblastic macrocytic anaemia with neurological manifestations, because B12 is needed for DNA synthesis and myelin formation.",
      "Iron: most dietary iron is ferric and must be reduced to ferrous by gastric HCl and vitamin C; phytates, oxalates and phosphates prevent absorption. Absorbed in the upper small intestine, carried by transferrin, stored as ferritin.",
      "Iron deficiency → microcytic hypochromic anaemia; causes: poor intake or increased demand (pregnancy), malabsorption (partial gastrectomy, upper small-intestine disease), and chronic blood loss (menorrhagia, peptic ulcer, piles).",
    ] },
  { id: "es-18", chapter: "blood", minutes: 8,
    q: "Describe haemostasis and the blood clotting pathways, and outline the causes of a prolonged clotting time.",
    points: [
      "Haemostasis: local vasoconstriction → temporary platelet plug (platelets 300,000/mm³) → blood clot to stabilise the plug.",
      "Fundamental reaction: soluble fibrinogen (factor I) → insoluble fibrin.",
      "Intrinsic pathway: started in vivo by exposed subendothelial collagen, or in vitro by electronegative wet surfaces (glass). XII → XIIa → XI → XIa → IX → IXa; IXa with VIIIa activates X.",
      "Extrinsic pathway: started only in vivo by tissue thromboplastin from damaged vessel wall and connective tissue; TPL activates VII; VIIa directly activates X.",
      "Common pathway: Xa converts prothrombin (II) → thrombin; thrombin converts fibrinogen → fibrin and, with Ca²⁺, activates XIII to stabilise the clot.",
      "Extrinsic is very rapid (~15 s), intrinsic is slow (1–6 min); injury triggers both; a test tube clots by the intrinsic system only.",
      "Prolonged clotting time: vitamin K deficiency (newborns, biliary obstruction, antibiotics → factors II, VII, IX, X), and haemophilia A (factor VIII, 85%), B (IX, 10%), C (XI, 5%). Prolonged bleeding time instead points to a platelet problem such as thrombocytopenic purpura (<50,000/mm³).",
    ] },
  { id: "es-19", chapter: "blood", minutes: 6,
    q: "Classify anaemia and give two causes of each type.",
    points: [
      "Definition: decreased oxygen-carrying capacity of the blood, due to a decreased number of RBCs or decreased haemoglobin content.",
      "Normocytic normochromic: size and haemoglobin are normal but the count is decreased. Causes: acute blood loss (haemorrhagic anaemia); bone marrow depression (aplastic anaemia — radiation, malignancy, antibiotics) or excessive RBC breakdown (haemolytic anaemia — infections, chemicals, incompatible transfusion, snake venom).",
      "Microcytic hypochromic: smaller RBCs with less haemoglobin — iron deficiency (chronic blood loss such as menorrhagia or peptic ulcer; malabsorption after gastrectomy or upper small-intestine disease).",
      "Macrocytic hyperchromic (megaloblastic): larger RBCs with more haemoglobin — vitamin B12 deficiency (pernicious anaemia, terminal ileal disease) or folic acid deficiency (dietary deficiency, GIT disease with malabsorption).",
    ] },
];

const REPEATED_ARCHIVE_ESSAY_IDS = new Set([
  "e-i-02",
  "e-n-16",
  "e-n-18",
  "e-n-24",
  "e-b-26",
]);

export const ESSAYS: Essay[] = [
  ...ORIGINAL_ESSAYS,
  ...[...ARCHIVED_ESSAYS_A, ...ARCHIVED_ESSAYS_B]
    .filter((essay) => !REPEATED_ARCHIVE_ESSAY_IDS.has(essay.id))
    .map((essay) => ({ ...essay, minutes: 6 })),
];

export const ESSAY_CHAPTERS: ChapterId[] = ["intro", "nerve", "muscle", "ans", "blood"];
