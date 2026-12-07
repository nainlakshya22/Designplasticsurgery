import { PROCEDURES } from "@/data/procedures";
import { CLINIC_INFO, DOCTOR_PROFILE } from "@/data/verification";

export interface ConciergeResponse {
  reply: string;
  language: "en" | "es";
  suggestedProcedureSlug?: string;
  safetyEscalation: boolean;
  quickActions: { label: string; href?: string; prompt?: string }[];
}

const URGENT_MEDICAL_REGEX =
  /\b(chest pain|shortness of breath|difficulty breathing|can't breathe|severe bleeding|hemorrhage|fever|pus|infection|calf pain|swollen leg|blood clot|emergency|911|fainting|passing out|dolor en el pecho|falta de aire|sangrado|fiebre|emergencia)\b/i;

const DIAGNOSIS_OR_RX_REGEX =
  /\b(diagnose|diagnosis|prescribe|prescription|antibiotic|painkiller|oxycodone|should i take|am i a good candidate for sure|guarantee|promise result|exact cup size|diagnostica|receta|antibiótico)\b/i;

export function generateConciergeReply(
  rawMessage: string,
  lang: "en" | "es" = "en"
): ConciergeResponse {
  const msg = rawMessage.trim();
  const isSpanish =
    lang === "es" ||
    /\b(hola|precio|consulta|cirug[íi]a|recuperaci[óo]n|doctor|m[eé]dico|español|cita|bbl|liposucci[óo]n)\b/i.test(
      msg
    );
  const resolvedLang: "en" | "es" = isSpanish ? "es" : "en";

  // 1. Immediate Urgent Symptom Guardrail
  if (URGENT_MEDICAL_REGEX.test(msg)) {
    return {
      reply:
        resolvedLang === "es"
          ? "Aviso Médico Importante: No soy un profesional médico y no puedo evaluar síntomas agudos ni emergencias. Si experimenta dolor en el pecho, dificultad para respirar, fiebre o sangrado significativo, llame al 911 o acuda a la sala de emergencias más cercana de inmediato. Para inquietudes clínicas con la clínica, comuníquese directamente al (305) 593-0056."
          : "Important Medical Notice: I am an automated informational concierge, not a licensed medical professional, and cannot evaluate urgent or post-operative symptoms. If you are experiencing chest pain, shortness of breath, severe bleeding, fever, or signs of a medical emergency, please call 911 or go to the nearest emergency room immediately. For direct clinic contact, call (305) 593-0056.",
      language: resolvedLang,
      safetyEscalation: true,
      quickActions: [
        { label: resolvedLang === "es" ? "Llamar (305) 593-0056" : "Call (305) 593-0056", href: "tel:+13055930056" },
        { label: resolvedLang === "es" ? "Contacto de Clínica" : "Clinic Contact", href: "/contact" },
      ],
    };
  }

  // 2. No Diagnosis / No Prescription / No Result Guarantee Guardrail
  if (DIAGNOSIS_OR_RX_REGEX.test(msg)) {
    return {
      reply:
        resolvedLang === "es"
          ? "Para proteger su seguridad, Design AI Concierge brinda únicamente educación general y coordinación de citas. No puedo diagnosticar condiciones médicas, recetar medicamentos, garantizar resultados quirúrgicos ni confirmar si un procedimiento es adecuado sin una evaluación presencial con un médico licenciado. Un cirujano debe revisar su historial médico en persona."
          : "To protect your safety, Design AI Concierge provides general informational guidance only. I cannot diagnose medical conditions, prescribe medications, recommend surgery as a medical decision, or guarantee surgical outcomes. Appropriateness for any procedure is determined exclusively during an individualized medical evaluation with a licensed physician.",
      language: resolvedLang,
      safetyEscalation: false,
      quickActions: [
        { label: resolvedLang === "es" ? "Solicitar Consulta" : "Request a Consultation", href: "/consultation" },
        { label: resolvedLang === "es" ? "Ver Perfil del Doctor" : "Meet Dr. Fernando J. Lora", href: "/doctor" },
      ],
    };
  }

  // 3. Match Procedure Knowledge Base
  const matchedProc = PROCEDURES.find((p) => {
    const hay = `${p.slug} ${p.title} ${p.clinicalName}`.toLowerCase();
    const needles = [p.slug.replace(/-/g, " "), p.title.toLowerCase()];
    if (p.slug === "brazilian-butt-lift") needles.push("bbl", "gluteo", "butt");
    if (p.slug === "tummy-tuck") needles.push("abdominoplasty", "abdominoplastia", "tummy");
    if (p.slug === "breast-augmentation") needles.push("breast", "senos", "mamoplastia", "implant");
    if (p.slug === "liposuction") needles.push("lipo", "liposucción");
    if (p.slug === "rhinoplasty") needles.push("nose", "nariz", "rinoplastia");
    if (p.slug === "facelift") needles.push("face", "facial", "estiramiento");
    if (p.slug === "body-sculpting") needles.push("sculpt", "contour", "contorno");
    if (p.slug === "mommy-makeover") needles.push("mommy", "postpartum", "post-parto");
    return needles.some((n) => msg.toLowerCase().includes(n)) || hay.includes(msg.toLowerCase());
  });

  if (matchedProc) {
    const recoveryPreview = matchedProc.recoveryTimeline
      .slice(0, 2)
      .map((r) => `• ${r.phase} (${r.timeframe}): ${r.details}`)
      .join("\n");

    const reply =
      resolvedLang === "es"
        ? `Información general sobre ${matchedProc.title} (${matchedProc.clinicalName}):\n\n${matchedProc.overview}\n\nNota importante: Cada paciente tiene una anatomía y recuperación única; un cirujano debe evaluar su caso personalmente. ¿Desea revisar la página completa de ${matchedProc.title} o solicitar una consulta en nuestra clínica de Miami?`
        : `General overview of ${matchedProc.title} (${matchedProc.clinicalName}):\n\n${matchedProc.overview}\n\nGeneral Recovery Context (${matchedProc.recoverySourceNote}):\n${recoveryPreview}\n\nPlease note: Individual anatomy, candidacy, and recovery timelines vary. A licensed surgeon must evaluate your health history in person before any surgical decision.`;

    return {
      reply,
      language: resolvedLang,
      suggestedProcedureSlug: matchedProc.slug,
      safetyEscalation: false,
      quickActions: [
        {
          label: resolvedLang === "es" ? `Explorar ${matchedProc.title}` : `Explore ${matchedProc.title}`,
          href: `/procedures/${matchedProc.slug}`,
        },
        {
          label: resolvedLang === "es" ? "Solicitar Consulta" : "Request Consultation",
          href: `/consultation?procedure=${matchedProc.slug}`,
        },
      ],
    };
  }

  // 4. Doctor & Credentials Inquiry
  if (/\b(doctor|dr\.|lora|credential|board|license|licencia|certific)\b/i.test(msg)) {
    return {
      reply:
        resolvedLang === "es"
          ? `${DOCTOR_PROFILE.displayName} (Nombre legal en DOH de Florida: ${DOCTOR_PROFILE.dohLegalName}) posee licencia médica activa en Florida #${DOCTOR_PROFILE.licenseNumber} (Estado: ${DOCTOR_PROFILE.licenseStatus}, vigente hasta ${DOCTOR_PROFILE.licenseExpiration}). Está certificado por el American Board of Surgery (ABS) en Cirugía General y posee privilegios hospitalarios en Palm Springs General Hospital.`
          : `${DOCTOR_PROFILE.displayName} (Florida DOH record: ${DOCTOR_PROFILE.dohLegalName}) holds an active Florida Medical Doctor license (#${DOCTOR_PROFILE.licenseNumber}, Status: ${DOCTOR_PROFILE.licenseStatus}, valid through ${DOCTOR_PROFILE.licenseExpiration}). He is board-certified by the ${DOCTOR_PROFILE.boardCertification.verifiedBoard} in ${DOCTOR_PROFILE.boardCertification.specialty}, with training verified via the Florida Department of Health MQA.`,
      language: resolvedLang,
      safetyEscalation: false,
      quickActions: [
        { label: resolvedLang === "es" ? "Ver Credenciales Verificadas" : "View Verified Profile", href: "/doctor" },
        { label: resolvedLang === "es" ? "Solicitar Consulta" : "Book Consultation", href: "/consultation" },
      ],
    };
  }

  // 5. Location, Hours, Pricing, Consultation Prep
  if (/\b(where|address|location|miami|phone|call|hour|open|ubicación|dirección|teléfono|horario)\b/i.test(msg)) {
    return {
      reply:
        resolvedLang === "es"
          ? `Design Plastic Surgery está ubicado en ${CLINIC_INFO.address.formatted}.\nTeléfonos: (305) 593-0056 / (305) 591-8989\nCorreo: ${CLINIC_INFO.email}\nHorario: Sujeto a confirmación directa con la clínica — llame al (305) 593-0056 para confirmar disponibilidad.`
          : `Design Plastic Surgery is located at ${CLINIC_INFO.address.formatted}.\nPhone: (305) 593-0056 / (305) 591-8989\nEmail: ${CLINIC_INFO.email}\nHours: ${CLINIC_INFO.hoursStatus}`,
      language: resolvedLang,
      safetyEscalation: false,
      quickActions: [
        { label: resolvedLang === "es" ? "Contacto y Mapa" : "Contact & Directions", href: "/contact" },
        { label: resolvedLang === "es" ? "Solicitar Consulta" : "Request Consultation", href: "/consultation" },
      ],
    };
  }

  if (/\b(prepare|preparation|expect|consult|bring|question|preparar|esperar)\b/i.test(msg)) {
    return {
      reply:
        resolvedLang === "es"
          ? "Para prepararse para su consulta:\n1. Traiga una lista de medicamentos, suplementos y cirugías previas.\n2. Anote sus objetivos estéticos y preguntas sobre recuperación.\n3. Esté listo para conversar sobre su historial médico completo.\nNota: El envío de formularios aquí solicita una cita; no transmite historial clínico protegido."
          : "To prepare for a surgical consultation:\n1. Bring a complete list of current medications, supplements, allergies, and prior surgeries.\n2. Note your realistic aesthetic goals and daily recovery support availability.\n3. Ask about surgeon credentials, anesthesia planning, facility safety, and expected follow-up visits.\nWould you like to submit a consultation request?",
      language: resolvedLang,
      safetyEscalation: false,
      quickActions: [
        { label: resolvedLang === "es" ? "Ver Camino del Paciente" : "View Patient Journey", href: "/patient-journey" },
        { label: resolvedLang === "es" ? "Iniciar Solicitud" : "Start Booking Flow", href: "/consultation" },
      ],
    };
  }

  // 6. Default Concierge Welcome / Guidance
  return {
    reply:
      resolvedLang === "es"
        ? "Bienvenido a Design AI Concierge. Puedo brindarle información general sobre procedimientos (BBL, Tummy Tuck, Mommy Makeover, Aumento Mamario, Liposucción, Facelift, Rinoplastia, Body Sculpting), preparación para su consulta y credenciales verificadas del Dr. Fernando J. Lora. Nota: No soy un profesional médico."
        : "Welcome to Design AI Concierge. I can help you explore verified clinic procedures (BBL, Tummy Tuck, Mommy Makeover, Breast Augmentation, Liposuction, Facelift, Rhinoplasty, Body Sculpting), learn how to prepare for a consultation, or review Dr. Fernando J. Lora's Florida DOH-verified credentials. Notice: I provide general information only and am not a medical professional.",
    language: resolvedLang,
    safetyEscalation: false,
    quickActions: [
      { label: resolvedLang === "es" ? "Explorar Procedimientos" : "Explore Procedures", href: "/procedures" },
      { label: resolvedLang === "es" ? "Solicitar Consulta" : "Request a Consultation", href: "/consultation" },
    ],
  };
}
