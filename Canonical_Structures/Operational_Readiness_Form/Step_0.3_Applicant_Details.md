# Operational Readiness Form - Step 0.3: Applicant Details

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_oprformmaterial` |
| **Entity Display Name** | OPR Form Material |
| **Step Number** | 0.3 |
| **Step Name** | Applicant Details |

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

### Section: Firm Information
| Property | Value |
|----------|-------|
| **Section Name** | `firm_information` |
| **Label** | Firm Information |
| **Visible** | true |

### Section: Requestor Information
| Property | Value |
|----------|-------|
| **Section Name** | `requestor_information` |
| **Label** | Requestor Information |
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

### Field: dfsa_defaultcompany
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_defaultcompany` |
| **Display Name** | Firm Name |
| **Data Type** | Lookup |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_opr_firmname (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_firmname` |
| **Display Name** | Firm Name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | false (visible="false") |
| **Read-Only** | No |

---

### Field: dfsa_opr_firmnumber
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_firmnumber` |
| **Display Name** | Firm Number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_ai_name
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_ai_name` |
| **Display Name** | Name of person making submission |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: cr5f7_position
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: dfsa_opr_email
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_email` |
| **Display Name** | Email ID |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: dfsa_opr_telephonenumber
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_telephonenumber` |
| **Display Name** | Contact Telephone Number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

## Show/Hide Rules

**No show/hide rules for this step.**

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step displays firm information and requestor details.
- Firm-related fields (`dfsa_defaultcompany`, `dfsa_opr_firmnumber`) are read-only and pre-populated.
- Requestor information fields are editable.
