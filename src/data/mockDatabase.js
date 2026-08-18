export const initialStudents = [
  {
    id: "std-001",
    name: "Aman Sharma",
    grade: "Grade 6",
    section: "B",
    preferredLanguage: "en",
    progressScore: 68,
    status: "Intervention Required",
    streak: 6,
    xp: 1420,
    metrics: {
      accuracy: 64,
      avgResponseTimeSec: 14.2,
      completionRate: 88,
      focusDurationMin: 12,
      retentionScore: 59,
      workingMemory: 62,
      spatialReasoning: 74,
      readingComprehension: 81
    },
    metricsHistory: [
      { date: 'Mon', accuracy: 52, focus: 8, retention: 48 },
      { date: 'Tue', accuracy: 56, focus: 9, retention: 52 },
      { date: 'Wed', accuracy: 60, focus: 11, retention: 55 },
      { date: 'Thu', accuracy: 62, focus: 12, retention: 57 },
      { date: 'Fri', accuracy: 68, focus: 14, retention: 59 },
      { date: 'Sat', accuracy: 70, focus: 15, retention: 62 },
      { date: 'Sun', accuracy: 72, focus: 16, retention: 64 }
    ],
    gaps: [
      {
        id: "gap-01",
        subject: "Mathematics",
        topic: "Fractions",
        concept: "Unlike Denominators Addition",
        severity: "High",
        evidence: "Repeatedly adds numerators and denominators directly (e.g. 1/3 + 1/4 = 2/7); 42% accuracy across 4 assessments.",
        category: "Conceptual gap",
        recommendedIntervention: "Visual bar fraction model + guided scaffolding + 7-day remedial plan",
        dateDetected: "2026-08-14"
      },
      {
        id: "gap-02",
        subject: "Science",
        topic: "Physics",
        concept: "Interpreting Speed-Time Graphs",
        severity: "Medium",
        evidence: "Confuses graph slope with physical uphill terrain on motion tasks.",
        category: "Visual-spatial schema misconception",
        recommendedIntervention: "Interactive dynamic speed simulator + verbal check-ins",
        dateDetected: "2026-08-16"
      }
    ],
    remedialPlan: {
      active: true,
      topic: "Fractions & Unlike Denominators",
      subject: "Mathematics",
      currentDay: 3,
      totalDays: 7,
      schedule: [
        { day: 1, title: "Prerequisite Review: Multiples & Common Denominators", status: "completed", date: "Aug 15", score: 90 },
        { day: 2, title: "Visual Fractions & Interactive Unit Equivalence Bars", status: "completed", date: "Aug 16", score: 85 },
        { day: 3, title: "Worked Examples: Socratic Denominator Conversion", status: "in-progress", date: "Today" },
        { day: 4, title: "Guided Scaffolding Practice with Hint Ladders", status: "pending", date: "Tomorrow" },
        { day: 5, title: "Low-Stakes Active Recall & Rapid Cognitive Drills", status: "pending", date: "Aug 19" },
        { day: 6, title: "Peer Collaboration & Real-World Recipe Problem", status: "pending", date: "Aug 20" },
        { day: 7, title: "Mastery Celebration & Growth Reassessment", status: "pending", date: "Aug 21" }
      ]
    },
    badges: [
      { id: "b1", title: "Early Bird", description: "Completed 5 morning workouts", icon: "Sun", date: "Aug 12" },
      { id: "b2", title: "Memory Titan", description: "Reached Level 3 in Memory Matrix", icon: "Brain", date: "Aug 14" },
      { id: "b3", title: "Streak Master", description: "Maintained a 5-day active learning habit", icon: "Flame", date: "Aug 17" }
    ],
    notes: [
      { id: "n1", author: "Dr. Ananya Sen", role: "Teacher", date: "Aug 16", text: "Aman responded very well to the fraction bar visuals. Confidence is noticeably building." }
    ]
  },
  {
    id: "std-002",
    name: "Priya Patel",
    grade: "Grade 6",
    section: "A",
    preferredLanguage: "hi",
    progressScore: 88,
    status: "On Track",
    streak: 14,
    xp: 2890,
    metrics: {
      accuracy: 89,
      avgResponseTimeSec: 8.5,
      completionRate: 96,
      focusDurationMin: 22,
      retentionScore: 86,
      workingMemory: 84,
      spatialReasoning: 90,
      readingComprehension: 88
    },
    metricsHistory: [
      { date: 'Mon', accuracy: 82, focus: 18, retention: 80 },
      { date: 'Tue', accuracy: 84, focus: 19, retention: 82 },
      { date: 'Wed', accuracy: 85, focus: 20, retention: 83 },
      { date: 'Thu', accuracy: 87, focus: 21, retention: 85 },
      { date: 'Fri', accuracy: 88, focus: 22, retention: 86 },
      { date: 'Sat', accuracy: 89, focus: 22, retention: 87 },
      { date: 'Sun', accuracy: 91, focus: 24, retention: 89 }
    ],
    gaps: [],
    remedialPlan: null,
    badges: [
      { id: "b1", title: "Perfectionist", description: "100% on 3 consecutive workouts", icon: "Award", date: "Aug 10" },
      { id: "b2", title: "Streak Legend", description: "14-day continuous streak", icon: "Flame", date: "Today" }
    ],
    notes: []
  },
  {
    id: "std-003",
    name: "Rohan Verma",
    grade: "Grade 6",
    section: "B",
    preferredLanguage: "en",
    progressScore: 61,
    status: "Intervention Required",
    streak: 3,
    xp: 980,
    metrics: {
      accuracy: 58,
      avgResponseTimeSec: 18.1,
      completionRate: 74,
      focusDurationMin: 9,
      retentionScore: 52,
      workingMemory: 50,
      spatialReasoning: 68,
      readingComprehension: 60
    },
    metricsHistory: [
      { date: 'Mon', accuracy: 50, focus: 7, retention: 45 },
      { date: 'Tue', accuracy: 52, focus: 8, retention: 48 },
      { date: 'Wed', accuracy: 55, focus: 8, retention: 50 },
      { date: 'Thu', accuracy: 57, focus: 9, retention: 51 },
      { date: 'Fri', accuracy: 61, focus: 9, retention: 52 }
    ],
    gaps: [
      {
        id: "gap-03",
        subject: "English Language",
        topic: "Grammar & Reading",
        concept: "Subject-Verb Agreement with Collective Nouns",
        severity: "High",
        evidence: "50% error rate on plural-singular collective subjects; struggles with compound clauses.",
        category: "Syntactic structure confusion",
        recommendedIntervention: "Color-coded sentence chunking + audio narration drills",
        dateDetected: "2026-08-15"
      }
    ],
    remedialPlan: {
      active: true,
      topic: "Subject-Verb Agreement",
      subject: "English Language",
      currentDay: 2,
      totalDays: 7,
      schedule: [
        { day: 1, title: "Singular vs. Plural Core Subject Identification", status: "completed", date: "Aug 16" },
        { day: 2, title: "Collective Noun Rules with Visual Highlighting", status: "in-progress", date: "Today" },
        { day: 3, title: "Interactive Sentence Construction Drill", status: "pending", date: "Tomorrow" },
        { day: 4, title: "Error Detective: Spot the Mismatch", status: "pending", date: "Aug 19" },
        { day: 5, title: "Speed Recall with Audio Prompts", status: "pending", date: "Aug 20" },
        { day: 6, title: "Short Story Scavenger Hunt", status: "pending", date: "Aug 21" },
        { day: 7, title: "Mastery Assessment & Certificate", status: "pending", date: "Aug 22" }
      ]
    },
    badges: [
      { id: "b1", title: "Focus Explorer", description: "Finished first 10-minute focus session", icon: "Compass", date: "Aug 14" }
    ],
    notes: []
  },
  {
    id: "std-004",
    name: "Kavya Nair",
    grade: "Grade 7",
    section: "A",
    preferredLanguage: "en",
    progressScore: 92,
    status: "On Track",
    streak: 19,
    xp: 3450,
    metrics: {
      accuracy: 94,
      avgResponseTimeSec: 6.2,
      completionRate: 98,
      focusDurationMin: 28,
      retentionScore: 92,
      workingMemory: 91,
      spatialReasoning: 95,
      readingComprehension: 96
    },
    metricsHistory: [
      { date: 'Mon', accuracy: 90, focus: 25, retention: 89 },
      { date: 'Tue', accuracy: 91, focus: 26, retention: 90 },
      { date: 'Wed', accuracy: 93, focus: 27, retention: 91 },
      { date: 'Thu', accuracy: 94, focus: 28, retention: 92 },
      { date: 'Fri', accuracy: 95, focus: 29, retention: 93 }
    ],
    gaps: [],
    remedialPlan: null,
    badges: [
      { id: "b1", title: "Master Thinker", description: "Top logical reasoning score in cohort", icon: "Award", date: "Aug 15" }
    ],
    notes: []
  },
  {
    id: "std-005",
    name: "Devanshu Gupta",
    grade: "Grade 6",
    section: "B",
    preferredLanguage: "hi",
    progressScore: 54,
    status: "Priority Support",
    streak: 2,
    xp: 750,
    metrics: {
      accuracy: 49,
      avgResponseTimeSec: 21.0,
      completionRate: 65,
      focusDurationMin: 7,
      retentionScore: 44,
      workingMemory: 46,
      spatialReasoning: 60,
      readingComprehension: 52
    },
    metricsHistory: [
      { date: 'Mon', accuracy: 44, focus: 6, retention: 40 },
      { date: 'Tue', accuracy: 46, focus: 6, retention: 41 },
      { date: 'Wed', accuracy: 48, focus: 7, retention: 42 },
      { date: 'Thu', accuracy: 51, focus: 7, retention: 43 },
      { date: 'Fri', accuracy: 54, focus: 8, retention: 45 }
    ],
    gaps: [
      {
        id: "gap-04",
        subject: "Mathematics",
        topic: "Decimals & Place Value",
        concept: "Decimal Multiplication and Point Placement",
        severity: "Critical",
        evidence: "Consistently assumes 0.2 * 0.3 = 0.6 instead of 0.06; ignores hundredths place logic.",
        category: "Foundational conceptual barrier",
        recommendedIntervention: "10x10 Grid shading manipulative + hands-on money analogies + 1-on-1 scaffolding",
        dateDetected: "2026-08-13"
      },
      {
        id: "gap-05",
        subject: "Working Memory",
        topic: "Cognitive Processing",
        concept: "Multi-Step Working Memory Retention",
        severity: "High",
        evidence: "Loses track of step 1 during 3-step arithmetic sequences when cognitive load increases.",
        category: "Cognitive load saturation",
        recommendedIntervention: "Visual step-by-step scratchpad + Simon-Says cognitive drills",
        dateDetected: "2026-08-15"
      }
    ],
    remedialPlan: {
      active: true,
      topic: "Decimals & Place Value Foundations",
      subject: "Mathematics",
      currentDay: 1,
      totalDays: 7,
      schedule: [
        { day: 1, title: "100-Square Grid Exploration & Shading", status: "in-progress", date: "Today" },
        { day: 2, title: "Decimal Money Models (Rupees & Paise)", status: "pending", date: "Tomorrow" },
        { day: 3, title: "Two-Step Socratic Multiplication Walkthrough", status: "pending", date: "Aug 19" },
        { day: 4, title: "Guided Scaffolded Math Puzzles", status: "pending", date: "Aug 20" },
        { day: 5, title: "Memory Anchors & Mnemonic Tracing", status: "pending", date: "Aug 21" },
        { day: 6, title: "Interactive Decimal Grocery Checkout Game", status: "pending", date: "Aug 22" },
        { day: 7, title: "Mastery Benchmark & Growth Celebration", status: "pending", date: "Aug 23" }
      ]
    },
    badges: [
      { id: "b1", title: "Brave Starter", description: "Began diagnostic evaluation", icon: "Award", date: "Aug 13" }
    ],
    notes: [
      { id: "n1", author: "Dr. Ananya Sen", role: "Teacher", date: "Aug 17", text: "Scheduled a 15-min quiet session to review decimal grid shading with Devanshu." }
    ]
  },
  {
    id: "std-006",
    name: "Ananya Iyer",
    grade: "Grade 6",
    section: "A",
    preferredLanguage: "en",
    progressScore: 81,
    status: "On Track",
    streak: 11,
    xp: 2200,
    metrics: { accuracy: 83, avgResponseTimeSec: 10.1, completionRate: 91, focusDurationMin: 18, retentionScore: 79, workingMemory: 78, spatialReasoning: 82, readingComprehension: 85 },
    metricsHistory: [
      { date: 'Mon', accuracy: 78, focus: 16, retention: 75 },
      { date: 'Tue', accuracy: 80, focus: 17, retention: 77 },
      { date: 'Wed', accuracy: 81, focus: 18, retention: 79 }
    ],
    gaps: [],
    remedialPlan: null,
    badges: [{ id: "b1", title: "Science Ace", description: "Completed biology module with distinction", icon: "BookOpen", date: "Aug 11" }],
    notes: []
  },
  {
    id: "std-007",
    name: "Vikram Malhotra",
    grade: "Grade 7",
    section: "B",
    preferredLanguage: "en",
    progressScore: 66,
    status: "Intervention Required",
    streak: 4,
    xp: 1250,
    metrics: { accuracy: 62, avgResponseTimeSec: 15.5, completionRate: 80, focusDurationMin: 11, retentionScore: 57, workingMemory: 60, spatialReasoning: 65, readingComprehension: 70 },
    metricsHistory: [
      { date: 'Mon', accuracy: 58, focus: 10, retention: 54 },
      { date: 'Tue', accuracy: 60, focus: 10, retention: 55 },
      { date: 'Wed', accuracy: 62, focus: 11, retention: 57 }
    ],
    gaps: [
      {
        id: "gap-07",
        subject: "Mathematics",
        topic: "Algebra",
        concept: "Negative Integer Operations",
        severity: "Medium",
        evidence: "Subtracting a negative number treated as normal subtraction; 50% error on number line checks.",
        category: "Conceptual mental model gap",
        recommendedIntervention: "Two-color counter manipulative & horizontal elevator analogy",
        dateDetected: "2026-08-15"
      }
    ],
    remedialPlan: {
      active: true,
      topic: "Negative Integers & Number Lines",
      subject: "Mathematics",
      currentDay: 2,
      totalDays: 7,
      schedule: [
        { day: 1, title: "Elevator & Sea-Level Mental Model", status: "completed", date: "Aug 16" },
        { day: 2, title: "Two-Color Counters Subtraction Rules", status: "in-progress", date: "Today" },
        { day: 3, title: "Number Line Jump Drills", status: "pending", date: "Tomorrow" },
        { day: 4, title: "Worked Scaffolding Equations", status: "pending", date: "Aug 19" },
        { day: 5, title: "Word Problem Real-World Financial Debt Scenarios", status: "pending", date: "Aug 20" },
        { day: 6, title: "Fast-Paced Sign Reversal Drill", status: "pending", date: "Aug 21" },
        { day: 7, title: "Mastery Evaluation", status: "pending", date: "Aug 22" }
      ]
    },
    badges: [],
    notes: []
  },
  {
    id: "std-008",
    name: "Meera Deshmukh",
    grade: "Grade 6",
    section: "A",
    preferredLanguage: "hi",
    progressScore: 77,
    status: "On Track",
    streak: 8,
    xp: 1800,
    metrics: { accuracy: 79, avgResponseTimeSec: 11.2, completionRate: 90, focusDurationMin: 16, retentionScore: 74, workingMemory: 72, spatialReasoning: 80, readingComprehension: 82 },
    metricsHistory: [{ date: 'Wed', accuracy: 76, focus: 15, retention: 72 }, { date: 'Thu', accuracy: 77, focus: 16, retention: 74 }],
    gaps: [],
    remedialPlan: null,
    badges: [],
    notes: []
  },
  {
    id: "std-009",
    name: "Kabir Khan",
    grade: "Grade 7",
    section: "C",
    preferredLanguage: "en",
    progressScore: 59,
    status: "Intervention Required",
    streak: 5,
    xp: 1100,
    metrics: { accuracy: 56, avgResponseTimeSec: 17.8, completionRate: 72, focusDurationMin: 8, retentionScore: 51, workingMemory: 53, spatialReasoning: 66, readingComprehension: 58 },
    metricsHistory: [{ date: 'Wed', accuracy: 54, focus: 8, retention: 49 }, { date: 'Thu', accuracy: 56, focus: 8, retention: 51 }],
    gaps: [
      {
        id: "gap-09",
        subject: "Science",
        topic: "Chemistry",
        concept: "Atoms vs. Molecules vs. Compounds",
        severity: "High",
        evidence: "Confuses atomic symbols with molecular formulas in balancing questions.",
        category: "Abstract nomenclature confusion",
        recommendedIntervention: "Lego brick molecular building activity + interactive drag-and-drop atom builder",
        dateDetected: "2026-08-16"
      }
    ],
    remedialPlan: null,
    badges: [],
    notes: []
  },
  {
    id: "std-010",
    name: "Sneha Reddy",
    grade: "Grade 8",
    section: "A",
    preferredLanguage: "en",
    progressScore: 89,
    status: "On Track",
    streak: 22,
    xp: 4100,
    metrics: { accuracy: 91, avgResponseTimeSec: 7.1, completionRate: 97, focusDurationMin: 25, retentionScore: 89, workingMemory: 88, spatialReasoning: 92, readingComprehension: 94 },
    metricsHistory: [{ date: 'Wed', accuracy: 89, focus: 24, retention: 87 }, { date: 'Thu', accuracy: 91, focus: 25, retention: 89 }],
    gaps: [],
    remedialPlan: null,
    badges: [{ id: "b1", title: "Top Scholar", description: "Grade 8 Honor Roll", icon: "Award", date: "Aug 01" }],
    notes: []
  }
];

export const diagnosticQuestions = [
  {
    id: "diag-1",
    domain: "Numerical Foundations",
    domainHi: "संख्यात्मक आधार",
    question: "What is the sum of 3/4 and 1/8?",
    questionHi: "3/4 और 1/8 का योग क्या होगा?",
    options: ["4/12", "7/8", "4/8", "5/8"],
    correct: 1,
    hint: "Think about converting fourths into eighths first by finding a common denominator.",
    hintHi: "समान हर खोजने के लिए पहले चौथे भाग को आठवें भाग में बदलने पर विचार करें।",
    misconceptionTracker: {
      0: "Directly added numerators (3+1) and denominators (4+8) without common denominator conversion.",
      2: "Added numerators (3+1) but kept the denominator of the second fraction.",
      3: "Multiplied denominators instead of finding the least common multiple."
    },
    positiveFeedback: "Great work! You correctly found the common denominator (8) and converted 3/4 into 6/8 before adding 1/8 = 7/8."
  },
  {
    id: "diag-2",
    domain: "Visual Spatial Reasoning",
    domainHi: "दृश्य-स्थानिक तर्क",
    question: "Which shape comes next in the clockwise rotation series: ⬆, ➡, ⬇, __?",
    questionHi: "दक्षिणावर्त घूर्णन श्रृंखला में अगला आकार कौन सा आएगा: ⬆, ➡, ⬇, __?",
    options: ["⬅", "⬆", "↗", "↘"],
    correct: 0,
    hint: "Each step rotates the arrow 90 degrees to the right (clockwise).",
    hintHi: "प्रत्येक चरण में तीर 90 डिग्री दाईं ओर (घड़ी की दिशा में) घूमता है।",
    misconceptionTracker: {
      1: "Reset sequence back to top prematurely.",
      2: "Confused 90-degree step with 45-degree angle."
    },
    positiveFeedback: "Spot-on! A 90-degree clockwise turn from pointing downwards points straight left (⬅)."
  },
  {
    id: "diag-3",
    domain: "Reading Comprehension & Inference",
    domainHi: "पठन बोध और निष्कर्ष",
    question: "Plants convert sunlight, carbon dioxide, and water into glucose through photosynthesis. What is the fundamental source of radiant energy in this biological process?",
    questionHi: "पौधे प्रकाश संश्लेषण के माध्यम से सूर्य के प्रकाश, कार्बन डाइऑक्साइड और पानी को ग्लूकोज में बदलते हैं। इस प्रक्रिया में ऊर्जा का प्रत्यक्ष स्रोत क्या है?",
    options: ["Soil minerals", "Sunlight", "Water molecules", "Atmospheric nitrogen"],
    correct: 1,
    hint: "Look for the radiant/light energy source explicitly mentioned in the passage.",
    hintHi: "गद्यांश में स्पष्ट रूप से बताए गए प्रकाश ऊर्जा स्रोत पर ध्यान दें।",
    misconceptionTracker: {
      0: "Assumed all plant nutrients come solely from soil.",
      2: "Confused chemical reactant (water) with energy source (sunlight)."
    },
    positiveFeedback: "Accurate! Sunlight provides the photon energy required to drive photosynthetic chemical reactions."
  },
  {
    id: "diag-4",
    domain: "Logical Sequence & Deductive Reasoning",
    domainHi: "तार्किक अनुक्रम और निष्कर्ष",
    question: "Find the missing number in the sequence: 2, 6, 12, 20, 30, __?",
    questionHi: "श्रृंखला में लुप्त संख्या ज्ञात करें: 2, 6, 12, 20, 30, __?",
    options: ["40", "42", "44", "48"],
    correct: 1,
    hint: "Observe the differences between consecutive terms: +4, +6, +8, +10, +__?",
    hintHi: "लगातार पदों के बीच के अंतर को देखें: +4, +6, +8, +10, +__?",
    misconceptionTracker: {
      0: "Assumed linear constant step of +10.",
      2: "Added +14 instead of +12 to the previous number."
    },
    positiveFeedback: "Brilliant pattern analysis! The gap increments by +2 each step (+4, +6, +8, +10, +12), so 30 + 12 = 42."
  },
  {
    id: "diag-5",
    domain: "Working Memory & Multi-Step Logic",
    domainHi: "कार्यशील स्मृति और बहु-चरणीय तर्क",
    question: "A store gives a ₹100 discount on a ₹500 item, and then applies a ₹20 cashback voucher at checkout. What is the final price paid?",
    questionHi: "एक दुकान ₹500 की वस्तु पर ₹100 की छूट देती है, और फिर चेकआउट पर ₹20 का कैशबैक वाउचर लगाती है। भुगतान की गई अंतिम कीमत क्या है?",
    options: ["₹420", "₹380", "₹400", "₹480"],
    correct: 1,
    hint: "Step 1: Subtract ₹100 discount. Step 2: Subtract the ₹20 cashback voucher.",
    hintHi: "चरण 1: ₹100 छूट घटाएं। चरण 2: ₹20 कैशबैक घटाएं।",
    misconceptionTracker: {
      0: "Added the ₹20 cashback back onto ₹400 instead of subtracting.",
      2: "Calculated only discount without factoring cashback voucher."
    },
    positiveFeedback: "Excellent dual-step calculation: ₹500 - ₹100 = ₹400; ₹400 - ₹20 = ₹380."
  },
  {
    id: "diag-6",
    domain: "Decimal & Place Value Schema",
    domainHi: "दशमलव और स्थानीय मान",
    question: "What is the product of 0.3 × 0.2?",
    questionHi: "0.3 × 0.2 का गुणनफल क्या होगा?",
    options: ["0.6", "0.06", "0.006", "6.0"],
    correct: 1,
    hint: "Multiply 3 × 2 = 6, then count the total decimal places (1 + 1 = 2 decimal places).",
    hintHi: "3 × 2 = 6 गुणा करें, फिर कुल दशमलव स्थान गिनें (1 + 1 = 2 स्थान)।",
    misconceptionTracker: {
      0: "Retained single decimal position without accounting for tenths × tenths = hundredths.",
      2: "Added an extra zero assuming three decimal shifts."
    },
    positiveFeedback: "Terrific! 3 tenths × 2 tenths = 6 hundredths (0.06)."
  },
  {
    id: "diag-7",
    domain: "Scientific Inquiry & Variable Control",
    domainHi: "वैज्ञानिक जांच और चर नियंत्रण",
    question: "To test whether fertilizer accelerates tomato plant growth, a student gives fertilizer to Plant A and plain water to Plant B. What must be kept identical between both plants for a fair test?",
    questionHi: "यह परीक्षण करने के लिए कि क्या उर्वरक टमाटर के पौधे की वृद्धि को तेज करता है, दोनों पौधों के बीच क्या समान रखा जाना चाहिए?",
    options: [
      "Only the pot color",
      "Sunlight, soil type, temperature, and water volume",
      "The amount of fertilizer",
      "The location in different rooms with varying light"
    ],
    correct: 1,
    hint: "In a controlled experiment, all environmental variables except the tested variable (fertilizer) must be held constant.",
    hintHi: "एक नियंत्रित प्रयोग में, परीक्षण किए गए चर के अलावा सभी कारक समान होने चाहिए।",
    misconceptionTracker: {
      0: "Focused on irrelevant cosmetic factor.",
      3: "Violated control conditions by varying sunlight."
    },
    positiveFeedback: "Superb scientific method understanding! Controlled variables guarantee results are truly caused by the fertilizer."
  },
  {
    id: "diag-8",
    domain: "Syntactic Structure & Verbal Flow",
    domainHi: "व्याकरण और वाक्य संरचना",
    question: "Choose the grammatically correct sentence:",
    questionHi: "व्याकरणिक रूप से सही वाक्य चुनें:",
    options: [
      "The team of young scientists is presenting their research today.",
      "The team of young scientists are presenting their research today.",
      "The team of young scientists were presented their research today.",
      "The team of young scientists have presenting their research today."
    ],
    correct: 0,
    hint: "The subject is the singular collective noun 'team', not the plural object 'scientists'.",
    hintHi: "मुख्य विषय एकवचन समूहवाचक संज्ञा 'team' है, न कि बहुवचन 'scientists'।",
    misconceptionTracker: {
      1: "Distracted by proximity of plural word 'scientists' to the verb."
    },
    positiveFeedback: "Exceptional mastery of subject-verb agreement with collective nouns!"
  },
  {
    id: "diag-9",
    domain: "Metacognitive Self-Reflection",
    domainHi: "आत्म-चिंतन और मेटाकॉग्निशन",
    question: "When you encounter a challenging math problem that you don't immediately know how to solve, which approach builds the deepest understanding?",
    questionHi: "जब आप किसी कठिन गणितीय प्रश्न का सामना करते हैं, तो कौन सा दृष्टिकोण सबसे गहरी समझ बनाता है?",
    options: [
      "Immediately guess any option to finish quickly",
      "Break the problem into simpler known parts, sketch a visual model, or test with smaller numbers",
      "Skip it and assume you cannot do it",
      "Memorize the answer without checking the steps"
    ],
    correct: 1,
    hint: "Growth mindset centers on breaking problems into manageable, scaffolded pieces.",
    hintHi: "विकासवादी मानसिकता समस्याओं को छोटे और सुगम हिस्सों में बांटने पर केंद्रित होती है।",
    misconceptionTracker: {},
    positiveFeedback: "Wonderful growth mindset! Deconstructing complexity with models and smaller test values is the core of real problem-solving."
  }
];

export const matrixPatterns = [
  {
    id: "patt-1",
    title: "Shape Addition Matrix",
    titleHi: "आकृति योग मैट्रिक्स",
    description: "Find the missing figure that completes the logical matrix row and column rules.",
    descriptionHi: "तार्किक मैट्रिक्स पंक्ति और स्तंभ नियमों को पूरा करने वाली आकृति चुनें।",
    grid: [
      ["⭕", "⭕⭕", "⭕⭕⭕"],
      ["🔺", "🔺🔺", "🔺🔺🔺"],
      ["🔷", "🔷🔷", "❓"]
    ],
    options: ["🔷", "🔷🔷", "🔷🔷🔷", "🔶🔶🔶"],
    correct: 2,
    explanation: "Each row increments the item count by +1 (1 → 2 → 3 items of the same shape)."
  },
  {
    id: "patt-2",
    title: "Geometric Shading Transition",
    titleHi: "ज्यामितीय छायांकन परिवर्तन",
    description: "Look at the pattern of shading: White → Striped → Solid.",
    descriptionHi: "छायांकन के पैटर्न को देखें: श्वेत → धारीदार → ठोस।",
    grid: [
      ["⚪", "🔘", "⚫"],
      ["⬜", "🔲", "⬛"],
      ["⭐", "🌟", "❓"]
    ],
    options: ["✨", "💫", "🌟", "🌙"],
    correct: 0,
    explanation: "The transformation progresses from hollow/simple to fully energized/shaded sparkle (✨)."
  },
  {
    id: "patt-3",
    title: "Numerical Arithmetic Symmetry",
    titleHi: "संख्यात्मक अंकगणित समरूपता",
    description: "Row values follow: A × B = C.",
    descriptionHi: "पंक्ति नियम: A × B = C।",
    grid: [
      ["2", "3", "6"],
      ["4", "2", "8"],
      ["3", "4", "❓"]
    ],
    options: ["7", "10", "12", "16"],
    correct: 2,
    explanation: "The third column is the product of the first two numbers: 3 × 4 = 12."
  }
];

export const pedagogicalTemplates = [
  {
    id: "ped-1",
    title: "Visual Scaffolding for Fraction Arithmetic",
    subject: "Mathematics",
    gradeLevel: "Grade 5-7",
    gapTarget: "Direct Numerator/Denominator Addition Misconception",
    description: "Replaces abstract symbol manipulation with proportional color-coded fraction bars and interactive area models.",
    phases: [
      { step: 1, name: "Physical/Visual Partitioning", duration: "10 mins", instruction: "Show 1/3 and 1/4 as rectangular chocolate bars divided into equal segments." },
      { step: 2, name: "Common Subdivision", duration: "15 mins", instruction: "Demonstrate that both 1/3 and 1/4 can be subdivided into twelfths (4/12 and 3/12)." },
      { step: 3, name: "Hands-on Consolidation", duration: "15 mins", instruction: "Students assemble physical twelfths to visually reach 7/12 without rote memorization." }
    ],
    printableWorksheetTiers: {
      tier1: "Foundational: Color fraction bars and write matching fractions",
      tier2: "Guided: Complete partially solved unlike denominator equations",
      tier3: "Extension: Word problem applying fractions to cooking recipe proportions"
    }
  },
  {
    id: "ped-2",
    title: "Dual-Coding Grammar Chunking",
    subject: "English Language",
    gradeLevel: "Grade 6-8",
    gapTarget: "Subject-Verb Agreement with Collective Nouns",
    description: "Uses color syntax highlighting and bubble encapsulation to isolate the true singular subject from prepositional phrases.",
    phases: [
      { step: 1, name: "Subject Isolation", duration: "10 mins", instruction: "Encircle the collective noun (e.g., 'The bouquet') in blue and cross out 'of flowers'." },
      { step: 2, name: "Single Unit Analogy", duration: "10 mins", instruction: "Treat the blue circle as a single boxed delivery item ('It is...')." },
      { step: 3, name: "Auditory Feedback", duration: "15 mins", instruction: "Read aloud to cultivate natural cadence and confidence." }
    ],
    printableWorksheetTiers: {
      tier1: "Foundational: Underline the true subject and circle the matching verb",
      tier2: "Guided: Fix 5 sentences with deceptive prepositional phrases",
      tier3: "Extension: Write a 4-sentence news snippet using 3 collective nouns"
    }
  },
  {
    id: "ped-3",
    title: "Multi-Sensory Decimal Grid Anchoring",
    subject: "Mathematics",
    gradeLevel: "Grade 5-7",
    gapTarget: "Decimal Multiplication Point Misplacement",
    description: "Uses a 10×10 unit grid (100 cells) to visually demonstrate that 0.1 × 0.1 represents 1 out of 100 squares (0.01).",
    phases: [
      { step: 1, name: "Area Overlap", duration: "15 mins", instruction: "Shade 3 horizontal columns in yellow (0.3) and 2 vertical rows in blue (0.2)." },
      { step: 2, name: "Intersection Counting", duration: "10 mins", instruction: "Observe that the overlapping green region contains exactly 6 individual squares out of 100 (0.06)." },
      { step: 3, name: "Pattern Generalization", duration: "15 mins", instruction: "Derive the decimal shift rule inductively rather than through arbitrary obedience." }
    ],
    printableWorksheetTiers: {
      tier1: "Foundational: Shade overlapping grids for 0.4 × 0.3 and count cells",
      tier2: "Guided: Solve decimal products with self-check grid verification",
      tier3: "Extension: Calculate financial currency exchange rates with cents"
    }
  }
];

export const parentHomeActivities = [
  {
    id: "act-1",
    title: "Kitchen Fraction Masterchef",
    skill: "Fractions & Proportions",
    timeRequired: "15 mins",
    materials: "Bread slices, apple, or measuring cup",
    description: "While preparing a meal, ask your child: 'If we cut this roti into 4 equal slices and eat 1, how much is left? What if we cut another into 8 slices?'",
    dialoguePrompt: "'Let us see how 2 eighths equal 1 fourth!'",
    benefit: "Connects abstract classroom math to sensory, low-pressure everyday food experiences."
  },
  {
    id: "act-2",
    title: "Supermarket Decimal Explorer",
    skill: "Decimals & Mental Arithmetic",
    timeRequired: "20 mins",
    materials: "Receipt or item price tags",
    description: "Look at two items (e.g., ₹24.50 and ₹15.25). Have your child round to nearest rupee or calculate change together.",
    dialoguePrompt: "'Can you estimate if ₹50 is enough for both snacks?'",
    benefit: "Builds intuitive number sense and eliminates math anxiety in real-world contexts."
  },
  {
    id: "act-3",
    title: "Bedtime Story Detective",
    skill: "Reading Comprehension & Cause-Effect",
    timeRequired: "10 mins",
    materials: "Any favorite book or comic",
    description: "Pause right before a major event in the story and ask: 'What clue in the previous paragraph tells us what might happen next?'",
    dialoguePrompt: "'Why do you think the character chose that action?'",
    benefit: "Develops deep inferential reading skills without feeling like a school test."
  },
  {
    id: "act-4",
    title: "Memory Matrix Family Game",
    skill: "Working Memory & Concentration",
    timeRequired: "10 mins",
    materials: "A tray with 6 household items",
    description: "Show a tray with 6 small items for 15 seconds. Cover the tray and ask each family member to recall as many as they can, or take one away and guess what's missing!",
    dialoguePrompt: "'What memory trick did you use to remember them?'",
    benefit: "Strengthens visual working memory and makes focus training a playful family bonding moment."
  }
];
