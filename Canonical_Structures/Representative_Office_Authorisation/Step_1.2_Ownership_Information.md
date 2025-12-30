# Representative Office Authorisation Form - Step 1.2: Ownership Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 1.2 |
| **Step Name** | Ownership Information |

---

## Show/Hide Rules Summary

This step has **4 show/hide rules**:

| # | Trigger Field | Condition | Action | Target Fields/Sections |
|---|---------------|-----------|--------|------------------------|
| 1 | `dfsa_roaf_isacontrolleroftheapplicanta` | Yes (1) | SHOW | Controller details |
| 2 | `dfsa_roaf_doestheapplicanthaveacloselinkbo` | Yes (1) | SHOW | Close links details |
| 3 | `dfsa_roaf_willanycloselinksremainoperationalbo` | Yes (1) | SHOW | Operational close links |
| 4 | `dfsa_roaf_wouldyouliketomakeanyadditional` | Yes (1) | SHOW | Additional comments |

---

## Show/Hide Rules Detail

### Rule 1: Controller of Applicant
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_isacontrolleroftheapplicanta` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_detailsapplicantacontrollerbo`, `dfsa_roaf_wouldauthorisationoftheapplicantbo`, `dfsa_roaf_detailedexplanationauthorisationbo` |

### Rule 2: Close Links
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_doestheapplicanthaveacloselinkbo` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Section** | `table[data-name='Please_provide_details_about_these_entities']` |
| **Target Field** | `dfsa_roaf_willanycloselinksremainoperationalbo` |

### Rule 3: Close Links Remain Operational
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_willanycloselinksremainoperationalbo` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_detailsremainoperationaloncethe`, `dfsa_roaf_wouldauthorisationoftheapplicantbo` |

### Rule 4: Additional Comments
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_wouldyouliketomakeanyadditional` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_detailsadditionalcomments` |

---

## Subgrids

### Subgrid 1: Shareholders (Subgrid_ROAF_Shareholder)
| Property | Value |
|----------|-------|
| **Subgrid ID** | `Subgrid_ROAF_Shareholder` |
| **Target Entity** | `dfsa_are_ownershipinformationshareholders` |
| **Label** | Shareholders |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_typeofshareholder` | Type of shareholder | Choice |
| `dfsa_are_ois_nameofshareholder` | Name of shareholder | Text |
| `dfsa_are_ois_percentageofholding` | Percentage of holding | Decimal |
| `dfsa_are_ois_pleasetickifentityisin` | Please tick if entity is incorporated in the UAE | Two Options |
| `dfsa_are_ois_pleasetickifnaturalpersonisadfsa` | Please tick if natural person is a DFSA Authorised Individual | Two Options |
| `dfsa_are_ois_pleasetickifnaturalpersonisreside` | Please tick if natural person is resident | Two Options |
| `dfsa_are_ois_pleasetickifshareholderisals` | Please tick if shareholder is also an ultimate beneficial owner | Two Options |

#### Type of Shareholder Picklist
| Value | Label |
|-------|-------|
| 356960000 | Corporate entity |
| 356960001 | Publicly listed corporate entity |
| 356960002 | Natural person |

---

### Subgrid 2: Beneficial Owners (Subgrid_ROAF_Beneficial_owners)
| Property | Value |
|----------|-------|
| **Subgrid ID** | `Subgrid_ROAF_Beneficial_owners` |
| **Target Entity** | `dfsa_are_ownershipinformationbe` |
| **Label** | Beneficial Owners |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_are_oib_name` | Name | Text |
| `dfsa_are_oibo_dateofbirth` | Date of birth | DateTime |
| `dfsa_are_oibo_nationality` | Nationality | Choice (Country list) |
| `dfsa_are_oibo_passportno` | Passport No. | Text |
| `dfsa_are_oibo_percentageofholding` | Percentage of holding | Decimal |
| `dfsa_oib_pleasetickifbeneficialownerisa` | Please tick if beneficial owner is a UAE resident | Two Options |

---

## Subgrid Calculations (JavaScript)

The step includes JavaScript for calculating totals:
- **Total Shareholders Percentage**: Sum of `dfsa_are_ois_percentageofholding` values
- **Total Beneficial Owners Percentage**: Sum of `dfsa_are_oibo_percentageofholding` values (rounded to 2 decimal places)

These totals are displayed in the subgrid footer and stored in:
- `dfsa_roaf_total_shareholders_percentage`
- `dfsa_roaf_totalbeneficialowners_percentage`

---

## Notes

- This step captures ownership structure with two subgrids.
- Shareholders can pull through to beneficial owners if flagged.
- JavaScript calculates and displays percentage totals for both subgrids.
- Includes "Calculate total" buttons that trigger page refresh.

