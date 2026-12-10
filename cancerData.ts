/**
 * Cancer Awareness Educational Knowledge Base
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Sources & Scientific References:
 * - World Health Organization (WHO) Factsheets on Cancer
 * - Indian Council of Medical Research (ICMR) Cancer Registry
 * - National Cancer Institute (NCI, USA)
 */

export interface CellComparison {
  feature: string;
  normalCell: string;
  cancerCell: string;
}

export interface TumorComparison {
  characteristic: string;
  benignTumor: string;
  malignantTumor: string;
}

export interface CancerTypeInfo {
  id: string;
  name: string;
  organ: string;
  badgeColor: string;
  overview: string;
  commonSigns: string[];
  screeningAndPrevention: string;
  keyFacts: string;
}

export interface RiskFactor {
  id: string;
  title: string;
  category: string;
  description: string;
  preventionTip: string;
}

export interface MythFact {
  id: number;
  myth: string;
  fact: string;
  scientificReason: string;
}

export interface MedicalTerm {
  term: string;
  category: string;
  simpleMeaning: string;
  scientificExplanation: string;
  example: string;
}

// 1. Normal Cells vs Cancer Cells
export const CELL_COMPARISONS: CellComparison[] = [
  {
    feature: 'Cell Division & Growth',
    normalCell: 'Divides in a strictly regulated manner; stops when space is limited (contact inhibition).',
    cancerCell: 'Divides continuously and uncontrollably without responding to stop signals.',
  },
  {
    feature: 'Cell Lifespan & Death (Apoptosis)',
    normalCell: 'Undergoes programmed cell death (apoptosis) if aged or damaged.',
    cancerCell: 'Evades apoptosis; becomes immortal by renewing chromosome end caps (telomerase).',
  },
  {
    feature: 'DNA Repair Mechanism',
    normalCell: 'Repairs genetic mutations or self-destructs if repair is impossible.',
    cancerCell: 'Accumulates DNA mutations and continues replicating despite severe genetic errors.',
  },
  {
    feature: 'Cell Differentiation & Shape',
    normalCell: 'Specialized for a specific function with uniform shape and nucleus size.',
    cancerCell: 'Unspecialized (undifferentiated), irregularly shaped, with large or abnormal nuclei.',
  },
  {
    feature: 'Adhesion & Metastasis',
    normalCell: 'Adheres tightly to neighboring cells; stays confined to original tissue.',
    cancerCell: 'Loses cell adhesion molecules and can invade nearby tissues and distant organs.',
  },
];

// 2. Benign vs Malignant Tumors
export const TUMOR_COMPARISONS: TumorComparison[] = [
  {
    characteristic: 'Capsule & Boundaries',
    benignTumor: 'Usually surrounded by a protective fibrous capsule; well-defined boundaries.',
    malignantTumor: 'Lacks a capsule; irregular margins that invade surrounding normal tissues.',
  },
  {
    characteristic: 'Growth Rate',
    benignTumor: 'Slow and gradual expansion.',
    malignantTumor: 'Often rapid and aggressive multiplication.',
  },
  {
    characteristic: 'Ability to Spread (Metastasis)',
    benignTumor: 'Cannot spread to distant parts of the body.',
    malignantTumor: 'Can break off and spread via bloodstream or lymph vessels (metastasis).',
  },
  {
    characteristic: 'Recurrence after Removal',
    benignTumor: 'Rarely recurs once surgically excised.',
    malignantTumor: 'Can recur if even microscopic cells remain behind.',
  },
  {
    characteristic: 'General Threat to Life',
    benignTumor: 'Generally non-life-threatening (unless pressing against vital structures like brain tissue).',
    malignantTumor: 'Potentially life-threatening if untreated because it destroys healthy organs.',
  },
];

// 3. Five Major Cancer Types
export const CANCER_TYPES: CancerTypeInfo[] = [
  {
    id: 'breast-cancer',
    name: 'Breast Cancer',
    organ: 'Mammary Tissue / Ducts & Lobules',
    badgeColor: 'bg-pink-100 text-pink-700 border-pink-200',
    overview: 'The most commonly diagnosed cancer globally and in India among women. It forms when cells in the breast ducts or lobules divide abnormally.',
    commonSigns: [
      'Painless lump or thickening in the breast or underarm',
      'Changes in breast shape, size, or skin dimpling (like orange peel)',
      'Inversion of the nipple or unusual bloody discharge',
    ],
    screeningAndPrevention: 'Monthly breast self-awareness, clinical breast examinations, and mammograms for women starting at age 40 or earlier if family history exists.',
    keyFacts: 'When detected early in Stage 1, five-year survival rates exceed 95%. Men can also develop breast cancer (accounting for ~1% of all cases).',
  },
  {
    id: 'lung-cancer',
    name: 'Lung Cancer',
    organ: 'Respiratory System / Bronchial Airways',
    badgeColor: 'bg-sky-100 text-sky-700 border-sky-200',
    overview: 'One of the leading causes of cancer-related mortality globally. Strongly linked to inhaling toxic chemical carcinogens.',
    commonSigns: [
      'Persistent cough that worsens over time',
      'Coughing up blood (hemoptysis) or rust-colored phlegm',
      'Shortness of breath, chest pain, and unexplained hoarseness',
    ],
    screeningAndPrevention: 'Completely avoiding active and passive smoking. Low-dose computed tomography (LDCT) scans for high-risk chronic smokers.',
    keyFacts: 'Tobacco smoking is directly responsible for roughly 85% of lung cancers. Air pollution and radon gas exposure are additional environmental risks.',
  },
  {
    id: 'blood-cancer',
    name: 'Blood Cancer (Leukemia & Lymphoma)',
    organ: 'Bone Marrow, Blood Cells & Lymphatic System',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    overview: 'Originates in blood-forming tissue (bone marrow) or lymphatic system, causing defective production of white blood cells that crowd out normal blood components.',
    commonSigns: [
      'Unexplained persistent fatigue, paleness, and weakness',
      'Frequent infections that take long to recover',
      'Easy bruising, bleeding gums, tiny red spots on skin (petechiae), and painless swollen lymph nodes',
    ],
    screeningAndPrevention: 'Routine Complete Blood Count (CBC) tests can reveal abnormal cell counts. Minimizing occupational benzene and radiation exposure.',
    keyFacts: 'Modern targeted therapies, immunotherapies (like CAR-T), and bone marrow transplants have drastically improved survival outcomes.',
  },
  {
    id: 'skin-cancer',
    name: 'Skin Cancer (Melanoma & Non-Melanoma)',
    organ: 'Epidermal Skin Layers & Melanocytes',
    badgeColor: 'bg-amber-100 text-amber-700 border-amber-200',
    overview: 'Develops primarily on sun-exposed areas when ultraviolet (UV) radiation damages the DNA of skin cells, triggering mutant proliferation.',
    commonSigns: [
      'The ABCDE rule for moles: Asymmetry, Border irregularity, Color changes, Diameter > 6mm, Evolving/changing size or elevation',
      'A persistent sore that does not heal over several weeks',
      'A waxy pearl-like bump or rough scaly patch',
    ],
    screeningAndPrevention: 'Using broad-spectrum SPF 30+ sunscreen, wearing UV-protective clothing, staying in shade during peak sunlight (10 AM to 4 PM), and avoiding tanning beds.',
    keyFacts: 'Melanoma is the most dangerous form, but basal and squamous cell carcinomas are far more frequent and have high cure rates when excised early.',
  },
  {
    id: 'cervical-cancer',
    name: 'Cervical Cancer',
    organ: 'Uterine Cervix (Lower part of Uterus)',
    badgeColor: 'bg-teal-100 text-teal-700 border-teal-200',
    overview: 'Develops in the cervix cells. Almost all cases (>95%) are caused by persistent infection with high-risk human papillomavirus (HPV) strains.',
    commonSigns: [
      'Abnormal vaginal bleeding between menstrual cycles or after menopause',
      'Unusual vaginal discharge with an unpleasant odor',
      'Persistent pelvic or lower back discomfort',
    ],
    screeningAndPrevention: 'HPV vaccination for adolescents (recommended by WHO from ages 9-14), along with regular Pap smear tests and HPV DNA tests every 3-5 years for adult women.',
    keyFacts: 'It is one of the most preventable and curable cancers in the world if vaccinated against HPV and screened regularly before precancerous lesions turn invasive.',
  },
];

// 4. Risk Factors & Prevention
export const RISK_FACTORS: RiskFactor[] = [
  {
    id: 'tobacco',
    title: 'Tobacco & Nicotine Products',
    category: 'Lifestyle / Carcinogen',
    description: 'Cigarettes, bidis, cigars, and smokeless chewing tobacco (gutkha, khaini) contain over 70 verified chemical carcinogens (like nitrosamines, benzene, arsenic).',
    preventionTip: 'Say NO to all forms of tobacco. Quitting tobacco reduces cancer risk steadily, halving risk within 5 to 10 years.',
  },
  {
    id: 'infections',
    title: 'Oncogenic Biological Infections',
    category: 'Biological Pathogens',
    description: 'Viruses like HPV (Human Papillomavirus causes cervical/throat cancer), Hepatitis B & C (cause liver cancer), and H. pylori bacteria (causes stomach cancer).',
    preventionTip: 'Get vaccinated for HPV and Hepatitis B. Practice safe hygiene, safe medical practices, and treat chronic H. pylori infections.',
  },
  {
    id: 'uv-radiation',
    title: 'Ultraviolet (UV) & Ionizing Radiation',
    category: 'Environmental Exposure',
    description: 'UV rays from sunlight and artificial tanning equipment damage cellular DNA, causing thymine dimer mutations that can trigger melanoma.',
    preventionTip: 'Apply broad-spectrum sunscreen daily, wear sunglasses and wide hats, and strictly avoid artificial tanning beds.',
  },
  {
    id: 'genetics-age',
    title: 'Age & Inherited Genetic Predisposition',
    category: 'Internal Biological Factors',
    description: 'As we age, cellular DNA repair slows down and cell divisions multiply. In about 5-10% of cases, mutations in tumor-suppressor genes (like BRCA1, BRCA2, TP53) are inherited.',
    preventionTip: 'While we cannot alter our chronological age or genes, knowing family history allows personalized, earlier screening schedules.',
  },
  {
    id: 'diet-alcohol',
    title: 'Diet, Physical Inactivity & Alcohol',
    category: 'Metabolic & Dietary',
    description: 'Alcohol is metabolized into acetaldehyde (a toxic DNA mutagen). Obesity causes chronic low-grade inflammation and elevated insulin-like growth factors.',
    preventionTip: 'Eat a rainbow of antioxidant-rich fruits, vegetables, and whole grains. Engage in at least 30 minutes of daily physical activity, and limit or avoid alcohol.',
  },
];

// 5. Myth vs Fact Knowledge Base
export const MYTHS_AND_FACTS: MythFact[] = [
  {
    id: 1,
    myth: 'Cancer is contagious and can spread from one person to another like the flu or cold.',
    fact: 'Cancer cannot be transmitted through touch, sharing food, kissing, or breathing the same air.',
    scientificReason: 'Cancer is an internal cellular genetic disorder caused by mutations within a specific individual’s body. While some viruses (like HPV or Hepatitis B) can spread between people and raise cancer risk, the cancer cells themselves cannot survive or grow in someone else’s immune system.',
  },
  {
    id: 2,
    myth: 'Eating sugar makes cancer grow and spread faster.',
    fact: 'Sugar does not selectively feed cancer cells compared to normal cells.',
    scientificReason: 'All cells in the human body utilize glucose (sugar) for cellular respiration and energy. There is no scientific evidence that eliminating all sugar starves cancer cells, nor does consuming moderate carbohydrates directly accelerate cancer. However, excess refined sugar causes obesity, which is a known cancer risk factor.',
  },
  {
    id: 3,
    myth: 'Doing a biopsy needle test exposes cancer to air and causes it to spread dangerously.',
    fact: 'Biopsies are completely safe and essential medical procedures that do not cause cancer to spread.',
    scientificReason: 'A biopsy is the gold-standard procedure where pathologists examine a small tissue sample under a microscope to confirm diagnosis and determine the exact molecular type. Doctors use sterile, specialized techniques designed to prevent cell seeding.',
  },
  {
    id: 4,
    myth: 'If no one in my biological family ever had cancer, I am 100% safe from getting it.',
    fact: 'Over 90% of all cancers are caused by acquired mutations during a person’s lifetime, not inherited genes.',
    scientificReason: 'Only 5% to 10% of cancers are hereditary (passed through families). The overwhelming majority arise due to spontaneous DNA replication errors, aging, lifestyle habits (like smoking), and environmental exposures.',
  },
  {
    id: 5,
    myth: 'Herbal tonics and unverified home remedies can replace chemotherapy, surgery, and radiation.',
    fact: 'Delaying scientifically proven medical treatment for unverified remedies can be fatal.',
    scientificReason: 'Modern oncological therapies (surgery, radiotherapy, chemotherapy, targeted immunotherapy) are backed by rigorous international clinical trials. While good nutrition supports the immune system, unproven home concoctions cannot eliminate malignant tumors and delaying medical care allows cancer to metastasize.',
  },
  {
    id: 6,
    myth: 'A cancer diagnosis is always an automatic death sentence.',
    fact: 'With modern medical breakthroughs, millions of cancer patients live long, healthy, and cancer-free lives.',
    scientificReason: 'Advances in early detection (mammograms, Pap smears, endoscopy) combined with precision medicine, targeted molecular inhibitors, and immunotherapies mean that many cancers (such as early-stage breast, prostate, thyroid, and cervical cancer) have cure or 5-year survival rates over 90%.',
  },
];

// 6. Medical Terms Simplifier - Predefined high-school glossary
export const PRESET_MEDICAL_TERMS: MedicalTerm[] = [
  {
    term: 'Oncology',
    category: 'Medical Specialization',
    simpleMeaning: 'The branch of medicine and biology dedicated to studying, diagnosing, and treating cancer.',
    scientificExplanation: 'Originates from the Greek word "onkos" (mass or tumor) and "logos" (study). Doctors who specialize in this field are called Oncologists (Medical, Surgical, or Radiation Oncologists).',
    example: 'Dr. Sharma is an oncologist who reviews tumor biopsy reports and designs chemotherapy regimens for patients.',
  },
  {
    term: 'Biopsy',
    category: 'Diagnostic Procedure',
    simpleMeaning: 'A minor procedure where doctors take a tiny sample of tissue from a lump to check under a microscope.',
    scientificExplanation: 'A pathologist examines the tissue architecture, cell morphology, and genetic markers to verify whether cells are benign or malignant, and to identify specific protein receptors (e.g., HER2, ER/PR).',
    example: 'When the ultrasound revealed a breast nodule, the surgeon performed a quick needle biopsy to confirm whether it was harmless or required treatment.',
  },
  {
    term: 'Metastasis',
    category: 'Pathology / Spreading',
    simpleMeaning: 'The process where cancer cells break away from where they first formed and travel to other parts of the body.',
    scientificExplanation: 'Cancer cells digest the extracellular matrix, enter the bloodstream or lymphatic vessels, survive immune patrol, exit into a distant organ (like lungs or liver), and establish a secondary tumor.',
    example: 'Doctors performed a PET scan to confirm that the patient\'s cancer was still localized in the colon and had not metastasized to the liver.',
  },
  {
    term: 'Chemotherapy',
    category: 'Treatment Modality',
    simpleMeaning: 'Powerful medicines that travel through the bloodstream to kill rapidly dividing cells in the body.',
    scientificExplanation: 'Chemotherapeutic agents (like alkylating agents and antimetabolites) interfere with DNA synthesis and mitosis. Because hair follicles and stomach lining cells also divide quickly, temporary side effects like hair loss can occur.',
    example: 'The patient received four cycles of intravenous chemotherapy every three weeks to destroy any remaining microscopic tumor cells.',
  },
  {
    term: 'Carcinogen',
    category: 'Etiology / Risk Factors',
    simpleMeaning: 'Any substance, chemical, or radiation capable of causing cancer in living tissue.',
    scientificExplanation: 'Carcinogens cause genotoxic damage by binding to DNA or producing reactive oxygen species (ROS), causing mutations in proto-oncogenes or tumor suppressor genes.',
    example: 'Tobacco smoke contains benzopyrene, a potent carcinogen that mutates the TP53 gene in lung epithelial cells.',
  },
  {
    term: 'Remission',
    category: 'Clinical Outcome',
    simpleMeaning: 'A period during which the symptoms and signs of cancer have decreased significantly or disappeared completely.',
    scientificExplanation: 'In complete remission, all detectable tumor burden is gone based on physical exams, blood biomarkers, and imaging scans. In partial remission, the tumor has shrunk by at least 50%.',
    example: 'After six months of targeted immunotherapy, the doctor celebrated with the patient that their leukemia was in complete clinical remission.',
  },
  {
    term: 'Malignant',
    category: 'Tumor Classification',
    simpleMeaning: 'Cancerous, aggressive, and capable of invading healthy tissues and spreading.',
    scientificExplanation: 'Malignant neoplasms display rapid cellular atypia, lack of contact inhibition, angiogenesis (growing new blood vessels), and the ability to intravasate and colonize distant organs.',
    example: 'The lab report confirmed the excised growth was malignant, requiring post-operative radiation to ensure no cells remained.',
  },
  {
    term: 'Immunotherapy',
    category: 'Advanced Treatment',
    simpleMeaning: 'A modern type of cancer treatment that trains the patient\'s own immune system to recognize and attack cancer cells.',
    scientificExplanation: 'Cancer cells often use "checkpoints" (like PD-1/PD-L1) to hide from T-lymphocytes. Immune checkpoint inhibitors block these signals, unmasking the cancer so the patient’s white blood cells can destroy it.',
    example: 'The Nobel Prize in Physiology was awarded for discovering checkpoint immunotherapy, which now successfully treats advanced melanoma.',
  },
  {
    term: 'Mammography',
    category: 'Screening Technology',
    simpleMeaning: 'A low-dose X-ray examination of the breast used to detect tumors before they can be felt by hand.',
    scientificExplanation: 'Mammograms can detect microcalcifications and small soft tissue masses up to two to three years before they produce a palpable lump.',
    example: 'Health guidelines advise women over 40 to schedule a screening mammogram every one to two years for early detection.',
  },
  {
    term: 'Apoptosis',
    category: 'Cellular Biology',
    simpleMeaning: 'Natural, programmed cell suicide that safely eliminates damaged or old cells.',
    scientificExplanation: 'A controlled cascade of enzymes (caspases) that cleanly dismantles damaged cells without causing tissue inflammation. In cancer, mutations disable this self-destruct trigger.',
    example: 'When normal cells experience severe sun damage, apoptosis removes them; cancer cells fail to trigger apoptosis and keep multiplying.',
  },
];

