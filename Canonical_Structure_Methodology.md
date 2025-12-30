# Canonical Structure Creation Methodology
## Authorised Individual Form - Step-by-Step Process

**Version:** 1.0  
**Date:** 2024  
**Purpose:** Document the complete methodology for creating canonical structures for each step of the Authorised Individual form, including main entity fields and subgrids.

---

## Table of Contents
1. [Overview](#overview)
2. [Input Files Required](#input-files-required)
3. [Process Flow](#process-flow)
4. [Step-by-Step Analysis Procedure](#step-by-step-analysis-procedure)
5. [Main Entity Field Extraction](#main-entity-field-extraction)
6. [Subgrid Field Extraction](#subgrid-field-extraction)
7. [Show/Hide Logic Analysis](#showhide-logic-analysis)
8. [Validation Rules Documentation](#validation-rules-documentation)
9. [Output Structure](#output-structure)
10. [Examples by Step](#examples-by-step)

---

## Overview

The canonical structure is a standardized, detailed representation of form fields, sections, and logic that is independent of the UI. It serves as the authoritative specification for PDF generation across three rendering plans (HTML-based, SSRS-based, Word-based).

### Key Principles
- **Dataverse is the source of truth** - All field definitions must align with Dataverse schema
- **Explicit condition flags** - All conditional logic must be driven by persisted fields
- **Complete field metadata** - Every field must have label, logical name, type, validation, and visibility rules
- **Subgrid details** - Repeating sections (subgrids) require the same level of detail as main fields

---

## Input Files Required

For each step, the following files are needed:

### 1. HTML Form File
**Location:** `Authorised Individual Specs Input/Step X.X/step-{guid}-form.html`  
**Purpose:** 
- Identify visible fields and their labels
- Understand form layout and section structure
- Identify subgrid placeholders
- Extract field display names

**Key Information Extracted:**
- Field labels (display names)
- Section names
- Subgrid indicators (`data-name` attributes)
- Field order/sequence
- Read-only indicators
- File upload field types

### 2. XML Form Definition File
**Location:** `Authorised Individual Specs Input/Step X.X/step-{guid}-formxml.xml`  
**Purpose:**
- Extract logical field names (`datafieldname` attributes)
- Identify entity relationships
- Map subgrid relationships (`RelationshipName` parameter)
- Identify target entities for subgrids (`TargetEntityType` parameter)
- Extract section structure

**Key Information Extracted:**
- Logical field names (e.g., `dfsa_fieldname`)
- Entity names (main entity and related entities)
- Subgrid relationship names
- Subgrid target entity types
- Section IDs and labels

### 3. Show/Hide Logic File
**Location:** `Authorised Individual Specs Input/Step X.X/Step X.X ShowHideLogic.txt`  
**Purpose:**
- Understand conditional field visibility
- Identify condition flags
- Map JavaScript logic to Dataverse fields
- Document field dependencies
- Extract validation patterns

**Key Information Extracted:**
- Condition flags (fields that control visibility)
- Conditional logic (if/then rules)
- Field dependencies
- Validation patterns (regex, date formats)
- Subgrid show/hide conditions

### 4. Excel Data Sheet (For Subgrids)
**Location:** `Authorised Individual Specs Input/2511_DEV003_AI Form_ Targeted Tables & Columns.xlsx`  
**Purpose:**
- Extract detailed subgrid field properties
- Get logical names for subgrid fields
- Identify field types and attributes
- Extract max lengths, formats, required status
- Get picklist options

**Key Information Extracted:**
- Subgrid field logical names
- Field types (Text, Choice, DateTime, etc.)
- Max lengths
- Required status
- Picklist options (for Choice fields)
- Format specifications

### 5. Additional Inputs (As Needed)
- **Screenshots of UI:** To confirm exact field labels and required status
- **Form UI Images:** To verify picklist options and field behavior
- **Subgrid Show/Hide Logic:** Additional JavaScript files for subgrid-specific logic

---

## Process Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    STEP ANALYSIS WORKFLOW                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  1. Read HTML File                  │
        │     - Extract section names          │
        │     - Identify field labels          │
        │     - Find subgrid placeholders      │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  2. Read XML File                   │
        │     - Map labels to logical names   │
        │     - Identify main entity          │
        │     - Extract subgrid relationships  │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  3. Read Show/Hide Logic             │
        │     - Extract condition flags        │
        │     - Map conditional logic          │
        │     - Identify validation rules      │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  4. Extract Main Entity Fields      │
        │     - Create field table            │
        │     - Add condition flags            │
        │     - Document validation            │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  5. Identify Subgrids               │
        │     - From XML (TargetEntityType)   │
        │     - From HTML (data-name)         │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  6. Extract Subgrid Fields          │
        │     - From Excel data                │
        │     - From screenshots (if needed)   │
        │     - From subgrid show/hide logic   │
        └─────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────┐
        │  7. Document Complete Structure      │
        │     - Master field table             │
        │     - Condition flags registry       │
        │     - Validation rules               │
        │     - Section summaries              │
        └─────────────────────────────────────┘
```

---

## Step-by-Step Analysis Procedure

### Phase 1: Initial Analysis (HTML + XML)

#### Step 1.1: Read HTML File
**Action:** Open and analyze the HTML form file

**What to Look For:**
- Section headers (e.g., `<h2>`, `<div>` with section classes)
- Field labels (e.g., `<label>`, text before input fields)
- Subgrid indicators:
  - Tables with `data-name` attributes
  - Placeholder text like "Please complete the table below"
  - Repeating section indicators
- File upload fields (special handling needed)
- Read-only indicators (`disabled`, `readonly` attributes)

**Output:** List of visible fields with their display labels and section assignments

#### Step 1.2: Read XML File
**Action:** Parse the XML form definition

**What to Look For:**
- `<control>` elements with `datafieldname` attributes
- `<section>` elements with `name` and `label` attributes
- Subgrid controls:
  - `indicationOfSubgrid="true"`
  - `<parameters>` with:
    - `TargetEntityType` (the related entity)
    - `RelationshipName` (the relationship)
- Entity identification:
  - Form-level entity (usually `dfsa_authorised_individual`)
  - Related entities (from subgrids)

**Output:** Mapping of display labels to logical names, entity relationships

#### Step 1.3: Cross-Reference HTML and XML
**Action:** Match HTML labels with XML logical names

**Method:**
1. Create a mapping table: HTML Label → XML Logical Name
2. Verify all visible fields have corresponding logical names
3. Identify any fields in XML not visible in HTML (system fields)
4. Note any discrepancies

**Output:** Complete field mapping with entity assignments

---

### Phase 2: Logic Analysis (Show/Hide Logic)

#### Step 2.1: Parse JavaScript Show/Hide Logic
**Action:** Analyze the ShowHideLogic.txt file

**What to Extract:**
- **Condition Flags:** Fields that control visibility
  - Look for: `$('#fieldname').find("option:selected").val()`
  - Look for: `$('#fieldname').find("input[type='radio']:checked").val()`
  - Look for: `if (fieldValue === "value")`

- **Conditional Logic:**
  - If-then rules (e.g., "If Activity = 'Other', show field X")
  - Value-based conditions (e.g., "Show if value >= 356960000")
  - Boolean conditions (e.g., "Show if = '1' (Yes)")

- **Field Dependencies:**
  - Which fields depend on which condition flags
  - Cascading dependencies

- **Validation Patterns:**
  - Regex patterns (e.g., email validation: `^[\w\.-]+@[\w\.-]+\.\w{2,}$`)
  - Date format requirements
  - File type restrictions

**Output:** Condition flags registry and conditional logic mapping

#### Step 2.2: Document Show/Hide Rules
**Action:** Create explicit rules for each conditional field

**Format:**
```
Field: dfsa_fieldname
Condition Flag: dfsa_conditionflag
Logic: Show if conditionflag = "value"
```

**Output:** Complete show/hide logic documentation

---

### Phase 3: Main Entity Field Documentation

#### Step 3.1: Create Master Field Table
**Action:** Populate the canonical structure table for main entity fields

**Table Columns:**
- Step number
- Section Code (e.g., AUTH_CAREER)
- Section Name
- Subsection
- Display Order
- Question/Field Label
- Logical Name
- Entity
- Field Type
- Required (Yes/No)
- Repeating (Yes/No)
- Section Entry Condition
- Field Condition Flag
- Field Condition Logic
- Picklist Options
- Validation Rule
- Max Length
- Default Value
- Relationship Name
- Notes

#### Step 3.2: Populate Field Properties
**Action:** Fill in all known properties for each field

**Sources:**
- **Label:** From HTML
- **Logical Name:** From XML
- **Entity:** From XML (main entity)
- **Field Type:** From XML or inferred from control type
- **Required:** From HTML (required attributes) or Show/Hide logic
- **Condition Logic:** From Show/Hide logic
- **Validation:** From Show/Hide logic or inferred from field type

**Output:** Complete main entity field table

---

### Phase 4: Subgrid Analysis

#### Step 4.1: Identify Subgrids
**Action:** List all subgrids found in XML

**From XML:**
- Look for `<control indicationOfSubgrid="true">`
- Extract `TargetEntityType` (the related entity name)
- Extract `RelationshipName` (the relationship)

**Example:**
```xml
<control indicationOfSubgrid="true" id="Main_ROAF_Authorised_Individual_CHCCQ30">
  <parameters>
    <TargetEntityType>dfsa_roaf_authorised_individual_chccq30</TargetEntityType>
    <RelationshipName>dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_</RelationshipName>
  </parameters>
</control>
```

**Output:** List of subgrids with their entities and relationships

#### Step 4.2: Extract Subgrid Fields from Excel
**Action:** Open Excel file and locate the table for the subgrid entity

**Process:**
1. Find the worksheet/tab for the subgrid entity (e.g., `dfsa_roaf_authorised_individual_chccq30`)
2. Locate the table with columns:
   - Logical Name
   - Display Name
   - Attribute Type
   - Max Length
   - Required
   - Picklist Options (if applicable)
3. Extract all field details

**Output:** Raw subgrid field data from Excel

#### Step 4.3: Verify Subgrid Fields with Screenshots (If Needed)
**Action:** If Excel data is incomplete or unclear, request screenshots

**What to Request:**
- Screenshot of the subgrid in the form UI
- Screenshot showing field labels
- Screenshot showing picklist options (if applicable)
- Screenshot showing required indicators

**Output:** Confirmed field labels and properties

#### Step 4.4: Analyze Subgrid Show/Hide Logic (If Separate File Exists)
**Action:** If there's a separate show/hide logic file for subgrids, analyze it

**Example File:** `Step 2.1 career history subgrid - show hide logic.txt`

**What to Extract:**
- Conditional fields within the subgrid
- Field dependencies within subgrid rows
- Validation rules specific to subgrid fields

**Output:** Subgrid-specific conditional logic

#### Step 4.5: Document Subgrid Fields
**Action:** Create subgrid field table with complete details

**Process:**
1. Create a separate section for each subgrid
2. Include subgrid metadata:
   - Relationship name
   - Target entity
   - Entry condition (when subgrid is shown)
3. Populate field table with:
   - All properties from Excel
   - Conditional logic from show/hide logic
   - Validation rules
   - Picklist options (if applicable)

**Output:** Complete subgrid field documentation

---

### Phase 5: Validation and Completion

#### Step 5.1: Document Condition Flags
**Action:** Create a registry of all condition flags

**Format:**
```markdown
## Condition Flags Registry

| Condition Flag | Field Label | Field Type | Controls | Values |
|----------------|-------------|------------|----------|--------|
| dfsa_activity | Activity | Choice | Multiple fields | Employed (356960000), Self Employed (356960001), ... |
```

**Output:** Complete condition flags registry

#### Step 5.2: Document Validation Rules
**Action:** Compile all validation rules

**Categories:**
- Required field rules
- Format validation (dates, emails, phone numbers)
- File type restrictions
- Max length constraints
- Picklist value constraints

**Output:** Validation rules summary

#### Step 5.3: Create Section Summaries
**Action:** Document section-level information

**For Each Section:**
- Section code
- Section name
- Entry condition (when section is shown)
- Fields included
- Subgrids included (if any)
- PDF rendering notes

**Output:** Section summaries

#### Step 5.4: Final Review
**Action:** Verify completeness

**Checklist:**
- [ ] All visible fields documented
- [ ] All logical names mapped
- [ ] All condition flags identified
- [ ] All subgrid fields documented
- [ ] All validation rules captured
- [ ] All picklist options listed
- [ ] All relationships documented
- [ ] Section entry conditions defined

**Output:** Complete canonical structure document

---

## Main Entity Field Extraction

### Field Identification Process

1. **From HTML:**
   ```html
   <label>Question Label</label>
   <input id="dfsa_fieldname" ... />
   ```
   → Extract: Label = "Question Label", Logical Name = "dfsa_fieldname"

2. **From XML:**
   ```xml
   <control id="dfsa_fieldname" datafieldname="dfsa_fieldname" classid="{...}" />
   ```
   → Extract: Logical Name = "dfsa_fieldname", Control Type from classid

3. **From Show/Hide Logic:**
   ```javascript
   if ($('#dfsa_fieldname').find("option:selected").val() === "value") {
       $('#dfsa_conditionalfield').closest('tr').show();
   }
   ```
   → Extract: Condition Flag = "dfsa_fieldname", Conditional Field = "dfsa_conditionalfield"

### Field Type Determination

| Control Type (XML classid) | Field Type | Notes |
|---------------------------|------------|-------|
| `{4273EDBD-AC1D-40F3-995C-6B5B5B5B5B5B}` | Text | Single-line text |
| `{533B9E00-756B-4F60-B034-0C5A5A5A5A5A}` | TextArea | Multi-line text |
| `{3EF39988-22AA-4597-A4E4-302C5A5A5A5A}` | Choice | Picklist/Dropdown |
| `{5D68B988-9C5A-4B5A-9C5A-4B5A5A5A5A5A}` | Two Options | Yes/No boolean |
| `{5B773807-9FB2-4CB7-8F5A-5A5A5A5A5A5A}` | DateTime | Date/Time picker |
| `{0A7FF475-B016-4687-9CE5-042BFDBD6519}` | File | File upload |

### Required Status Determination

**Sources (in priority order):**
1. HTML `required` attribute
2. Show/Hide logic (if field is conditionally required)
3. Validation rules in JavaScript
4. Excel data (for subgrids)

---

## Subgrid Field Extraction

### Subgrid Identification

**From XML:**
```xml
<control indicationOfSubgrid="true" id="Subgrid_ID">
  <parameters>
    <TargetEntityType>dfsa_related_entity</TargetEntityType>
    <RelationshipName>dfsa_Relationship_Name</RelationshipName>
  </parameters>
</control>
```

**Key Information:**
- **Subgrid ID:** Used in HTML/JavaScript to reference the subgrid
- **Target Entity:** The related entity (e.g., `dfsa_roaf_authorised_individual_chccq30`)
- **Relationship Name:** The relationship between main and related entity

### Subgrid Field Extraction Process

#### Method 1: From Excel Data
1. Open Excel file: `2511_DEV003_AI Form_ Targeted Tables & Columns.xlsx`
2. Find worksheet/tab for the target entity (e.g., `dfsa_roaf_authorised_individual_chccq30`)
3. Locate table with columns:
   - **Logical Name** (e.g., `dfsa_activity`)
   - **Display Name** (e.g., "Activity")
   - **Attribute Type** (e.g., "Picklist", "Text", "DateTime")
   - **Max Length** (e.g., 100, 4000)
   - **Required** (Yes/No)
   - **Picklist Options** (if applicable)

#### Method 2: From Screenshots
When Excel data is incomplete or unclear:
1. Request screenshot of subgrid in form UI
2. Extract field labels from screenshot
3. Request screenshot of field properties (if available)
4. Request screenshot of picklist options (for Choice fields)

#### Method 3: From Subgrid Show/Hide Logic
If a separate show/hide logic file exists for the subgrid:
1. Analyze conditional logic within subgrid
2. Extract field dependencies
3. Document conditional visibility rules

### Subgrid Field Documentation Format

```markdown
### Subgrid Name (`target_entity`)
**Relationship:** `relationship_name`  
**Condition:** Shown when `condition_flag` = "value"

| Question Order | Question Label | Logical Name | Field Type | Required | Max Length | Format | Condition Flag | Condition Logic | Picklist Options | Notes |
|----------------|----------------|--------------|------------|----------|------------|--------|----------------|-----------------|------------------|-------|
| 1.1 | Field Label | dfsa_fieldname | Text | Yes | 100 | Text | - | - | - | Description |
```

---

## Show/Hide Logic Analysis

### Common Patterns in Show/Hide Logic

#### Pattern 1: Choice Field Controls Visibility
```javascript
function onActivityChange() {
    var selectedActivity = $('#dfsa_activity').find("option:selected").val();
    if (selectedActivity === "356960008") { // "Other"
        $('#dfsa_pleaseexplainactivity').closest('tr').show();
    }
}
```
**Extracted Information:**
- Condition Flag: `dfsa_activity`
- Conditional Field: `dfsa_pleaseexplainactivity`
- Logic: Show if `dfsa_activity` = "356960008" (Other)

#### Pattern 2: Boolean Field Controls Visibility
```javascript
function handleVisibilityBasedOnHigherEducation() {
    var question92Value = $("#dfsa_doesthecandidatehaveanyhighereducationalawa")
        .find("input:checked").val();
    if (question92Value === "1") {
        question92Field.closest("tr").nextAll("tr").show();
    }
}
```
**Extracted Information:**
- Condition Flag: `dfsa_doesthecandidatehaveanyhighereducationalawa`
- Conditional Fields: All fields after this one
- Logic: Show if value = "1" (Yes)

#### Pattern 3: Range-Based Conditions
```javascript
if (selectedActivity >= "356960000" && selectedActivity <= "356960008") {
    $('#dfsa_activitiesundertakenbyemployer').closest('tr').show();
}
```
**Extracted Information:**
- Condition Flag: `dfsa_activity`
- Conditional Field: `dfsa_activitiesundertakenbyemployer`
- Logic: Show if `dfsa_activity` is in range 356960000-356960008

### Condition Flag Identification

**Definition:** A condition flag is a field that controls the visibility of other fields or sections.

**Characteristics:**
- Usually a Choice (picklist) or Two Options (Yes/No) field
- Has explicit values that trigger conditional logic
- Referenced in JavaScript show/hide functions

**Documentation Format:**
```markdown
| Condition Flag | Field Label | Field Type | Controls | Values |
|----------------|-------------|------------|----------|--------|
| dfsa_activity | Activity | Choice | Multiple fields | Employed (356960000), Self Employed (356960001), ... |
```

---

## Validation Rules Documentation

### Types of Validation Rules

#### 1. Required Field Validation
**Source:** HTML `required` attribute or conditional logic
**Format:**
```
Required: Yes (Always)
Required: Conditional (when condition_flag = "value")
```

#### 2. Format Validation
**Source:** Show/Hide logic or field type
**Examples:**
- **Email:** `^[\w\.-]+@[\w\.-]+\.\w{2,}$`
- **Phone:** `^\+?[0-9\s\-\(\)]+$`
- **Date:** `DateOnly, DD-MM-YYYY`

#### 3. File Type Validation
**Source:** Show/Hide logic (file upload handlers)
**Example:**
```
Allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf
```

#### 4. Max Length Validation
**Source:** Excel data or XML attributes
**Format:**
```
Max Length: 100
Max Length: 4000
```

#### 5. Picklist Value Validation
**Source:** Excel data or form UI
**Format:**
```
Picklist Options: Option1 (value1), Option2 (value2), ...
```

### Validation Rules Documentation Format

```markdown
## Validation Rules Summary

| Field | Rule Type | Rule | Condition |
|-------|-----------|------|------------|
| dfsa_contactemailaddress | Format | Email regex: `^[\w\.-]+@[\w\.-]+\.\w{2,}$` | Always |
| dfsa_contacttelephonenumber | Format | Phone regex: `^\+?[0-9\s\-\(\)]+$` | Always |
| dfsa_datefrom | Format | DateOnly, DD-MM-YYYY | Always |
| dfsa_dateto | Format | DateOnly, DD-MM-YYYY, Can be blank if current | Always |
```

---

## Output Structure

### Canonical Structure Document Format

```markdown
# CANONICAL STRUCTURE - STEP X.X [STEP NAME]
# Form: [Form Name] | Entity: [Main Entity]
# Version: 1.0

## Document Information
- **Step:** X.X [Step Name]
- **Primary Entity:** [entity_name]
- **Related Entities:** [list of related entities]
- **Form Name:** [Form Name]

---

## Master Field Table

[Main entity fields table with all columns]

---

## Subgrid Fields

### [Subgrid Name] (`target_entity`)
**Relationship:** `relationship_name`  
**Condition:** [Entry condition]

[Subgrid fields table]

---

## Condition Flags Registry

[Table of all condition flags]

---

## Validation Rules Summary

[Table of all validation rules]

---

## Section Summaries

[Section-level documentation]

---

## PDF Rendering Notes

[Notes specific to PDF generation]

---

## Open Items / To Be Confirmed

[List of items that need clarification]
```

---

## Examples by Step

### Example 1: Step 2.1 (Career History)

**Input Files:**
1. `step 2.1 -05221fcd-3ab1-ef11-b8e8-0022480cfee0-form.html`
2. `step 2.1 -05221fcd-3ab1-ef11-b8e8-0022480cfee0-formxml.xml`
3. `Step 2.1 ShowHideLogic.txt`
4. `Step 2.1 career history subgrid - show hide logic.txt`
5. Excel data for `dfsa_roaf_authorised_individual_chccq30`
6. Screenshots of subgrid UI (for field labels and picklist options)

**Process:**
1. ✅ Read HTML → Identified "Candidate Career" section and file upload fields
2. ✅ Read XML → Mapped labels to logical names, identified subgrid relationship
3. ✅ Read Show/Hide Logic → Extracted `dfsa_activity` condition flag and conditional logic
4. ✅ Extracted main entity fields → Documented file upload fields
5. ✅ Identified subgrid → `dfsa_roaf_authorised_individual_chccq30`
6. ✅ Extracted subgrid fields → From Excel + Screenshots
7. ✅ Analyzed subgrid show/hide logic → Documented conditional fields within subgrid
8. ✅ Documented complete structure → Created canonical structure document

**Key Findings:**
- Main entity: `dfsa_authorised_individual`
- Subgrid entity: `dfsa_roaf_authorised_individual_chccq30`
- Condition flag: `dfsa_activity` (controls 20+ conditional fields)
- 23 subgrid fields documented with complete properties

### Example 2: Step 2.2 (Qualifications & Experience)

**Input Files:**
1. `step 2.2 -2bbc66e3-f5b2-ef11-b8e8-6045bd69ca63-form 1.html`
2. `step 2.2 -2bbc66e3-f5b2-ef11-b8e8-6045bd69ca63-formxml 1 (1).xml`
3. `Step 2.2 ShowHideLogic.txt`
4. Excel data for 4 subgrids:
   - `dfsa_authorised_individual_aiciq` (Higher Education)
   - `dfsa_authorised_individual_aiciq96` (Professional Qualification)
   - `dfsa_authorised_individual_aiciq99` (Other Qualifications)
   - `dfsa_authorised_individual_aiciq102` (Current Professional Memberships)
5. Screenshots of subgrid UIs

**Process:**
1. ✅ Read HTML → Identified 4 boolean condition flags and 4 subgrids
2. ✅ Read XML → Mapped all relationships
3. ✅ Read Show/Hide Logic → Extracted conditional logic for work experience questions
4. ✅ Extracted main entity fields → Documented 4 condition flags + work experience questions
5. ✅ Identified 4 subgrids → From XML
6. ✅ Extracted subgrid fields → From Excel + Screenshots (for each subgrid)
7. ✅ Documented complete structure → Created canonical structure document

**Key Findings:**
- 4 condition flags controlling 4 subgrids
- 4 subgrids with varying numbers of fields (4-8 fields each)
- Work experience questions with conditional logic
- Some picklist options incomplete (noted in open items)

### Example 3: Step 2.3 (Other Holdings)

**Input Files:**
1. `step 2-3-076d85e3-30b2-ef11-b8e8-0022480cfee0-form.html`
2. `step 2.3-076d85e3-30b2-ef11-b8e8-0022480cfee0-formxml.xml`
3. `Step 2.3 ShowHideLogic.txt`
4. Excel data for `dfsa_roaf_authorised_individual_opohq117`
5. Screenshots of subgrid UI

**Process:**
1. ✅ Read HTML → Identified main question and subgrid placeholder
2. ✅ Read XML → Identified subgrid relationship
3. ✅ Read Show/Hide Logic → Simple boolean condition (Yes/No)
4. ✅ Extracted main entity fields → Single condition flag
5. ✅ Identified subgrid → `dfsa_roaf_authorised_individual_opohq117`
6. ✅ Extracted subgrid fields → From Excel + Screenshots
7. ✅ Documented complete structure → Created canonical structure document

**Key Findings:**
- Simple structure: 1 condition flag → 1 subgrid
- Subgrid has 8 fields
- Regulator picklist with many options (truncated in documentation)

### Example 4: Step 2.4 (Outsourcing)

**Input Files:**
1. `step 2.4 -45dab08c-65d3-ef11-8ee9-6045bd159fcc-form 1 (1).html`
2. `step 2.4 -45dab08c-65d3-ef11-8ee9-6045bd159fcc-formxml.xml`
3. `Step 2.4 ShowHideLogic.txt`
4. Excel data for `dfsa_ai_outsourcing_q114`
5. Screenshots of subgrid UI and picklist options

**Process:**
1. ✅ Read HTML → Identified main question and subgrid
2. ✅ Read XML → Identified subgrid relationship
3. ✅ Read Show/Hide Logic → Boolean condition + table row visibility
4. ✅ Extracted main entity fields → Single condition flag
5. ✅ Identified subgrid → `dfsa_ai_outsourcing_q114`
6. ✅ Extracted subgrid fields → From Excel + Screenshots
7. ✅ Updated field lengths → Set to 4000 as requested
8. ✅ Documented picklist options → From screenshots
9. ✅ Documented complete structure → Created canonical structure document

**Key Findings:**
- 1 condition flag → 1 subgrid
- Subgrid has 9 fields
- Text fields set to 4000 max length
- Complete picklist options documented from screenshots

---

## Common Challenges and Solutions

### Challenge 1: HTML File Too Large
**Problem:** HTML file exceeds token limit when reading
**Solution:** Use `grep` to search for specific patterns instead of reading entire file
```bash
grep -i "data-name\|data-field-name" step-*.html
```

### Challenge 2: Incomplete Subgrid Details in HTML/XML
**Problem:** HTML/XML only show subgrid placeholders, not actual fields
**Solution:** 
1. Extract subgrid entity name from XML
2. Locate entity table in Excel
3. Extract all field details from Excel
4. Verify with screenshots if needed

### Challenge 3: Ambiguous Field Labels
**Problem:** Field labels in HTML don't match Excel or UI
**Solution:**
1. Request screenshot of actual form UI
2. Use screenshot to confirm exact labels
3. Update canonical structure with confirmed labels

### Challenge 4: Missing Picklist Options
**Problem:** Excel doesn't contain picklist option values
**Solution:**
1. Request screenshot of picklist dropdown in UI
2. Extract options from screenshot
3. Note that value codes may need to be confirmed from Dataverse

### Challenge 5: Complex Conditional Logic
**Problem:** Show/Hide logic has nested conditions or complex dependencies
**Solution:**
1. Break down into individual if-then rules
2. Document each condition separately
3. Create dependency diagram if needed
4. Note complex logic in "Notes" column

---

## Quality Checklist

Before finalizing a canonical structure document, verify:

- [ ] **Completeness**
  - [ ] All visible fields in HTML are documented
  - [ ] All logical names from XML are mapped
  - [ ] All subgrids are identified and documented
  - [ ] All condition flags are identified
  - [ ] All validation rules are captured

- [ ] **Accuracy**
  - [ ] Field labels match UI (verified with screenshots if needed)
  - [ ] Logical names match Dataverse schema
  - [ ] Field types are correct
  - [ ] Required status is accurate
  - [ ] Picklist options are complete (or noted as incomplete)

- [ ] **Consistency**
  - [ ] Section codes follow naming convention
  - [ ] Display order is sequential
  - [ ] Condition logic is clearly documented
  - [ ] Format is consistent across all steps

- [ ] **Documentation Quality**
  - [ ] All tables are properly formatted
  - [ ] Notes provide helpful context
  - [ ] Open items are clearly identified
  - [ ] PDF rendering notes are included

---

## Tools and Resources

### Required Tools
- Text editor (for reading HTML, XML, JavaScript)
- Excel viewer/editor (for extracting subgrid field data)
- Image viewer (for analyzing screenshots)
- Markdown editor (for creating canonical structure documents)

### Key Files Reference
- **Excel Data:** `Authorised Individual Specs Input/2511_DEV003_AI Form_ Targeted Tables & Columns.xlsx`
- **Input Files Location:** `Authorised Individual Specs Input/Step X.X/`
- **Output Files Location:** Root directory (e.g., `Authorised_Individual_Step_X.X_Canonical_Structure.md`)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024 | Initial methodology document |

---

## Notes

- This methodology is based on the analysis of Steps 0.1, 0.2, 0.3, 1.1, 2.1, 2.2, 2.3, and 2.4
- The process may need adjustment for future steps based on their complexity
- Always verify field properties against Dataverse schema when possible
- When in doubt, request screenshots or additional documentation from the user

---

**End of Methodology Document**

