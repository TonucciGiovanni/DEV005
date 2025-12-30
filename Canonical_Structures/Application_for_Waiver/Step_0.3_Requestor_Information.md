# Application for Waiver Form - Step 0.3: Requestor Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 0.3 |
| **Step Name** | Requestor Information |

---

## Sections

### Section: Firm Information
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_3` |
| **Label** | Firm Information |
| **Visible** | true |

### Section: Requestor Information
| Property | Value |
|----------|-------|
| **Section Name** | `null_section_4` |
| **Label** | Requestor Information |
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

### Field: cr5f7_firmname
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_firmname` |
| **Display Name** | Firm name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: cr5f7_firmnumber
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_firmnumber` |
| **Display Name** | Firm number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: cr5f7_nameofpersonmakingthesubmis
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_nameofpersonmakingthesubmis` |
| **Display Name** | Name of person making the submission |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: cr5f7_position
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: cr5f7_emailaddress
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_emailaddress` |
| **Display Name** | Email address |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: cr5f7_contacttelephonenumber
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_contacttelephonenumber` |
| **Display Name** | Contact telephone number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript for this step only contains progress bar UI logic and placeholder setup.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step displays pre-populated firm and requestor information.
- **All visible fields are read-only** - they display information from the portal user's profile.
- These fields are automatically populated from the logged-in user's firm association.
