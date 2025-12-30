# Application for Waiver Form - Step 0.1: Application Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 0.1 |
| **Step Name** | Application Guidelines |

---

## Sections

### Section: Guidelines for Completing Your Application
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_5` |
| **Label** | Guidelines for Completing Your Application |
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

### Field: cr5f7_pleasecontactthedfsausingthesupervisedfirm
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleasecontactthedfsausingthesupervisedfirm` |
| **Display Name** | Please contact the DFSA using the Supervised Firm Contact Form: |
| **Data Type** | Two Options (Boolean) |
| **Required** | No |
| **Visible** | false (hidden in XML) |
| **Read-Only** | No |

---

### Field: cr5f7_ihavereadandunderstood
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_ihavereadandunderstood` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 612320000 | I do not confirm |
| 612320001 | I confirm |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript for this step only contains progress bar UI logic.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is an introductory step where the user acknowledges having read the guidelines.
- The only user-editable field is `cr5f7_ihavereadandunderstood` which requires confirmation before proceeding.
- System fields (`cr5f7_newcolumn`, `ownerid`) are hidden from the user.
