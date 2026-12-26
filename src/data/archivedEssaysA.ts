import type { ChapterId } from "./lessons";

export interface ArchivedEssay {
  id: string;
  chapter: ChapterId;
  q: string;
  lead?: string;
  points: string[];
}

/* Essay questions with model answers written from the handout. Part 1: Introduction + Nerve & Muscle. */

export const ESSAYS_A: ArchivedEssay[] = [
  /* ── Introduction ─────────────────────────────────────────────────── */
  {
    id: "e-i-01", chapter: "intro",
    q: "Define human physiology and describe the structural organization of the human body.",
    points: [
      "Human physiology is the study of the function of organs and systems of the human body.",
      "The basic living unit of the body is the cell; the body is made up of 75–100 trillion cells.",
      "A collection of cells forms tissues; different tissues combine to form organs (e.g. heart, brain, liver); organs constitute the systems (e.g. the cardiovascular and nervous systems).",
      "The cell consists of a mass of protoplasm surrounded by the cell membrane; the protoplasm comprises the cytoplasm, the cell organelles and the nucleus.",
    ],
  },
  {
    id: "e-i-02", chapter: "intro",
    q: "Describe the structure of the cell membrane and its functions.",
    points: [
      "The cell membrane is composed mainly of proteins and lipids.",
      "Under the electron microscope its basic structure is a lipid bilayer (phospholipids) with globular masses of membrane proteins.",
      "The lipid bilayer provides the flexibility and the selective permeability of the cell membrane.",
      "Membrane proteins serve as ion channels, transporters (carriers), receptors (e.g. for hormones) and enzymes.",
    ],
  },
  {
    id: "e-i-03", chapter: "intro",
    q: "Explain the pathways of simple diffusion across the cell membrane.",
    points: [
      "Diffusion is the continual movement of molecules from regions of higher concentration to regions of lower concentration; it is passive and needs no carrier.",
      "Through the lipid bilayer: lipid-soluble substances such as oxygen and nitrogen.",
      "Water molecules pass through the lipid bilayer and through protein channels; they are small and have enough kinetic energy to penetrate the lipid portion like ‘bullets’.",
      "Through protein channels: ions and water. Ions are electrically charged and cannot cross the lipid bilayer.",
      "Channels are non-gated (open all the time) or gated; gating is either voltage-gated (e.g. Na⁺ and K⁺ channels) or ligand-gated.",
    ],
  },
  {
    id: "e-i-04", chapter: "intro",
    q: "Define facilitated diffusion and mention its characteristics with an example.",
    points: [
      "Facilitated diffusion is diffusion used for large molecules such as glucose and amino acids.",
      "It is also called carrier-mediated diffusion, because the substance needs a specific carrier that facilitates its diffusion.",
      "It follows the concentration gradient, is passive and needs no energy.",
      "Example: glucose entry into the intestinal fluid; increasing the concentration gradient for glucose increases its transport.",
    ],
  },
  {
    id: "e-i-05", chapter: "intro",
    q: "Define active transport, mention its requirements, and describe the Na⁺/K⁺ pump and its importance.",
    points: [
      "Active transport is the transport of a substance across the cell membrane against an electro-chemical gradient.",
      "It depends on specific carrier proteins and on energy derived from ATP; the carrier protein has ATPase activity.",
      "The pump has an ATP binding site, two K⁺ binding sites on the outer side and three Na⁺ binding sites on the inner side.",
      "When all binding sites are saturated, the ATPase is activated; conformational changes pump 3 Na⁺ out (against concentration and electric gradients) and 2 K⁺ in (against the concentration gradient only).",
      "Importance: maintains high extracellular Na⁺ and high intracellular K⁺; it is electrogenic (contributes about −4 mV, 7%, to the resting membrane potential); and it controls cell volume and prevents cell rupture.",
    ],
  },
  {
    id: "e-i-06", chapter: "intro",
    q: "Describe the distribution of total body water among the body fluid compartments.",
    points: [
      "The body of a normal adult male is about 18% proteins, 15% fats and 7% minerals.",
      "Total body water (TBW) is 60% of body weight in the normal adult male; about 75% in infants; less than 60% in females and obese people because of their high fat content.",
      "Intracellular fluid (ICF): water inside the cells; 2/3 of TBW = 40% of body weight.",
      "Extracellular fluid (ECF): water outside the cells; 1/3 of TBW = 20% of body weight.",
      "ECF is distributed as 5% intravascular fluid (blood) and 15% interstitial fluid bathing the cells.",
      "The osmolarity is the same in all body compartments, about 300 mOsm/L.",
    ],
  },
  {
    id: "e-i-07", chapter: "intro",
    q: "Compare the ionic composition of the intracellular and extracellular fluids.",
    points: [
      "The main intracellular cation is potassium (K⁺) with magnesium (Mg²⁺); the main intracellular anions are phosphates with proteins.",
      "The main extracellular cation is sodium (Na⁺) with calcium (Ca²⁺); the main extracellular anions are chloride (Cl⁻) with bicarbonate (HCO₃⁻).",
      "In mmol/L: Na⁺ is 10 in ICF, 145 in plasma and 150 in ISF; K⁺ is 155 in ICF, 4.5 in plasma and 4.0 in ISF.",
      "Ca²⁺ is 0.001 in ICF, 2.5 in plasma and 1.5 in ISF; Mg²⁺ is 13 in ICF, 1.0 in plasma and 1.0 in ISF.",
      "The protein ratio is 4 (ICF) : 1 (plasma) : 0–1 (ISF); the osmolarity is about 300 mOsm/L in all compartments.",
    ],
  },
  {
    id: "e-i-08", chapter: "intro",
    q: "Explain the internal environment and the two exchange processes that occur through it.",
    points: [
      "The internal environment is the interstitial fluid that surrounds the cells.",
      "First exchange, through the cell membrane: living cells take up oxygen and food materials from the interstitial fluid and give up CO₂ and waste products to it.",
      "Second exchange, through the capillary wall: oxygen and food materials diffuse from the blood to the interstitial fluid, and waste products diffuse to the blood.",
      "The blood picks up more food from the alimentary tract and oxygen from the respiratory system; wastes are excreted by the kidneys and CO₂ by the lungs.",
    ],
  },
  {
    id: "e-i-09", chapter: "intro",
    q: "Enumerate the functions of membrane proteins, giving an example of each.",
    points: [
      "Ion channels: allow the passage of ions and water; they may be non-gated or gated (voltage-gated Na⁺ and K⁺ channels, ligand-gated channels).",
      "Transporters (carriers): carry large molecules such as glucose and amino acids by facilitated diffusion, and carry substances against a gradient in active transport (the Na⁺/K⁺ pump).",
      "Receptors: e.g. receptors for hormones.",
      "Enzymes: e.g. the ATPase activity of the Na⁺/K⁺ pump.",
    ],
  },

  /* ── Nerve & Muscle: the nerve ─────────────────────────────────────── */
  {
    id: "e-n-10", chapter: "nerve",
    q: "Describe the morphology of the neuron and the function of each part.",
    points: [
      "The nervous system is a network of neurons, which generate and conduct electrical signals to affect the functions of other neurons, muscles or glands.",
      "Soma: the main cell body of the neuron.",
      "Dendrites: antenna-like processes projecting from the soma; they increase the cell surface area for reception of signals from other neurons.",
      "Axon (nerve fibre): a single process originating from the axon hillock; it ends in synaptic knobs containing vesicles with synaptic transmitters such as acetylcholine.",
      "The area of contact between the knobs and other cells is the synapse.",
    ],
  },
  {
    id: "e-n-11", chapter: "nerve",
    q: "Classify nerve fibres according to their thickness and velocity of conduction, giving examples.",
    points: [
      "A fibres: diameter 2–20 µ, conduction rate 20–120 m/sec, e.g. somatic motor nerve fibres; subdivided into α, β, γ and δ fibres.",
      "B fibres: diameter 1–5 µ, conduction rate 5–15 m/sec, e.g. preganglionic autonomic nerve fibres.",
      "C fibres: diameter less than 1 µ, conduction rate 0.5–2 m/sec, e.g. postganglionic autonomic nerve fibres.",
      "A and B fibres are myelinated; C fibres are unmyelinated.",
      "In general, the greater the axon diameter and the internodal distance, the greater the speed of propagation.",
    ],
  },
  {
    id: "e-n-12", chapter: "nerve",
    q: "Describe the myelin sheath and the nodes of Ranvier.",
    points: [
      "The axon is surrounded by a myelin sheath, a protein-lipid complex made by Schwann cells.",
      "The myelin sheath is not continuous along the axon; it is interrupted at regular intervals known as the nodes of Ranvier.",
      "At the nodes the membrane of the axon is not well insulated and ions can move across it more easily, i.e. with little resistance.",
      "The membrane area between the nodes is covered by an insulating sheath; only at the nodes is the membrane exposed to the extracellular fluid with numerous voltage-gated Na⁺ channels.",
      "An action potential generated at one node stimulates the adjacent node, so action potentials are generated only at the nodes (saltatory conduction).",
    ],
  },
  {
    id: "e-n-13", chapter: "nerve",
    q: "Define excitability, enumerate the stimuli that can excite a nerve, and state why the electrical stimulus is preferred.",
    points: [
      "Excitability is the ability of living cells to respond to changes in their environment (the stimulus); the most excitable cells in the body are nerve and muscle cells.",
      "Nerve and muscle cells also possess conductivity — the ability to propagate the action potential from the point of generation to the rest of the membrane.",
      "Nerves can be stimulated by electrical, mechanical, chemical or thermal stimuli.",
      "The electrical stimulus is preferred because it is similar to the natural stimuli inside the body, it can be controlled, it can be accurately measured, and it leaves the tissue undamaged.",
    ],
  },
  {
    id: "e-n-14", chapter: "nerve",
    q: "Enumerate the factors affecting the effectiveness of a stimulus, and define threshold and subthreshold stimuli.",
    points: [
      "Strength (intensity): the minimal stimulus strength needed to excite the nerve and produce an action potential is the threshold stimulus.",
      "Stimuli above threshold produce a similar action potential to that of a threshold stimulus (all-or-none law).",
      "Stimuli below threshold (subthreshold) do not cause an action potential but cause localized changes called the local response.",
      "Duration: an effective stimulus must be applied for a certain duration to give a response.",
      "Rate of rise of stimulus intensity: a rapidly increased stimulus intensity to the threshold value will give a response.",
    ],
  },
  {
    id: "e-n-15", chapter: "nerve",
    q: "Define the resting membrane potential and mention its values in different cells.",
    points: [
      "The resting membrane potential (RMP) is the difference in electrical potential (in millivolts) between the inner and outer surfaces of the membrane under resting (un-stimulated) conditions.",
      "It is −90 mV in large nerve fibres and in large skeletal muscle fibres.",
      "It is −70 mV in medium-sized neurons.",
      "It is −20 to −40 mV in less excitable cells, e.g. red blood cells and epithelial cells.",
      "The negative sign indicates that the inside of the membrane is negative in relation to the outside.",
      "RMP is recorded by two microelectrodes, one inserted inside and the other on the surface of the nerve fibre, connected to a voltmeter.",
    ],
  },
  {
    id: "e-n-16", chapter: "nerve",
    q: "Discuss the causes (ionic basis) of the resting membrane potential.",
    points: [
      "Selective permeability of the membrane: the membrane is more permeable to some substances than to others.",
      "The main intracellular cation is K⁺ and the main intracellular anions are proteins; Na⁺ is the main extracellular cation and Cl⁻ the main extracellular anion, so there is a concentration gradient for K⁺ to diffuse out and for Na⁺ to diffuse in.",
      "Diffusion occurs through non-gated leakage channels. The membrane is about 100 times more permeable to K⁺ than to Na⁺, because there are many more K⁺ leakage channels, so K⁺ outflow is much greater than Na⁺ inflow.",
      "The membrane is impermeable to intracellular anions (proteins), which remain trapped inside, so more positive ions accumulate on the outer surface and more negative ions on the inside.",
      "The Na⁺/K⁺ pump extrudes 3 Na⁺ and takes in 2 K⁺; it is electrogenic and contributes to the RMP.",
      "Quantitatively, selective permeability contributes about −86 mV (93% of the RMP) and the pump about −4 mV (7%).",
    ],
  },
  {
    id: "e-n-17", chapter: "nerve",
    q: "Describe the phases of the action potential, mentioning the changes in membrane potential.",
    points: [
      "The action potential is the series of rapid changes in membrane potential following stimulation of the nerve fibre by an adequate (threshold) stimulus.",
      "Latent period: an isoelectric interval representing the time taken by the action potential to travel from the stimulating to the recording electrode.",
      "Ascending limb (depolarization): slow depolarization from −90 to −65 mV; once the firing level (−65 mV) is reached, rapid depolarization continues to the isopotential (zero) point and stops at +35 mV (reversal of polarity).",
      "Descending limb (repolarization): a rapid phase until repolarization is 70% complete, then a slow phase for the remaining 30%, at the end of which the normal resting potential is reached.",
      "Hyperpolarization: the potential overshoots slightly in the hyperpolarizing direction for a prolonged period, then gradually returns to the resting level.",
      "The spike (sharp rise and rapid fall) lasts about 2 msec; hyperpolarization lasts about 35–40 msec.",
    ],
  },
  {
    id: "e-n-18", chapter: "nerve",
    q: "Explain the ionic basis of the nerve action potential.",
    points: [
      "The action potential results from sequential changes in membrane permeability to Na⁺ and K⁺ through voltage-gated channels, which open or close in response to changes in membrane potential.",
      "The voltage-gated Na⁺ channel has an outer activation gate and an inner inactivation gate; the voltage-gated K⁺ channel has only an inner activation gate.",
      "At rest, the Na⁺ and K⁺ activation gates are closed while the Na⁺ inactivation gates are open.",
      "Depolarization: a stimulus opens some Na⁺ activation gates; Na⁺ inflow depolarizes the membrane and opens more gates (positive feedback) until all Na⁺ channels are open at about −65 mV (the firing level). Depolarization is produced by Na⁺ entry.",
      "Repolarization: rapid inactivation of Na⁺ channels limits Na⁺ influx and initiates repolarization; K⁺ channels open and K⁺ efflux completes it.",
      "Hyperpolarization is due to slow closure of K⁺ channels. The Na⁺ and K⁺ gradients are re-established afterwards by the Na⁺/K⁺ pump.",
    ],
  },
  {
    id: "e-n-19", chapter: "nerve",
    q: "Define the latent period and explain how the rate of conduction is calculated.",
    points: [
      "The latent period is an isoelectric interval which represents the time taken by the action potential to travel along the axon from the stimulating to the recording electrode.",
      "Its duration depends on the distance between the two electrodes and on the speed of conduction in the nerve fibre.",
      "Rate of conduction = distance ÷ time.",
      "Example: if the latent period is 2 msec and the distance between the stimulating and recording electrodes is 4 cm, the rate of conduction = 4 cm / 2 ms = 20 m/sec.",
    ],
  },
  {
    id: "e-n-20", chapter: "nerve",
    q: "State the all-or-none law and mention its applicability.",
    points: [
      "The action potential obeys the all-or-none law.",
      "It is applicable to units of excitable tissues: a single nerve fibre or a single muscle fibre.",
      "Regardless of the intensity of the stimulus (threshold or supra-threshold), the action potential is generated and propagated with the same maximal amplitude, constant duration and constant shape (all).",
      "A subthreshold stimulus gives no action potential but a local response (none).",
    ],
  },
  {
    id: "e-n-21", chapter: "nerve",
    q: "Describe the excitability changes that occur during the action potential.",
    points: [
      "During the initial part of depolarization up to the firing level, membrane excitability is increased.",
      "During the rest of the action potential the neuron is refractory to restimulation; a refractory period protects the nerve from extremely rapid repetitive stimulation.",
      "Absolute refractory period: a second action potential cannot be elicited no matter how strong the stimulus; it extends from the firing level to the first half of repolarization; its cause is inactivation of Na⁺ channels; excitability is zero.",
      "Relative refractory period: the nerve cannot be stimulated unless the stimulus is stronger than usual; it extends from the end of the absolute period to the end of the action potential; some Na⁺ channels are still inactivated and the open K⁺ channels keep the membrane far from threshold; excitability is below normal.",
    ],
  },
  {
    id: "e-n-22", chapter: "nerve",
    q: "What is the local response? Enumerate its differences from the action potential.",
    points: [
      "A local response is a state of slight depolarization caused by a subthreshold stimulus, which opens a few Na⁺ channels — not enough to produce an action potential — so repolarization follows rapidly.",
      "It does not obey the all-or-none rule.",
      "It can be graded: its magnitude and duration vary with the size and strength of the stimulus.",
      "It can be summated with another simultaneous subthreshold stimulus; the two act together to produce a higher depolarization which reaches the firing level and produces an action potential.",
      "It is non-propagated, and during it the nerve excitability is increased as the membrane potential moves towards the firing level.",
    ],
  },
  {
    id: "e-n-23", chapter: "nerve",
    q: "Explain the propagation of the action potential in unmyelinated and myelinated nerve fibres, and mention the importance of saltatory conduction.",
    points: [
      "The original action potential does not propagate along the fibre; it results in sequential generation of identical action potentials.",
      "In unmyelinated fibres: the action potential generated at one location acts as a stimulus for the adjacent region; current flows between the depolarized area and the adjacent resting areas, and when depolarization reaches threshold a new action potential is generated while the active segment returns to its resting level.",
      "In myelinated fibres: the membrane between the nodes is covered by an insulating myelin sheath, and only at the nodes of Ranvier is the membrane exposed with numerous voltage-gated Na⁺ channels.",
      "An action potential generated at one node becomes the stimulus for the adjacent node; positive charges ‘jump’ from the activated node to activate the neighbouring one, so action potentials are generated only at the nodes — saltatory conduction.",
      "Speed of propagation is proportional to axon diameter and internodal distance.",
      "Importance: saltatory conduction increases the velocity of conduction up to 50-fold and conserves energy for the axon.",
    ],
  },

  /* ── Nerve & Muscle: transmission and muscle ────────────────────────── */
  {
    id: "e-n-24", chapter: "nerve",
    q: "Describe the neuromuscular junction.",
    points: [
      "Neuromuscular transmission is the transmission of the action potential from nerve to muscle along the neuromuscular junction, the area between the nerve endings of the motor neuron and the skeletal muscle fibre.",
      "As the alpha motor neuron approaches the muscle it branches to several axon terminals (end feet or terminal knobs) containing acetylcholine vesicles and mitochondria.",
      "The terminal knobs fit into a depression in the skeletal muscle fibre membrane called the motor end plate (MEP).",
      "The MEP membrane is thickened and folded and contains acetylcholine receptors, which are ligand-gated ion channels.",
      "The synaptic cleft is the extracellular space between the nerve terminal and the MEP; it is rich in acetylcholine esterase enzyme.",
    ],
  },
  {
    id: "e-n-25", chapter: "nerve",
    q: "Describe the mechanism of neuromuscular transmission.",
    points: [
      "Arrival of the nerve impulse at the nerve ending opens voltage-gated Ca²⁺ channels.",
      "Ca²⁺ enters the nerve ending and causes rupture of the acetylcholine (ACh) vesicles.",
      "ACh crosses the synaptic cleft and binds to its receptor (a ligand-gated ion channel) on the MEP.",
      "The channel opens, leading to Na⁺ influx and depolarization of the MEP — the end-plate potential (EPP).",
      "The EPP is a graded, non-propagated response that acts as a stimulus and depolarizes the muscle membrane to its firing level.",
      "Action potentials are generated and propagated in both directions along the muscle fibre, and the muscle action potential initiates contraction.",
      "ACh dissociates from its receptor and is hydrolysed by ACh esterase in the synaptic cleft; later new vesicles are formed and refilled.",
    ],
  },
  {
    id: "e-n-26", chapter: "nerve",
    q: "Enumerate the properties of neuromuscular transmission.",
    points: [
      "Unidirectional: transmission occurs in one direction only, from nerve to muscle.",
      "Delay: about 0.5 msec, the time needed for release of ACh, change in muscle membrane permeability, Na⁺ influx and building of depolarization to firing level.",
      "Fatigue: transmission is easily fatigued by repeated stimulation and exhaustion of the synaptic vesicles.",
      "Effect of ions: increased extracellular Ca²⁺ increases ACh release; increased extracellular Mg²⁺ decreases ACh release because excess Mg²⁺ competes with Ca²⁺.",
    ],
  },
  {
    id: "e-n-27", chapter: "nerve",
    q: "Discuss the effects of ions and drugs on neuromuscular transmission.",
    points: [
      "Ca²⁺: an increase in extracellular Ca²⁺ increases the release of ACh.",
      "Mg²⁺: an increase in extracellular Mg²⁺ decreases the release of ACh; excess Mg²⁺ competes with Ca²⁺.",
      "ACh-like drugs stimulate transmission; they are not destroyed by cholinesterase and their action persists for minutes to several hours.",
      "Anticholinesterase drugs such as neostigmine inactivate cholinesterase, so large amounts of ACh accumulate locally and repetitively stimulate the muscle fibre.",
      "Curare blocks transmission: it competes with ACh for its receptors on the MEP, so ACh cannot increase the permeability of the muscle membrane to Na⁺ sufficiently to cause depolarization.",
    ],
  },
  {
    id: "e-n-28", chapter: "nerve",
    q: "Write an account of myasthenia gravis.",
    points: [
      "Myasthenia gravis occurs in about 1 in every 20,000 persons and causes muscle paralysis because the neuromuscular junctions cannot transmit enough signals from nerve fibres to muscle fibres.",
      "Antibodies that attack the acetylcholine receptors are demonstrated in the blood of most patients; the disease is therefore believed to be an autoimmune disease in which patients develop immunity against their own acetylcholine receptors.",
      "If the disease is intense, the patient dies of paralysis — in particular paralysis of the respiratory muscles.",
      "It can be ameliorated for several hours by neostigmine or another anticholinesterase drug, which allows larger than normal amounts of ACh to accumulate in the synaptic space.",
      "Within minutes some patients can function almost normally, until a new dose of neostigmine is required a few hours later.",
    ],
  },
  {
    id: "e-n-29", chapter: "nerve",
    q: "Describe the structure of the sarcomere and the myofilaments.",
    points: [
      "The skeletal muscle consists of muscle fibres; each fibre is made of many parallel myofibrils, and each myofibril contains myofilaments arranged longitudinally in sarcomeres.",
      "The sarcomere is the functional unit of the muscle and extends between two Z lines.",
      "Thick filaments lie in the middle of the sarcomere and are made of myosin; their heads protrude forming cross-bridges that contact actin.",
      "Thin filaments lie on both sides, attached to the Z lines and overlapping the thick filaments; they consist of actin, tropomyosin and troponin.",
      "Actin has an active site that combines with the myosin cross-bridges; tropomyosin covers the active sites at rest; troponin has three subunits — I, T and C — with strong affinity for actin, tropomyosin and Ca²⁺ respectively.",
    ],
  },
  {
    id: "e-n-30", chapter: "nerve",
    q: "Describe the steps of excitation–contraction coupling in skeletal muscle.",
    points: [
      "Excitation–contraction coupling is the process by which an action potential initiates muscle contraction.",
      "Release of Ca²⁺: the action potential spreads along the sarcolemma into the T tubules and opens Ca²⁺ channels on the terminal cistern of the sarcoplasmic reticulum; Ca²⁺ flows into the cytoplasm.",
      "Activation of muscle proteins: Ca²⁺ binds to troponin C; troponin changes conformation and moves tropomyosin away from the myosin binding sites on actin, so myosin combines with actin.",
      "Generation of tension: cross-bridge cycling — binding of the cross-bridges to actin, bending of the cross-bridges and sliding of the thin filaments across the thick filaments; the energy comes from hydrolysis of ATP by ATPase attached to the myosin cross-bridge.",
      "Detachment needs a new molecule of ATP; if ATP is unavailable the filaments cannot separate (contracture). The cross-bridge then returns to its upright position and cycles again.",
      "Relaxation: Ca²⁺ is removed from the cytoplasm by the Ca²⁺ pump of the sarcoplasmic reticulum; troponin returns to its original state, tropomyosin covers the active sites again and cycling stops.",
    ],
  },
  {
    id: "e-n-31", chapter: "nerve",
    q: "Explain the role of Ca²⁺ and ATP in skeletal muscle contraction and relaxation.",
    points: [
      "At rest, interaction between thick and thin filaments is inhibited because tropomyosin covers the active sites on actin.",
      "Ca²⁺ released from the sarcoplasmic reticulum binds to troponin C, moving tropomyosin away from the myosin binding sites and allowing cross-bridge formation.",
      "ATP is attached to the myosin cross-bridge together with ATPase; hydrolysis of ATP provides the energy for bending of the cross-bridge and generation of tension.",
      "A new molecule of ATP is needed for detachment of the cross-bridge from actin; without ATP, muscle contracture occurs.",
      "Cycling continues as long as Ca²⁺ is attached to troponin and ATP is available.",
      "Relaxation occurs when Ca²⁺ is pumped back into the sarcoplasmic reticulum, so the intracellular Ca²⁺ falls and tropomyosin returns to cover the active sites.",
    ],
  },
  {
    id: "e-n-32", chapter: "nerve",
    q: "Define the motor unit and explain recruitment and grading of muscle contraction.",
    points: [
      "A motor unit is a motor neuron and all the muscle fibres it innervates.",
      "Increasing the strength of the stimulus increases the number of activated motor units (recruitment), with a gradual increase in the whole-muscle response.",
      "This is called grading of muscle contraction: the more the strength, the more the force of contraction.",
      "A maximal stimulus activates all motor units, including all muscle fibres.",
    ],
  },
  {
    id: "e-n-33", chapter: "nerve",
    q: "Enumerate the factors affecting skeletal muscle contraction.",
    points: [
      "Type of muscle fibre: slow fibres contract and relax slowly, are rich in myoglobin and fit prolonged weight-bearing contractions (soleus); fast fibres contract and relax rapidly, are poor in myoglobin and fit fine skilled movements (hand, extraocular muscles). Most muscles contain both types in different proportions.",
      "Stimulus strength: increasing the strength increases the number of activated motor units (recruitment), grading the response up to the maximal stimulus.",
      "Stimulus frequency: low frequency gives separate twitches; medium frequency gives clonus (contraction with incomplete relaxation); high frequency gives tetanus (maintained contraction with no relaxation).",
      "Treppe (staircase phenomenon): progressive increase of contraction to a plateau during repetitive stimulation after a period of rest, due to a progressive increase of free Ca²⁺ in the myofibrils.",
      "Fatigue: repeated stimulation decreases the strength of contraction, prolongs its duration and makes relaxation incomplete (contracture).",
    ],
  },
  {
    id: "e-n-34", chapter: "nerve",
    q: "Describe the types of skeletal muscle contraction with an example.",
    points: [
      "Isometric contraction: tension inside the muscle rises to its maximum while the length of the whole muscle remains constant.",
      "Isotonic contraction: tension remains constant while the muscle shortens.",
      "Example: when a person lifts a heavy object using the biceps, the contraction starts isometrically and then completes isotonically.",
    ],
  },
  {
    id: "e-n-35", chapter: "nerve",
    q: "Describe muscle fatigue: its features and causes.",
    points: [
      "Repeated stimulation of muscle results in fatigue, in which the strength of contraction decreases, its duration is prolonged, and relaxation becomes incomplete (contracture).",
      "Depletion of energy sources in the muscle: ATP, glycogen and creatine phosphate.",
      "Diminished transmission at the neuromuscular junction due to consumption of acetylcholine in the motor end plate.",
      "Accumulation of metabolites, e.g. lactic acid.",
      "Interruption of blood flow through a contracting muscle and loss of nutrient supply, especially loss of oxygen.",
    ],
  },
  {
    id: "e-n-36", chapter: "nerve",
    q: "Explain the effect of stimulus frequency on skeletal muscle contraction, and define treppe.",
    points: [
      "Low frequency: separate muscle twitches.",
      "Medium frequency: clonus — contraction with incomplete relaxation.",
      "High frequency: tetanus — maintained contraction with no relaxation, resulting from a cumulative increase in the intracellular Ca²⁺ concentration.",
      "Treppe, the staircase phenomenon: a progressive increase of contraction to a plateau value during repetitive stimulation after a period of rest.",
      "It is explained by a progressive increase in the level of free calcium ions in the myofibrils, leading to continuous cycling of the cross-bridges.",
    ],
  },
];
