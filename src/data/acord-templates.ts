export interface AcordFieldDef {
  id: string;
  label: string;
  section: string;
  type: "text" | "date" | "number" | "checkbox" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  order: number;
}

export interface AcordTemplateDef {
  formNumber: string;
  name: string;
  description: string;
  fields: AcordFieldDef[];
}

// ============================================================
// ACORD 25 - Certificate of Liability Insurance (Full)
// ============================================================

const acord25Fields: AcordFieldDef[] = [
  // Producer
  { id: "producerName", label: "Producer Name", section: "Producer", type: "text", required: true, order: 1 },
  { id: "producerAddress", label: "Producer Address", section: "Producer", type: "text", order: 2 },
  { id: "producerCity", label: "City", section: "Producer", type: "text", order: 3 },
  { id: "producerState", label: "State", section: "Producer", type: "text", order: 4 },
  { id: "producerZip", label: "ZIP", section: "Producer", type: "text", order: 5 },
  { id: "producerPhone", label: "Phone", section: "Producer", type: "text", order: 6 },
  { id: "producerFax", label: "Fax", section: "Producer", type: "text", order: 7 },
  { id: "producerEmail", label: "Email", section: "Producer", type: "text", order: 8 },
  { id: "contactName", label: "Contact Name", section: "Producer", type: "text", order: 9 },
  // Insured
  { id: "insuredName", label: "Insured Name", section: "Insured", type: "text", required: true, order: 10 },
  { id: "insuredAddress", label: "Address", section: "Insured", type: "text", order: 11 },
  { id: "insuredCity", label: "City", section: "Insured", type: "text", order: 12 },
  { id: "insuredState", label: "State", section: "Insured", type: "text", order: 13 },
  { id: "insuredZip", label: "ZIP", section: "Insured", type: "text", order: 14 },
  // General Info
  { id: "date", label: "Date", section: "General", type: "date", order: 15 },
  { id: "certificateNumber", label: "Certificate Number", section: "General", type: "text", order: 16 },
  { id: "revisionNumber", label: "Revision Number", section: "General", type: "text", order: 17 },
  // GL
  { id: "glEnabled", label: "General Liability", section: "General Liability", type: "checkbox", order: 18 },
  { id: "glOccurrence", label: "Occurrence", section: "General Liability", type: "checkbox", order: 19 },
  { id: "glClaimsMade", label: "Claims-Made", section: "General Liability", type: "checkbox", order: 20 },
  { id: "glCarrier", label: "Carrier", section: "General Liability", type: "text", order: 21 },
  { id: "glNaic", label: "NAIC #", section: "General Liability", type: "text", order: 22 },
  { id: "glPolicyNumber", label: "Policy Number", section: "General Liability", type: "text", order: 23 },
  { id: "glEffDate", label: "Effective Date", section: "General Liability", type: "date", order: 24 },
  { id: "glExpDate", label: "Expiration Date", section: "General Liability", type: "date", order: 25 },
  { id: "glEachOccurrence", label: "Each Occurrence Limit", section: "General Liability", type: "text", order: 26 },
  { id: "glDamageRented", label: "Damage to Rented Premises", section: "General Liability", type: "text", order: 27 },
  { id: "glMedExp", label: "Med Exp (Any One Person)", section: "General Liability", type: "text", order: 28 },
  { id: "glPersonalAdv", label: "Personal & Adv Injury", section: "General Liability", type: "text", order: 29 },
  { id: "glGeneralAgg", label: "General Aggregate", section: "General Liability", type: "text", order: 30 },
  { id: "glProductsComp", label: "Products-Comp/Op Agg", section: "General Liability", type: "text", order: 31 },
  { id: "glAdditionalInsured", label: "Additional Insured", section: "General Liability", type: "checkbox", order: 32 },
  { id: "glSubrWvd", label: "Subrogation Waived", section: "General Liability", type: "checkbox", order: 33 },
  // Auto
  { id: "autoEnabled", label: "Automobile Liability", section: "Automobile Liability", type: "checkbox", order: 34 },
  { id: "autoAnyAuto", label: "Any Auto", section: "Automobile Liability", type: "checkbox", order: 35 },
  { id: "autoAllOwned", label: "All Owned Autos", section: "Automobile Liability", type: "checkbox", order: 36 },
  { id: "autoScheduled", label: "Scheduled Autos", section: "Automobile Liability", type: "checkbox", order: 37 },
  { id: "autoHiredAutos", label: "Hired Autos", section: "Automobile Liability", type: "checkbox", order: 38 },
  { id: "autoNonOwned", label: "Non-Owned Autos", section: "Automobile Liability", type: "checkbox", order: 39 },
  { id: "autoCarrier", label: "Carrier", section: "Automobile Liability", type: "text", order: 40 },
  { id: "autoNaic", label: "NAIC #", section: "Automobile Liability", type: "text", order: 41 },
  { id: "autoPolicyNumber", label: "Policy Number", section: "Automobile Liability", type: "text", order: 42 },
  { id: "autoEffDate", label: "Effective Date", section: "Automobile Liability", type: "date", order: 43 },
  { id: "autoExpDate", label: "Expiration Date", section: "Automobile Liability", type: "date", order: 44 },
  { id: "autoCombinedSingle", label: "Combined Single Limit", section: "Automobile Liability", type: "text", order: 45 },
  { id: "autoBodilyPerPerson", label: "Bodily Injury (Per Person)", section: "Automobile Liability", type: "text", order: 46 },
  { id: "autoBodilyPerAccident", label: "Bodily Injury (Per Accident)", section: "Automobile Liability", type: "text", order: 47 },
  { id: "autoPropertyDamage", label: "Property Damage", section: "Automobile Liability", type: "text", order: 48 },
  { id: "autoAdditionalInsured", label: "Additional Insured", section: "Automobile Liability", type: "checkbox", order: 49 },
  { id: "autoSubrWvd", label: "Subrogation Waived", section: "Automobile Liability", type: "checkbox", order: 50 },
  // Umbrella
  { id: "umbrellaEnabled", label: "Umbrella Liability", section: "Umbrella Liability", type: "checkbox", order: 51 },
  { id: "umbrellaOccurrence", label: "Occurrence", section: "Umbrella Liability", type: "checkbox", order: 52 },
  { id: "umbrellaExcess", label: "Excess", section: "Umbrella Liability", type: "checkbox", order: 53 },
  { id: "umbrellaCarrier", label: "Carrier", section: "Umbrella Liability", type: "text", order: 54 },
  { id: "umbrellaNaic", label: "NAIC #", section: "Umbrella Liability", type: "text", order: 55 },
  { id: "umbrellaPolicyNumber", label: "Policy Number", section: "Umbrella Liability", type: "text", order: 56 },
  { id: "umbrellaEffDate", label: "Effective Date", section: "Umbrella Liability", type: "date", order: 57 },
  { id: "umbrellaExpDate", label: "Expiration Date", section: "Umbrella Liability", type: "date", order: 58 },
  { id: "umbrellaEachOccurrence", label: "Each Occurrence", section: "Umbrella Liability", type: "text", order: 59 },
  { id: "umbrellaAggregate", label: "Aggregate", section: "Umbrella Liability", type: "text", order: 60 },
  { id: "umbrellaAdditionalInsured", label: "Additional Insured", section: "Umbrella Liability", type: "checkbox", order: 61 },
  { id: "umbrellaSubrWvd", label: "Subrogation Waived", section: "Umbrella Liability", type: "checkbox", order: 62 },
  // WC
  { id: "wcEnabled", label: "Workers Compensation", section: "Workers Compensation", type: "checkbox", order: 63 },
  { id: "wcStatutory", label: "Statutory Limits", section: "Workers Compensation", type: "checkbox", order: 64 },
  { id: "wcCarrier", label: "Carrier", section: "Workers Compensation", type: "text", order: 65 },
  { id: "wcNaic", label: "NAIC #", section: "Workers Compensation", type: "text", order: 66 },
  { id: "wcPolicyNumber", label: "Policy Number", section: "Workers Compensation", type: "text", order: 67 },
  { id: "wcEffDate", label: "Effective Date", section: "Workers Compensation", type: "date", order: 68 },
  { id: "wcExpDate", label: "Expiration Date", section: "Workers Compensation", type: "date", order: 69 },
  { id: "wcElEachAccident", label: "E.L. Each Accident", section: "Workers Compensation", type: "text", order: 70 },
  { id: "wcElDiseaseEa", label: "E.L. Disease - Each Employee", section: "Workers Compensation", type: "text", order: 71 },
  { id: "wcElDiseasePolicy", label: "E.L. Disease - Policy Limit", section: "Workers Compensation", type: "text", order: 72 },
  { id: "wcSubrWvd", label: "Subrogation Waived", section: "Workers Compensation", type: "checkbox", order: 73 },
  // Professional
  { id: "profEnabled", label: "Professional Liability", section: "Professional Liability", type: "checkbox", order: 74 },
  { id: "profDescription", label: "Type of Coverage", section: "Professional Liability", type: "text", order: 75 },
  { id: "profCarrier", label: "Carrier", section: "Professional Liability", type: "text", order: 76 },
  { id: "profNaic", label: "NAIC #", section: "Professional Liability", type: "text", order: 77 },
  { id: "profPolicyNumber", label: "Policy Number", section: "Professional Liability", type: "text", order: 78 },
  { id: "profEffDate", label: "Effective Date", section: "Professional Liability", type: "date", order: 79 },
  { id: "profExpDate", label: "Expiration Date", section: "Professional Liability", type: "date", order: 80 },
  { id: "profLimit1", label: "Limit (Per Claim)", section: "Professional Liability", type: "text", order: 81 },
  { id: "profLimit2", label: "Limit (Aggregate)", section: "Professional Liability", type: "text", order: 82 },
  { id: "profAdditionalInsured", label: "Additional Insured", section: "Professional Liability", type: "checkbox", order: 83 },
  { id: "profSubrWvd", label: "Subrogation Waived", section: "Professional Liability", type: "checkbox", order: 84 },
  // Description
  { id: "description", label: "Description of Operations", section: "Description", type: "textarea", order: 85 },
  // Certificate Holder
  { id: "holderName", label: "Certificate Holder Name", section: "Certificate Holder", type: "text", order: 86 },
  { id: "holderAddress", label: "Address", section: "Certificate Holder", type: "text", order: 87 },
  { id: "holderCity", label: "City", section: "Certificate Holder", type: "text", order: 88 },
  { id: "holderState", label: "State", section: "Certificate Holder", type: "text", order: 89 },
  { id: "holderZip", label: "ZIP", section: "Certificate Holder", type: "text", order: 90 },
];

// ============================================================
// Stubbed ACORD forms with basic fields
// ============================================================

function makeBasicFields(sectionName: string): AcordFieldDef[] {
  return [
    { id: "agencyName", label: "Agency Name", section: "Producer", type: "text", required: true, order: 1 },
    { id: "agencyAddress", label: "Agency Address", section: "Producer", type: "text", order: 2 },
    { id: "agencyPhone", label: "Agency Phone", section: "Producer", type: "text", order: 3 },
    { id: "agencyEmail", label: "Agency Email", section: "Producer", type: "text", order: 4 },
    { id: "applicantName", label: "Applicant Name", section: "Applicant", type: "text", required: true, order: 5 },
    { id: "applicantAddress", label: "Applicant Address", section: "Applicant", type: "text", order: 6 },
    { id: "applicantCity", label: "City", section: "Applicant", type: "text", order: 7 },
    { id: "applicantState", label: "State", section: "Applicant", type: "text", order: 8 },
    { id: "applicantZip", label: "ZIP", section: "Applicant", type: "text", order: 9 },
    { id: "policyNumber", label: "Policy Number", section: sectionName, type: "text", order: 10 },
    { id: "effectiveDate", label: "Effective Date", section: sectionName, type: "date", order: 11 },
    { id: "expirationDate", label: "Expiration Date", section: sectionName, type: "date", order: 12 },
    { id: "carrierName", label: "Insurance Carrier", section: sectionName, type: "text", order: 13 },
    { id: "premium", label: "Premium", section: sectionName, type: "text", order: 14 },
    { id: "date", label: "Date", section: "General", type: "date", order: 15 },
  ];
}

// ============================================================
// All Templates
// ============================================================

export const ACORD_TEMPLATES: AcordTemplateDef[] = [
  {
    formNumber: "25",
    name: "Certificate of Liability Insurance",
    description: "Proof of liability coverage for third parties. The most commonly requested ACORD form.",
    fields: acord25Fields,
  },
  {
    formNumber: "35",
    name: "Cancellation Request / Policy Release",
    description: "Request to cancel or release a policy.",
    fields: [
      ...makeBasicFields("Policy"),
      { id: "cancellationDate", label: "Requested Cancellation Date", section: "Cancellation", type: "date", order: 16 },
      { id: "reason", label: "Reason for Cancellation", section: "Cancellation", type: "select", options: ["Replaced by another policy", "Sold property/vehicle", "No longer needed", "Cost", "Other"], order: 17 },
      { id: "reasonDetail", label: "Additional Details", section: "Cancellation", type: "textarea", order: 18 },
    ],
  },
  {
    formNumber: "36",
    name: "Reinstatement Request",
    description: "Request to reinstate a cancelled policy.",
    fields: [
      ...makeBasicFields("Policy"),
      { id: "cancellationDate", label: "Date of Cancellation", section: "Reinstatement", type: "date", order: 16 },
      { id: "reason", label: "Reason for Reinstatement", section: "Reinstatement", type: "textarea", order: 17 },
      { id: "lapseCoverage", label: "Was there a lapse in coverage?", section: "Reinstatement", type: "checkbox", order: 18 },
    ],
  },
  {
    formNumber: "125",
    name: "Commercial Insurance Application",
    description: "General section for all commercial insurance applications.",
    fields: [
      ...makeBasicFields("Policy"),
      { id: "fein", label: "Federal Tax ID (FEIN)", section: "Business Details", type: "text", order: 16 },
      { id: "businessType", label: "Business Entity Type", section: "Business Details", type: "select", options: ["Individual", "Partnership", "Corporation", "LLC", "Non-Profit", "Joint Venture"], order: 17 },
      { id: "yearEstablished", label: "Year Established", section: "Business Details", type: "text", order: 18 },
      { id: "annualRevenue", label: "Annual Revenue", section: "Business Details", type: "text", order: 19 },
      { id: "numEmployees", label: "Number of Employees", section: "Business Details", type: "text", order: 20 },
      { id: "naicsCode", label: "NAICS Code", section: "Business Details", type: "text", order: 21 },
      { id: "operationsDescription", label: "Description of Operations", section: "Business Details", type: "textarea", order: 22 },
    ],
  },
  {
    formNumber: "126",
    name: "Commercial General Liability Section",
    description: "GL coverage details supplement to ACORD 125.",
    fields: [
      ...makeBasicFields("General Liability"),
      { id: "eachOccurrence", label: "Each Occurrence Limit", section: "Limits", type: "text", order: 16 },
      { id: "generalAggregate", label: "General Aggregate", section: "Limits", type: "text", order: 17 },
      { id: "productsCompOp", label: "Products-Comp/Op Aggregate", section: "Limits", type: "text", order: 18 },
      { id: "personalAdvInjury", label: "Personal & Advertising Injury", section: "Limits", type: "text", order: 19 },
      { id: "damageRented", label: "Damage to Rented Premises", section: "Limits", type: "text", order: 20 },
      { id: "medExpense", label: "Medical Expense", section: "Limits", type: "text", order: 21 },
    ],
  },
  {
    formNumber: "130",
    name: "Workers Compensation Application",
    description: "Workers compensation and employers liability application.",
    fields: [
      ...makeBasicFields("Workers Compensation"),
      { id: "totalPayroll", label: "Total Annual Payroll", section: "Payroll", type: "text", order: 16 },
      { id: "classCode1", label: "Class Code #1", section: "Classifications", type: "text", order: 17 },
      { id: "classCode1Desc", label: "Class #1 Description", section: "Classifications", type: "text", order: 18 },
      { id: "classCode1Payroll", label: "Class #1 Payroll", section: "Classifications", type: "text", order: 19 },
      { id: "experienceMod", label: "Experience Modification Rate", section: "Rating", type: "text", order: 20 },
      { id: "elEachAccident", label: "E.L. Each Accident", section: "Limits", type: "text", order: 21 },
      { id: "elDiseaseEa", label: "E.L. Disease - Each Employee", section: "Limits", type: "text", order: 22 },
      { id: "elDiseasePolicy", label: "E.L. Disease - Policy Limit", section: "Limits", type: "text", order: 23 },
    ],
  },
  {
    formNumber: "140",
    name: "Property Section",
    description: "Commercial property coverage section.",
    fields: [
      ...makeBasicFields("Property"),
      { id: "buildingValue", label: "Building Value", section: "Values", type: "text", order: 16 },
      { id: "contentsValue", label: "Contents Value", section: "Values", type: "text", order: 17 },
      { id: "businessIncomeLimit", label: "Business Income Limit", section: "Values", type: "text", order: 18 },
      { id: "deductible", label: "Deductible", section: "Coverage", type: "text", order: 19 },
      { id: "constructionType", label: "Construction Type", section: "Building", type: "text", order: 20 },
      { id: "yearBuilt", label: "Year Built", section: "Building", type: "text", order: 21 },
      { id: "squareFootage", label: "Square Footage", section: "Building", type: "text", order: 22 },
    ],
  },
  {
    formNumber: "163",
    name: "Umbrella / Excess Liability",
    description: "Umbrella and excess liability supplement.",
    fields: [
      ...makeBasicFields("Umbrella"),
      { id: "eachOccurrence", label: "Each Occurrence Limit", section: "Limits", type: "text", order: 16 },
      { id: "aggregate", label: "Aggregate Limit", section: "Limits", type: "text", order: 17 },
      { id: "retentionDeductible", label: "Retention/Deductible", section: "Limits", type: "text", order: 18 },
      { id: "underlyingGL", label: "Underlying GL Policy Number", section: "Underlying Policies", type: "text", order: 19 },
      { id: "underlyingAuto", label: "Underlying Auto Policy Number", section: "Underlying Policies", type: "text", order: 20 },
      { id: "underlyingWC", label: "Underlying WC Policy Number", section: "Underlying Policies", type: "text", order: 21 },
    ],
  },
];

export function getAcordTemplate(formNumber: string): AcordTemplateDef | undefined {
  return ACORD_TEMPLATES.find((t) => t.formNumber === formNumber);
}
