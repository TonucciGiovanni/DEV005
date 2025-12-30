# General Requirements Form - Step 1.2: Ownership Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 1.2 |
| **Step Name** | Ownership Information |

---

## Show/Hide Rules Summary

This step has **6 show/hide rules** plus **cross-step visibility logic**:

| # | Trigger Field | Condition | Action | Target Fields |
|---|---------------|-----------|--------|---------------|
| 1 | `cr5f7_wouldyouliketomakeanyadditionalcommentsrel` | Yes (1) | SHOW | `cr5f7_pleaseprovidedetailsbelow` |
| 2 | `cr5f7_isacontrolleroftheapplicantacontrollerofa` | Yes (1) | SHOW | Controller details + Conflict question |
| 3 | `cr5f7_wouldauthorisationoftheapplicantgiveriseto` | Yes (1) | SHOW | `cr5f7_pleaseprovideadetailedexplanationwhyyoubeli` |
| 4 | `cr5f7_doestheapplicanthaveacloselinkstoanother` | Yes (1) | SHOW | Close links details + Operational question |
| 5 | `cr5f7_willanycloselinksremainoperationaloncethea` | Yes (1) | SHOW | `cr5f7_pleaseprovidedetails` |
| 6 | Cross-step | Rep Office=No, DIFC, Startup=Yes | SHOW | Start up Entities - Initial Capital |
| 7 | Cross-step | Rep Office=No, (DIFC+NoStartup OR NonDIFC) | SHOW | Head office documentation |

---

## Show/Hide Rules Detail

### Rule 1: Additional Comments
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_wouldyouliketomakeanyadditionalcommentsrel` |
| **Display Name** | Would you like to make any additional comments? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_pleaseprovidedetailsbelow` |

### Rule 2: Controller Information
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_isacontrolleroftheapplicantacontrollerofa` |
| **Display Name** | Is a Controller of the applicant a Controller of another Authorised Person? |
| **Trigger Condition** | Yes (1) - checked |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleaseprovidedetailsiedfsareferencenumbe`, `cr5f7_wouldauthorisationoftheapplicantgiveriseto` |

### Rule 3: Conflict of Interest (Cascading from Rule 2)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_wouldauthorisationoftheapplicantgiveriseto` |
| **Display Name** | Would authorisation of the applicant give rise to a material conflict of interest? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_pleaseprovideadetailedexplanationwhyyoubeli` |

### Rule 4: Close Links
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_doestheapplicanthaveacloselinkstoanother` |
| **Display Name** | Does the applicant have close links to another entity? |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleaseprovidedetailsabouttheseentitiessuch`, `cr5f7_willanycloselinksremainoperationaloncethea` |

### Rule 5: Operational Close Links (Cascading from Rule 4)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_willanycloselinksremainoperationaloncethea` |
| **Display Name** | Will any close links remain operational once the applicant has been Authorised? |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_pleaseprovidedetails` |

### Rules 6-7: Cross-Step Visibility Logic
These rules depend on values set in **Step 1.1 Standing Data**:

#### Start up Entities - Initial Capital Section
| Property | Value |
|----------|-------|
| **Condition** | `cr5f7_willtheapplicantbeapplyingforthefinancials` = false (No Rep Office) AND `cr5f7_pleaseselectthelegalstatusoftheapplicant` = 612320000 (DIFC) AND `dfsa_difcentitiesistheapplicantastartupentit` = true (Yes Startup) |
| **Action** | SHOW section |
| **Target** | `fieldset[aria-label='Start up Entities - Initial Capital']` |

#### Head Office Documentation Section
| Property | Value |
|----------|-------|
| **Condition** | (`cr5f7_willtheapplicantbeapplyingforthefinancials` = false AND `cr5f7_pleaseselectthelegalstatusoftheapplicant` = 612320000 AND `dfsa_difcentitiesistheapplicantastartupentit` = false) OR (`cr5f7_willtheapplicantbeapplyingforthefinancials` = false AND `cr5f7_pleaseselectthelegalstatusoftheapplicant` = 612320001) |
| **Action** | SHOW section |
| **Target** | `fieldset[aria-label='Head office (Branch)/parent company (Subsidiary) documentation']` |

---

## Sections

### Shareholders Section
- Description text about shareholder input requirements
- "Calculate total shareholders percentage" button

### Beneficial Owners Section
- Description text about beneficial owner requirements
- "Calculate total beneficial owner's percentage" button

### Controller Information
- Controller relationship questions
- Cascading conflict of interest question

### Close Links
- Close links relationship questions
- Cascading operational links question

### Start up Entities - Initial Capital (Conditional)
- Initial capital documentation
- Visible only for DIFC startup entities

### Head office Documentation (Conditional)
- Head office/parent documentation
- Visible for non-startup DIFC or non-DIFC entities

### Origin of Initial Capital
- Capital source documentation upload

### Ownership Structure
- Organigram upload requirement

### Additional Comments
- Optional comments section

---

## Subgrids

### Subgrid 1: Shareholders (gr_shareholder)
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_gr_ownershipinfoshareholde` |
| **Label** | Shareholders |
| **Description** | Details of those who own shares directly in the applicant |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_nameofshareholder` | Name of shareholder | Text |
| `dfsa_percentageofholding` | Percentage of holding | Decimal |
| (Various) | Shareholder type, nationality, etc. | Various |

### Subgrid 2: Beneficial Owners (Beneficial_Owners_Subgrid)
| Property | Value |
|----------|-------|
| **Target Entity** | `cr5f7_gr_beneficial_owners` |
| **Label** | Beneficial Owners |
| **Description** | Natural persons who ultimately own the applicant |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `cr5f7_name` | Name | Text |
| `cr5f7_percentageofholding` | Percentage of holding | Decimal |
| `dfsa_nationality` | Nationality | Text |
| `cr5f7_passportnumber` | Passport number | Text |

#### Subgrid Logic (GR_BeneficialOwners Create/Update)
- Placeholders for name, percentage, nationality, passport
- `html2canvas` snapshot capture on insert

---

## Calculated Fields

### Total Shareholders Percentage
| Property | Value |
|----------|-------|
| **Field** | `dfsa_oi_totalshareholderspercentage` |
| **Calculation** | Sum of `dfsa_percentageofholding` from Shareholders subgrid |
| **Validation** | Should equal 100 |

### Total Beneficial Owners Percentage
| Property | Value |
|----------|-------|
| **Field** | `dfsa_oi_totalbeneficialownerspercentage` |
| **Calculation** | Sum of `cr5f7_percentageofholding` from Beneficial Owners subgrid (rounded down) |
| **Validation** | Should equal 100 |

---

## Notes

- Contains **two subgrids** for shareholders and beneficial owners.
- **Percentage calculation** logic runs on interval to sum subgrid values.
- **Cross-step visibility** depends on Step 1.1 values (fetched via API).
- Controller and Close Links sections have **cascading show/hide**.
- "Calculate" buttons trigger page refresh to recalculate totals.

