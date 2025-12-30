# General Requirements Form - Step 2.1: Fund Management

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_fundmanagement` |
| **Entity Display Name** | Fund Management |
| **Step Number** | 2.1 |
| **Step Name** | Fund Management |
| **Parent Form** | General Requirements Form |
| **Visibility Condition** | Shown when Managing a Collective Investment Fund is selected in Step 1.3 |

---

## Sections

### Section: title_introduction (Hidden)
- Hidden system fields: `cr5f7_newcolumn`, `ownerid`, `cr5f7_grlookup`, `cr5f7_gr_to_fundmanagement`

### Section: Public_Fund (General)
- Fund type selection
- Fund management types

### Section: General (Public Fund Details) - **Hidden by default**
- Full name of Public Fund
- Fund criteria elements
- Fund legal structure
- Fund categories
- Derivative investment
- Borrowing restrictions
- Listing on AMI
- Additional requirements compliance

### Section: Self_Certify
- Regulatory business plan confirmation
- Fund Manager duties acknowledgment
- Domestic Fund systems and controls acknowledgment

### Section: Prospective Funds
- Prospective Funds subgrid
- Additional activity authorizations
- REIT, Islamic Fund, Feeder Fund, Fund of Funds questions
- Shari'a Supervisory Board questions

### Section: Internally_Managed_Fund
- Internal Fund Manager authorization
- Investment Company confirmations
- Corporate Director details
- Director 1-5 fields

### Section: External Funds
- External Fund management questions
- Jurisdiction selection
- FATF compliance
- Retail investor access
- Regulation status

### Section: Visibility_Control (Hidden)
- Data sync flags for other 2.x steps

---

## Show/Hide Rules

### Rule 1: Islamic Fund Management
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_willtheapplicantmanageanislamicfund` |
| **Trigger Condition** | Yes (checked, _1) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_fm_willthefundmanagerhaveashariasupervisor`, `dfsa_dm_willthefundhaveashariasupervisoryboard`, `dfsa_fm_pleaseconfirmthattheprospectuscomplieswi` |

### Rule 2: Feeder Fund
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_willtheapplicantmanageafeederfund` |
| **Trigger Condition** | Yes (checked, _1) |
| **Action** | SHOW |
| **Target Field** | `dfsa_fm_pleaseticktoconfirmtheprospectuscomp` |

### Rule 3: Specialist Fund
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_6willtheapplicantmanageaspecialistfund` |
| **Trigger Condition** | Yes (checked, _1) |
| **Action** | SHOW |
| **Target Field** | `dfsa_fm_pleaseticktoconfirmthatthefundwillcompl` |

### Rule 4: Islamic Business Mutual Exclusion
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_togetherwiththefinancialserviceofmanagi` (multi-select) |
| **Condition** | 612320001 (Islamic Financial Institution) checked |
| **Action** | HIDE |
| **Target** | Item 3 (Islamic Window) |
| **Reverse** | If 612320002 (Islamic Window) checked, HIDE Item 2 (Islamic Financial Institution) |

### Rule 5: Internal Fund Manager
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_internallymanagedfundanexternallymanaged` |
| **Trigger Condition** | Yes (checked, _1) |
| **Action** | SHOW |
| **Target Fields** | Multiple Corporate Director/Investment Company confirmations + Director 1-5 fields |

### Rule 6: External Fund Manager
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_1willtheapplicantmanageanexternalfund` |
| **Trigger Condition** | Yes (checked, _1) |
| **Action** | SHOW |
| **Target Fields** | Jurisdiction, FATF compliance, retail investors, regulation, systems/controls confirmations |

---

## Subgrids

### Subgrid: Prospective Funds (Subgrid_new_1)
| Property | Value |
|----------|-------|
| **Target Entity** | `cr5f7_gr_prospectivefunds_q160` |
| **Display Name** | Prospective Funds Q160 |
| **Relationship** | `dfsa_cr5f7_FundManagement_GR_ProspectiveFunds_Q160_cr5f7_GR_ProspectiveFunds_Q160` |
| **Fields** | 51 (from Excel) |
| **Description** | Funds applicant expects to establish in first 12 months |

#### Subgrid Logic
- `html2canvas` snapshot capture on insert
- Placeholders set for input fields

---

## Key Fields

### cr5f7_pleaseselectthetypesoffundsthatyouwillman
| Property | Value |
|----------|-------|
| **Display Name** | Please select the types of Funds that you will manage |
| **Data Type** | Choices (Multi-select) |

### dfsa_fm_willyoumanagethesetypesoffundstickbox
| Property | Value |
|----------|-------|
| **Display Name** | Will you manage these types of funds? |
| **Data Type** | Choices (Multi-select) |

### cr5f7_togetherwiththefinancialserviceofmanagi
| Property | Value |
|----------|-------|
| **Display Name** | Together with the Financial Service of Managing a Collective Investment Fund, please indicate if the applicant requires authorisation for any of the activities below |
| **Data Type** | Choices (Multi-select) |
| **Contains** | Islamic Financial Business options (mutually exclusive) |

---

## Notes

1. **Conditional Visibility** - This entire step is only shown when Fund Management is selected in Step 1.3.
2. **Mutual Exclusion Logic** - Islamic Financial Institution and Islamic Window options cannot both be selected.
3. **Complex Cascading** - Internal/External Fund sections have extensive show/hide logic.
4. **Separate Entity** - Uses `cr5f7_fundmanagement` entity linked to main form.

