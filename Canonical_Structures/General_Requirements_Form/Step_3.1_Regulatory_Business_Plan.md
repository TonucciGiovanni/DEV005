# Step 3.1 Regulatory Business Plan - Canonical Structure

## Overview
- **Step Number:** 3.1
- **Step Name:** Regulatory Business Plan
- **Entity:** `dfsa_regulatorybusinessplan` (linked to main form)
- **Purpose:** Capture regulatory business plan details including staffing, outsourcing, and unregulated activities

---

## Sections & Fields

### Section 1: Formal Regulatory Business Plan
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Applicant firm confirms it has a regulatory business plan | `dfsa_rbp_theapplicantfirmconfirmsthatithasareg` | Checkbox | **Cross-step** |
| In preparing RBP, have DFSA notes been followed? | `dfsa_rbp_inpreparingtheregulatorybusinessplanhav` | Radio (Yes/No) | Always Visible |
| Please provide explanation of why notes not followed | `dfsa_rbp_pleaseprovideanexplanationofwhyournotes` | Textarea | **Conditional** |
| Please upload a copy of the Regulatory Business Plan | `dfsa_rbp_pleaseprovideuploadacopyoftheregulatory` | File Upload | **Cross-step** |
| Briefly map the proposed business model | `dfsa_rbp_brieflymaptheproposedbusinessmodel` | Textarea | Always Visible |
| Main Competitors Subgrid | `Subgrid_new_1` | Subgrid | Always Visible |
| Considering expected competition, what makes business viable | `dfsa_rbp_consideringtheexpectedcompetitionwhatmak` | Textarea | Always Visible |

### Section 2: Unregulated Activities
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm undertake unregulated activities? | `dfsa_rbp_willtheapplicantfirmundertakeanyunregula` | Radio (Yes/No) | Always Visible |
| What percentage of time will be spent on unregulated | `dfsa_rbp_whatpercentageoftimewillbespentunderta` | Checkbox | **Conditional** |
| In general, what will these unregulated activities be | `dfsa_rbp_unregulatedactivities` | Multi-select Checkbox | **Conditional** |
| Please confirm telephone marketing approval | `cr5f7_pleaseconfirmthattheapplicantwillobtainprio` | Checkbox | **Conditional** |
| Please specify | `dfsa_rbp_pleasespecify` | Textarea | **Conditional** |

### Section 3: Human Resources
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Proposed Staffing Overview Subgrid | `Subgrid_new_2` | Subgrid | Always Visible |
| Total Staffing Subgrid | `Subgrid_new_3` | Subgrid | Always Visible |
| Recruitment Sources Subgrid | `Subgrid_new_4` | Subgrid | Always Visible |
| Please tick to confirm staff will have employment contract | `dfsa_rbf_pleaseticktoconfirmthatallstaffwillbe` | Checkbox | Always Visible |
| How will client facing staff be remunerated | `dfsa_rbp_howwillclientfacingstaffberemunerated` | Multi-select Checkbox | Always Visible |
| Please specify (client facing) | `dfsa_rbb_pleasespecifyhowwillclientfacingstaffbe` | Text | **Conditional** |
| How will non-client facing staff be remunerated | `dfsa_rbp_howwillnonclientfacingstaffberemunerate` | Multi-select Checkbox | Always Visible |
| Please specify (non-client facing) | `dfsa_rbp_pleasespecifyhowwillnonclientfacingstaf` | Text | **Conditional** |
| Describe how remuneration policies will not encourage risk | `dfsa_describehowyouwillensurethatremunerationpol` | Textarea | **Conditional** |
| Please tick to confirm remuneration structure per GEN 5.3.31 | `dfsa_pleaseticktoconfirmthattheapplicantfirmhas` | Checkbox | **Conditional** |
| Please upload proposed staff organisation chart | `dfsa_pleaseuploadaproposedstafforganisationchart` | File Upload | Always Visible |

### Section 4: Outsourcing
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will any Licensed function be outsourced? | `dfsa_willanylicensedfunctionneoutsourced` | Radio (Yes/No) | Always Visible |
| Licensed Function Subgrid | `RBP_O_Licensed_Function_table` | Subgrid | **Conditional** |
| Will any key services be provided by Group/related? | `dfsa_willanykeyservicesbeoutsourcedorprovidedby` | Radio (Yes/No) | Always Visible |
| Outsourced Key Services Subgrid | `RBP_O_OutsourAced_key_services_table` | Subgrid | **Conditional** |
| Please provide overview of outsourcing arrangements | `dfsa_pleaseprovideoverviewofoutsourcingarrangement` | Textarea | **Conditional** |

---

## Show/Hide Logic Rules

### Rule 1: Unregulated Activities - Main Toggle
**Trigger:** `dfsa_rbp_willtheapplicantfirmundertakeanyunregula`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_rbp_whatpercentageoftimewillbespentunderta`, `dfsa_rbp_unregulatedactivities` | Show |
| No (`_0`) | Above + `dfsa_rbp_pleasespecify`, `cr5f7_pleaseconfirmthattheapplicantwillobtainprio` | Hide |

### Rule 2: Unregulated Activities - Other Selected
**Trigger:** `dfsa_rbp_unregulatedactivities` checkbox with label "Other"

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| "Other" checked | `dfsa_rbp_pleasespecify` | Show |
| "Other" unchecked | Above field | Hide |

### Rule 3: Unregulated Activities - Telephone Marketing
**Trigger:** `dfsa_rbp_unregulatedactivities` checkbox with label "Telephone marketing"

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| "Telephone marketing" checked | `cr5f7_pleaseconfirmthattheapplicantwillobtainprio` | Show |
| "Telephone marketing" unchecked | Above field | Hide |

### Rule 4: DFSA Notes Not Followed
**Trigger:** `dfsa_rbp_inpreparingtheregulatorybusinessplanhav`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| No (`_0`) | `dfsa_rbp_pleaseprovideanexplanationofwhyournotes` | Show |
| Yes (`_1`) | Above field | Hide |

### Rule 5: Licensed Function Outsourced
**Trigger:** `dfsa_willanylicensedfunctionneoutsourced`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `RBP_O_Licensed_Function_table` | Show |
| No (`_0`) | Above subgrid | Hide |

### Rule 6: Key Services Outsourced
**Trigger:** `dfsa_willanykeyservicesbeoutsourcedorprovidedby`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `RBP_O_OutsourAced_key_services_table` | Show |
| No (`_0`) | Above subgrid | Hide |

### Rule 7: Outsourcing Overview (OR Logic)
**Triggers:** `dfsa_willanylicensedfunctionneoutsourced` OR `dfsa_willanykeyservicesbeoutsourcedorprovidedby`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Either Yes (`_1`) | `dfsa_pleaseprovideoverviewofoutsourcingarrangement` | Show |
| Both No (`_0`) | Above field | Hide |

### Rule 8: Client Facing - Other Remuneration
**Trigger:** `dfsa_rbp_howwillclientfacingstaffberemunerated` checkbox value `356960006`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960006` (Other) checked | `dfsa_rbb_pleasespecifyhowwillclientfacingstaffbe` | Show |
| Not checked | Above field | Hide |

### Rule 9: Non-Client Facing - Other Remuneration
**Trigger:** `dfsa_rbp_howwillnonclientfacingstaffberemunerate` checkbox value `356960006`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960006` (Other) checked | `dfsa_rbp_pleasespecifyhowwillnonclientfacingstaf` | Show |
| Not checked | Above field | Hide |

### Rule 10: Commission-based Remuneration (OR Logic with Toggle)
**Triggers:** `dfsa_rbp_howwillclientfacingstaffberemunerated` OR `dfsa_rbp_howwillnonclientfacingstaffberemunerate` checkbox value `356960001`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Either `356960001` (Commission) checked | `dfsa_describehowyouwillensurethatremunerationpol` | Show |
| Either `356960001` (Commission) checked | `dfsa_pleaseticktoconfirmthattheapplicantfirmhas` | Hide |
| Neither checked | `dfsa_describehowyouwillensurethatremunerationpol` | Hide |
| Neither checked | `dfsa_pleaseticktoconfirmthattheapplicantfirmhas` | Show |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### RBP Confirmation Checkbox
**Source:** `dfsa_3_financialservicesbusinesssectors` AND FSA fields

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND (FSA2, FSA4, FSA5, FSA7, FSA8, FSA9, FSA10, FSA12 has value) | `dfsa_rbp_theapplicantfirmconfirmsthatithasareg` | Show |
| Sector = `356960004` | `dfsa_rbp_theapplicantfirmconfirmsthatithasareg` | Show |
| Otherwise | Above | Hide |

### RBP Upload Field
**Source:** `dfsa_3_financialservicesbusinesssectors` AND FSA fields

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND (FSA1, FSA3, FSA6, FSA11, FSA13, FSA14, FSA15, FSA16, FSA17, FSA18, FSA19 has value) | `dfsa_rbp_pleaseprovideuploadacopyoftheregulatory` | Show |
| Sector in [`356960001`, `356960002`, `356960003`, `356960005`, `356960006`, `356960007`] | `dfsa_rbp_pleaseprovideuploadacopyoftheregulatory` | Show |
| Otherwise | Above | Hide |

---

## Subgrids

| Subgrid ID | Entity | Purpose | Visibility |
|------------|--------|---------|------------|
| `Subgrid_new_1` | `dfsa_rbp_frbp_applicant_firm_main_competitors` | Main Competitors | Always |
| `Subgrid_new_2` | `dfsa_31rbp_humanresources_subgrid41` | Proposed Staffing Overview | Always |
| `Subgrid_new_3` | `dfsa_rbp_hr_staffing` | Total Staffing | Always |
| `Subgrid_new_4` | `dfsa_rbp_hr_recruited` | Recruitment Sources | Always |
| `RBP_O_Licensed_Function_table` | `dfsa_rbp_o_licensed_function_table` | Licensed Function Outsourcing | **Conditional** |
| `RBP_O_OutsourAced_key_services_table` | `dfsa_rbp_o_outsourced_key_services_table` | Key Services Outsourcing | **Conditional** |

---

## Picklist Values (from Excel)

### Client/Non-Client Facing Remuneration Options
| Value | Label |
|-------|-------|
| `356960000` | Salary only |
| `356960001` | Commission based |
| `356960002` | Bonus |
| `356960003` | Profit share |
| `356960004` | Carried interest |
| `356960005` | Shares/options |
| `356960006` | Other |

---

## Notes
1. **6 subgrids** - Most subgrid-heavy common step
2. Rule 10 creates inverse relationship: Commission selected → Show risk description, Hide confirmation; No commission → Hide risk description, Show confirmation
3. Unregulated activities uses label-based detection for "Other" and "Telephone marketing" (not value-based)
4. Cross-step logic determines visibility of the main confirmation checkbox and upload field based on sector and FSA selections
5. Two outsourcing subgrids share the same OR logic for the overview field

