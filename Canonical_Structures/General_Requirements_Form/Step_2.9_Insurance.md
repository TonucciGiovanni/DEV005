# Step 2.9 Insurance - Canonical Structure

## Overview
- **Step Number:** 2.9
- **Step Name:** Insurance
- **Entity:** `cr5f7_Insurance` (separate entity linked to main form)
- **Purpose:** Capture insurance business activities for insurers

---

## Sections & Fields

### Section 1: Risk Management
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does insurer have a risk management system? | `dfsa_doestheinsurerhaveariskmanagementsystemtha` | Radio (Yes/No) | Always Visible |
| Please provide overview of how system functions | `dfsa_pleaseprovideanoverviewofhowthesystemfunct` | Textarea | **Conditional** |
| Please explain why appropriate risk management not in place | `dfsa_pleaseexplainwhyanappropriateriskmanagement` | Textarea | **Conditional** |

### Section 2: Captive Insurer (Conditional Section)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Do you intend to establish a captive insurer? | `dfsa_11doyouintendtoestablishacaptiveinsurer` | Radio (Yes/No) | Always Visible |
| What class of captive insurer do you intend? | `cr5f7_insurance_whatclassofcaptiveinsurerdoyouint` | Picklist | **Conditional** |
| Will the captive operate through a protected cell? | `dfsa_11willthecaptiveoperatethroughaprotected` | Radio (Yes/No) | **Conditional** |
| Please provide further information on the captive | `cr5f7_insurance_pleaseprovidefurtherinformationonth` | Textarea | **Conditional** |
| Has a captive management company been used? | `dfsa_11hasacaptivemanagementcompanybeenused` | Radio (Yes/No) | **Conditional** |
| Please provide details of the captive management | `cr5f7_insurance_pleaseprovidedetailsofthecaptivem` | Textarea | **Conditional** |

### Section 3: Proposed Approach
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Which of the following best describes proposed approach? | `cr5f7_insurance_whichofthefollowingbestdescribesth` | Multi-select Checkbox | Always Visible |
| Please explain (Long Term Insurance) | `cr5f7_pleaseexplain` | Textarea | **Conditional** |

### Section 4: Actuaries
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| What is the status of an actuary/actuaries? | `dfsa_whatisthestatusofanactuaryactuariesthat` | Picklist | Always Visible |
| Actuaries Subgrid (SA) | `GR_Insuarance_SA` | Subgrid | **Conditional** |
| Please explain why actuary not identified | `dfsa_pleaseexplainwhyanactuaryactuarieshavenotb` | Textarea | **Conditional** |

### Section 5: Policies and Procedures
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Do you currently have policies and procedures? | `cr5f7_insurance_doyoucurrentlyhavethepoliciesandp` | Radio (Yes/No) | Always Visible |
| Please explain | `cr5f7_insurance_pleaseexplain` | Textarea | **Conditional** |

### Section 6: Capital (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Capital related fields | Various | Various | **Cross-step** |

### Section 7: Life Insurance (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Life Insurance related fields | Various | Various | **Cross-step** |

### Section 8: Surety Insurance Class 7(b) (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Surety Insurance related fields | Various | Various | **Cross-step** |

---

## Show/Hide Logic Rules

### Rule 1: Risk Management System (Mutually Exclusive)
**Trigger:** `dfsa_doestheinsurerhaveariskmanagementsystemtha`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseprovideanoverviewofhowthesystemfunct` | Show |
| Yes (`1`) | `dfsa_pleaseexplainwhyanappropriateriskmanagement` | Hide |
| No (`0`) | `dfsa_pleaseexplainwhyanappropriateriskmanagement` | Show |
| No (`0`) | `dfsa_pleaseprovideanoverviewofhowthesystemfunct` | Hide |

### Rule 2: Captive Insurer
**Trigger:** `dfsa_11doyouintendtoestablishacaptiveinsurer`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_insurance_whatclassofcaptiveinsurerdoyouint`, `dfsa_11willthecaptiveoperatethroughaprotected`, `cr5f7_insurance_pleaseprovidefurtherinformationonth`, `dfsa_11hasacaptivemanagementcompanybeenused` | Show |
| Yes (`1`) | `cr5f7_insurance_pleaseprovidedetailsofthecaptivem` | Hide (initially) |
| No (`0`) | All captive fields | Hide |

### Rule 3: Captive Management Company
**Trigger:** `dfsa_11hasacaptivemanagementcompanybeenused`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_insurance_pleaseprovidedetailsofthecaptivem` | Show |
| No (`0`) | Above field | Hide |

### Rule 4: Proposed Approach - Long Term Insurance
**Trigger:** `cr5f7_insurance_whichofthefollowingbestdescribesth` checkbox value `612320002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320002` (LTI) | `cr5f7_pleaseexplain` | Show |
| Not checked | Above field | Hide |

### Rule 5: Actuaries Status
**Trigger:** `dfsa_whatisthestatusofanactuaryactuariesthat`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960000` (Identified) or `356960001` (Appointed) | Subgrid `GR_Insuarance_SA` | Show |
| `356960000` or `356960001` | `dfsa_pleaseexplainwhyanactuaryactuarieshavenotb` | Hide |
| `356960002` (Neither) | `dfsa_pleaseexplainwhyanactuaryactuarieshavenotb` | Show |
| `356960002` | Subgrid | Hide |

### Rule 6: Policies and Procedures
**Trigger:** `cr5f7_insurance_doyoucurrentlyhavethepoliciesandp`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| No (`0`) | `cr5f7_insurance_pleaseexplain` | Show |
| Yes (`1`) | Above field | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Capital Fieldset
**Source Fields:** `cr5f7_pleaseselectthelegalstatusoftheapplicant`

| Condition | Target | Action |
|-----------|--------|--------|
| Legal Status = `612320000` (DIFC Entity) | Fieldset "Capital" | Show |
| Otherwise | Above | Hide |

### Life Insurance Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960002` (Insurance - Life) | Fieldset "Life Insurance" | Show |
| Otherwise | Above | Hide |

### Surety Insurance Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_insgen_carryingoutcontractsofinsurance`, `dfsa_3_insgen_effectingcontractsofinsurance`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960001` (Insurance - General) AND (InsGenA1 OR InsGenA2 contains `356960007`) | Fieldset "Surety insurance, Class 7(b)" | Show |
| Otherwise | Above | Hide |

---

## Subgrids

### Subgrid 1: Actuaries (SA)
| Property | Value |
|----------|-------|
| Subgrid ID | `GR_Insuarance_SA` |
| Entity | TBD |
| Visibility | Conditional (based on actuary status) |

### Subgrid 2: Insurance General
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurance_General` |
| Entity | TBD |

### Subgrid 3: Insurance General 2
| Property | Value |
|----------|-------|
| Subgrid ID | `Insurance_General2` |
| Entity | TBD |

---

## Notes
1. This step is specific to **Insurance sectors** (`356960001`, `356960002`)
2. Captive insurer section is cascading: first question enables several fields, then nested question enables detail field
3. Three fieldsets (Capital, Life Insurance, Surety) controlled by cross-step logic
4. Actuary status uses 3-way logic: Identified/Appointed shows subgrid, Neither shows explanation
5. Legal Status determines if Capital section appears (DIFC Entity only)

