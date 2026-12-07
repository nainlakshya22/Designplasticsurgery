export type ProcedureCategory = "Body" | "Breast" | "Face" | "Combined";

export interface ProcedureDetail {
  slug: string;
  title: string;
  clinicalName: string;
  category: ProcedureCategory;
  shortTagline: string;
  overview: string;
  whatItInvolves: string[];
  candidacy: string[];
  consultationInfo: string[];
  recoveryTimeline: {
    phase: string;
    timeframe: string;
    details: string;
  }[];
  recoverySourceNote: string;
  risksAndConsiderations: string[];
  faqs: { q: string; a: string }[];
  visualization: {
    model: "bust" | "contour";
    sculptureImage: string;
    zoneTitle: string;
    zoneDescription: string;
    focusY: number;
    cameraDistance: number;
    cameraAngle: number;
    highlightColor: string;
  };
}

export const PROCEDURES: ProcedureDetail[] = [
  {
    slug: "brazilian-butt-lift",
    title: "Brazilian Butt Lift",
    clinicalName: "Gluteal Augmentation via Autologous Fat Transfer",
    category: "Body",
    shortTagline: "Proportion-guided contour refinement using autologous fat transfer.",
    overview:
      "A Brazilian Butt Lift (BBL) combines targeted liposuction from donor areas (such as the abdomen, flanks, or thighs) with purified autologous fat grafting to enhance gluteal volume, projection, and waist-to-hip proportion.",
    whatItInvolves: [
      "Preoperative anatomical marking evaluating skin elasticity, donor fat volume, and pelvic symmetry.",
      "Gentle tumescent liposuction to harvest adipose tissue from selected donor zones while sculpting surrounding contours.",
      "Purification and processing of harvested fat cells prior to micro-droplet subcutaneous placement.",
      "Safety-first superficial subcutaneous grafting plane protocols aligned with modern surgical safety guidance.",
    ],
    candidacy: [
      "Adults in stable general health with sufficient donor fat reserves for transfer.",
      "Non-smokers or patients willing to abstain from nicotine well before and after surgery.",
      "Individuals holding realistic expectations regarding contour harmony rather than identical templates.",
      "Final candidacy requires an in-person physical examination and medical clearance.",
    ],
    consultationInfo: [
      "Review of medical history, BMI, skin quality, and donor-site fat distribution.",
      "Discussion of proportion goals, incision placement, and anesthesia planning.",
      "Transparent explanation of recovery garments, sitting restrictions, and postoperative follow-up visits.",
    ],
    recoveryTimeline: [
      {
        phase: "Immediate Post-Op",
        timeframe: "Days 1–7",
        details:
          "Compression garment wear for donor liposuction sites; swelling, bruising, and soreness managed per surgeon instructions; avoid direct sitting pressure on grafted areas.",
      },
      {
        phase: "Early Stabilization",
        timeframe: "Weeks 2–4",
        details:
          "Gradual reduction in swelling; specialized offloading cushion used if sitting is cleared by the surgeon; light walking encouraged.",
      },
      {
        phase: "Progressive Remodeling",
        timeframe: "Weeks 6–12",
        details:
          "Strenuous exercise typically resumed only after surgical clearance; early contour shape continues refining.",
      },
      {
        phase: "Maturation",
        timeframe: "Months 3–6+",
        details:
          "Remaining transferred fat stabilizes and final contour softens as residual edema resolves.",
      },
    ],
    recoverySourceNote:
      "General recovery education aligned with American Society of Plastic Surgeons (ASPS) patient guidance. Individual timelines vary.",
    risksAndConsiderations: [
      "Asymmetry, partial fat resorption, fluid accumulation (seroma), contour irregularities, infection, anesthesia risks, and fat embolism risk (mitigated by strict subcutaneous plane protocols).",
      "Weight fluctuations after surgery can alter treated and untreated contours.",
    ],
    faqs: [
      {
        q: "Are BBL results permanent?",
        a: "Fat cells that successfully establish blood supply behave like normal body tissue, though a portion of transferred fat naturally resorbs during early healing and weight changes still affect shape.",
      },
      {
        q: "When can I sit normally after a BBL?",
        a: "Surgeons typically advise avoiding direct pressure on the buttocks for 2 to 3 weeks or using an offloading pillow until cleared at follow-up.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-bbl.jpg",
      zoneTitle: "Posterior & Waist-to-Hip Proportion Zone",
      zoneDescription: "Illustrative 3D contour highlighting donor flank tapering and gluteal projection balance.",
      focusY: -0.35,
      cameraDistance: 3.1,
      cameraAngle: 2.35,
      highlightColor: "#8ecae6",
    },
  },
  {
    slug: "tummy-tuck",
    title: "Tummy Tuck",
    clinicalName: "Abdominoplasty",
    category: "Body",
    shortTagline: "Abdominal wall restoration and excess skin contouring for a firmer midline.",
    overview:
      "Abdominoplasty addresses redundant abdominal skin, localized adipose fullness, and weakened or separated rectus abdominis muscles (diastasis recti) following pregnancy or significant weight change.",
    whatItInvolves: [
      "Low horizontal incision designed to sit discreetly below typical swimwear lines.",
      "Elevation of the abdominal skin flap to access and repair separated midline fascia (muscle plication) when indicated.",
      "Removal of excess lower abdominal skin and redraping with repositioning of the umbilicus in full abdominoplasty.",
      "Optional adjunctive flank liposuction depending on individual anatomy.",
    ],
    candidacy: [
      "Individuals with loose abdominal skin or muscle laxity that does not respond to diet and exercise.",
      "Patients near a stable target weight who do not plan future pregnancies.",
      "Non-smokers medically cleared for elective surgery.",
    ],
    consultationInfo: [
      "Assessment of abdominal wall tone, diastasis recti, hernia screening, and skin elasticity.",
      "Selection between mini, full, or extended abdominoplasty approaches based on anatomy.",
      "Review of scar location, drain care if utilized, and postoperative posture instructions.",
    ],
    recoveryTimeline: [
      {
        phase: "Initial Healing",
        timeframe: "Days 1–10",
        details:
          "Flexed resting posture to protect incision tension; surgical binder worn continuously; gentle short walks for circulation.",
      },
      {
        phase: "Mobility Expansion",
        timeframe: "Weeks 2–4",
        details:
          "Gradual return to upright posture and light desk activities; avoid lifting over 10 lbs.",
      },
      {
        phase: "Core Re-engagement",
        timeframe: "Weeks 6–8",
        details:
          "Progressive return to exercise once cleared by Dr. Lora; ongoing scar maturation care.",
      },
      {
        phase: "Long-Term Refinement",
        timeframe: "Months 3–12",
        details:
          "Residual firmness and swelling soften; incision lines gradually fade over 9 to 12 months.",
      },
    ],
    recoverySourceNote:
      "Educational milestones informed by ASPS & Mayo Clinic abdominoplasty guidelines. Individual recovery varies.",
    risksAndConsiderations: [
      "Seroma, hematoma, delayed wound healing, unfavorable scarring, altered skin sensation, infection, and blood clots.",
      "Maintaining stable weight supports long-term abdominal contour.",
    ],
    faqs: [
      {
        q: "Does a tummy tuck replace weight loss?",
        a: "No. Abdominoplasty is a body-contouring procedure best suited for patients already near a stable, healthy weight.",
      },
      {
        q: "Will there be a scar?",
        a: "Yes, all surgical incisions leave scars, which are placed low along the bikini line and fade progressively with proper care.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-torso.jpg",
      zoneTitle: "Anterior Abdominal Wall & Midline",
      zoneDescription: "Illustrative 3D contour demonstrating lower abdominal tightening and midline proportion.",
      focusY: -0.05,
      cameraDistance: 2.95,
      cameraAngle: 0.2,
      highlightColor: "#a8dadc",
    },
  },
  {
    slug: "mommy-makeover",
    title: "Mommy Makeover",
    clinicalName: "Customized Post-Partum Aesthetic Restoration",
    category: "Combined",
    shortTagline: "Staged or combined breast and body procedures tailored to post-pregnancy changes.",
    overview:
      "A Mommy Makeover is not a single standardized operation—it is a personalized surgical plan that may combine procedures such as abdominoplasty, breast augmentation or mastopexy (lift), and targeted liposuction to address post-partum anatomical shifts.",
    whatItInvolves: [
      "Custom pairing of body and breast procedures calibrated safely to total operative time.",
      "Often includes abdominal muscle repair and skin tightening alongside breast volume restoration or lifting.",
      "Strategic incision placement and coordinated recovery planning.",
    ],
    candidacy: [
      "Women who have completed childbearing and breastfeeding (typically at least 6 months post-weaning).",
      "Good overall health, stable weight, and reliable home support for early recovery.",
      "Surgeon evaluates whether combined or staged sessions are safest for the patient.",
    ],
    consultationInfo: [
      "Comprehensive evaluation of breast tissue, abdominal wall, and body fat distribution.",
      "Safety-first discussion of operative duration, anesthesia, and whether staging is advisable.",
      "Detailed caregiver logistics planning for the first 1–2 weeks at home.",
    ],
    recoveryTimeline: [
      {
        phase: "Supported Rest",
        timeframe: "Weeks 1–2",
        details:
          "Dedicated caregiver assistance needed; strict lifting restrictions (no lifting children or heavy objects); compression garments worn.",
      },
      {
        phase: "Gradual Independence",
        timeframe: "Weeks 3–4",
        details:
          "Return to light daily routines and non-strenuous desk work as comfort allows.",
      },
      {
        phase: "Active Recovery",
        timeframe: "Weeks 6–8",
        details:
          "Gradual clearance for low-impact exercise and progressive upper/lower body movement.",
      },
      {
        phase: "Full Maturation",
        timeframe: "Months 4–12",
        details:
          "Swelling subsides across both breast and abdominal zones as scars mature.",
      },
    ],
    recoverySourceNote:
      "Aligned with ASPS combined-procedure recovery consensus. Individual timelines depend on exact procedures chosen.",
    risksAndConsiderations: [
      "Combined surgical risks reflect the individual components selected (bleeding, infection, seroma, scarring, implant-related considerations, anesthesia).",
      "Safety limits may require staging complex combinations into separate procedures.",
    ],
    faqs: [
      {
        q: "Can all procedures be done in one surgery?",
        a: "Some combinations can be performed together safely, while others are staged depending on health history and operative duration.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-torso.jpg",
      zoneTitle: "Integrated Breast & Torso Harmony",
      zoneDescription: "Illustrative 3D silhouette highlighting coordinated upper-torso and abdominal balance.",
      focusY: 0.15,
      cameraDistance: 3.25,
      cameraAngle: -0.35,
      highlightColor: "#d6c3a5",
    },
  },
  {
    slug: "breast-augmentation",
    title: "Breast Augmentation",
    clinicalName: "Augmentation Mammoplasty",
    category: "Breast",
    shortTagline: "Balanced upper-pole fullness, symmetry, and proportional breast volume.",
    overview:
      "Breast augmentation enhances breast volume and symmetry using FDA-approved saline or silicone gel implants (or fat transfer in select cases), tailored to chest-wall dimensions, tissue thickness, and personal proportions.",
    whatItInvolves: [
      "Precise preoperative chest-width and soft-tissue measurements to guide implant profile and volume.",
      "Incision options typically include inframammary fold, periareolar, or transaxillary placement.",
      "Pocket positioning (submuscular, dual-plane, or subglandular) determined by anatomy and clinical judgment.",
    ],
    candidacy: [
      "Adult women seeking increased volume, restoration after pregnancy/weight loss, or symmetry improvement.",
      "Patients with significant breast ptosis (sagging) may be advised to combine augmentation with a breast lift (mastopexy).",
      "Understanding that implants are medical devices requiring long-term monitoring.",
    ],
    consultationInfo: [
      "3D/dimensional sizing education, implant gel cohesiveness comparison, and pocket-plane review.",
      "Discussion of FDA labeling, routine imaging surveillance, and lifestyle considerations.",
    ],
    recoveryTimeline: [
      {
        phase: "Early Comfort",
        timeframe: "Days 1–5",
        details:
          "Chest tightness and soreness managed with prescribed protocols; supportive surgical bra worn continuously.",
      },
      {
        phase: "Settling Phase",
        timeframe: "Weeks 2–4",
        details:
          "Return to light office work; avoid heavy pushing, pulling, or overhead lifting.",
      },
      {
        phase: "Drop & Fluff",
        timeframe: "Weeks 6–12",
        details:
          "Implants gradually settle into a natural lower-pole position; cleared for progressive chest exercise.",
      },
    ],
    recoverySourceNote:
      "Informed by ASPS & FDA breast implant patient labeling guidelines. Individual healing varies.",
    risksAndConsiderations: [
      "Capsular contracture, implant rupture or deflation, rippling, sensory changes, asymmetry, infection, and rare implant-associated conditions discussed during informed consent.",
      "Breast implants are not guaranteed lifetime devices.",
    ],
    faqs: [
      {
        q: "How do I choose the right implant size?",
        a: "Size is selected during consultation by measuring your chest base width, skin envelope, and aesthetic goals rather than relying on cup-size labels alone.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-torso.jpg",
      zoneTitle: "Upper Torso & Chest Wall Proportion",
      zoneDescription: "Illustrative 3D contour showing chest-width proportional framing and upper-pole balance.",
      focusY: 0.48,
      cameraDistance: 2.75,
      cameraAngle: 0.45,
      highlightColor: "#a8dadc",
    },
  },
  {
    slug: "liposuction",
    title: "Liposuction",
    clinicalName: "Suction-Assisted Lipectomy",
    category: "Body",
    shortTagline: "Targeted sculpting of stubborn localized adipose deposits across body zones.",
    overview:
      "Liposuction refines body contours by removing localized subcutaneous fat pockets from areas such as the abdomen, flanks, back, arms, submental neck, or thighs that remain resistant to nutrition and exercise.",
    whatItInvolves: [
      "Infiltration of tumescent fluid to minimize bleeding and optimize comfort.",
      "Insertion of fine cannulas through discreet 3–4 mm access incisions.",
      "Layered fat removal aimed at smooth transitions and preserved skin support.",
    ],
    candidacy: [
      "Adults near a stable body weight with localized fat pockets and good skin elasticity.",
      "Not intended as an obesity or weight-loss treatment.",
      "Patients with significant loose skin may achieve better contour with excisional procedures.",
    ],
    consultationInfo: [
      "Mapping of treatment zones, evaluation of skin recoil capacity, and safe fluid/volume limits.",
      "Explanation of multi-week compression garment protocol to minimize swelling.",
    ],
    recoveryTimeline: [
      {
        phase: "Fluid Drainage & Compression",
        timeframe: "Days 1–7",
        details:
          "24/7 medical compression garment wear; early swelling and bruising peak around day 3–4; gentle ambulation.",
      },
      {
        phase: "Contour Emergence",
        timeframe: "Weeks 2–4",
        details:
          "Most patients return to desk duties within 5–7 days; lymphatic massage if recommended by surgeon.",
      },
      {
        phase: "Tissue Smoothness",
        timeframe: "Months 2–6",
        details:
          "Deep subcutaneous swelling resolves gradually, revealing refined body lines.",
      },
    ],
    recoverySourceNote:
      "Guided by ASPS & Cleveland Clinic liposuction recovery education. Individual healing varies.",
    risksAndConsiderations: [
      "Contour irregularity, prolonged swelling, seroma, numbness, bruising, skin laxity if elasticity is limited, and rare systemic fluid/embolic risks.",
    ],
    faqs: [
      {
        q: "How long do I wear a compression garment?",
        a: "Most patients wear medical compression garments for 4 to 6 weeks to support tissue adherence and reduce edema.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-torso.jpg",
      zoneTitle: "360° Torso & Flank Taper",
      zoneDescription: "Illustrative 3D contour demonstrating smooth transitions along waist, flanks, and abdomen.",
      focusY: 0.05,
      cameraDistance: 3.0,
      cameraAngle: -0.9,
      highlightColor: "#8ecae6",
    },
  },
  {
    slug: "facelift",
    title: "Facelift",
    clinicalName: "Rhytidectomy",
    category: "Face",
    shortTagline: "Restoring lower-face jawline definition and cervical support without artificial tension.",
    overview:
      "A facelift addresses mid-to-lower facial laxity, jowling, deep nasolabial folds, and neck-band relaxation by repositioning deeper facial supportive tissues (SMAS layer) and gently redraping excess skin.",
    whatItInvolves: [
      "Discreet incisions contoured along natural pre-auricular creases and the hairline.",
      "Elevation and suspension of the superficial musculoaponeurotic system (SMAS) for durable structural lift.",
      "Subtle neck platysma tightening when indicated, followed by tension-free skin closure.",
    ],
    candidacy: [
      "Patients experiencing lower-face descent, jowl formation, or neck laxity with adequate bone structure.",
      "Strict cessation of all nicotine products before and after surgery for skin-flap viability.",
      "Medically cleared adults seeking refreshed, natural facial restoration.",
    ],
    consultationInfo: [
      "Detailed facial vector analysis evaluating bone projection, skin quality, and neck angle.",
      "Review of scar concealment, anesthesia selection, and 2–3 week social recovery planning.",
    ],
    recoveryTimeline: [
      {
        phase: "Head Elevation & Dressings",
        timeframe: "Days 1–7",
        details:
          "Head kept elevated; dressings and sutures monitored at scheduled clinic visits; swelling peaks around 48–72 hours.",
      },
      {
        phase: "Social Recovery",
        timeframe: "Weeks 2–3",
        details:
          "Bruising fades substantially; many patients feel comfortable resuming public or remote work.",
      },
      {
        phase: "Natural Integration",
        timeframe: "Months 2–6",
        details:
          "Subtle tightness softens, sensation normalizes, and hairline scars mature.",
      },
    ],
    recoverySourceNote:
      "Educational recovery overview aligned with ASPS rhytidectomy guidance. Individual recovery varies.",
    risksAndConsiderations: [
      "Hematoma, temporary or rare nerve branch weakness, skin-flap healing delay (elevated risk in smokers), asymmetry, and hairline changes.",
    ],
    faqs: [
      {
        q: "Does a facelift address the forehead or eyelids?",
        a: "A standard facelift focuses on the lower two-thirds of the face and jawline; upper-face concerns are evaluated separately.",
      },
    ],
    visualization: {
      model: "bust",
      sculptureImage: "/images/sculptures/ai-woman-face.jpg",
      zoneTitle: "Mandibular Jawline & Cervical Angle",
      zoneDescription: "Illustrative 3D marble sculpture focus on cheek-to-jawline vector and neck contour.",
      focusY: 0.35,
      cameraDistance: 2.35,
      cameraAngle: 0.55,
      highlightColor: "#d6c3a5",
    },
  },
  {
    slug: "rhinoplasty",
    title: "Rhinoplasty",
    clinicalName: "Nasal Reshaping Surgery",
    category: "Face",
    shortTagline: "Architectural nasal proportion harmonizing aesthetic balance and airway integrity.",
    overview:
      "Rhinoplasty refines the external framework of the nose—such as a dorsal hump, tip definition, nostril width, or nasal asymmetry—while preserving or improving internal nasal airway support.",
    whatItInvolves: [
      "Open or closed surgical approach based on tip complexity and structural needs.",
      "Controlled sculpting of nasal bone and cartilage with structural grafting when needed for long-term support.",
      "Septoplasty or turbinate alignment if functional breathing correction is part of the surgical plan.",
    ],
    candidacy: [
      "Patients whose facial growth is complete (typically late teens or adults).",
      "Clear communication of subtle proportional goals rather than pursuing an identical celebrity nose.",
      "Realistic patience for gradual nasal tip swelling resolution.",
    ],
    consultationInfo: [
      "External and internal nasal examination including septal alignment and valve support.",
      "Review of skin thickness (which affects tip definition timelines) and splint/taping protocols.",
    ],
    recoveryTimeline: [
      {
        phase: "Nasal Splint Period",
        timeframe: "Days 1–7",
        details:
          "External thermoplastic splint protects nasal bones; congestion similar to a mild cold; sleep elevated.",
      },
      {
        phase: "Splint Removal",
        timeframe: "Weeks 2–3",
        details:
          "Splint removed at week 1; periorbital bruising fades within 10–14 days; avoid glasses resting on nasal bridge.",
      },
      {
        phase: "Tip Refinement",
        timeframe: "Months 3–12+",
        details:
          "While 70–80% of swelling subsides within 6–8 weeks, subtle nasal tip refinement continues up to 12 months.",
      },
    ],
    recoverySourceNote:
      "Informed by ASPS & Mayo Clinic rhinoplasty recovery education. Individual healing varies.",
    risksAndConsiderations: [
      "Persistent asymmetry, nasal airway obstruction, prolonged tip numbness or edema, septal perforation, or potential need for minor revision.",
    ],
    faqs: [
      {
        q: "How long until I see my final nose shape?",
        a: "Initial contour improvements are visible once the splint comes off, though fine nasal tip definition matures gradually over 6 to 12 months.",
      },
    ],
    visualization: {
      model: "bust",
      sculptureImage: "/images/sculptures/ai-woman-face.jpg",
      zoneTitle: "Nasal Dorsum & Facial Midline",
      zoneDescription: "Illustrative 3D sculpture profile view highlighting dorsal line, tip angle, and chin harmony.",
      focusY: 0.62,
      cameraDistance: 2.1,
      cameraAngle: 0.95,
      highlightColor: "#a8dadc",
    },
  },
  {
    slug: "body-sculpting",
    title: "Body Sculpting",
    clinicalName: "Comprehensive Silhouette & Definition Contouring",
    category: "Body",
    shortTagline: "Multi-zone sculptural refinement tailored to natural musculature and proportion.",
    overview:
      "Body Sculpting encompasses personalized surgical and minimally invasive contouring strategies—often combining multi-area liposuction, fat-transfer balancing, or skin-tightening modalities—to enhance overall body harmony.",
    whatItInvolves: [
      "360-degree anatomical assessment evaluating transitions between shoulders, waist, hips, and thighs.",
      "Targeted fat reduction and selective volume enhancement tailored to individual frame.",
      "Structured postoperative lymphatic and compression protocol.",
    ],
    candidacy: [
      "Healthy adults committed to stable nutrition and fitness who want enhanced proportional definition.",
      "Evaluation determines whether liposuction-based sculpting or excisional tightening is most appropriate.",
    ],
    consultationInfo: [
      "Multi-angle body assessment, discussion of realistic anatomical boundaries, and staging recommendations.",
      "Custom recovery plan aligned with work and fitness schedules.",
    ],
    recoveryTimeline: [
      {
        phase: "Initial Compression",
        timeframe: "Days 1–7",
        details:
          "Full-time compression garments; gentle walking within 24 hours; temporary soreness and fluid shifts.",
      },
      {
        phase: "Progressive Return",
        timeframe: "Weeks 2–4",
        details:
          "Gradual return to daily routines; swelling slowly diminishes.",
      },
      {
        phase: "Definition Emergence",
        timeframe: "Months 2–6",
        details:
          "Soft tissue settles smoothly against underlying contours.",
      },
    ],
    recoverySourceNote:
      "Aligned with ASPS body-contouring education. Individual recovery varies.",
    risksAndConsiderations: [
      "Swelling, bruising, contour irregularities, fluid retention, transient numbness, and standard surgical risks.",
    ],
    faqs: [
      {
        q: "How is Body Sculpting different from standard liposuction?",
        a: "Body sculpting takes a 360-degree proportional view across adjacent zones rather than isolating a single pocket, tailored during consultation.",
      },
    ],
    visualization: {
      model: "contour",
      sculptureImage: "/images/sculptures/ai-woman-bbl.jpg",
      zoneTitle: "Full-Silhouette Architectural Proportion",
      zoneDescription: "Illustrative 3D contour demonstrating balanced multi-zone curves and anatomical symmetry.",
      focusY: 0.0,
      cameraDistance: 3.35,
      cameraAngle: -0.5,
      highlightColor: "#8ecae6",
    },
  },
];

export function getProcedureBySlug(slug: string): ProcedureDetail | undefined {
  return PROCEDURES.find((p) => p.slug === slug);
}

export function getProcedureImage(slug: string): string {
  return `/images/procedures/${slug}.webp`;
}
