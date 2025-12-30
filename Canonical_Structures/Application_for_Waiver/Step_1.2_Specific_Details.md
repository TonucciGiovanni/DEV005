# Application for Waiver Form - Step 1.2: Specific Details

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 1.2 |
| **Step Name** | Specific Details |

---

## Sections

### Section: Specific details for your application
| Property | Value |
|----------|-------|
| **Section Name** | `Risks` |
| **Label** | Specific details for your application |
| **Visible** | true |

---

## Fields

### Field: cr5f7_newcolumn
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_newcolumn` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | false (hidden) |
| **Read-Only** | No |

---

### Field: ownerid
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Owner (Lookup) |
| **Required** | System |
| **Visible** | false (hidden) |
| **Read-Only** | No |

---

### Field: cr5f7_areyoucontentforthewaivermodificationnotice
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_areyoucontentforthewaivermodificationnotice` |
| **Display Name** | Are you content for the waiver/modification notice to be published? |
| **Data Type** | Two Options (Boolean) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

---

### Field: cr5f7_pleasestateyourreasonswhyweshouldnotpublis
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` |
| **Display Name** | Please state your reasons why we should not publish the waiver/modification notice on our website. |
| **Data Type** | Multiline Text |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Placeholder** | Reasons why we should not publish the waiver/modification notice on our website. |

---

### Field: dfsa_isthereanyotherinformationyouwouldliketos
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_isthereanyotherinformationyouwouldliketos` |
| **Display Name** | Is there any other information you would like to share to support your application? |
| **Data Type** | Two Options (Boolean) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

---

### Field: cr5f7_pleaseaddtextandifrequireduploaddocuments
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleaseaddtextandifrequireduploaddocuments` |
| **Display Name** | Please add text |
| **Data Type** | Multiline Text |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Placeholder** | Add text |

---

### Field: cr5f7_pleaseuploadyourpreviousgen1applicationt2
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleaseuploadyourpreviousgen1applicationt2` |
| **Display Name** | Upload supporting documents |
| **Data Type** | File |
| **Required** | No |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

---

## Show/Hide Rules

### Rule 1: Publication Consent (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_areyoucontentforthewaivermodificationnotice` |
| **Trigger Condition** | Value = 0 (No) |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` |

### Rule 2: Publication Consent (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_areyoucontentforthewaivermodificationnotice` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | HIDE |
| **Target Fields** | `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` |

### Rule 3: Other Information (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_isthereanyotherinformationyouwouldliketos` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleaseaddtextandifrequireduploaddocuments`, `cr5f7_pleaseuploadyourpreviousgen1applicationt2` |

### Rule 4: Other Information (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_isthereanyotherinformationyouwouldliketos` |
| **Trigger Condition** | Value = 0 (No) |
| **Action** | HIDE |
| **Target Fields** | `cr5f7_pleaseaddtextandifrequireduploaddocuments`, `cr5f7_pleaseuploadyourpreviousgen1applicationt2` |

---

## Subgrids

### Subgrid: Risk Assessment (Subgrid_new_1)
| Property | Value |
|----------|-------|
| **Subgrid ID** | `Subgrid_new_1` |
| **Target Entity** | `dfsa_afw_risksubgrid` |
| **Relationship Name** | `dfsa_cr5f7_ApplicationforaWaiver_cr5f7_ApplicationforaWaiver_dfsa_AFW_RiskSubgrid` |
| **View ID** | `{704AF178-E9A2-43C9-9EAF-C6ADF2213FFC}` |
| **Label** | Please use the table below to note the risks the waiver/modification may create if granted. |
| **Records Per Page** | 4 |

#### Subgrid Entity: dfsa_afw_risksubgrid

##### Subgrid Fields

| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_newcolumn` | New column | Text |
| `dfsa_riskidentified` | Risk Identified | Text |
| `dfsa_riskmitigation` | Risk Mitigation | Text |
| `dfsa_cr5f7_applicationforawaiver` | Application for a Waiver | Lookup |

##### Subgrid Show/Hide Rules

**No show/hide rules for this subgrid.**

The subgrid create/update forms only contain placeholder setup and no conditional logic.

---

## Notes

- This step collects specific details about the waiver request.
- The Risk subgrid allows users to document risks and mitigations.
- Two boolean fields control visibility of explanation fields.
- Note: The "Publication Consent" logic is inverted in the code (_0 = No shows the field, _1 = Yes hides it).
