# Application for Waiver Form - Step 1.3: Additional Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 1.3 |
| **Step Name** | Additional Information |

---

## Sections

### Section: Additional information
| Property | Value |
|----------|-------|
| **Section Name** | `Additional information` |
| **Label** | Additional information |
| **Visible** | true |

### Section: Renewal or amendment of an existing waiver/modification
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_4` |
| **Label** | Renewal or amendment of an existing waiver/modification |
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

---

### Field: cr5f7_2isthereanyotherinformationyouwouldlike
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_2isthereanyotherinformationyouwouldlike` |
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
| **Display Name** | Please add text and, if required, upload documents below: |
| **Data Type** | Multiline Text |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

---

## Show/Hide Rules

### Rule 1: Generic Boolean → Textarea Pattern
The JavaScript implements a generic handler for all Yes/No (boolean) radio buttons on this page. When a boolean field is changed, the next textarea row is shown/hidden based on the selection.

| Property | Value |
|----------|-------|
| **Trigger Fields** | All `.boolean-radio input[type="radio"]` elements |
| **Trigger Condition** | Value = "1" (Yes) |
| **Action** | SHOW next textarea row (slideDown) |

| Property | Value |
|----------|-------|
| **Trigger Fields** | All `.boolean-radio input[type="radio"]` elements |
| **Trigger Condition** | Value = "0" (No) |
| **Action** | HIDE next textarea row (slideUp), Clear textarea value |

### Specific Field Mapping

#### Rule 1a: Publication Consent
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_areyoucontentforthewaivermodificationnotice` |
| **Trigger Condition** | Value = Yes (1) |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` |

**Note:** This appears to contradict the logic in Step 1.2. The generic handler shows on "Yes" but the field label asks for reasons "why NOT to publish" which should show on "No". This may be a bug or intentional design.

#### Rule 1b: Other Information
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_2isthereanyotherinformationyouwouldlike` |
| **Trigger Condition** | Value = Yes (1) |
| **Action** | SHOW |
| **Target Fields** | `cr5f7_pleaseaddtextandifrequireduploaddocuments` |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step collects additional information related to renewal/amendment.
- Uses a generic JavaScript handler that applies to all boolean fields.
- **Potential Issue:** The generic handler may incorrectly show the "reasons not to publish" field on "Yes" instead of "No". This should be verified during implementation.
- Initial state: All textarea rows are hidden by default.
