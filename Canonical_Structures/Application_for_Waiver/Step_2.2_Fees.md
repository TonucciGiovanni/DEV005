# Application for Waiver Form - Step 2.2: Fees

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 2.2 |
| **Step Name** | Fees |

---

## Sections

### Section: Application Fee Information and Payment Process
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_3` |
| **Label** | Application Fee Information and Payment Process​ |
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

### Field: dfsa_ihavereadandunderstoodtheinstructions
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_ihavereadandunderstoodtheinstructions` |
| **Display Name** | I have read and understood the instructions |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960001 | I confirm |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript for this step only contains progress bar UI logic.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is the final step confirming fee acknowledgment.
- The user confirms they have read and understood the fee information.
- Upon completing this step, the application can be submitted.
