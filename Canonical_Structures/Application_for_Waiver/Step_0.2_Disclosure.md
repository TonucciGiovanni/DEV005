# CANONICAL STRUCTURE - STEP 0.2 DISCLOSURE
# Form: Application for Waiver | Entity: cr5f7_applicationforawaiver
# Version: 1.0

## Document Information
- **Form Name:** Application for Waiver
- **Step:** 0.2 Disclosure
- **Primary Entity:** cr5f7_applicationforawaiver
- **Related Entities:** None (no subgrids)
- **CRM Form Name:** Disclosure

---

## Step Purpose
This step presents the DIFCA (Dubai International Financial Centre Authority) disclosure notice and requests user consent for information sharing between DFSA and DIFCA.

---

## Master Field Table

| Step | Section Code | Section Name | Display Order | Question/Field Label | Logical Name | Entity | Field Type | Required | Visible | Picklist Options | Validation Rule | Max Length | Default Value | Notes |
|------|-------------|--------------|---------------|---------------------|--------------|--------|------------|----------|---------|------------------|-----------------|------------|---------------|-------|
| 0.2 | GENERAL | General | 1 | Name | cr5f7_newcolumn | cr5f7_applicationforawaiver | String | Yes | No | - | - | - | - | System field, hidden from user |
| 0.2 | GENERAL | General | 2 | Owner | ownerid | cr5f7_applicationforawaiver | Owner | Yes | No | - | - | - | - | System field, hidden from user |
| 0.2 | DISCLOSURE | Disclosure of information to the Dubai International Financial Centre Authority (DIFCA) | 3 | Do you consent to the disclosure of the information in this application by the DFSA to the DIFCA? | cr5f7_doyouconsenttothedisclosureoftheinformat2 | cr5f7_applicationforawaiver | Picklist | No | Yes | I do not consent=356960000, I consent=356960001 | - | - | - | **User consent field** |

---

## Sections

### Section 1: General
- **Section Code:** GENERAL
- **Section Name:** General
- **XML ID:** title_introduction
- **Visible:** Yes (section visible, fields hidden)

**Fields:**
| Display Order | Field Label | Logical Name | Type | Required | Visible |
|---------------|-------------|--------------|------|----------|---------|
| 1 | Name | cr5f7_newcolumn | String | Yes | No |
| 2 | Owner | ownerid | Owner | Yes | No |

---

### Section 2: Disclosure of information to DIFCA
- **Section Code:** DISCLOSURE
- **Section Name:** Disclosure of information to the Dubai International Financial Centre Authority (DIFCA)
- **XML ID:** null_section_3
- **Visible:** Yes

**Fields:**
| Display Order | Field Label | Logical Name | Type | Required | Visible |
|---------------|-------------|--------------|------|----------|---------|
| 3 | Do you consent to the disclosure of the information in this application by the DFSA to the DIFCA? | cr5f7_doyouconsenttothedisclosureoftheinformat2 | Picklist | No | Yes |

---

## Condition Flags Registry

**None** - This step has no conditional show/hide logic.

---

## Show/Hide Logic Summary

**None** - All field visibility is static (no dynamic show/hide based on user input).

---

## Validation Rules

| Field | Rule Type | Rule | Error Message |
|-------|-----------|------|---------------|
| cr5f7_doyouconsenttothedisclosureoftheinformat2 | Optional | User may proceed without consent | - |

---

## Field Type Breakdown

| Field Type | Count |
|------------|-------|
| String | 1 |
| Owner | 1 |
| Picklist | 1 |
| **Total** | **3** |

---

## Visibility Summary

| Category | Count |
|----------|-------|
| Always Visible | 1 |
| Always Hidden | 2 |
| Conditionally Visible | 0 |
| **Total Fields** | **3** |

---

## Subgrids

**None** - This step has no subgrids.

---

## JavaScript Logic Analysis

### Source File: `Step 0.2Logic.txt`

**Logic Type:** UI Enhancement Only (Progress Bar)

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br></li><li class='stage'><span>General Requirements</span></li><li class='stage'><span>Specific Information</span></li></ol></div>");
});
```

**Purpose:** Adds a visual progress indicator showing the form steps.

**Show/Hide Logic:** None

---

## CRM Script Requirements

**No CRM script needed for this step** - There is no conditional show/hide logic to implement.

---

## Summary Statistics

| Metric | Value |
|--------|-------|
| **Total Fields** | 3 |
| **Visible Fields** | 1 |
| **Hidden Fields** | 2 |
| **Required Fields** | 2 (system fields only) |
| **Condition Flags** | 0 |
| **Conditional Fields** | 0 |
| **Subgrids** | 0 |
| **CRM Script Required** | No |

---

## Document Metadata
- **Generated:** December 25, 2024
- **Source Files:**
  - `Application_for_Waiver_Form/0.2_Disclosure/form.html`
  - `Application_for_Waiver_Form/0.2_Disclosure/formxml.xml`
  - `Application_for_Waiver_Form/0.2_Disclosure/Step 0.2Logic.txt`
- **Author:** AI Assistant
- **Status:** Complete

