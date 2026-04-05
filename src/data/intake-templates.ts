export interface FieldCondition {
  field: string;
  value: string;
}

export interface IntakeFieldDef {
  id: string;
  type: "text" | "number" | "email" | "phone" | "date" | "select" | "multiselect" | "checkbox" | "textarea" | "address" | "vehicle" | "yesno";
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  condition?: FieldCondition;
  section: string;
  order: number;
  repeatable?: boolean;
  helpText?: string;
}

export interface SystemTemplate {
  name: string;
  type: string;
  fields: IntakeFieldDef[];
  welcomeMessage: string;
  thankYouMessage: string;
}

// ============================================================
// Personal Auto
// ============================================================

const personalAutoFields: IntakeFieldDef[] = [
  // Contact Info
  { id: "first_name", type: "text", label: "First Name", required: true, placeholder: "John", section: "Contact Information", order: 1 },
  { id: "last_name", type: "text", label: "Last Name", required: true, placeholder: "Smith", section: "Contact Information", order: 2 },
  { id: "date_of_birth", type: "date", label: "Date of Birth", required: true, section: "Contact Information", order: 3 },
  { id: "email", type: "email", label: "Email Address", required: true, placeholder: "john@example.com", section: "Contact Information", order: 4 },
  { id: "phone", type: "phone", label: "Phone Number", required: true, placeholder: "(555) 123-4567", section: "Contact Information", order: 5 },
  { id: "address", type: "text", label: "Street Address", required: true, placeholder: "123 Main St", section: "Contact Information", order: 6 },
  { id: "city", type: "text", label: "City", required: true, section: "Contact Information", order: 7 },
  { id: "state", type: "select", label: "State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Contact Information", order: 8 },
  { id: "zip", type: "text", label: "ZIP Code", required: true, placeholder: "12345", section: "Contact Information", order: 9 },

  // Current Insurance
  { id: "currently_insured", type: "yesno", label: "Do you currently have auto insurance?", required: true, section: "Current Insurance", order: 10 },
  { id: "current_carrier", type: "text", label: "Current Insurance Carrier", required: false, placeholder: "Insurance company name", section: "Current Insurance", order: 11, condition: { field: "currently_insured", value: "yes" } },
  { id: "current_policy_number", type: "text", label: "Current Policy Number", required: false, section: "Current Insurance", order: 12, condition: { field: "currently_insured", value: "yes" } },
  { id: "current_expiration", type: "date", label: "Current Policy Expiration Date", required: false, section: "Current Insurance", order: 13, condition: { field: "currently_insured", value: "yes" } },
  { id: "current_premium", type: "number", label: "Current Annual Premium ($)", required: false, placeholder: "1200", section: "Current Insurance", order: 14, condition: { field: "currently_insured", value: "yes" } },

  // Vehicles
  { id: "vehicle_year", type: "text", label: "Vehicle Year", required: true, placeholder: "2023", section: "Vehicles", order: 15, repeatable: true },
  { id: "vehicle_make", type: "text", label: "Vehicle Make", required: true, placeholder: "Toyota", section: "Vehicles", order: 16, repeatable: true },
  { id: "vehicle_model", type: "text", label: "Vehicle Model", required: true, placeholder: "Camry", section: "Vehicles", order: 17, repeatable: true },
  { id: "vehicle_vin", type: "text", label: "VIN", required: false, placeholder: "1HGCM82633A004352", section: "Vehicles", order: 18, repeatable: true },
  { id: "vehicle_usage", type: "select", label: "Primary Use", required: true, options: ["Commute", "Pleasure", "Business", "Farm"], section: "Vehicles", order: 19, repeatable: true },
  { id: "vehicle_annual_mileage", type: "number", label: "Annual Mileage", required: true, placeholder: "12000", section: "Vehicles", order: 20, repeatable: true },
  { id: "vehicle_ownership", type: "select", label: "Ownership Status", required: true, options: ["Owned", "Financed", "Leased"], section: "Vehicles", order: 21, repeatable: true },

  // Drivers
  { id: "driver_name", type: "text", label: "Driver Full Name", required: true, section: "Drivers", order: 22, repeatable: true },
  { id: "driver_dob", type: "date", label: "Driver Date of Birth", required: true, section: "Drivers", order: 23, repeatable: true },
  { id: "driver_license_number", type: "text", label: "Driver License Number", required: false, section: "Drivers", order: 24, repeatable: true },
  { id: "driver_license_state", type: "select", label: "License State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Drivers", order: 25, repeatable: true },
  { id: "driver_violations", type: "yesno", label: "Any violations in the past 3 years?", required: true, section: "Drivers", order: 26, repeatable: true },
  { id: "driver_violations_detail", type: "textarea", label: "Describe violations", required: false, section: "Drivers", order: 27, repeatable: true, condition: { field: "driver_violations", value: "yes" } },
  { id: "driver_accidents", type: "yesno", label: "Any accidents in the past 5 years?", required: true, section: "Drivers", order: 28, repeatable: true },
  { id: "driver_accidents_detail", type: "textarea", label: "Describe accidents", required: false, section: "Drivers", order: 29, repeatable: true, condition: { field: "driver_accidents", value: "yes" } },

  // Coverage Preferences
  { id: "liability_limit", type: "select", label: "Bodily Injury / Property Damage Limits", required: true, options: ["25/50/25 (State Minimum)", "50/100/50", "100/300/100", "250/500/250", "500/500/500", "Not sure - recommend for me"], section: "Coverage Preferences", order: 30 },
  { id: "comp_deductible", type: "select", label: "Comprehensive Deductible", required: true, options: ["$100", "$250", "$500", "$1,000", "$2,500", "No comprehensive needed"], section: "Coverage Preferences", order: 31 },
  { id: "collision_deductible", type: "select", label: "Collision Deductible", required: true, options: ["$100", "$250", "$500", "$1,000", "$2,500", "No collision needed"], section: "Coverage Preferences", order: 32 },
  { id: "uninsured_motorist", type: "yesno", label: "Want Uninsured/Underinsured Motorist coverage?", required: true, section: "Coverage Preferences", order: 33 },
  { id: "roadside_assistance", type: "yesno", label: "Want Roadside Assistance?", required: false, section: "Coverage Preferences", order: 34 },
  { id: "rental_car", type: "yesno", label: "Want Rental Car Reimbursement?", required: false, section: "Coverage Preferences", order: 35 },

  // Discounts
  { id: "multi_car", type: "yesno", label: "Do you have multiple vehicles to insure?", required: false, section: "Discounts & Additional Info", order: 36 },
  { id: "good_student", type: "yesno", label: "Any drivers qualify for Good Student discount?", required: false, section: "Discounts & Additional Info", order: 37 },
  { id: "defensive_driving", type: "yesno", label: "Has any driver completed a defensive driving course?", required: false, section: "Discounts & Additional Info", order: 38 },
  { id: "anti_theft", type: "yesno", label: "Do your vehicles have anti-theft devices?", required: false, section: "Discounts & Additional Info", order: 39 },
  { id: "additional_notes", type: "textarea", label: "Anything else we should know?", required: false, placeholder: "Any additional information about your coverage needs...", section: "Discounts & Additional Info", order: 40 },
];

// ============================================================
// Homeowners
// ============================================================

const homeownersFields: IntakeFieldDef[] = [
  // Contact Info
  { id: "first_name", type: "text", label: "First Name", required: true, section: "Contact Information", order: 1 },
  { id: "last_name", type: "text", label: "Last Name", required: true, section: "Contact Information", order: 2 },
  { id: "email", type: "email", label: "Email Address", required: true, section: "Contact Information", order: 3 },
  { id: "phone", type: "phone", label: "Phone Number", required: true, section: "Contact Information", order: 4 },
  { id: "date_of_birth", type: "date", label: "Date of Birth", required: false, section: "Contact Information", order: 5 },

  // Property Info
  { id: "property_address", type: "text", label: "Property Address", required: true, section: "Property Details", order: 6 },
  { id: "property_city", type: "text", label: "City", required: true, section: "Property Details", order: 7 },
  { id: "property_state", type: "select", label: "State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Property Details", order: 8 },
  { id: "property_zip", type: "text", label: "ZIP Code", required: true, section: "Property Details", order: 9 },
  { id: "year_built", type: "number", label: "Year Built", required: true, placeholder: "1990", section: "Property Details", order: 10 },
  { id: "square_footage", type: "number", label: "Square Footage", required: true, placeholder: "2000", section: "Property Details", order: 11 },
  { id: "num_stories", type: "select", label: "Number of Stories", required: true, options: ["1", "1.5", "2", "2.5", "3+"], section: "Property Details", order: 12 },
  { id: "construction_type", type: "select", label: "Construction Type", required: true, options: ["Frame", "Masonry", "Masonry Veneer", "Superior (Fire Resistive)", "Other"], section: "Property Details", order: 13 },
  { id: "roof_type", type: "select", label: "Roof Type", required: true, options: ["Asphalt Shingle", "Wood Shingle/Shake", "Tile", "Metal", "Flat/Built-up", "Slate", "Other"], section: "Property Details", order: 14 },
  { id: "roof_age", type: "number", label: "Roof Age (years)", required: true, placeholder: "10", section: "Property Details", order: 15 },
  { id: "heating_type", type: "select", label: "Heating Type", required: true, options: ["Central Gas", "Central Electric", "Heat Pump", "Oil", "Wood/Pellet", "Baseboard", "Other"], section: "Property Details", order: 16 },
  { id: "garage", type: "select", label: "Garage", required: false, options: ["None", "Attached 1-car", "Attached 2-car", "Attached 3-car", "Detached 1-car", "Detached 2-car"], section: "Property Details", order: 17 },
  { id: "swimming_pool", type: "yesno", label: "Do you have a swimming pool?", required: true, section: "Property Details", order: 18 },
  { id: "pool_fenced", type: "yesno", label: "Is the pool fenced?", required: false, section: "Property Details", order: 19, condition: { field: "swimming_pool", value: "yes" } },
  { id: "trampoline", type: "yesno", label: "Do you have a trampoline?", required: false, section: "Property Details", order: 20 },
  { id: "dog_breed", type: "text", label: "Dog breed(s), if any", required: false, section: "Property Details", order: 21, helpText: "Some breeds may affect coverage eligibility" },

  // Current Insurance
  { id: "currently_insured", type: "yesno", label: "Do you currently have homeowners insurance?", required: true, section: "Current Insurance", order: 22 },
  { id: "current_carrier", type: "text", label: "Current Carrier", required: false, section: "Current Insurance", order: 23, condition: { field: "currently_insured", value: "yes" } },
  { id: "current_premium", type: "number", label: "Current Annual Premium ($)", required: false, section: "Current Insurance", order: 24, condition: { field: "currently_insured", value: "yes" } },
  { id: "current_dwelling_coverage", type: "number", label: "Current Dwelling Coverage Amount ($)", required: false, section: "Current Insurance", order: 25, condition: { field: "currently_insured", value: "yes" } },

  // Claims History
  { id: "prior_claims", type: "yesno", label: "Any claims in the past 5 years?", required: true, section: "Claims History", order: 26 },
  { id: "claim_details", type: "textarea", label: "Describe prior claims (type, amount, date)", required: false, section: "Claims History", order: 27, condition: { field: "prior_claims", value: "yes" } },

  // Coverage
  { id: "dwelling_amount", type: "number", label: "Desired Dwelling Coverage ($)", required: false, placeholder: "300000", section: "Coverage Preferences", order: 28, helpText: "Leave blank for a recommendation" },
  { id: "deductible", type: "select", label: "Preferred Deductible", required: true, options: ["$500", "$1,000", "$2,500", "$5,000", "Not sure"], section: "Coverage Preferences", order: 29 },
  { id: "liability_limit", type: "select", label: "Personal Liability Limit", required: true, options: ["$100,000", "$300,000", "$500,000", "$1,000,000", "Not sure"], section: "Coverage Preferences", order: 30 },
  { id: "flood_interest", type: "yesno", label: "Interested in flood insurance?", required: false, section: "Coverage Preferences", order: 31 },
  { id: "earthquake_interest", type: "yesno", label: "Interested in earthquake insurance?", required: false, section: "Coverage Preferences", order: 32 },
  { id: "valuable_items", type: "yesno", label: "Do you have jewelry, art, or collectibles to schedule?", required: false, section: "Coverage Preferences", order: 33 },
  { id: "valuable_items_detail", type: "textarea", label: "Describe valuable items and estimated values", required: false, section: "Coverage Preferences", order: 34, condition: { field: "valuable_items", value: "yes" } },

  // Discounts
  { id: "security_system", type: "yesno", label: "Do you have a security/alarm system?", required: false, section: "Safety & Discounts", order: 35 },
  { id: "smoke_detectors", type: "yesno", label: "Smoke detectors on every level?", required: false, section: "Safety & Discounts", order: 36 },
  { id: "fire_extinguisher", type: "yesno", label: "Fire extinguisher in the home?", required: false, section: "Safety & Discounts", order: 37 },
  { id: "deadbolts", type: "yesno", label: "Deadbolt locks on all exterior doors?", required: false, section: "Safety & Discounts", order: 38 },
  { id: "additional_notes", type: "textarea", label: "Additional information or questions", required: false, section: "Safety & Discounts", order: 39 },
];

// ============================================================
// Commercial General Liability
// ============================================================

const commercialGlFields: IntakeFieldDef[] = [
  // Business Info
  { id: "business_name", type: "text", label: "Business Name", required: true, section: "Business Information", order: 1 },
  { id: "dba", type: "text", label: "DBA (Doing Business As)", required: false, section: "Business Information", order: 2 },
  { id: "contact_name", type: "text", label: "Contact Person", required: true, section: "Business Information", order: 3 },
  { id: "email", type: "email", label: "Email", required: true, section: "Business Information", order: 4 },
  { id: "phone", type: "phone", label: "Phone", required: true, section: "Business Information", order: 5 },
  { id: "business_address", type: "text", label: "Business Address", required: true, section: "Business Information", order: 6 },
  { id: "business_city", type: "text", label: "City", required: true, section: "Business Information", order: 7 },
  { id: "business_state", type: "select", label: "State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Business Information", order: 8 },
  { id: "business_zip", type: "text", label: "ZIP Code", required: true, section: "Business Information", order: 9 },
  { id: "website", type: "text", label: "Website", required: false, section: "Business Information", order: 10 },
  { id: "fein", type: "text", label: "Federal Tax ID (FEIN)", required: false, section: "Business Information", order: 11 },

  // Business Details
  { id: "business_type", type: "select", label: "Business Entity Type", required: true, options: ["Sole Proprietorship", "Partnership", "Corporation", "LLC", "Non-Profit", "Joint Venture", "Other"], section: "Business Details", order: 12 },
  { id: "year_established", type: "number", label: "Year Established", required: true, placeholder: "2010", section: "Business Details", order: 13 },
  { id: "industry", type: "text", label: "Industry / Type of Business", required: true, placeholder: "e.g., Plumbing contractor, Restaurant, IT consulting", section: "Business Details", order: 14 },
  { id: "operations_description", type: "textarea", label: "Describe Your Operations", required: true, placeholder: "What does your business do day-to-day?", section: "Business Details", order: 15 },
  { id: "naics_code", type: "text", label: "NAICS / SIC Code (if known)", required: false, section: "Business Details", order: 16 },
  { id: "annual_revenue", type: "number", label: "Annual Revenue ($)", required: true, placeholder: "500000", section: "Business Details", order: 17 },
  { id: "num_employees", type: "number", label: "Number of Employees", required: true, placeholder: "10", section: "Business Details", order: 18 },
  { id: "num_locations", type: "number", label: "Number of Locations", required: true, placeholder: "1", section: "Business Details", order: 19 },
  { id: "years_experience", type: "number", label: "Years of Experience in Industry", required: false, section: "Business Details", order: 20 },

  // GL Specific
  { id: "subcontractors", type: "yesno", label: "Do you use subcontractors?", required: true, section: "Liability Details", order: 21 },
  { id: "subcontractor_cost", type: "number", label: "Annual subcontractor costs ($)", required: false, section: "Liability Details", order: 22, condition: { field: "subcontractors", value: "yes" } },
  { id: "require_sub_insurance", type: "yesno", label: "Do you require subcontractors to carry insurance?", required: false, section: "Liability Details", order: 23, condition: { field: "subcontractors", value: "yes" } },
  { id: "work_off_premises", type: "yesno", label: "Do you perform work at client locations?", required: true, section: "Liability Details", order: 24 },
  { id: "professional_services", type: "yesno", label: "Do you provide professional advice or consulting?", required: true, section: "Liability Details", order: 25 },
  { id: "products_sold", type: "yesno", label: "Do you sell or distribute products?", required: true, section: "Liability Details", order: 26 },
  { id: "alcohol_served", type: "yesno", label: "Is alcohol served on premises?", required: false, section: "Liability Details", order: 27 },

  // Claims
  { id: "prior_claims", type: "yesno", label: "Any liability claims in the past 5 years?", required: true, section: "Claims History", order: 28 },
  { id: "claim_details", type: "textarea", label: "Describe prior claims", required: false, section: "Claims History", order: 29, condition: { field: "prior_claims", value: "yes" } },

  // Coverage
  { id: "gl_limit", type: "select", label: "Desired GL Limit (Per Occurrence)", required: true, options: ["$500,000", "$1,000,000", "$2,000,000", "Not sure - recommend for me"], section: "Coverage Preferences", order: 30 },
  { id: "aggregate_limit", type: "select", label: "General Aggregate Limit", required: true, options: ["$1,000,000", "$2,000,000", "$4,000,000", "Not sure"], section: "Coverage Preferences", order: 31 },
  { id: "additional_insured_needed", type: "yesno", label: "Do you need to name additional insureds?", required: false, section: "Coverage Preferences", order: 32 },
  { id: "certificate_holders", type: "textarea", label: "Certificate holders that will need certificates", required: false, section: "Coverage Preferences", order: 33 },
  { id: "desired_effective_date", type: "date", label: "Desired Effective Date", required: true, section: "Coverage Preferences", order: 34 },
  { id: "additional_notes", type: "textarea", label: "Additional information", required: false, section: "Coverage Preferences", order: 35 },
];

// ============================================================
// Workers Compensation
// ============================================================

const workersCompFields: IntakeFieldDef[] = [
  // Business Info
  { id: "business_name", type: "text", label: "Business Name", required: true, section: "Business Information", order: 1 },
  { id: "contact_name", type: "text", label: "Contact Person", required: true, section: "Business Information", order: 2 },
  { id: "email", type: "email", label: "Email", required: true, section: "Business Information", order: 3 },
  { id: "phone", type: "phone", label: "Phone", required: true, section: "Business Information", order: 4 },
  { id: "business_address", type: "text", label: "Business Address", required: true, section: "Business Information", order: 5 },
  { id: "business_city", type: "text", label: "City", required: true, section: "Business Information", order: 6 },
  { id: "business_state", type: "select", label: "State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Business Information", order: 7 },
  { id: "business_zip", type: "text", label: "ZIP Code", required: true, section: "Business Information", order: 8 },
  { id: "fein", type: "text", label: "Federal Tax ID (FEIN)", required: true, section: "Business Information", order: 9 },
  { id: "business_type", type: "select", label: "Business Entity Type", required: true, options: ["Sole Proprietorship", "Partnership", "Corporation", "LLC", "Non-Profit", "Other"], section: "Business Information", order: 10 },
  { id: "year_established", type: "number", label: "Year Established", required: true, section: "Business Information", order: 11 },
  { id: "industry", type: "text", label: "Industry / Type of Business", required: true, section: "Business Information", order: 12 },
  { id: "operations_description", type: "textarea", label: "Describe Operations", required: true, section: "Business Information", order: 13 },

  // Employee / Payroll
  { id: "total_employees", type: "number", label: "Total Number of Employees", required: true, section: "Payroll & Job Classifications", order: 14 },
  { id: "total_annual_payroll", type: "number", label: "Total Annual Payroll ($)", required: true, placeholder: "500000", section: "Payroll & Job Classifications", order: 15 },
  { id: "class_code_1", type: "text", label: "Job Classification / Class Code #1", required: true, placeholder: "e.g., 8810 - Clerical", section: "Payroll & Job Classifications", order: 16, repeatable: true },
  { id: "class_1_employees", type: "number", label: "# Employees in Class #1", required: true, section: "Payroll & Job Classifications", order: 17, repeatable: true },
  { id: "class_1_payroll", type: "number", label: "Annual Payroll for Class #1 ($)", required: true, section: "Payroll & Job Classifications", order: 18, repeatable: true },
  { id: "owners_included", type: "yesno", label: "Are owners/officers included in coverage?", required: true, section: "Payroll & Job Classifications", order: 19 },
  { id: "owner_names", type: "textarea", label: "List owner/officer names and titles", required: false, section: "Payroll & Job Classifications", order: 20, condition: { field: "owners_included", value: "yes" } },
  { id: "part_time_employees", type: "number", label: "Number of Part-Time Employees", required: false, section: "Payroll & Job Classifications", order: 21 },
  { id: "seasonal_employees", type: "yesno", label: "Do you hire seasonal employees?", required: false, section: "Payroll & Job Classifications", order: 22 },
  { id: "subcontractors_used", type: "yesno", label: "Do you use subcontractors?", required: true, section: "Payroll & Job Classifications", order: 23 },
  { id: "sub_annual_cost", type: "number", label: "Annual subcontractor costs ($)", required: false, section: "Payroll & Job Classifications", order: 24, condition: { field: "subcontractors_used", value: "yes" } },

  // Safety
  { id: "safety_program", type: "yesno", label: "Do you have a written safety program?", required: true, section: "Safety & Claims", order: 25 },
  { id: "safety_officer", type: "yesno", label: "Is there a designated safety officer?", required: false, section: "Safety & Claims", order: 26 },
  { id: "drug_testing", type: "yesno", label: "Do you conduct drug testing?", required: false, section: "Safety & Claims", order: 27 },
  { id: "return_to_work", type: "yesno", label: "Do you have a return-to-work program?", required: false, section: "Safety & Claims", order: 28 },

  // Claims
  { id: "prior_wc_claims", type: "yesno", label: "Any workers comp claims in the past 3 years?", required: true, section: "Safety & Claims", order: 29 },
  { id: "wc_claim_details", type: "textarea", label: "Describe WC claims (date, type, amount)", required: false, section: "Safety & Claims", order: 30, condition: { field: "prior_wc_claims", value: "yes" } },
  { id: "experience_mod", type: "text", label: "Experience Modification Rate (EMR) if known", required: false, placeholder: "1.00", section: "Safety & Claims", order: 31 },

  // Coverage
  { id: "desired_effective_date", type: "date", label: "Desired Effective Date", required: true, section: "Coverage Details", order: 32 },
  { id: "states_coverage", type: "text", label: "States where employees work", required: true, placeholder: "TX, OK, LA", section: "Coverage Details", order: 33 },
  { id: "additional_notes", type: "textarea", label: "Additional information", required: false, section: "Coverage Details", order: 34 },
];

// ============================================================
// Business Owners Policy (BOP)
// ============================================================

const bopFields: IntakeFieldDef[] = [
  // Business Info
  { id: "business_name", type: "text", label: "Business Name", required: true, section: "Business Information", order: 1 },
  { id: "dba", type: "text", label: "DBA (Doing Business As)", required: false, section: "Business Information", order: 2 },
  { id: "contact_name", type: "text", label: "Contact Person", required: true, section: "Business Information", order: 3 },
  { id: "email", type: "email", label: "Email", required: true, section: "Business Information", order: 4 },
  { id: "phone", type: "phone", label: "Phone", required: true, section: "Business Information", order: 5 },
  { id: "business_address", type: "text", label: "Business Address", required: true, section: "Business Information", order: 6 },
  { id: "business_city", type: "text", label: "City", required: true, section: "Business Information", order: 7 },
  { id: "business_state", type: "select", label: "State", required: true, options: ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"], section: "Business Information", order: 8 },
  { id: "business_zip", type: "text", label: "ZIP Code", required: true, section: "Business Information", order: 9 },
  { id: "business_type", type: "select", label: "Business Entity Type", required: true, options: ["Sole Proprietorship", "Partnership", "Corporation", "LLC", "Non-Profit", "Other"], section: "Business Information", order: 10 },
  { id: "year_established", type: "number", label: "Year Established", required: true, section: "Business Information", order: 11 },
  { id: "industry", type: "text", label: "Industry / Type of Business", required: true, section: "Business Information", order: 12 },
  { id: "annual_revenue", type: "number", label: "Annual Revenue ($)", required: true, section: "Business Information", order: 13 },
  { id: "num_employees", type: "number", label: "Number of Employees", required: true, section: "Business Information", order: 14 },

  // Property
  { id: "own_or_lease", type: "select", label: "Do you own or lease the building?", required: true, options: ["Own", "Lease"], section: "Property Details", order: 15 },
  { id: "building_age", type: "number", label: "Building Age (years)", required: true, section: "Property Details", order: 16 },
  { id: "building_square_footage", type: "number", label: "Building Square Footage", required: true, section: "Property Details", order: 17 },
  { id: "construction_type", type: "select", label: "Construction Type", required: true, options: ["Frame", "Joisted Masonry", "Non-Combustible", "Masonry Non-Combustible", "Fire Resistive", "Modified Fire Resistive"], section: "Property Details", order: 18 },
  { id: "building_value", type: "number", label: "Building Value ($) (if owned)", required: false, section: "Property Details", order: 19, condition: { field: "own_or_lease", value: "Own" } },
  { id: "contents_value", type: "number", label: "Business Contents Value ($)", required: true, placeholder: "100000", section: "Property Details", order: 20 },
  { id: "equipment_value", type: "number", label: "Equipment/Machinery Value ($)", required: false, section: "Property Details", order: 21 },
  { id: "sprinkler_system", type: "yesno", label: "Does the building have a sprinkler system?", required: true, section: "Property Details", order: 22 },
  { id: "security_system", type: "yesno", label: "Does the building have a security system?", required: false, section: "Property Details", order: 23 },

  // Liability
  { id: "operations_description", type: "textarea", label: "Describe Your Business Operations", required: true, section: "Liability Details", order: 24 },
  { id: "customer_foot_traffic", type: "yesno", label: "Do customers visit your location?", required: true, section: "Liability Details", order: 25 },
  { id: "daily_visitors", type: "number", label: "Average daily visitors", required: false, section: "Liability Details", order: 26, condition: { field: "customer_foot_traffic", value: "yes" } },
  { id: "products_sold", type: "yesno", label: "Do you sell or manufacture products?", required: true, section: "Liability Details", order: 27 },
  { id: "professional_services", type: "yesno", label: "Do you provide professional advice/services?", required: false, section: "Liability Details", order: 28 },

  // Claims
  { id: "prior_claims", type: "yesno", label: "Any insurance claims in the past 5 years?", required: true, section: "Claims History", order: 29 },
  { id: "claim_details", type: "textarea", label: "Describe prior claims", required: false, section: "Claims History", order: 30, condition: { field: "prior_claims", value: "yes" } },

  // Coverage
  { id: "gl_limit", type: "select", label: "General Liability Limit (Per Occurrence)", required: true, options: ["$500,000", "$1,000,000", "$2,000,000", "Not sure"], section: "Coverage Preferences", order: 31 },
  { id: "property_deductible", type: "select", label: "Property Deductible", required: true, options: ["$500", "$1,000", "$2,500", "$5,000", "Not sure"], section: "Coverage Preferences", order: 32 },
  { id: "business_income_coverage", type: "yesno", label: "Interested in Business Income/Extra Expense coverage?", required: false, section: "Coverage Preferences", order: 33 },
  { id: "cyber_coverage", type: "yesno", label: "Interested in Cyber Liability coverage?", required: false, section: "Coverage Preferences", order: 34 },
  { id: "desired_effective_date", type: "date", label: "Desired Effective Date", required: true, section: "Coverage Preferences", order: 35 },
  { id: "additional_notes", type: "textarea", label: "Additional information", required: false, section: "Coverage Preferences", order: 36 },
];

// ============================================================
// Stub templates (minimal fields)
// ============================================================

const stubContactSection: IntakeFieldDef[] = [
  { id: "first_name", type: "text", label: "First Name", required: true, section: "Contact Information", order: 1 },
  { id: "last_name", type: "text", label: "Last Name", required: true, section: "Contact Information", order: 2 },
  { id: "email", type: "email", label: "Email Address", required: true, section: "Contact Information", order: 3 },
  { id: "phone", type: "phone", label: "Phone Number", required: true, section: "Contact Information", order: 4 },
  { id: "address", type: "text", label: "Address", required: false, section: "Contact Information", order: 5 },
  { id: "city", type: "text", label: "City", required: false, section: "Contact Information", order: 6 },
  { id: "state", type: "text", label: "State", required: false, section: "Contact Information", order: 7 },
  { id: "zip", type: "text", label: "ZIP Code", required: false, section: "Contact Information", order: 8 },
];

const rentersFields: IntakeFieldDef[] = [
  ...stubContactSection,
  { id: "rental_address", type: "text", label: "Rental Property Address", required: true, section: "Property Details", order: 9 },
  { id: "belongings_value", type: "number", label: "Estimated Value of Personal Belongings ($)", required: true, section: "Coverage", order: 10 },
  { id: "liability_limit", type: "select", label: "Personal Liability Limit", required: true, options: ["$100,000", "$300,000", "$500,000"], section: "Coverage", order: 11 },
  { id: "additional_notes", type: "textarea", label: "Additional information", required: false, section: "Coverage", order: 12 },
];

const professionalLiabilityFields: IntakeFieldDef[] = [
  ...stubContactSection.map(f => ({ ...f, section: "Business Information" })),
  { id: "business_name", type: "text" as const, label: "Business Name", required: true, section: "Business Information", order: 9 },
  { id: "profession", type: "text" as const, label: "Profession/Services Provided", required: true, section: "Business Information", order: 10 },
  { id: "annual_revenue", type: "number" as const, label: "Annual Revenue ($)", required: true, section: "Business Information", order: 11 },
  { id: "years_in_practice", type: "number" as const, label: "Years in Practice", required: true, section: "Business Information", order: 12 },
  { id: "desired_limit", type: "select" as const, label: "Desired Limit", required: true, options: ["$500,000", "$1,000,000", "$2,000,000"], section: "Coverage", order: 13 },
  { id: "additional_notes", type: "textarea" as const, label: "Additional information", required: false, section: "Coverage", order: 14 },
];

const commercialAutoFields: IntakeFieldDef[] = [
  ...stubContactSection.map(f => ({ ...f, section: "Business Information" })),
  { id: "business_name", type: "text" as const, label: "Business Name", required: true, section: "Business Information", order: 9 },
  { id: "num_vehicles", type: "number" as const, label: "Number of Vehicles", required: true, section: "Fleet Details", order: 10 },
  { id: "vehicle_types", type: "textarea" as const, label: "List vehicle types (Year/Make/Model/VIN)", required: true, section: "Fleet Details", order: 11 },
  { id: "radius_of_operation", type: "select" as const, label: "Radius of Operation", required: true, options: ["Local (under 50 miles)", "Intermediate (50-200 miles)", "Long Distance (over 200 miles)"], section: "Fleet Details", order: 12 },
  { id: "additional_notes", type: "textarea" as const, label: "Additional information", required: false, section: "Coverage", order: 13 },
];

const umbrellaFields: IntakeFieldDef[] = [
  ...stubContactSection,
  { id: "business_name", type: "text" as const, label: "Business Name (if commercial)", required: false, section: "Details", order: 9 },
  { id: "current_gl_limit", type: "text" as const, label: "Current GL Limit", required: false, section: "Current Coverage", order: 10 },
  { id: "current_auto_limit", type: "text" as const, label: "Current Auto Limit", required: false, section: "Current Coverage", order: 11 },
  { id: "desired_umbrella_limit", type: "select" as const, label: "Desired Umbrella Limit", required: true, options: ["$1,000,000", "$2,000,000", "$5,000,000", "$10,000,000"], section: "Coverage", order: 12 },
  { id: "additional_notes", type: "textarea" as const, label: "Additional information", required: false, section: "Coverage", order: 13 },
];

const lifeFields: IntakeFieldDef[] = [
  ...stubContactSection,
  { id: "date_of_birth", type: "date" as const, label: "Date of Birth", required: true, section: "Personal Details", order: 9 },
  { id: "tobacco_use", type: "yesno" as const, label: "Do you use tobacco products?", required: true, section: "Health", order: 10 },
  { id: "general_health", type: "select" as const, label: "General Health", required: true, options: ["Excellent", "Good", "Average", "Below Average"], section: "Health", order: 11 },
  { id: "coverage_amount", type: "select" as const, label: "Desired Coverage Amount", required: true, options: ["$100,000", "$250,000", "$500,000", "$1,000,000", "$2,000,000+"], section: "Coverage", order: 12 },
  { id: "coverage_type", type: "select" as const, label: "Coverage Type", required: true, options: ["Term (10 year)", "Term (20 year)", "Term (30 year)", "Whole Life", "Universal Life", "Not sure"], section: "Coverage", order: 13 },
  { id: "beneficiary_name", type: "text" as const, label: "Primary Beneficiary Name", required: false, section: "Beneficiaries", order: 14 },
  { id: "beneficiary_relationship", type: "text" as const, label: "Beneficiary Relationship", required: false, section: "Beneficiaries", order: 15 },
  { id: "additional_notes", type: "textarea" as const, label: "Additional information", required: false, section: "Coverage", order: 16 },
];

// ============================================================
// Export all templates
// ============================================================

export const SYSTEM_TEMPLATES: SystemTemplate[] = [
  {
    name: "Personal Auto Insurance",
    type: "PERSONAL_AUTO",
    fields: personalAutoFields,
    welcomeMessage: "Let's get you a great auto insurance quote. This should take about 5-10 minutes.",
    thankYouMessage: "Thanks! We've received your information and will be in touch with your quote shortly.",
  },
  {
    name: "Homeowners Insurance",
    type: "HOMEOWNERS",
    fields: homeownersFields,
    welcomeMessage: "Help us understand your home and coverage needs. This should take about 10 minutes.",
    thankYouMessage: "Thank you! We'll review your information and prepare your homeowners insurance quote.",
  },
  {
    name: "Renters Insurance",
    type: "RENTERS",
    fields: rentersFields,
    welcomeMessage: "Protect your belongings with renters insurance. This quick form takes about 3 minutes.",
    thankYouMessage: "Thanks! We'll get your renters insurance quote ready.",
  },
  {
    name: "Commercial General Liability",
    type: "COMMERCIAL_GL",
    fields: commercialGlFields,
    welcomeMessage: "Let's protect your business with the right liability coverage. This takes about 10-15 minutes.",
    thankYouMessage: "Thank you! We'll review your business details and prepare your GL quote.",
  },
  {
    name: "Business Owners Policy (BOP)",
    type: "BOP",
    fields: bopFields,
    welcomeMessage: "A BOP bundles property and liability coverage for your business. Tell us about your needs.",
    thankYouMessage: "Thanks! We'll put together your BOP quote based on your information.",
  },
  {
    name: "Workers Compensation",
    type: "WORKERS_COMP",
    fields: workersCompFields,
    welcomeMessage: "Let's get your workers comp coverage set up. This takes about 10 minutes.",
    thankYouMessage: "Thank you! We'll review your payroll details and prepare your workers comp quote.",
  },
  {
    name: "Professional Liability / E&O",
    type: "PROFESSIONAL_LIABILITY",
    fields: professionalLiabilityFields,
    welcomeMessage: "Protect yourself against professional liability claims. Quick form, about 5 minutes.",
    thankYouMessage: "Thanks! We'll prepare your professional liability quote.",
  },
  {
    name: "Commercial Auto",
    type: "COMMERCIAL_AUTO",
    fields: commercialAutoFields,
    welcomeMessage: "Let's cover your business vehicles. This takes about 5-10 minutes.",
    thankYouMessage: "Thanks! We'll review your fleet details and prepare your commercial auto quote.",
  },
  {
    name: "Umbrella / Excess Liability",
    type: "UMBRELLA",
    fields: umbrellaFields,
    welcomeMessage: "Get extra protection with umbrella coverage. Quick form, about 3-5 minutes.",
    thankYouMessage: "Thanks! We'll prepare your umbrella liability quote.",
  },
  {
    name: "Life Insurance",
    type: "LIFE",
    fields: lifeFields,
    welcomeMessage: "Protect your family's future. This quick form takes about 5 minutes.",
    thankYouMessage: "Thank you! We'll review your information and prepare your life insurance options.",
  },
];

export function getTemplateByType(type: string): SystemTemplate | undefined {
  return SYSTEM_TEMPLATES.find((t) => t.type === type);
}
