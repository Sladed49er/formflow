import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export interface Acord25Data {
  // Producer
  producerName: string;
  producerAddress: string;
  producerCity: string;
  producerState: string;
  producerZip: string;
  producerPhone: string;
  producerFax: string;
  producerEmail: string;
  contactName: string;
  // Insured
  insuredName: string;
  insuredAddress: string;
  insuredCity: string;
  insuredState: string;
  insuredZip: string;
  // Date
  date: string;
  certificateNumber: string;
  revisionNumber: string;
  // General Liability
  glEnabled: boolean;
  glCommercial: boolean;
  glClaimsMade: boolean;
  glOccurrence: boolean;
  glCarrier: string;
  glNaic: string;
  glPolicyNumber: string;
  glEffDate: string;
  glExpDate: string;
  glEachOccurrence: string;
  glDamageRented: string;
  glMedExp: string;
  glPersonalAdv: string;
  glGeneralAgg: string;
  glProductsComp: string;
  glAdditionalInsured: boolean;
  glSubrWvd: boolean;
  // Auto Liability
  autoEnabled: boolean;
  autoAnyAuto: boolean;
  autoAllOwned: boolean;
  autoScheduled: boolean;
  autoHiredAutos: boolean;
  autoNonOwned: boolean;
  autoCarrier: string;
  autoNaic: string;
  autoPolicyNumber: string;
  autoEffDate: string;
  autoExpDate: string;
  autoCombinedSingle: string;
  autoBodilyPerPerson: string;
  autoBodilyPerAccident: string;
  autoPropertyDamage: string;
  autoAdditionalInsured: boolean;
  autoSubrWvd: boolean;
  // Umbrella
  umbrellaEnabled: boolean;
  umbrellaExcess: boolean;
  umbrellaOccurrence: boolean;
  umbrellaClaims: boolean;
  umbrellaDeductible: boolean;
  umbrellaRetention: boolean;
  umbrellaCarrier: string;
  umbrellaNaic: string;
  umbrellaPolicyNumber: string;
  umbrellaEffDate: string;
  umbrellaExpDate: string;
  umbrellaEachOccurrence: string;
  umbrellaAggregate: string;
  umbrellaAdditionalInsured: boolean;
  umbrellaSubrWvd: boolean;
  // Workers Comp
  wcEnabled: boolean;
  wcStatutory: boolean;
  wcCarrier: string;
  wcNaic: string;
  wcPolicyNumber: string;
  wcEffDate: string;
  wcExpDate: string;
  wcElEachAccident: string;
  wcElDiseaseEa: string;
  wcElDiseasePolicy: string;
  wcSubrWvd: boolean;
  // Professional Liability
  profEnabled: boolean;
  profCarrier: string;
  profNaic: string;
  profPolicyNumber: string;
  profEffDate: string;
  profExpDate: string;
  profLimit1: string;
  profLimit2: string;
  profAdditionalInsured: boolean;
  profSubrWvd: boolean;
  profDescription: string;
  // Description
  description: string;
  // Certificate Holder
  holderName: string;
  holderAddress: string;
  holderCity: string;
  holderState: string;
  holderZip: string;
}

export function getAcord25DefaultData(): Acord25Data {
  return {
    producerName: "",
    producerAddress: "",
    producerCity: "",
    producerState: "",
    producerZip: "",
    producerPhone: "",
    producerFax: "",
    producerEmail: "",
    contactName: "",
    insuredName: "",
    insuredAddress: "",
    insuredCity: "",
    insuredState: "",
    insuredZip: "",
    date: new Date().toLocaleDateString("en-US"),
    certificateNumber: "",
    revisionNumber: "",
    glEnabled: false,
    glCommercial: true,
    glClaimsMade: false,
    glOccurrence: true,
    glCarrier: "",
    glNaic: "",
    glPolicyNumber: "",
    glEffDate: "",
    glExpDate: "",
    glEachOccurrence: "",
    glDamageRented: "",
    glMedExp: "",
    glPersonalAdv: "",
    glGeneralAgg: "",
    glProductsComp: "",
    glAdditionalInsured: false,
    glSubrWvd: false,
    autoEnabled: false,
    autoAnyAuto: true,
    autoAllOwned: false,
    autoScheduled: false,
    autoHiredAutos: false,
    autoNonOwned: false,
    autoCarrier: "",
    autoNaic: "",
    autoPolicyNumber: "",
    autoEffDate: "",
    autoExpDate: "",
    autoCombinedSingle: "",
    autoBodilyPerPerson: "",
    autoBodilyPerAccident: "",
    autoPropertyDamage: "",
    autoAdditionalInsured: false,
    autoSubrWvd: false,
    umbrellaEnabled: false,
    umbrellaExcess: false,
    umbrellaOccurrence: true,
    umbrellaClaims: false,
    umbrellaDeductible: false,
    umbrellaRetention: false,
    umbrellaCarrier: "",
    umbrellaNaic: "",
    umbrellaPolicyNumber: "",
    umbrellaEffDate: "",
    umbrellaExpDate: "",
    umbrellaEachOccurrence: "",
    umbrellaAggregate: "",
    umbrellaAdditionalInsured: false,
    umbrellaSubrWvd: false,
    wcEnabled: false,
    wcStatutory: true,
    wcCarrier: "",
    wcNaic: "",
    wcPolicyNumber: "",
    wcEffDate: "",
    wcExpDate: "",
    wcElEachAccident: "",
    wcElDiseaseEa: "",
    wcElDiseasePolicy: "",
    wcSubrWvd: false,
    profEnabled: false,
    profCarrier: "",
    profNaic: "",
    profPolicyNumber: "",
    profEffDate: "",
    profExpDate: "",
    profLimit1: "",
    profLimit2: "",
    profAdditionalInsured: false,
    profSubrWvd: false,
    profDescription: "",
    description: "",
    holderName: "",
    holderAddress: "",
    holderCity: "",
    holderState: "",
    holderZip: "",
  };
}

export async function generateAcord25Pdf(data: Acord25Data): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]); // Letter size
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontSize = 7;
  const smallFont = 6;
  const blue = rgb(0.13, 0.26, 0.56);
  const black = rgb(0, 0, 0);
  const gray = rgb(0.5, 0.5, 0.5);
  const lightGray = rgb(0.88, 0.88, 0.88);
  const veryLightGray = rgb(0.95, 0.95, 0.97);

  // Helpers
  const drawBox = (x: number, y: number, w: number, h: number) => {
    page.drawRectangle({ x, y, width: w, height: h, borderColor: lightGray, borderWidth: 0.5 });
  };
  const drawFilledBox = (x: number, y: number, w: number, h: number) => {
    page.drawRectangle({ x, y, width: w, height: h, color: veryLightGray, borderColor: lightGray, borderWidth: 0.5 });
  };
  const drawText = (text: string, x: number, y: number, options?: { size?: number; font?: typeof font; color?: typeof black }) => {
    page.drawText(text || "", {
      x,
      y,
      size: options?.size ?? fontSize,
      font: options?.font ?? font,
      color: options?.color ?? black,
    });
  };
  const drawLabel = (text: string, x: number, y: number) => {
    drawText(text, x, y, { size: 5.5, font: boldFont, color: blue });
  };
  const drawCheckbox = (x: number, y: number, checked: boolean) => {
    page.drawRectangle({ x, y, width: 8, height: 8, borderColor: black, borderWidth: 0.5 });
    if (checked) {
      drawText("X", x + 1.5, y + 1.5, { size: 6, font: boldFont });
    }
  };

  // ---- HEADER ----
  drawFilledBox(0, 758, 612, 34);
  drawText("ACORD", 20, 773, { size: 14, font: boldFont, color: blue });
  page.drawLine({ start: { x: 65, y: 758 }, end: { x: 65, y: 792 }, thickness: 0.5, color: lightGray });
  drawText("CERTIFICATE OF LIABILITY INSURANCE", 75, 778, { size: 10, font: boldFont });
  drawLabel(`DATE (MM/DD/YYYY)`, 430, 785);
  drawText(data.date, 430, 775, { size: 8 });

  // Disclaimer
  drawText(
    "THIS CERTIFICATE IS ISSUED AS A MATTER OF INFORMATION ONLY AND CONFERS NO RIGHTS UPON THE CERTIFICATE HOLDER. THIS",
    20, 750, { size: 5, color: gray }
  );
  drawText(
    "CERTIFICATE DOES NOT AFFIRMATIVELY OR NEGATIVELY AMEND, EXTEND OR ALTER THE COVERAGE AFFORDED BY THE POLICIES BELOW.",
    20, 744, { size: 5, color: gray }
  );

  // ---- PRODUCER / CONTACT / INSURED ROW ----
  let y = 730;
  drawBox(15, y - 80, 290, 80);
  drawLabel("PRODUCER", 20, y - 5);
  drawText(data.producerName, 20, y - 16, { size: 8, font: boldFont });
  drawText(data.producerAddress, 20, y - 26);
  drawText(`${data.producerCity}, ${data.producerState} ${data.producerZip}`, 20, y - 36);

  // Contact info (right side, top)
  drawBox(305, y - 40, 290, 40);
  drawLabel("CONTACT NAME", 310, y - 5);
  drawText(data.contactName, 310, y - 16);
  drawLabel("PHONE", 310, y - 25);
  drawText(data.producerPhone, 360, y - 25);
  drawLabel("FAX", 460, y - 25);
  drawText(data.producerFax, 480, y - 25);
  drawLabel("E-MAIL", 310, y - 35);
  drawText(data.producerEmail, 345, y - 35);

  // Insured (right side, bottom)
  drawBox(305, y - 80, 290, 40);
  drawLabel("INSURED", 310, y - 45);
  drawText(data.insuredName, 310, y - 56, { size: 8, font: boldFont });
  drawText(`${data.insuredAddress}`, 310, y - 66);
  drawText(`${data.insuredCity}, ${data.insuredState} ${data.insuredZip}`, 310, y - 76);

  // ---- INSURERS ----
  y = 640;
  drawFilledBox(15, y, 580, 12);
  drawLabel("INSURERS AFFORDING COVERAGE", 20, y + 3);
  drawLabel("NAIC #", 555, y + 3);

  const insurers = [
    { label: "INSURER A:", name: data.glCarrier, naic: data.glNaic },
    { label: "INSURER B:", name: data.autoCarrier, naic: data.autoNaic },
    { label: "INSURER C:", name: data.umbrellaCarrier, naic: data.umbrellaNaic },
    { label: "INSURER D:", name: data.wcCarrier, naic: data.wcNaic },
    { label: "INSURER E:", name: data.profCarrier, naic: data.profNaic },
  ];

  for (let i = 0; i < insurers.length; i++) {
    const iy = y - 12 - i * 11;
    drawBox(15, iy, 580, 11);
    drawLabel(insurers[i].label, 20, iy + 2);
    drawText(insurers[i].name, 70, iy + 2);
    drawText(insurers[i].naic, 555, iy + 2);
  }

  // ---- COVERAGES ----
  y = 570;
  drawFilledBox(15, y, 580, 14);
  drawText("COVERAGES", 20, y + 4, { size: 7, font: boldFont, color: blue });
  drawLabel("CERTIFICATE NUMBER:", 250, y + 4);
  drawText(data.certificateNumber, 340, y + 4);
  drawLabel("REVISION NUMBER:", 430, y + 4);
  drawText(data.revisionNumber, 510, y + 4);

  // Coverage table header
  y -= 2;
  const tableTop = y;
  drawFilledBox(15, y - 14, 580, 14);
  const colHeaders = [
    { text: "INSR\nLTR", x: 17 },
    { text: "TYPE OF INSURANCE", x: 45 },
    { text: "ADDL\nINSD", x: 215 },
    { text: "SUBR\nWVD", x: 240 },
    { text: "POLICY NUMBER", x: 270 },
    { text: "POLICY EFF\n(MM/DD/YYYY)", x: 370 },
    { text: "POLICY EXP\n(MM/DD/YYYY)", x: 430 },
    { text: "LIMITS", x: 500 },
  ];
  for (const h of colHeaders) {
    drawLabel(h.text.split("\n")[0], h.x, y - 5);
    if (h.text.includes("\n")) {
      drawLabel(h.text.split("\n")[1], h.x, y - 11);
    }
  }

  // GL Row
  y = tableTop - 16;
  const rowHeight = 52;
  drawBox(15, y - rowHeight, 580, rowHeight);

  if (data.glEnabled) {
    drawText("A", 22, y - 10);
    drawLabel("COMMERCIAL GENERAL LIABILITY", 45, y - 5);
    drawCheckbox(47, y - 18, data.glClaimsMade);
    drawLabel("CLAIMS-MADE", 58, y - 16);
    drawCheckbox(110, y - 18, data.glOccurrence);
    drawLabel("OCCUR", 121, y - 16);
    drawCheckbox(215, y - 10, data.glAdditionalInsured);
    drawCheckbox(240, y - 10, data.glSubrWvd);
    drawText(data.glPolicyNumber, 270, y - 10);
    drawText(data.glEffDate, 370, y - 10);
    drawText(data.glExpDate, 430, y - 10);
    // Limits
    drawLabel("EACH OCCURRENCE", 490, y - 5);
    drawText(`$ ${data.glEachOccurrence}`, 490, y - 13);
    drawLabel("DAMAGE TO RENTED", 490, y - 20);
    drawText(`$ ${data.glDamageRented}`, 490, y - 28);
    drawLabel("MED EXP (Any one person)", 490, y - 35);
    drawText(`$ ${data.glMedExp}`, 490, y - 43);
  }

  // Auto Row
  y -= rowHeight;
  drawBox(15, y - rowHeight, 580, rowHeight);

  if (data.autoEnabled) {
    drawText("B", 22, y - 10);
    drawLabel("AUTOMOBILE LIABILITY", 45, y - 5);
    drawCheckbox(47, y - 18, data.autoAnyAuto);
    drawLabel("ANY AUTO", 58, y - 16);
    drawCheckbox(47, y - 28, data.autoAllOwned);
    drawLabel("ALL OWNED AUTOS", 58, y - 26);
    drawCheckbox(47, y - 38, data.autoHiredAutos);
    drawLabel("HIRED AUTOS", 58, y - 36);
    drawCheckbox(135, y - 28, data.autoScheduled);
    drawLabel("SCHEDULED", 146, y - 26);
    drawCheckbox(135, y - 38, data.autoNonOwned);
    drawLabel("NON-OWNED", 146, y - 36);
    drawCheckbox(215, y - 10, data.autoAdditionalInsured);
    drawCheckbox(240, y - 10, data.autoSubrWvd);
    drawText(data.autoPolicyNumber, 270, y - 10);
    drawText(data.autoEffDate, 370, y - 10);
    drawText(data.autoExpDate, 430, y - 10);
    drawLabel("COMBINED SINGLE LIMIT", 490, y - 5);
    drawText(`$ ${data.autoCombinedSingle}`, 490, y - 13);
    drawLabel("BODILY INJURY (Per person)", 490, y - 20);
    drawText(`$ ${data.autoBodilyPerPerson}`, 490, y - 28);
    drawLabel("BODILY INJURY (Per accident)", 490, y - 35);
    drawText(`$ ${data.autoBodilyPerAccident}`, 490, y - 43);
  }

  // Umbrella Row
  y -= rowHeight;
  const umbrellaRowHeight = 36;
  drawBox(15, y - umbrellaRowHeight, 580, umbrellaRowHeight);

  if (data.umbrellaEnabled) {
    drawText("C", 22, y - 10);
    drawLabel("UMBRELLA LIAB", 45, y - 5);
    drawCheckbox(47, y - 18, data.umbrellaOccurrence);
    drawLabel("OCCUR", 58, y - 16);
    drawCheckbox(100, y - 18, data.umbrellaExcess);
    drawLabel("EXCESS", 111, y - 16);
    drawCheckbox(215, y - 10, data.umbrellaAdditionalInsured);
    drawCheckbox(240, y - 10, data.umbrellaSubrWvd);
    drawText(data.umbrellaPolicyNumber, 270, y - 10);
    drawText(data.umbrellaEffDate, 370, y - 10);
    drawText(data.umbrellaExpDate, 430, y - 10);
    drawLabel("EACH OCCURRENCE", 490, y - 5);
    drawText(`$ ${data.umbrellaEachOccurrence}`, 490, y - 13);
    drawLabel("AGGREGATE", 490, y - 20);
    drawText(`$ ${data.umbrellaAggregate}`, 490, y - 28);
  }

  // Workers Comp Row
  y -= umbrellaRowHeight;
  const wcRowHeight = 40;
  drawBox(15, y - wcRowHeight, 580, wcRowHeight);

  if (data.wcEnabled) {
    drawText("D", 22, y - 10);
    drawLabel("WORKERS COMPENSATION", 45, y - 5);
    drawLabel("AND EMPLOYERS' LIABILITY", 45, y - 13);
    drawCheckbox(240, y - 10, data.wcSubrWvd);
    drawText(data.wcPolicyNumber, 270, y - 10);
    drawText(data.wcEffDate, 370, y - 10);
    drawText(data.wcExpDate, 430, y - 10);
    if (data.wcStatutory) {
      drawLabel("WC STATU-", 490, y - 5);
      drawLabel("TORY LIMITS", 490, y - 12);
      drawCheckbox(545, y - 10, true);
    }
    drawLabel("E.L. EACH ACCIDENT", 490, y - 20);
    drawText(`$ ${data.wcElEachAccident}`, 490, y - 28);
    drawLabel("E.L. DISEASE - POLICY LIMIT", 490, y - 35);
    drawText(`$ ${data.wcElDiseasePolicy}`, 545, y - 35);
  }

  // Professional Row
  y -= wcRowHeight;
  const profRowHeight = 28;
  drawBox(15, y - profRowHeight, 580, profRowHeight);

  if (data.profEnabled) {
    drawText("E", 22, y - 10);
    drawLabel(data.profDescription || "PROFESSIONAL LIABILITY", 45, y - 5);
    drawCheckbox(215, y - 10, data.profAdditionalInsured);
    drawCheckbox(240, y - 10, data.profSubrWvd);
    drawText(data.profPolicyNumber, 270, y - 10);
    drawText(data.profEffDate, 370, y - 10);
    drawText(data.profExpDate, 430, y - 10);
    drawText(`$ ${data.profLimit1}`, 490, y - 10);
    drawText(`$ ${data.profLimit2}`, 490, y - 20);
  }

  // ---- DESCRIPTION OF OPERATIONS ----
  y -= profRowHeight + 4;
  drawFilledBox(15, y - 2, 580, 14);
  drawLabel("DESCRIPTION OF OPERATIONS / LOCATIONS / VEHICLES (ACORD 101, Additional Remarks Schedule, may be attached if more space is required)", 20, y + 2);
  y -= 16;
  drawBox(15, y - 50, 580, 50);
  const descLines = (data.description || "").match(/.{1,100}/g) || [];
  for (let i = 0; i < Math.min(descLines.length, 5); i++) {
    drawText(descLines[i], 20, y - 10 - i * 9);
  }

  // ---- CERTIFICATE HOLDER ----
  y -= 56;
  drawFilledBox(15, y - 2, 290, 14);
  drawLabel("CERTIFICATE HOLDER", 20, y + 2);
  y -= 16;
  drawBox(15, y - 50, 290, 50);
  drawText(data.holderName, 20, y - 10, { size: 8, font: boldFont });
  drawText(data.holderAddress, 20, y - 20);
  drawText(`${data.holderCity}, ${data.holderState} ${data.holderZip}`, 20, y - 30);

  // Cancellation section
  drawFilledBox(305, y + 12, 290, 14);
  drawLabel("CANCELLATION", 310, y + 16);
  drawBox(305, y - 50, 290, 62);
  drawText("SHOULD ANY OF THE ABOVE DESCRIBED POLICIES BE CANCELLED BEFORE", 310, y + 2, { size: 5.5 });
  drawText("THE EXPIRATION DATE THEREOF, NOTICE WILL BE DELIVERED IN", 310, y - 5, { size: 5.5 });
  drawText("ACCORDANCE WITH THE POLICY PROVISIONS.", 310, y - 12, { size: 5.5 });
  drawLabel("AUTHORIZED REPRESENTATIVE", 310, y - 30);

  // Footer
  page.drawLine({ start: { x: 15, y: 30 }, end: { x: 595, y: 30 }, thickness: 0.5, color: lightGray });
  drawText("ACORD 25 (2016/03)", 20, 20, { size: smallFont, color: gray });
  drawText("The ACORD name and logo are registered marks of ACORD", 200, 20, { size: smallFont, color: gray });
  drawText("Generated by FormFlow", 500, 20, { size: smallFont, color: gray });

  return doc.save();
}
