# Authorised Individual Form - CRM Deployment Guide

## Overview

This guide explains how to deploy the JavaScript web resources for the Authorised Individual model-driven form in Dynamics 365 / Power Apps.

---

## Main Script

| File Name | Handler Namespace | Function | Show/Hide Rules |
|-----------|------------------|----------|-----------------|
| `AuthorisedIndividualFormHandler.js` | `AuthorisedIndividualFormHandler` | `onLoad` | **42 rules** |

**This is the single consolidated script for the main Authorised Individual form.**

---

## Show/Hide Rules Summary (42 Total)

### Step 1.1: Application Information (9 Rules)
| Rule | Trigger Field | Action |
|------|---------------|--------|
| 1 | `dfsa_ai_isthecandidateapplyingonbehalfofarepres` | Toggle Rep Office Functions / Licensed Functions section |
| 2 | `dfsa_hasthecandidatepreviouslyheldauthorisedindiv` | Show Candidate Selection lookup |
| 3 | `dfsa_hasthecandidateeverusedothernamesorchanged` | Show name change detail fields |
| 4 | `cr5f7_howlonghasthecandidateresidedattheabov` | Show Previous Address section (< 3 years) |
| 5 | `new_ai_doyouhaveproposedstartingdate` | Toggle Start Date / Explanation |
| 6 | `dfsa_pleaseselectthelicensedfunctiontobecarried` | Cascade: Director/Partner→Q24+Q25, SM→Q24, RO→Q26-28 |
| 7 | `dfsa_ml_*` checkboxes | Mutually exclusive mandatory functions |
| 8 | `dfsa_doesthecandidateholdorhaspreviouslyheldin` | Show Regulator, Date, License Details subgrid |
| 9 | `dfsa_regulator` | Show "Other" details field |

### Step 2.2: Applicant Qualifications (6 Rules)
| Rule | Trigger Field | Action |
|------|---------------|--------|
| 10 | `dfsa_doesthecandidatehaveanyhighereducationalawa` | Show Higher Education subgrid |
| 11 | `dfsa_doesthecandidatehaveanyprofessionalqualifica` | Show Professional Qualifications subgrid |
| 12 | `dfsa_doesthecandidatehaveanyotherrelevantqualifi` | Show Other Qualifications subgrid |
| 13 | `dfsa_doesthecandidatehaveanycurrentprofession22` | Show Professional Memberships subgrid |
| 14 | `dfsa_hasthecandidatepreviouslyworkedinthedifc` | Toggle DIFC Overview / Knowledge fields |
| 15 | `dfsa_hasthecandidatepreviouslyworkedinasimilarr` | Toggle Years Experience / Acquisition fields |

### Step 2.3: Other Holdings (1 Rule)
| Rule | Trigger Field | Action |
|------|---------------|--------|
| 16 | `dfsa_doesthecandidatecurrentlyholdorhasthecand` | Show Other Holdings subgrid |

### Step 2.4: Outsourcing (3 Rules)
| Rule | Trigger Field | Action |
|------|---------------|--------|
| 17 | `cr5f7_isthecandidateapplyingasanoutsourcedindivid` | Show Provider, Subgrid, Explanation |
| 18 | `cr5f7_nameofexternaloutsourcedserviceprovider` | Show "Other" specify field |
| 19 | (Part of 17) | Competence explanation visibility |

### Step 3.1: Fit and Proper (19 Rules)
| Rule | Category | Count | Pattern |
|------|----------|-------|---------|
| 20-33 | Regulatory Disclosures | 14 | Yes → Show explanation |
| 34-37 | Legal Disclosures | 4 | Yes → Show explanation |
| 38 | Other Information | 1 | Yes → Show explanation + file upload |

### Step 3.2: Declaration (4 Rules)
| Rule | Trigger Field | Action |
|------|---------------|--------|
| 39 | `dfsa_ifnoisselectedanelectronicsignaturemustbe` | Toggle Candidate Signature / File Upload |
| 40 | `dfsa_pleaseselectthebasisofyourauthoritytosign` | Show "Other" details field |
| 41 | `dfsa_alternativelyisanuploaded` | Toggle Firm Signature / File Upload |
| 42 | `dfsa_ai_pleaseindicatethefunctionsthecandidate` | Show Rep Office Acknowledgments (cross-step) |

---

## Deployment Options

### Option A: Single Consolidated File (Recommended)

Use `AuthorisedIndividualFormHandler.js` for all logic in one file.

**Advantages:**
- Simpler deployment (one library, one handler)
- Easier maintenance
- All logic in one place

### Option B: Individual Step Files

Use separate files for each step, useful if you need to debug specific steps.

**Advantages:**
- Granular control
- Smaller file sizes
- Easier to isolate issues

---

## Step-by-Step Deployment

### Step 1: Create Web Resource

1. Navigate to **Power Apps** → **Solutions**
2. Open your solution (e.g., `DFSA`)
3. Click **New** → **More** → **Web Resource**
4. Fill in the details:

| Field | Value (Consolidated) | Value (Individual Example) |
|-------|---------------------|----------------------------|
| Display Name | `Authorised Individual Form Handler` | `AI Step 2.2 Qualifications Logic` |
| Name | `dfsa_AuthorisedIndividualFormHandler` | `dfsa_AuthorisedIndividualStep22QualificationsLogic` |
| Type | **JavaScript (JS)** | **JavaScript (JS)** |

5. Click **Choose File** and upload the `.js` file
6. Click **Save**
7. Click **Publish**

### Step 2: Add Library to Form

1. In your solution, navigate to **Tables** → **Authorised Individual** → **Forms**
2. Open the main form (`Information` or your custom form)
3. Click **Form Properties** (or **Switch to classic** → **Form Properties**)
4. Under **Form Libraries**, click **Add**
5. Search for your web resource name (e.g., `dfsa_AuthorisedIndividualFormHandler`)
6. Select it and click **Add**

### Step 3: Configure OnLoad Event

1. Still in Form Properties, under **Event Handlers**
2. Find **Form** → **OnLoad**
3. Click **+ Add**
4. Configure the handler:

| Property | Value (Consolidated) | Value (Individual Example) |
|----------|---------------------|----------------------------|
| Library | `dfsa_AuthorisedIndividualFormHandler` | `dfsa_AuthorisedIndividualStep22QualificationsLogic` |
| Function | `AuthorisedIndividualFormHandler.onLoad` | `QualificationsHandler.onLoad` |
| Enabled | ✅ Yes | ✅ Yes |
| Pass execution context as first parameter | ✅ **Yes** | ✅ **Yes** |

5. Click **Done**

### Step 4: Save and Publish

1. Click **Save**
2. Click **Publish**
3. Refresh the form to test

---

## Handling Subgrids

The scripts control subgrid visibility using the `setControlVisible()` function. The subgrids must have matching names in the CRM form.

### Subgrid Names Required in CRM Form

| Subgrid Name | Step | Entity | Purpose |
|--------------|------|--------|---------|
| `Subgrid_new_1` | 2.2 | `dfsa_authorised_individual_aiciq` | Higher Education |
| `Subgrid_new_2` | 2.2 | `dfsa_authorised_individual_aiciq96` | Professional Qualifications |
| `Subgrid_new_3` | 2.2 | `dfsa_authorised_individual_aiciq99` | Other Qualifications |
| `Subgrid_new_4` | 2.2 | `dfsa_authorised_individual_aiciq102` | Professional Memberships |
| `Other_Holdings_Matrix` | 2.3 | `dfsa_roaf_authorised_individual_opohq117` | Other Holdings |
| `Subgrid_Outsourced_positions` | 2.4 | `dfsa_ai_outsourcing_q114` | Outsourced Positions |
| `License_Details` | 1.1 | `dfsa_roaf_authorised_individual_aiciq28` | Licence Details |

**To rename a subgrid in the form designer:**
1. Select the subgrid in the form designer
2. In the Properties panel, find **Name** field
3. Enter the exact name from the table above
4. Save and publish

---

## Subgrid Entity Forms

If the entities in the subgrids have their own show/hide logic, you need to:

1. Create a separate web resource for that entity's form logic
2. Attach it to the entity's **Quick Create Form** or **Main Form**

Example: `AuthorisedIndividualCareerHistoryLogic.js` is for the Career History entity's own form.

---

## Initial Field Visibility

Fields that should be **hidden by default** in the form designer:

### Step 1.1 - Application Information
- `dfsa_ai_pleaseindicatethefunctionsthecandidate` (Rep Office Functions)
- `cr5f7_pleaseselectcandidateup` (Select Candidate)
- `dfsa_stateothernames`, `dfsa_nameinnativelanguageifapplicable`, `cr5f7_datenamechanged1`, `dfsa_reasonforchangeofname` (Name Change fields)
- `dfsa_buildingnamenumber`, `dfsa_postcode_pobox`, `dfsa_country2` (Previous Address fields)
- `cr5f7_whatisthecandidatesproposedstartingdate`, `new_ai_pleaseexplain` (Start Date fields)
- `dfsa_regulator`, `dfsa_datestarted`, `dfsa_regulatorrownumberinq28pleaseprovidedet` (Licence fields)

### Step 2.2 - Qualifications
- `dfsa_pleaseprovideanoverviewofdifcexperience` (DIFC Overview)
- `dfsa_pleaseexplainhowthecandidatewillobtainrelev` (DIFC Knowledge)
- `dfsa_howmanyyearsexperiencedoesthecandidatehave` (Years Experience)
- `dfsa_howwillthecandidateobtaintherelevantexperie` (Experience Acquisition)

### Step 2.4 - Outsourcing
- `cr5f7_nameofexternaloutsourcedserviceprovider` (External Provider)
- `cr5f7_pleasespecify` (Please Specify)
- `dfsa_4_pleaseprovideanexplanationtodemonstrate` (Competence Explanation)

### Step 3.1 - Fit and Proper
- All explanation fields (`dfsa_pleaseprovideadetailedexplanation`, `cr5f7_q123pleaseprovideadetailedexplanation`, etc.)
- `dfsa_pleaseuploadanysupportingdocuments` (File Upload)

### Step 3.2 - Declaration
- `dfsa_uploadafilecandidate` (Candidate File Upload)
- `dfsa_pleaseprovidedetails` (Authority Details)
- `dfsa_uploadafilecandidate2` (Firm File Upload)
- `dfsa_iacknowledgethatarepresentativeofficeisper2`, `dfsa_iacknowledgethatasaprincipalrepresentative2` (Rep Office Acknowledgments)

---

## Debugging

### Enable Console Logging

Set `DEBUG = true` in the script (already enabled by default).

Open browser Developer Tools (F12) → Console tab to see:
```
[AIForm] === Authorised Individual Form OnLoad ===
[AIForm] Registering all event handlers...
[AIForm] Setting initial visibility for all steps...
[AIForm] === OnLoad Complete ===
```

### Common Issues

| Issue | Solution |
|-------|----------|
| Fields not hiding | Verify field logical names match exactly |
| Subgrid not hiding | Verify subgrid name in form designer matches code |
| Handler not firing | Ensure "Pass execution context" is checked |
| Script not loading | Check web resource is published and added to form |

---

## Testing Checklist

- [ ] Form loads without JavaScript errors
- [ ] Console shows OnLoad messages
- [ ] Yes/No questions show/hide dependent fields
- [ ] Subgrids show/hide based on trigger questions
- [ ] Mutually exclusive fields work correctly
- [ ] Required level changes when fields show/hide
- [ ] Cross-step logic works (e.g., Declaration acknowledgments)

---

## Summary

1. **Upload** the web resource file(s)
2. **Add** to form as library
3. **Configure** OnLoad event with execution context
4. **Verify** subgrid names match
5. **Set** default visibility for conditional fields to hidden
6. **Publish** and test

For questions or issues, refer to the canonical structure documentation in `Canonical_Structures/Authorised_Individual_Form/`.

