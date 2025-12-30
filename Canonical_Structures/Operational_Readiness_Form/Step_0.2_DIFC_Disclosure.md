# Operational Readiness Form - Step 0.2: DIFC Disclosure

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_oprformmaterial` |
| **Entity Display Name** | OPR Form Material |
| **Step Number** | 0.2 |
| **Step Name** | DIFC Disclosure |

---

## Sections

### Section: General (Hidden)
| Property | Value |
|----------|-------|
| **Section ID** | `{7aa25416-31f4-4dde-aec7-de313b8310b1}` |
| **Visible** | false (hidden) |

### Section: title_introduction
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Visible** | true |

### Section: Disclosure of information to the Dubai International Financial Centre Authority (DIFCA)
| Property | Value |
|----------|-------|
| **Section Name** | `Disclosure_information_Dubai_International_Financial_Centre_Authority` |
| **Label** | Disclosure of information to the Dubai International Financial Centre Authority (DIFCA) |
| **Visible** | true |

---

## Fields

### Field: dfsa_opr_name (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_name` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | false (in hidden section) |
| **Read-Only** | No |

---

### Field: ownerid (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Owner (Lookup) |
| **Required** | System |
| **Visible** | false (in hidden section) |
| **Read-Only** | No |

---

### Field: dfsa_doyouconsenttothedisclosureoftheinformatio
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_doyouconsenttothedisclosureoftheinformatio` |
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

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step handles DIFC disclosure consent for the OPR Form.
- The user must select whether they consent to information sharing with DIFCA.
- System fields are in a hidden section.
