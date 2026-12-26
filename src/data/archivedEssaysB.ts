import type { ArchivedEssay } from "./archivedEssaysA";

/* Essay questions with model answers written from the handout. Part 2: ANS + Blood. */

export const ESSAYS_B: ArchivedEssay[] = [
  /* ── Autonomic nervous system ─────────────────────────────────────── */
  {
    id: "e-a-01", chapter: "ans",
    q: "Compare the somatic and the autonomic nervous systems.",
    points: [
      "Effectors: the somatic system supplies skeletal (voluntary) muscle; the autonomic system supplies plain muscle, cardiac muscle and secreting glands (involuntary effectors).",
      "Origin from the CNS: somatic fibres arise from anterior horn cells of the spinal cord; autonomic fibres arise from cranial nerves and lateral horn cells of the spinal cord.",
      "Efferent fibres: the somatic pathway is one neuron; the autonomic pathway is two neurons — preganglionic and postganglionic.",
      "Myelination: somatic fibres are mostly myelinated; autonomic preganglionic fibres are myelinated B fibres and postganglionic fibres are unmyelinated C fibres.",
      "Chemical transmitter: the somatic system uses one type only, acetylcholine; the autonomic system uses two types, acetylcholine and noradrenaline.",
    ],
  },
  {
    id: "e-a-02", chapter: "ans",
    q: "Describe the anatomical organization of the autonomic efferent pathway and the types of autonomic ganglia.",
    points: [
      "The autonomic nervous system controls visceral functions; it is organized on the basis of the reflex arc, with effectors in plain muscle, the heart and secreting glands.",
      "Each autonomic pathway is composed of two neurons: a preganglionic and a postganglionic neuron. Each preganglionic fibre synapses with about 8–9 postganglionic neurons.",
      "A ganglion is a collection of neurons outside the CNS, acting as a distribution centre.",
      "Paravertebral sympathetic chain: on both sides of the vertebral column, a pair of ganglia per segment except in the cervical region, where there are only three — superior, middle and inferior cervical; they relay sympathetic fibres.",
      "Collateral ganglia: midway between the spinal cord and the viscera at the origin of the big vessels of the abdominal aorta (coeliac, superior and inferior mesenteric); they relay sympathetic fibres.",
      "Terminal ganglia: near, close to, or inside the visceral organ; they relay parasympathetic fibres, so postganglionic parasympathetic fibres are very short (1 mm to several centimetres).",
    ],
  },
  {
    id: "e-a-03", chapter: "ans",
    q: "Describe the adrenal medulla as a modified sympathetic ganglion.",
    points: [
      "The adrenal medulla is supplied by preganglionic cholinergic sympathetic fibres.",
      "It is considered a modified sympathetic ganglion.",
      "There are no postganglionic fibres; instead the cells secrete adrenaline (80%) and noradrenaline (20%) — catecholamines — directly into the blood stream.",
      "The medullary cells are stimulated by acetylcholine released from the preganglionic fibres.",
    ],
  },
  {
    id: "e-a-04", chapter: "ans",
    q: "Enumerate the functions of the sympathetic nervous system on the head and neck.",
    points: [
      "Eye: motor to the dilator pupillae muscle → dilatation of the pupil (mydriasis); relaxation of the ciliary muscle → decreased power of the lens for far vision; motor to the smooth muscle of the upper eyelid → widening of the palpebral fissure and an increased field of vision; vasoconstriction of conjunctival vessels; decreased tears secretion of the lacrimal glands.",
      "Skin: secretory to sweat glands; vasoconstriction of cutaneous blood vessels; contraction of the piloerector muscle → erection of hairs.",
      "Salivary glands (mainly the submaxillary): trophic secretion of saliva that is concentrated, small in amount and viscid.",
      "Cerebral circulation: during sympathetic excitement cerebral blood flow is increased due to the rise of systemic arterial blood pressure.",
    ],
  },
  {
    id: "e-a-05", chapter: "ans",
    q: "Describe Horner's syndrome.",
    points: [
      "It is due to a lesion on one side of the cervical sympathetic chain supplying the head and neck.",
      "On the same side of the lesion the pupil remains persistently constricted to a smaller diameter (miosis) than that of the opposite eye.",
      "The superior eyelid drops (ptosis).",
      "There is persistent dilatation of the blood vessels of the head and neck, so the skin becomes warm and red.",
      "Sweating cannot occur on the affected side of the face and head (anhidrosis).",
    ],
  },
  {
    id: "e-a-06", chapter: "ans",
    q: "Enumerate the functions of the sympathetic nervous system on the thoracic, abdominal and pelvic viscera.",
    points: [
      "Heart: increases all cardiac properties — rate and force of contraction, excitability and rate of conduction; with vasodilatation of the coronary blood vessels.",
      "Lungs: dilatation of the whole bronchial tree (relaxation of bronchial muscle) with slight vasoconstriction of pulmonary vessels.",
      "Gastrointestinal tract: inhibition of the plain muscle of the stomach, small intestine and proximal large intestine; motor to the sphincters, e.g. the pyloric sphincter; vasoconstriction of the blood vessels of these parts.",
      "Liver: stimulation of glycogenolysis, increasing the level of blood glucose. Spleen: contraction of the splenic capsule, pouring stored blood rich in RBCs into the circulation.",
      "Distal large intestine and rectum: inhibition of the plain muscle and contraction of the internal anal sphincter → retention of faeces. Urinary bladder: inhibition of the wall and contraction of the internal urethral sphincter → retention of urine.",
      "Male genital organs: vasoconstriction and ejaculation of semen. Female genital organs: variable effects on the uterine plain muscle depending on the stage of the menstrual cycle.",
    ],
  },
  {
    id: "e-a-07", chapter: "ans",
    q: "Describe the alarm (stress) response of the sympathetic nervous system.",
    points: [
      "The sympathetic nervous system discharges as one unit in emergency situations to prepare the individual to cope with the emergency — preparation for flight, fear or fight.",
      "It dilates the pupils, letting more light into the eyes.",
      "It accelerates the heart beats and raises the blood pressure to provide better perfusion of vital organs and muscles.",
      "It constricts the blood vessels of the skin, which limits bleeding from wounds.",
      "It stimulates glycogenolysis, supplying more glucose for energy.",
    ],
  },
  {
    id: "e-a-08", chapter: "ans",
    q: "Describe the craniosacral outflow of the parasympathetic nervous system.",
    points: [
      "The parasympathetic division is the craniosacral outflow of the autonomic nervous system.",
      "Cranial outflow: the oculomotor (III), facial (VII) and glossopharyngeal (IX) nerves supply the visceral structures of the head and neck.",
      "The vagus nerve (X) carries about 75% of all parasympathetic nerve fibres and supplies the thoracic and abdominal viscera.",
      "Sacral outflow: the pelvic branches of the 2nd, 3rd and 4th sacral spinal nerves (pelvic nerve) supply the pelvic viscera.",
      "The preganglionic fibres end on short postganglionic neurons located on or near the visceral structures, i.e. in terminal ganglia.",
    ],
  },
  {
    id: "e-a-09", chapter: "ans",
    q: "Enumerate the functions of the parasympathetic nervous system on the head and neck.",
    points: [
      "Oculomotor nerve (III): contraction of the constrictor pupillae muscle → constriction of the pupil; contraction of the ciliary muscle → increased power of the lens, preparing the eye for near vision.",
      "Facial nerve (VII): supplies the lacrimal and nasal glands, and the submandibular and sublingual salivary glands, with secretomotor and vasodilator fibres.",
      "Glossopharyngeal nerve (IX): supplies the parotid gland with secretomotor and vasodilator fibres.",
      "All these parasympathetic fibres to the glands are secretomotor and vasodilator.",
    ],
  },
  {
    id: "e-a-10", chapter: "ans",
    q: "Enumerate the functions of the parasympathetic nervous system on the thoracic and abdominal viscera.",
    points: [
      "Heart: the vagus does not supply the ventricles; it inhibits all the properties of atrial cardiac muscle only, and decreases coronary blood flow and O₂ consumption.",
      "Lungs: constriction of bronchi and bronchioles, dilatation of pulmonary blood vessels, and stimulation of bronchial glands.",
      "Gastrointestinal tract: motor to the plain muscle of the oesophagus, stomach, small intestine and proximal large intestine; inhibitory to the sphincters; secretory to the GIT glands, liver and pancreas.",
      "Gall bladder: motor to its wall and inhibitory to the sphincter of Oddi, leading to evacuation of the gall bladder.",
    ],
  },
  {
    id: "e-a-11", chapter: "ans",
    q: "Enumerate the functions of the sacral parasympathetic outflow.",
    points: [
      "Defecation: contraction of the wall of the rectum and relaxation of the internal anal sphincter.",
      "Micturition: contraction of the wall of the bladder and relaxation of the internal urethral sphincter.",
      "Erection: vasodilatation of the blood vessels of the penis.",
      "Female genital organs: vasodilatation.",
    ],
  },
  {
    id: "e-a-12", chapter: "ans",
    q: "Classify autonomic fibres according to their chemical transmitter, mentioning the sites of each.",
    points: [
      "Cholinergic fibres release acetylcholine. Sites: all preganglionic fibres (sympathetic and parasympathetic); the suprarenal medulla (a modified sympathetic ganglion that releases adrenaline and noradrenaline when stimulated by ACh); all postganglionic parasympathetic fibres; some postganglionic sympathetic fibres — the secretory fibres to sweat glands and the vasodilator fibres to the blood vessels of skeletal muscles.",
      "Adrenergic fibres release noradrenaline. Sites: all postganglionic sympathetic adrenergic fibres, except the secretory fibres to sweat glands and the vasodilator cholinergic fibres to skeletal muscle blood vessels.",
      "Receptors activated by acetylcholine are called cholinergic receptors; those activated by noradrenaline are called adrenergic receptors.",
    ],
  },
  {
    id: "e-a-13", chapter: "ans",
    q: "Enumerate the autonomic receptors and mention where each is found.",
    points: [
      "Muscarinic receptors: stimulated by all postganglionic neurons of the parasympathetic nervous system and by the postganglionic cholinergic neurons of the sympathetic system.",
      "Nicotinic receptors: found in the autonomic ganglia, on the membranes of the postganglionic neurons, both sympathetic and parasympathetic.",
      "Adrenergic receptors: alpha and beta receptors, with two subtypes of alpha (α₁, α₂) and three subtypes of beta (β₁, β₂, β₃).",
      "Adrenergic receptors are stimulated by the postganglionic neurons of the sympathetic nervous system, except the secretory fibres to sweat glands.",
    ],
  },
  {
    id: "e-a-14", chapter: "ans",
    q: "What is a reflex arc? Enumerate its components.",
    points: [
      "The nervous system functions on the basis of the reflex arc; the autonomic nervous system is organized on the same basis.",
      "Impulses are initiated in visceral receptors, pass along afferent autonomic fibres to the CNS, are integrated there at various levels, and are transmitted via efferent pathways to visceral effectors.",
      "Components: a sensory organ; an afferent neuron; one or more synapses in the brain or spinal cord; an efferent neuron; an effector organ.",
    ],
  },

  /* ── Blood ─────────────────────────────────────────────────────────── */
  {
    id: "e-b-15", chapter: "blood",
    q: "Describe the composition of blood and of plasma.",
    points: [
      "Blood is part of the extracellular fluid, continuously circulating in blood vessels by the pumping action of the heart.",
      "It is composed of plasma, the fluid part, which constitutes about 55% of blood, and the cellular part — red blood corpuscles, white blood cells and platelets — which constitutes about 45%.",
      "Plasma is a yellow clear fluid; it clots on standing and the remnant is called serum.",
      "Plasma composition: water 90%; organic substances 7% — plasma proteins (7 g/dl), in addition to glucose, amino acids and lipids; inorganic constituents, in which Na⁺ is the chief cation and Cl⁻ the chief anion; blood gases O₂, CO₂ and N₂.",
    ],
  },
  {
    id: "e-b-16", chapter: "blood",
    q: "Enumerate the plasma proteins with their concentrations, molecular weights and sites of formation.",
    points: [
      "Albumin: 3.50 g/dl, molecular weight 69,000; synthesized in the liver.",
      "Globulin: 2.0 g/dl, molecular weight 90,000–156,000; 50% (α and β types) synthesized in the liver and 50% (the γ type) in the cells of the reticuloendothelial system (liver, spleen, lymph nodes and bone marrow).",
      "Fibrinogen: 0.4 g/dl, molecular weight 340,000; synthesized in the liver.",
      "Prothrombin: 0.01 g/dl, molecular weight 68,700; synthesized in the liver.",
    ],
  },
  {
    id: "e-b-17", chapter: "blood",
    q: "Discuss the functions of plasma proteins.",
    points: [
      "Osmotic function: of the total plasma osmotic pressure of about 5000 mmHg, 25 mmHg is caused by plasma proteins — colloidal osmotic (oncotic) pressure — formed mainly by albumin.",
      "Transport function: albumin and globulin (α and β) carry hormones, vitamins, lipids and minerals and prevent their loss in urine.",
      "Defensive function: γ-globulins (immunoglobulins, antibodies) defend the body against microorganisms.",
      "Blood clotting: prothrombin and fibrinogen are essential for clotting.",
      "Viscosity: whole blood is 3–5 times as viscous as water and plasma 1.5 times; fibrinogen contributes most to the viscosity of plasma because of its large molecular weight.",
      "Capillary function: plasma proteins are required for normal capillary permeability.",
      "Buffer function: they maintain the pH of blood constant at 7.4 in spite of the addition of acids or alkalis.",
      "They act as a source of amino acids for rapid replacement of tissue proteins in cases of tissue protein depletion.",
    ],
  },
  {
    id: "e-b-18", chapter: "blood",
    q: "Explain the osmotic function of plasma proteins. What is oncotic pressure and why is it the most effective part of the osmotic pressure?",
    points: [
      "The total osmotic pressure of plasma is about 5000 mmHg; the crystalloids (Na⁺, Cl⁻, HCO₃⁻) exert the greater part, called the crystalloid osmotic pressure.",
      "Only 25 mmHg is caused by plasma proteins; this is the colloidal osmotic pressure, or oncotic pressure, formed mainly by albumin.",
      "Although this contribution is very small in amount, it is the most effective part regarding fluid movement across the capillaries.",
      "The reason is that the capillary membrane is impermeable to proteins because of their big molecular size, so they are retained in the blood and hold water within it.",
    ],
  },
  {
    id: "e-b-19", chapter: "blood",
    q: "Define the albumin/globulin (A/G) ratio and mention the conditions in which it decreases.",
    points: [
      "The A/G ratio is normally 1.2–1.6.",
      "It decreases in liver diseases such as liver cirrhosis and infective hepatitis, because the liver does not produce sufficient albumin.",
      "It decreases in kidney diseases such as nephrosis, because albumin, with its small molecular size, is lost in urine.",
      "It decreases in infections, because the γ-globulins (antibodies) are increased.",
    ],
  },
  {
    id: "e-b-20", chapter: "blood",
    q: "Describe the red blood corpuscles under the headings of shape, content, count and fate.",
    points: [
      "Red cells are non-nucleated biconcave discs; K⁺ is the main intracellular cation of the red cell.",
      "The most important content of red cells is hemoglobin, the red oxygen-carrying pigment; it is formed of heme and globin, and heme is iron in the ferrous state (Fe²⁺).",
      "The red cell count is higher in newborn infants, athletes and at high altitudes, and is decreased in old age.",
      "The life span of red cells is about 120 days.",
      "Old red cells have fragile walls that rupture easily when passing through very narrow blood vessels, especially those of the spleen.",
    ],
  },
  {
    id: "e-b-21", chapter: "blood",
    q: "Describe the sites of erythropoiesis and the factors affecting it.",
    points: [
      "Erythropoiesis is the process of formation of new red blood cells.",
      "Sites: in the foetus, the liver (mainly) and spleen; after birth, the red bone marrow of long bones; after the age of 20 years, the bone marrow of flat membranous bones such as ribs, vertebrae, pelvis, sternum and skull.",
      "Oxygen supply: tissue hypoxia increases red cell production through erythropoietin — high altitude, athletes, newborn infants, haemorrhage, heart failure and lung diseases.",
      "Diet: high biological value proteins for the globin part of hemoglobin; all vitamins are essential, especially vitamin C, B12 and folic acid.",
      "Hormones: thyroxin, androgens and cortisol increase the rate of erythropoiesis.",
      "Healthy bone marrow: destruction by X-rays, atomic radiation, antibiotics or malignant tumours decreases all blood cells (aplastic anaemia).",
      "Healthy liver: it forms globin, stores vitamin B12 and iron, produces 15% of erythropoietin, and is the site of erythropoiesis in the foetus.",
    ],
  },
  {
    id: "e-b-22", chapter: "blood",
    q: "Write short notes on erythropoietin: sources, stimulus for secretion, action and one clinical correlation.",
    points: [
      "Sources: in adults, 85% is produced in the kidneys and 15% in the liver.",
      "Stimulus for secretion: tissue hypoxia is the main stimulus; the androgen hormone also stimulates its secretion.",
      "Mechanism of action: erythropoietin accelerates all steps of erythropoiesis in the bone marrow.",
      "Conditions with increased production include high altitude, athletes, newborn infants, haemorrhage, heart failure and lung diseases.",
      "Clinical correlation: anaemia develops in kidney diseases and after nephrectomy, because the liver cannot compensate for the deficiency of erythropoietin.",
    ],
  },
  {
    id: "e-b-23", chapter: "blood",
    q: "Discuss the role of vitamin B12 in erythropoiesis, its absorption, and the effects of its deficiency.",
    points: [
      "Vitamin B12 is also called cyanocobalamine, extrinsic factor and maturation factor; it is of animal origin (liver, meat, chicken), the daily requirement is 5 µg and it is stored in the liver in big amounts (5 mg).",
      "B12 is essential for DNA synthesis, needed for nuclear maturation and division of the rapidly growing bone marrow cells, and it is important for myelination of nerves.",
      "Absorption: intrinsic factor secreted by the parietal cells of the stomach unites with B12, protects it from digestion, and the complex is absorbed from the terminal ileum.",
      "Causes of deficiency: absence of intrinsic factor in pernicious anaemia; liver diseases with defective storage; disease of the terminal ileum; rarely deficient diet (except vegetarians).",
      "Effects: failure of nuclear maturation and division of erythroblasts → megaloblasts and megalocytes with shorter life span → megaloblastic (macrocytic) anaemia; plus neurological symptoms due to defective myelination.",
      "Treatment: vitamin B12, better given by injection.",
    ],
  },
  {
    id: "e-b-24", chapter: "blood",
    q: "Explain iron absorption, transport and storage, and the causes of iron deficiency anaemia.",
    points: [
      "Iron is important for formation of hemoglobin, red cells and myoglobin in muscles.",
      "Most dietary iron is in the bound ferric (Fe³⁺) form and must be reduced to Fe²⁺ to be absorbable; gastric HCl dissociates and reduces iron, and vitamin C also changes Fe³⁺ to Fe²⁺ and so helps absorption.",
      "Phytic acid (in cereals), oxalates and phosphates prevent absorption by forming insoluble salts with iron.",
      "Absorption occurs in the upper part of the small intestine by an active process; iron passes to blood, is carried by transferrin to the bone marrow, and excess iron is stored in the liver and spleen as ferritin.",
      "Causes of iron deficiency: decreased intake or increased demand (e.g. pregnancy); failure of absorption after partial gastrectomy, disease of the upper small intestine, vitamin C deficiency or excess phytic acid/oxalates/phosphates; chronic blood loss (menstruation, bleeding peptic ulcer, piles).",
    ],
  },
  {
    id: "e-b-25", chapter: "blood",
    q: "Mention the roles of the stomach, liver and kidney in erythropoiesis.",
    points: [
      "Stomach: the parietal cells secrete intrinsic factor, needed for vitamin B12 absorption; gastric HCl is needed for iron absorption and reduction. The stomach therefore helps absorption of B12 and iron.",
      "Liver: forms the globin part of hemoglobin; stores vitamin B12 and iron; produces 15% of erythropoietin; and is the site of erythropoiesis in the foetus. Liver diseases are therefore associated with anaemia.",
      "Kidney: produces 85% of erythropoietin in adults, so anaemia develops in kidney diseases and after nephrectomy.",
    ],
  },
  {
    id: "e-b-26", chapter: "blood",
    q: "Define anaemia and classify it, giving the causes of each type.",
    points: [
      "Anaemia is a decrease in the oxygen-carrying capacity of blood, due to a decreased number of red cells or a decreased hemoglobin content of blood.",
      "Normocytic normochromic anaemia: normal red-cell size and hemoglobin content, but a decreased number. Causes: acute blood loss (haemorrhagic); bone marrow depression (aplastic), after X-rays, atomic irradiation, malignancy or antibiotics; excessive breakdown of red cells (haemolytic) — infections, chemical poisons, incompatible blood transfusion, snake venom.",
      "Microcytic hypochromic anaemia: red cells smaller than normal with less hemoglobin. Cause: iron deficiency.",
      "Macrocytic hyperchromic (megaloblastic) anaemia: red cells larger than normal with more hemoglobin. Cause: vitamin B12 or folic acid deficiency.",
    ],
  },
  {
    id: "e-b-27", chapter: "blood",
    q: "Describe haemostasis and enumerate its steps.",
    points: [
      "Haemostasis means the stoppage of bleeding from an injured blood vessel.",
      "A · Local vasoconstriction of the injured blood vessel, to reduce the blood flow from the vessel and allow platelets to adhere to the site of injury.",
      "B · Temporary platelet plug formation by platelets; platelets are small, non-nucleated, granulated bodies formed in the bone marrow.",
      "C · Blood clot formation to stabilize the temporary platelet plug.",
      "The fundamental reaction of blood clotting is the conversion of soluble fibrinogen to insoluble fibrin.",
    ],
  },
  {
    id: "e-b-28", chapter: "blood",
    q: "Describe the mechanism of blood clotting, including the intrinsic, extrinsic and common pathways.",
    points: [
      "The fundamental reaction is the conversion of soluble fibrinogen (clotting factor I) to insoluble fibrin.",
      "Intrinsic pathway: initiated either in vivo by contact of blood with collagen fibres in the subendothelial layer, or in vitro by contact with an electronegative charged wet surface such as a glass test tube. Contact activates factor XII; XIIa activates XI; XIa activates IX; IXa forms a complex with VIIIa and activates X.",
      "Extrinsic pathway: initiated only in vivo by tissue thromboplastin (a group of tissue phosphor-lipoproteins released from the damaged vascular wall and connective tissues), which activates factor VII; VIIa directly activates factor X.",
      "Common part: Xa catalyses the conversion of prothrombin (factor II) to thrombin; thrombin transforms soluble fibrinogen to insoluble fibrin; thrombin, in the presence of Ca²⁺, also activates factor XIII, which stabilizes the fibrin clot.",
      "Important notes: the extrinsic pathway is very rapid while the intrinsic pathway is slow (1–6 min); injury of a blood vessel triggers both systems; in the test tube clotting occurs only by the intrinsic system; in intravenous thrombosis clotting occurs via the intrinsic system.",
    ],
  },
  {
    id: "e-b-29", chapter: "blood",
    q: "Discuss the abnormalities of blood clotting (bleeding tendencies).",
    points: [
      "Thrombocytopenic purpura: due to a decreased platelet count below the normal level; characterized by subcutaneous haemorrhages, and the bleeding time is prolonged.",
      "Vitamin K deficiency: vitamin K is formed by the intestinal flora, is fat-soluble and needs bile for absorption, and is essential for formation of factors II, VII, IX and X in the liver. Deficiency occurs in newborn infants before the intestinal flora is established, in biliary obstruction, and with excessive use of antibiotics. There is a prolonged clotting time.",
      "Haemophilia: a congenital sex-linked disease carried on the X chromosome, recessive and transmitted by females to their male sons; characterized by severe bleeding even after mild trauma.",
      "Haemophilia A: absence of factor VIII (85% of cases); haemophilia B: deficiency of factor IX (10%); haemophilia C: deficiency of factor XI (5%). There is a prolonged clotting time in haemophilia.",
    ],
  },
  {
    id: "e-b-30", chapter: "blood",
    q: "Explain why obstruction of the common bile duct may lead to a bleeding tendency.",
    points: [
      "Vitamin K is a fat-soluble vitamin that needs bile for its absorption from the intestine.",
      "Biliary obstruction decreases the absorption of vitamin K from the intestine.",
      "Vitamin K is essential for formation of factors II, VII, IX and X in the liver.",
      "The deficiency of these factors leads to a prolonged clotting time and a bleeding tendency.",
    ],
  },
];
