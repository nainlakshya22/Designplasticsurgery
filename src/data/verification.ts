export type VerificationStatus =
  | "verified"
  | "conflict_noted"
  | "awaiting_clinic_confirmation";

export type PermissionStatus =
  | "verified_owned"
  | "licensed_illustrative"
  | "pending_clinic_approval"
  | "restricted";

export interface VerificationRecord {
  id: string;
  information: string;
  valueDisplayed: string;
  requiredSource: string;
  sourceUrl: string;
  verificationDate: string;
  status: VerificationStatus;
  permissionStatus: string;
  notes: string;
}

export interface AssetRegisterEntry {
  id: string;
  assetUrl: string;
  originalSource: string;
  licensingInfo: string;
  subjectIdentification: string;
  permissionStatus: PermissionStatus;
  intendedPlacement: string;
  notes: string;
}

export const CLINIC_INFO = {
  businessName: "Design Plastic Surgery",
  tagline: "Advanced Aesthetic Care. Thoughtful Precision. Personalized Results.",
  address: {
    street: "5733 NW 7th St",
    city: "Miami",
    state: "FL",
    zip: "33126",
    country: "USA",
    formatted: "5733 NW 7th St, Miami, FL 33126, USA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=5733+NW+7th+St+Miami+FL+33126",
  },
  phones: [
    { label: "Primary Clinic Line", number: "(305) 593-0056", href: "tel:+13055930056" },
    { label: "Secondary Clinic Line", number: "(305) 591-8989", href: "tel:+13055918989" },
  ],
  email: "info@designplasticsurgery.com",
  officialWebsite: "https://designplasticsurgery.com/",
  hoursStatus: "Awaiting clinic confirmation — please call to confirm daily surgical and consultation hours.",
  corporateFilingNote:
    "Direct Sunbiz corporate filing under exact DBA 'Design Plastic Surgery' requires clinic confirmation of legal entity name.",
};

export const DOCTOR_PROFILE = {
  displayName: "Dr. Fernando J. Lora, MD",
  dohLegalName: "Fernando Jose Lora, MD",
  profession: "Medical Doctor (MD)",
  licenseNumber: "ME45837",
  licenseState: "Florida",
  licenseStatus: "Clear / Active",
  yearBeganPracticing: 1974,
  licenseExpiration: "01/31/2028",
  dohPrimaryAddress: "8300 W. Flagler St., Unit 175, Miami, FL 33144",
  clinicPracticeAddress: "5733 NW 7th St, Miami, FL 33126",
  boardCertification: {
    verifiedBoard: "American Board of Surgery (ABS)",
    specialty: "General Surgery",
    abpsStatus: "Not independently verified — not claimed on this site",
    verificationNote:
      "Florida DOH & medical registry records verify board certification by the American Board of Surgery (ABS). No claim of American Board of Plastic Surgery (ABPS) certification is made.",
  },
  education: [
    {
      institution: "Universidad Mayor de San Simón",
      credential: "Medical Degree (MD)",
      year: "1968",
      source: "Florida Department of Health MQA",
    },
    {
      institution: "District of Columbia General Hospital",
      credential: "Internship — General Surgery",
      year: "Verified via FL DOH MQA",
      source: "Florida Department of Health MQA",
    },
    {
      institution: "Prince George's Hospital",
      credential: "Residency — General Surgery / GYN",
      year: "Verified via FL DOH MQA",
      source: "Florida Department of Health MQA",
    },
    {
      institution: "Wilson Memorial Regional Medical Center",
      credential: "Residency — General Surgery / GYN",
      year: "Verified via FL DOH MQA",
      source: "Florida Department of Health MQA",
    },
    {
      institution: "Texas Heart Institute",
      credential: "Fellowship — Cardiovascular Surgery",
      year: "Verified via FL DOH MQA",
      source: "Florida Department of Health MQA",
    },
  ],
  hospitalPrivileges: [
    {
      hospital: "Palm Springs General Hospital",
      location: "Hialeah, Florida",
      source: "Florida Department of Health MQA",
    },
  ],
  awardsStatus: "No awards published — awaiting verifiable issuing-organization documentation.",
  portraitUrl: "/images/clinic/dr-fernando-j-lora.jpg",
  portraitSourceUrl: "https://designplasticsurgery.com/wp-content/uploads/2026/01/dr-fernando-j-lora.jpg",
  portraitStatus: "verified_official" as const,
};

export const VERIFICATION_TABLE: VerificationRecord[] = [
  {
    id: "ver-business-name",
    information: "Business Name",
    valueDisplayed: "Design Plastic Surgery",
    requiredSource: "Official website & Florida Sunbiz",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "conflict_noted",
    permissionStatus: "Public brand verified; legal corporate entity DBA awaiting clinic confirmation on Sunbiz",
    notes: "Official website uses Design Plastic Surgery; Sunbiz records at 5733 NW 7th St list historical entities.",
  },
  {
    id: "ver-address",
    information: "Clinic Address",
    valueDisplayed: "5733 NW 7th St, Miami, FL 33126, USA",
    requiredSource: "Official website + Maps + FL DOH",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "conflict_noted",
    permissionStatus: "Verified clinic address; FL DOH MQA primary address lists 8300 W. Flagler St, Unit 175",
    notes: "Both addresses are transparently disclosed so patients have complete clarity.",
  },
  {
    id: "ver-phone",
    information: "Phone Numbers",
    valueDisplayed: "(305) 593-0056 / (305) 591-8989",
    requiredSource: "Official website & business directories",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "conflict_noted",
    permissionStatus: "Both numbers appear in clinic listings; primary triage preference awaiting confirmation",
    notes: "Displayed clearly with direct click-to-call actions.",
  },
  {
    id: "ver-email",
    information: "Email Address",
    valueDisplayed: "info@designplasticsurgery.com",
    requiredSource: "Official clinic website",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "Public clinic contact verified",
    notes: "Used for consultation notifications and patient inquiries.",
  },
  {
    id: "ver-doctor-id",
    information: "Doctor Identity",
    valueDisplayed: "Dr. Fernando J. Lora (Fernando Jose Lora, MD)",
    requiredSource: "Official clinic & Florida DOH",
    sourceUrl: "https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "Public medical registry verified",
    notes: "Confirmed across designplasticsurgery.com and FL DOH MQA.",
  },
  {
    id: "ver-fl-license",
    information: "Florida Medical License",
    valueDisplayed: "ME45837 (Clear / Active, Exp. 01/31/2028)",
    requiredSource: "Florida Department of Health MQA",
    sourceUrl: "https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "Official state license record verified",
    notes: "Year began practicing: 1974. Controlled substance prescriber status noted on DOH record.",
  },
  {
    id: "ver-board-cert",
    information: "Board Certification",
    valueDisplayed: "American Board of Surgery (ABS) — General Surgery",
    requiredSource: "Relevant official medical board & FL DOH",
    sourceUrl: "https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "ABS General Surgery verified; ABPS not verified and omitted",
    notes: "Strictly displays ABS certification rather than ambiguous marketing phrasing.",
  },
  {
    id: "ver-services",
    information: "Procedure Categories",
    valueDisplayed: "BBL, Tummy Tuck, Mommy Makeover, Breast Augmentation, Liposuction, Facelift, Rhinoplasty, Body Sculpting",
    requiredSource: "Official clinic website",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "Verified service list",
    notes: "Each procedure page provides general clinical education and medical disclaimers.",
  },
  {
    id: "ver-reviews",
    information: "Patient Reviews & Ratings",
    valueDisplayed: "Held for authorized Google Business Profile API / verified clinic release",
    requiredSource: "Google Business Profile / Authorized review integration",
    sourceUrl: "https://www.bbb.org/",
    verificationDate: "2026-12-07",
    status: "awaiting_clinic_confirmation",
    permissionStatus: "Zero fabricated reviews or ratings displayed",
    notes: "Public feedback across third-party platforms includes both positive surgical mentions and administrative BBB complaints (C rating). Live Google feed pending API authorization.",
  },
  {
    id: "ver-before-after",
    information: "Before & After Photos",
    valueDisplayed: "Component built & gated pending signed clinic patient release",
    requiredSource: "Authorized clinic gallery",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "awaiting_clinic_confirmation",
    permissionStatus: "Pending written patient release & clinic asset delivery",
    notes: "No stock or synthetic before-and-after outcomes are shown.",
  },
  {
    id: "ver-doctor-photo",
    information: "Surgeon Profile Photograph",
    valueDisplayed: "Official portrait integrated (/images/clinic/dr-fernando-j-lora.jpg)",
    requiredSource: "Official surgeon profile photograph",
    sourceUrl: "https://designplasticsurgery.com/wp-content/uploads/2026/01/dr-fernando-j-lora.jpg",
    verificationDate: "2026-12-07",
    status: "verified",
    permissionStatus: "Official clinic website portrait verified",
    notes: "Retrieved directly from official designplasticsurgery.com media library.",
  },
  {
    id: "ver-awards",
    information: "Awards & Recognitions",
    valueDisplayed: "None published",
    requiredSource: "Issuing organization verification",
    sourceUrl: "https://designplasticsurgery.com/",
    verificationDate: "2026-12-07",
    status: "awaiting_clinic_confirmation",
    permissionStatus: "Unpublished until verified",
    notes: "No unverified awards or badges invented.",
  },
];

export const ASSET_REGISTER: AssetRegisterEntry[] = [
  {
    id: "asset-ai-marble-sculptures",
    assetUrl: "/images/sculptures/*.jpg",
    originalSource: "Original AI-generated Carrara marble & editorial anatomical study visuals created for Design Plastic Surgery",
    licensingInfo: "Proprietary illustrative 3D/editorial art assets — explicitly labeled NOT actual clinic patients",
    subjectIdentification: "Classical marble woman bust + illustrative AI-generated human anatomical proportion studies (0°/90°/180°/270°)",
    permissionStatus: "verified_owned",
    intendedPlacement: "Hero 360° Stage, Five Visual Chapters, 3D Procedure Studio",
    notes: "Strictly illustrative sculptural & anatomical visualization (never presented as real patients or guaranteed surgical results).",
  },
  {
    id: "asset-3d-bust",
    assetUrl: "/models/marble-bust.glb",
    originalSource: "Original procedural sculptural GLB created by LAKSHYA® for Design Plastic Surgery",
    licensingInfo: "Custom commissioned digital 3D asset — full commercial ownership",
    subjectIdentification: "Classical Carrara marble female bust sculpture (illustrative art object)",
    permissionStatus: "verified_owned",
    intendedPlacement: "Hero centerpiece, Scroll Chapters 01–05, Meet the Doctor 3D emblem",
    notes: "Optimized 23,345-vertex binary glTF 2.0 sculpture with procedural Carrara veining.",
  },
  {
    id: "asset-3d-contour",
    assetUrl: "/models/body-contour.glb",
    originalSource: "Original procedural anatomical-inspired GLB created by LAKSHYA®",
    licensingInfo: "Custom commissioned digital 3D asset — full commercial ownership",
    subjectIdentification: "Abstract architectural body-contour form (illustrative, non-diagnostic)",
    permissionStatus: "verified_owned",
    intendedPlacement: "3D Medical Visualization Explorer, Individual Procedure Pages",
    notes: "Clearly labeled as illustrative geometric visualization, not surgical outcome prediction.",
  },
  {
    id: "asset-brand-monogram",
    assetUrl: "/images/brand/dps-monogram.png",
    originalSource: "Official Design Plastic Surgery website (wp-content/uploads/2024/06/logo-color-white.png)",
    licensingInfo: "Official clinic brand mark & monogram",
    subjectIdentification: "Design Plastic Surgery interlocking DPS monogram",
    permissionStatus: "verified_owned",
    intendedPlacement: "Header, Footer, Hero Badge, Admin Portal, Gallery",
    notes: "Official high-resolution brand emblem (also paired with dps-logo-white.png).",
  },
  {
    id: "asset-surgeon-portrait",
    assetUrl: "/images/clinic/dr-fernando-j-lora.jpg",
    originalSource: "Official Design Plastic Surgery website (wp-content/uploads/2026/01/dr-fernando-j-lora.jpg)",
    licensingInfo: "Official clinic physician portrait",
    subjectIdentification: "Dr. Fernando J. Lora, MD",
    permissionStatus: "verified_owned",
    intendedPlacement: "Meet the Doctor page, Home Chapter 03, About the Clinic",
    notes: "Verified official physician photograph.",
  },
  {
    id: "asset-clinic-or",
    assetUrl: "/images/clinic/or-surgical-precision.webp",
    originalSource: "Official Design Plastic Surgery website (wp-content/uploads/2024/06/img3.webp)",
    licensingInfo: "Official clinic website media (illustrative surgical setting)",
    subjectIdentification: "Sterile surgical care environment",
    permissionStatus: "licensed_illustrative",
    intendedPlacement: "About the Clinic, Patient Journey, Gallery",
    notes: "Used strictly as illustrative surgical care imagery, never as a named patient.",
  },
  {
    id: "asset-procedure-media",
    assetUrl: "/images/procedures/*.webp",
    originalSource: "Official Design Plastic Surgery website (bbl1, ttk1, mmk1, ba3, lipo1, fl1, rh1, body)",
    licensingInfo: "Official clinic website illustrative procedure visuals",
    subjectIdentification: "Illustrative anatomical marking & aesthetic procedure studies (not clinic patient outcomes)",
    permissionStatus: "licensed_illustrative",
    intendedPlacement: "Procedures Hub, Individual Procedure Pages, Gallery",
    notes: "Explicitly labeled as illustrative surgical education media.",
  },
  {
    id: "asset-ba-gallery",
    assetUrl: "placeholder://before-after-clinical-archive",
    originalSource: "Awaiting signed patient-consented clinic photography",
    licensingInfo: "Requires HIPAA-compliant written photo release per patient (site currently hosts only stock comparison models)",
    subjectIdentification: "Clinical surgical outcomes",
    permissionStatus: "pending_clinic_approval",
    intendedPlacement: "Before & After Comparison Explorer",
    notes: "Stock comparison models on old site excluded per strict policy; slider stays in calibration mode until signed patient cases are supplied.",
  },
];
