# Subgrid Scripts - Deployment Guide

## Overview

This guide covers the deployment of CRM Web Resource scripts for subgrid entity forms. These scripts handle show/hide logic within the subgrid popup forms (quick create/edit forms).

**Important:** Each script must be attached to BOTH the Quick Create form (for adding new records) AND the Main form (for editing existing records).

---

## Subgrids Summary

### Authorised Individual Form Subgrids

| Script File | Entity | Used In | Rules |
|-------------|--------|---------|-------|
| `AILicenseDetailsFormHandler.js` | `dfsa_roaf_authorised_individual_aiciq28` | AI Step 1.1 | 1 rule |
| `AICareerHistoryFormHandler.js` | `dfsa_roaf_authorised_individual_chccq30` | AI Step 2.1 | 5 rules |
| `AIOtherHoldingsFormHandler.js` | `dfsa_roaf_authorised_individual_opohq117` | AI Step 2.3 | 2 rules |

### OPR Form Subgrids

| Script File | Entity | Used In | Rules |
|-------------|--------|---------|-------|
| `OPRInPrincipalConditionsFormHandler.js` | `dfsa_inprincipalconditions` | OPR Step 1.1 | 1 rule |

### Application for Waiver Form Subgrids

| Script File | Entity | Used In | Rules |
|-------------|--------|---------|-------|
| `AFWWaiverSubgridFormHandler.js` | (Waiver requirements entity) | AFW Step 1.1 | 2 rules |

**Note:** The Risk Subgrid in Step 1.2 has NO show/hide logic (placeholders only).

## Subgrids Without Scripts (No Show/Hide Logic)

The following subgrids do not require CRM scripts as they only have placeholder text and date validation in Power Pages (handled differently in CRM):

| Entity | Used In | Notes |
|--------|---------|-------|
| `dfsa_roaf_authorised_individual_aiciq12` | Step 1.1 | Passport/Identity - date validation only |
| `dfsa_roaf_authorised_individual_aiciq13` | Step 1.1 | Citizenship - date validation only |
| `dfsa_authorised_individual_aiciq` | Step 2.2 | Higher Education - placeholders only |
| `dfsa_authorised_individual_aiciq96` | Step 2.2 | Prof. Qualifications - placeholders only |
| `dfsa_authorised_individual_aiciq99` | Step 2.2 | Other Qualifications - placeholders only |
| `dfsa_authorised_individual_aiciq102` | Step 2.2 | Prof. Memberships - placeholders only |
| `dfsa_ai_outsourcing_q114` | Step 2.4 | Outsourcing - date validation only |

---

## Deployment Steps

### Step 1: Upload Web Resources

For each subgrid script:

1. Navigate to **Power Apps** → **Solutions** → Your Solution
2. Click **+ New** → **More** → **Web resource**
3. Fill in the details:

| Field | Value Example |
|-------|---------------|
| Display name | AI License Details Form Handler |
| Name | `dfsa_/scripts/AILicenseDetailsFormHandler.js` |
| Type | JavaScript (JS) |

4. Click **Upload** and select the JS file
5. Click **Save** then **Publish**

### Step 2: Add to Entity Forms

For each entity that needs a script:

1. Navigate to **Tables** → Find the entity (e.g., `dfsa_roaf_authorised_individual_aiciq28`)
2. Click **Forms**
3. Open the **Quick Create** form (if exists) or **Main** form
4. Click **Form Properties** (or the gear icon in classic editor)

### Step 3: Configure Form Events

1. In Form Properties, go to **Events** tab
2. Under **Form Libraries**, click **+ Add library**
3. Search for and select your web resource (e.g., `dfsa_/scripts/AILicenseDetailsFormHandler.js`)
4. Under **Event Handlers**, for the **OnLoad** event:
   - Click **+ Add**
   - Library: Select your library
   - Function: Enter the handler function name (e.g., `AILicenseDetailsFormHandler.onLoad`)
   - Check **Pass execution context as first parameter**
5. Click **OK** to save

### Step 4: Set Default Field Visibility (Optional)

In the form designer, you can optionally set conditional fields to be hidden by default:

1. Select the field on the form
2. In properties panel, find **Visibility** or **Hide** setting
3. Set to hidden by default

**Note:** The JavaScript will handle visibility, but setting defaults in the designer provides a fallback.

---

## Script Details

### 1. AILicenseDetailsFormHandler.js

**Entity:** `dfsa_roaf_authorised_individual_aiciq28` (License/Registration Details)

**OnLoad Function:** `AILicenseDetailsFormHandler.onLoad`

**Rules:**
| # | Trigger Field | Condition | Target Field | Action |
|---|---------------|-----------|--------------|--------|
| 1 | `dfsa_regulator` | = "Other" (356960087) | `dfsa_regulatorrownumberinq28pleaseprovidedet` | Show & Required |

---

### 2. AICareerHistoryFormHandler.js

**Entity:** `dfsa_roaf_authorised_individual_chccq30` (Career History Records)

**OnLoad Function:** `AICareerHistoryFormHandler.onLoad`

**Rules:**
| # | Trigger Field | Condition | Target Field(s) | Action |
|---|---------------|-----------|-----------------|--------|
| 1 | `dfsa_activity` | = "Other" (356960008) | `dfsa_pleaseexplainactivity` | Show & Required |
| 2 | `dfsa_activity` | = "Self Employed" (356960001) | 13 employer fields + `dfsa_iswasregulated` | Show |
| 3 | `dfsa_reasonforleaving` | = "Other" (356960004) | `dfsa_pleaseexplainreasonforleaving` | Show & Required |
| 4 | `dfsa_iswasregulated` | = Yes | `dfsa_pleaseselect` | Show & Required |
| 5 | `dfsa_pleaseselect` | = "Other" (356960087) | `dfsa_pleaseprovidedetailsoftheregulator` | Show & Required |

**Self-Employed Fields (shown when Activity = Self Employed):**
- `dfsa_activitiesundertakenbyemployer`
- `dfsa_buildingnamenumber`
- `dfsa_streetname`
- `dfsa_district`
- `dfsa_city`
- `dfsa_postcodepobox`
- `dfsa_telephonenumber`
- `dfsa_contactpersonwithinemployer`
- `dfsa_positiontitleofcontactperson`
- `dfsa_contacttelephonenumber`
- `dfsa_contactemailaddress`
- `dfsa_pleaseprovidedetailsofyouractivitieswithn`
- `dfsa_iswasregulated`

---

### 3. AIOtherHoldingsFormHandler.js

**Entity:** `dfsa_roaf_authorised_individual_opohq117` (Other Holdings Matrix)

**OnLoad Function:** `AIOtherHoldingsFormHandler.onLoad`

**Rules:**
| # | Trigger Field | Condition | Target Field | Action |
|---|---------------|-----------|--------------|--------|
| 1 | `dfsa_regulated` | = Yes | `dfsa_regulator` | Show & Required |
| 2 | `dfsa_anypotentialconflictofinterest` | = Yes | `dfsa_potentialconflictclarification` | Show & Required |

---

### 4. OPRInPrincipalConditionsFormHandler.js

**Entity:** `dfsa_inprincipalconditions` (In Principal Conditions)

**OnLoad Function:** `OPRInPrincipalConditionsFormHandler.onLoad`

**Rules:**
| # | Trigger Field | Condition | Target Field | Action |
|---|---------------|-----------|--------------|--------|
| 1 | `dfsa_ipc_inprincipalconditionsmatrix` | = 612320011 | `dfsa_ipc_pleasestatetheinprincipalcondition` | Show & Required |

---

### 5. AFWWaiverSubgridFormHandler.js

**Entity:** (Waiver Requirements Subgrid Entity)

**OnLoad Function:** `AFWWaiverSubgridFormHandler.onLoad`

**Rules:**
| # | Trigger Field | Condition | Target Field(s) | Action |
|---|---------------|-----------|-----------------|--------|
| 1 | `dfsa_requirement` | = 0 (Waived completely) | `dfsa_rulecomplianceexplanation` | Show & Required |
| 2 | `dfsa_requirement` | = 1 (Modified) | `dfsa_rulemodificationcomplianceexplanation`, `dfsa_rulemodificationdraft` | Show & Required |
| 3 | `dfsa_precedentrelief` | = Yes (true) | `dfsa_waivermodificationprecedentdetails` | Show & Required |

---

## Testing Checklist

### For Each Subgrid Form:

- [ ] Open a parent record (Authorised Individual)
- [ ] Click "+" on the subgrid to open quick create form
- [ ] Verify conditional fields are hidden on load
- [ ] Change trigger field to the condition value
- [ ] Verify conditional fields appear
- [ ] Verify conditional fields become required
- [ ] Change trigger field away from condition value
- [ ] Verify conditional fields are hidden again
- [ ] Save the record and verify data is saved correctly
- [ ] Edit an existing record and verify visibility is correct based on saved values

### Q28 License Details Testing:
- [ ] Default: `dfsa_regulatorrownumberinq28pleaseprovidedet` hidden
- [ ] Select "Other" regulator: field appears and is required
- [ ] Select different regulator: field hidden

### Q30 Career History Testing:
- [ ] Default: All conditional fields hidden
- [ ] Activity = "Other": explain activity field appears
- [ ] Activity = "Self Employed": 13 employer fields + regulated field appear
- [ ] With Self Employed + Regulated = Yes: regulator dropdown appears
- [ ] With Self Employed + Regulated = Yes + Regulator = "Other": details field appears
- [ ] Reason for Leaving = "Other": explain reason field appears

### Q117 Other Holdings Testing:
- [ ] Default: `dfsa_regulator` and conflict clarification hidden
- [ ] Regulated = Yes: `dfsa_regulator` dropdown appears
- [ ] Regulated = No: `dfsa_regulator` dropdown hidden
- [ ] Has Conflict = Yes: conflict clarification field appears
- [ ] Has Conflict = No: conflict clarification field hidden

### OPR In Principal Conditions Testing:
- [ ] Default: `dfsa_ipc_pleasestatetheinprincipalcondition` hidden
- [ ] Select option 612320011: field appears and is required
- [ ] Select different option: field hidden

### AFW Waiver Subgrid Testing:
- [ ] Default: All conditional fields hidden
- [ ] Requirement = "Waived completely": `dfsa_rulecomplianceexplanation` appears, others hidden
- [ ] Requirement = "Modified": `dfsa_rulemodificationcomplianceexplanation` + `dfsa_rulemodificationdraft` appear
- [ ] Precedent Relief = Yes: `dfsa_waivermodificationprecedentdetails` appears
- [ ] Precedent Relief = No: `dfsa_waivermodificationprecedentdetails` hidden

---

## Troubleshooting

### Script Not Executing
1. Check browser console (F12) for errors
2. Verify web resource is published
3. Verify library is added to form
4. Verify OnLoad event is configured with correct function name
5. Verify "Pass execution context" is checked

### Fields Not Showing/Hiding
1. Check console for log messages (DEBUG = true in scripts)
2. Verify field logical names match CRM schema
3. Verify fields exist on the form
4. Check for multiple controls bound to same field

### Option Set Values Don't Match
1. Verify option set values in CRM match the script constants
2. Check if option sets were customized after initial setup
3. Update script constants if values differ

---

## Notes for Verification

Before deployment, please verify field names against the actual CRM entity forms if any issues arise.

### Q117 Other Holdings - Verified Fields
- `dfsa_regulator` - for regulated=Yes conditional ✅
- `dfsa_potentialconflictclarification` - for conflict=Yes conditional (verify this field name)

