# Application for Waiver Form - Step 0.2: DIFC Disclosure

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 0.2 |
| **Step Name** | DIFC Disclosure |

---

## Sections

### Section: Disclosure of information to the Dubai International Financial Centre Authority (DIFCA)
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_3` |
| **Label** | Disclosure of information to the Dubai International Financial Centre Authority (DIFCA) |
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

### Field: cr5f7_doyouconsenttothedisclosureoftheinformat2
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_doyouconsenttothedisclosureoftheinformat2` |
| **Display Name** | Do you consent to the disclosure of the information in this application by the DFSA to the DIFCA? |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I do not consent |
| 356960001 | I consent |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript for this step only contains progress bar UI logic.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step handles DIFC disclosure consent.
- The user must select whether they consent to information sharing with DIFCA.
- System fields are hidden from the user.

