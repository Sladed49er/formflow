/**
 * Maps intake form field IDs to ACORD form field IDs.
 * Each mapping specifies how data flows from an intake submission to an ACORD form.
 */

export interface FieldMapping {
  acordField: string;
  intakeField: string;
  transform?: "uppercase" | "date_mmddyyyy" | "currency" | "fullAddress" | "phone_format";
}

/**
 * Mapping from Commercial GL intake to ACORD 125 (Commercial Insurance Application)
 */
export const COMMERCIAL_GL_TO_ACORD_125: FieldMapping[] = [
  { acordField: "applicantName", intakeField: "business_name" },
  { acordField: "applicantAddress", intakeField: "business_address" },
  { acordField: "applicantCity", intakeField: "business_city" },
  { acordField: "applicantState", intakeField: "business_state" },
  { acordField: "applicantZip", intakeField: "business_zip" },
  { acordField: "fein", intakeField: "fein" },
  { acordField: "businessType", intakeField: "business_type" },
  { acordField: "yearEstablished", intakeField: "year_established" },
  { acordField: "annualRevenue", intakeField: "annual_revenue", transform: "currency" },
  { acordField: "numEmployees", intakeField: "num_employees" },
  { acordField: "naicsCode", intakeField: "naics_code" },
  { acordField: "operationsDescription", intakeField: "operations_description" },
  { acordField: "effectiveDate", intakeField: "desired_effective_date", transform: "date_mmddyyyy" },
];

/**
 * Mapping from Commercial GL intake to ACORD 126 (GL Section)
 */
export const COMMERCIAL_GL_TO_ACORD_126: FieldMapping[] = [
  { acordField: "applicantName", intakeField: "business_name" },
  { acordField: "applicantAddress", intakeField: "business_address" },
  { acordField: "applicantCity", intakeField: "business_city" },
  { acordField: "applicantState", intakeField: "business_state" },
  { acordField: "applicantZip", intakeField: "business_zip" },
  { acordField: "eachOccurrence", intakeField: "gl_limit" },
  { acordField: "generalAggregate", intakeField: "aggregate_limit" },
  { acordField: "effectiveDate", intakeField: "desired_effective_date", transform: "date_mmddyyyy" },
];

/**
 * Mapping from Commercial GL intake to ACORD 25 (Certificate)
 */
export const COMMERCIAL_GL_TO_ACORD_25: FieldMapping[] = [
  { acordField: "insuredName", intakeField: "business_name" },
  { acordField: "insuredAddress", intakeField: "business_address" },
  { acordField: "insuredCity", intakeField: "business_city" },
  { acordField: "insuredState", intakeField: "business_state" },
  { acordField: "insuredZip", intakeField: "business_zip" },
  { acordField: "glEachOccurrence", intakeField: "gl_limit" },
  { acordField: "glGeneralAgg", intakeField: "aggregate_limit" },
  { acordField: "description", intakeField: "operations_description" },
];

/**
 * Mapping from Workers Comp intake to ACORD 130
 */
export const WORKERS_COMP_TO_ACORD_130: FieldMapping[] = [
  { acordField: "applicantName", intakeField: "business_name" },
  { acordField: "applicantAddress", intakeField: "business_address" },
  { acordField: "applicantCity", intakeField: "business_city" },
  { acordField: "applicantState", intakeField: "business_state" },
  { acordField: "applicantZip", intakeField: "business_zip" },
  { acordField: "fein", intakeField: "fein" },
  { acordField: "totalPayroll", intakeField: "total_annual_payroll", transform: "currency" },
  { acordField: "classCode1", intakeField: "class_code_1" },
  { acordField: "classCode1Payroll", intakeField: "class_1_payroll", transform: "currency" },
  { acordField: "experienceMod", intakeField: "experience_mod" },
  { acordField: "effectiveDate", intakeField: "desired_effective_date", transform: "date_mmddyyyy" },
];

/**
 * Mapping from BOP intake to ACORD 140 (Property)
 */
export const BOP_TO_ACORD_140: FieldMapping[] = [
  { acordField: "applicantName", intakeField: "business_name" },
  { acordField: "applicantAddress", intakeField: "business_address" },
  { acordField: "applicantCity", intakeField: "business_city" },
  { acordField: "applicantState", intakeField: "business_state" },
  { acordField: "applicantZip", intakeField: "business_zip" },
  { acordField: "buildingValue", intakeField: "building_value", transform: "currency" },
  { acordField: "contentsValue", intakeField: "contents_value", transform: "currency" },
  { acordField: "constructionType", intakeField: "construction_type" },
  { acordField: "yearBuilt", intakeField: "building_age" },
  { acordField: "squareFootage", intakeField: "building_square_footage" },
  { acordField: "deductible", intakeField: "property_deductible" },
  { acordField: "effectiveDate", intakeField: "desired_effective_date", transform: "date_mmddyyyy" },
];

/**
 * Master mapping lookup: intake template type + ACORD form number -> mappings
 */
export const FIELD_MAPPING_REGISTRY: Record<string, FieldMapping[]> = {
  "COMMERCIAL_GL:125": COMMERCIAL_GL_TO_ACORD_125,
  "COMMERCIAL_GL:126": COMMERCIAL_GL_TO_ACORD_126,
  "COMMERCIAL_GL:25": COMMERCIAL_GL_TO_ACORD_25,
  "WORKERS_COMP:130": WORKERS_COMP_TO_ACORD_130,
  "BOP:140": BOP_TO_ACORD_140,
  "BOP:125": COMMERCIAL_GL_TO_ACORD_125, // BOP uses similar fields
  "BOP:25": COMMERCIAL_GL_TO_ACORD_25,
};

/**
 * Apply field mappings to transform intake data into ACORD field values.
 */
export function applyFieldMappings(
  intakeData: Record<string, string>,
  mappings: FieldMapping[]
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const mapping of mappings) {
    const rawValue = intakeData[mapping.intakeField];
    if (!rawValue) continue;

    let value = rawValue;

    switch (mapping.transform) {
      case "uppercase":
        value = rawValue.toUpperCase();
        break;
      case "currency":
        value = formatCurrency(rawValue);
        break;
      case "date_mmddyyyy":
        value = formatDateMmddyyyy(rawValue);
        break;
      case "phone_format":
        value = formatPhone(rawValue);
        break;
      default:
        break;
    }

    result[mapping.acordField] = value;
  }

  return result;
}

function formatCurrency(value: string): string {
  const num = parseFloat(value.replace(/[,$]/g, ""));
  if (isNaN(num)) return value;
  return num.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 });
}

function formatDateMmddyyyy(value: string): string {
  const date = new Date(value);
  if (isNaN(date.getTime())) return value;
  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}/${date.getFullYear()}`;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return value;
}
