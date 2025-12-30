# Step 2.5 Insurance Intermediation & Management - Canonical Structure

## Overview
- **Step Number:** 2.5
- **Step Name:** Insurance Intermediation & Management
- **Entity:** `dfsa_InsuranceIntermediationInsuranceManagement` (separate entity linked to main form)
- **Purpose:** Capture insurance intermediation and management activities

---

## Sections & Fields

### Section 1: Insurance Intermediation (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please tick to clarify which intermediating | `dfsa_pleasetickthosethatapplytoclarifywhic` | Multi-select Checkbox | Always Visible |
| Please provide further details (Other) | `dfsa_pleaseprovidefurtherdetails` | Textarea | **Conditional** |
| Please tick to state which classes | `dfsa_pleasetickthosethatapplytostatewhichclasse` | Multi-select Checkbox | Always Visible |
| Please provide further details (Other classes) | `dfsa_pleaseprovidefurtherdetails` | Textarea | **Conditional** |
| Will you enter into insurance agency agreements? | `dfsa_willyouenterintoinsuranceagencyagreements` | Radio (Yes/No) | Always Visible |
| Insurer Intermediation Subgrid1 | `Insurer_Intermediation_Subgrid1` | Subgrid | **Conditional** |
| Please tick to show if you will be | `dfsa_pleasetickthosethatapplytoshowifyouwillb` | Multi-select Checkbox | Always Visible |
| Please provide details of proposed pricing activities | `dfsa_pleaseprovidedetailsoftheproposedpricingact` | Textarea | **Conditional** |
| Please provide details of proposed claims management | `dfsa_pleaseprovidedetailsoftheproposedclaimsmana` | Textarea | **Conditional** |
| Please provide details of proposed placement | `dfsa_pleaseprovidedetailsoftheproposedplacement` | Textarea | **Conditional** |
| Please provide details of proposed underwriting | `dfsa_pleaseprovidedetailsoftheproposeunderwriting` | Textarea | **Conditional** |
| Please provide details of proposed ongoing services | `dfsa_pleaseprovidedetailsoftheproposedprovidinga` | Textarea | **Conditional** |
| Please clarify if acting as insurance agent | `dfsa_pleaseclarifyifyouwillbeactingasaninsuran` | Multi-select | Always Visible |
| Insurance Agency Subgrid | `Subgrid_new_1` | Subgrid | **Conditional** |
| Insurance Intermediation Subgrid2 | `Insurance_Intermediation_Subgrid2` | Subgrid | Always Visible |

### Section 2: Insurance Management (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please tick to clarify which types | `dfsa_pleasetickthosethatapplytoclarifywhichoft` | Multi-select Checkbox | Always Visible |
| Please provide further details (Insurance Mgmt) | `dfsa_pleaseprovidefurtherdetailsinsurancemanagemen` | Textarea | **Conditional** |
| Please tick to clarify which classes | `dfsa_pleasetickthosethatapplytoclarifywhichclas` | Multi-select Checkbox | Always Visible |
| Please provide further details (Classes) | `dfsa_pleaseprovidefurtherdetailsinsurancemanagemen` | Textarea | **Conditional** |
| Will you enter into insurance management agreements? | `dfsa_willyouenterintoinsurancemanagement` | Radio (Yes/No) | Always Visible |
| Insurer Management Subgrid3 | `Insurer_Management_Subgrid3` | Subgrid | **Conditional** |
| Insurance Management Subgrid4 | `Insurance_Management_Subgrid4` | Subgrid | Always Visible |

### Section 3: Long Term Insurance Endorsement (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| With respect to advising or arranging rights under | `dfsa_withrespecttoadvisingonorarrangingrightsun` | Radio (Yes/No) | Always Visible |
| Please provide a description of their expertise | `dfsa_pleaseprovideadescriptionoftheirexpertise` | Textarea | **Conditional** |

### Section 4: Holding Insurance Monies (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| If seeking Holding Insurance Monies conflicts | `dfsa_asyouareseekinginsuranceintermediationandin` | Textarea | Always Visible |
| Please fully explain the rationale | `dfsa_pleasefullyexplaintherationaleforseekingah` | Textarea | Always Visible |
| Is the above rationale formally documented? | `dfsa_istheaboverationaleformallydocumentedinyour` | Radio (Yes/No) | Always Visible |
| Please explain why not formally documented | `dfsa_pleaseexplainwhyaboverationalefullydocumente` | Textarea | **Conditional** |
| Have you identified an Eligible Bank? | `dfsa_haveyouidentifiedaneligiblebankwhereyouwil` | Radio (Yes/No) | Always Visible |
| Please provide details of the Bank and Account | `dfsa_pleaseprovidedetailsofthebankandaccount` | Textarea | **Conditional** |
| Please explain why Eligible Bank not identified | `dfsa_pleaseexplainwhyaneligiblebankhasnotbeeni` | Textarea | **Conditional** |
| Have arrangements been made for producing insurance monies? | `dfsa_havearrangementsbeenmadeforproducinganinsur` | Radio (Yes/No) | Always Visible |
| Please provide details of the Auditor | `dfsa_pleaseprovidedetailsoftheauditor` | Textarea | **Conditional** |
| Please provide an explanation | `dfsa_pleaseprovideanexplanation` | Textarea | **Conditional** |
| Have appropriate staff been recruited? | `dfsa_haveappropriatestaffbeenrecruited` | Radio (Yes/No) | Always Visible |
| Please provide an explanation and indication when recruited | `dfsa_pleaseprovideanexplanationandindicationupon` | Textarea | **Conditional** |
| Please provide overview of recruitment process | `dfsa_pleaseprovideanoverviewoftherecruitmentproc` | Textarea | **Conditional** |
| Please briefly describe how staff will be trained | `dfsa_pleasebrieflydescribehowstaffwillbetrained` | Textarea | **Conditional** |
| Briefly describe senior management responsibilities | `dfsa_brieflydescribeseniormanagementsresponsibilit` | Textarea | **Conditional** |
| Please upload process flowchart | `dfsa_pleaseuploadaprocessflowchartforhowinsuran` | File Upload | **Conditional** |
| Holding Insurance Monies Subgrid5 | `Holding_Insurance_Monies_Subgrid5` | Subgrid | Always Visible |

---

## Show/Hide Logic Rules

### Rule 1: Intermediation Type - Other
**Trigger:** `dfsa_pleasetickthosethatapplytoclarifywhic` checkbox value `356960002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960002` (Other) | `dfsa_pleaseprovidefurtherdetails` | Show |
| Not checked | Above field | Hide |

### Rule 2: Insurance Classes - Other
**Trigger:** `dfsa_pleasetickthosethatapplytostatewhichclasse` checkbox value `356960002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960002` (Other) | `dfsa_pleaseprovidefurtherdetails` (second instance) | Show |
| Not checked | Above field | Hide |

### Rule 3: Insurance Agency Agreements
**Trigger:** `dfsa_willyouenterintoinsuranceagencyagreements`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `Insurer_Intermediation_Subgrid1` | Show |
| No (`0`) | Above | Hide |

### Rule 4: Activities Checkbox (Complex - 5 fields)
**Trigger:** `dfsa_pleasetickthosethatapplytoshowifyouwillb`

| Selected Value | Target Fields | Action |
|----------------|---------------|--------|
| `356960000` (Pricing) | `dfsa_pleaseprovidedetailsoftheproposedpricingact` | Show |
| `356960001` (Claims Management) | `dfsa_pleaseprovidedetailsoftheproposedclaimsmana` | Show |
| `356960002` (Placement) | `dfsa_pleaseprovidedetailsoftheproposedplacement` | Show |
| `356960003` (Underwriting) | `dfsa_pleaseprovidedetailsoftheproposeunderwriting` | Show |
| `356960004` (Providing Ongoing Services) | `dfsa_pleaseprovidedetailsoftheproposedprovidinga` | Show |
| Not selected | Corresponding field | Hide |

### Rule 5: Insurance Agency Role
**Trigger:** `dfsa_pleaseclarifyifyouwillbeactingasaninsuran` contains "Insurance Agency"

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Insurance Agency selected | `Subgrid_new_1` | Show |
| Not selected | Above | Hide |

### Rule 6: Insurance Management Type - Other
**Trigger:** `dfsa_pleasetickthosethatapplytoclarifywhichoft` checkbox value `356960002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960002` (Other) | `dfsa_pleaseprovidefurtherdetailsinsurancemanagemen` | Show |
| Not checked | Above field | Hide |

### Rule 7: Insurance Management Classes - Other
**Trigger:** `dfsa_pleasetickthosethatapplytoclarifywhichclas` checkbox value `356960002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960002` (Other) | `dfsa_pleaseprovidefurtherdetailsinsurancemanagemen` | Show |
| Not checked | Above field | Hide |

### Rule 8: Insurance Management Agreements
**Trigger:** `dfsa_willyouenterintoinsurancemanagement`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `Insurer_Management_Subgrid3` | Show |
| No (`0`) | Above | Hide |

### Rule 9: Long Term Insurance Endorsement - Expertise
**Trigger:** `dfsa_withrespecttoadvisingonorarrangingrightsun`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | Row 6 in "Long Term Insurance Endorsement" table (`dfsa_pleaseprovideadescriptionoftheirexpertise`) | Show |
| No (`0`) | Above row | Hide |

### Rule 10: Rationale Documentation
**Trigger:** `dfsa_istheaboverationaleformallydocumentedinyour`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | Row 5 in "Holding Insurance Monies" | Hide |
| No (`0`) | `dfsa_pleaseexplainwhyaboverationalefullydocumente` | Show |

### Rule 11: Eligible Bank (Mutually Exclusive)
**Trigger:** `dfsa_haveyouidentifiedaneligiblebankwhereyouwil`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseprovidedetailsofthebankandaccount` | Show |
| Yes (`1`) | `dfsa_pleaseexplainwhyaneligiblebankhasnotbeeni` | Hide |
| No (`0`) | `dfsa_pleaseexplainwhyaneligiblebankhasnotbeeni` | Show |
| No (`0`) | `dfsa_pleaseprovidedetailsofthebankandaccount` | Hide |

### Rule 12: Arrangements Made for Auditor (Mutually Exclusive)
**Trigger:** `dfsa_havearrangementsbeenmadeforproducinganinsur`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseprovidedetailsoftheauditor` | Show |
| Yes (`1`) | `dfsa_pleaseprovideanexplanation` | Hide |
| No (`0`) | `dfsa_pleaseprovideanexplanation` | Show |
| No (`0`) | `dfsa_pleaseprovidedetailsoftheauditor` | Hide |

### Rule 13: Staff Recruited (Mutually Exclusive)
**Trigger:** `dfsa_haveappropriatestaffbeenrecruited`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseprovideanoverviewoftherecruitmentproc` | Show |
| Yes (`1`) | `dfsa_pleaseprovideanexplanationandindicationupon`, `dfsa_pleasebrieflydescribehowstaffwillbetrained`, `dfsa_brieflydescribeseniormanagementsresponsibilit`, `dfsa_pleaseuploadaprocessflowchartforhowinsuran` | Hide |
| No (`0`) | `dfsa_pleaseprovideanexplanationandindicationupon`, `dfsa_pleasebrieflydescribehowstaffwillbetrained`, `dfsa_brieflydescribeseniormanagementsresponsibilit`, `dfsa_pleaseuploadaprocessflowchartforhowinsuran` | Show |
| No (`0`) | `dfsa_pleaseprovideanoverviewoftherecruitmentproc` | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Insurance Intermediation Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_insuranceintermediation`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA8 contains valid values (`356960000`-`356960007`) | Fieldset "Insurance Intermediation" | Show |
| Otherwise | Above | Hide |

### Insurance Management Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_insurancemanagement`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA9 = `356960000` | Fieldset "Insurance Management" | Show |
| Otherwise | Above | Hide |

### Long Term Insurance Endorsement Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `cr5f7_doyouwanttoaddalicenseendorsement`, `cr5f7_licenceendorsementselection`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND Endorsement = Yes AND Selection contains `612320004` | Fieldset "Long Term Insurance Endorsement" | Show |
| Otherwise | Above | Hide |

### Holding Insurance Monies Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `cr5f7_doyouwanttoaddalicenseendorsement`, `cr5f7_licenceendorsementselection`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND Endorsement = Yes AND Selection contains `612320003` | Fieldset "Holding Insurance Monies" | Show |
| Otherwise | Above | Hide |

---

## Subgrids

### Subgrid 1: Insurer Intermediation
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurer_Intermediation_Subgrid1` |
| Entity | `dfsa_25ii_insurer_intermediation` |
| Visibility | Conditional (based on `dfsa_willyouenterintoinsuranceagencyagreements` = Yes) |

### Subgrid 2: Insurance Intermediation
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurance_Intermediation_Subgrid2` |
| Entity | `dfsa_fs_insurance_intermediation` |
| Visibility | Always Visible (within fieldset) |

### Subgrid 3: Insurance Agency
| Property | Value |
|----------|-------|
| Subgrid ID | `Subgrid_new_1` |
| Entity | `dfsa_fs_insurance_agency` |
| Visibility | Conditional (based on Insurance Agency selection) |

### Subgrid 4: Insurer Management
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurer_Management_Subgrid3` |
| Entity | `dfsa_table1` |
| Visibility | Conditional (based on `dfsa_willyouenterintoinsurancemanagement` = Yes) |

### Subgrid 5: Insurance Management
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurance_Management_Subgrid4` |
| Entity | `dfsa_ii_insuarancemanagement` |
| Visibility | Always Visible (within fieldset) |

### Subgrid 6: Holding Insurance Monies
| Property | Value |
|----------|-------|
| Subgrid ID | `Holding_Insurance_Monies_Subgrid5` |
| Entity | `dfsa_25ii_holdinginsurancemonies` |
| Visibility | Always Visible (within fieldset) |

---

## Notes
1. **Most subgrids of any step** - 6 subgrids total
2. Four fieldsets are conditionally shown based on cross-step logic from 1.3 Permissions
3. Multiple mutually exclusive show/hide patterns (Bank, Auditor, Staff)
4. The Activities checkbox (Rule 4) controls 5 separate detail fields based on individual selections
5. Complex nested visibility: fieldset must be visible first, then individual field rules apply

