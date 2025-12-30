# Representative Office Authorisation Form - Step 0.3: Application Requestor

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 0.3 |
| **Step Name** | Application Requestor |

---

## Sections

### Section: Firm Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Firm_Information` |
| **Visible** | false (hidden) |

### Section: title_introduction
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Visible** | true |

### Section: Firm Information
| Property | Value |
|----------|-------|
| **Section Name** | `Person_making_submission_details` |
| **Label** | Firm Information |
| **Visible** | true |

### Section: Requestor Information
| Property | Value |
|----------|-------|
| **Section Name** | `Requestor_Information` |
| **Label** | Requestor Information |
| **Visible** | true |

### Section: Time Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Time_Information` |
| **Visible** | false (hidden) |

---

## Fields

### Field: dfsa_company
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_company` |
| **Display Name** | Firm name |
| **Data Type** | Lookup |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_roaf_firmname (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_firmname` |
| **Display Name** | Firm name |
| **Data Type** | Text (Single Line) |
| **Visible** | false |
| **Read-Only** | **Yes** |

---

### Field: dfsa_roaf_firmnumber
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_firmnumber` |
| **Display Name** | Firm number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_roaf_nameofpersonmakingthesubmission
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_nameofpersonmakingthesubmission` |
| **Display Name** | Name of person making the submission |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_roaf_position
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_roaf_emailaddress
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_emailaddress` |
| **Display Name** | Email address |
| **Data Type** | Email |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

### Field: dfsa_roaf_contacttelephonenumber
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_contacttelephonenumber` |
| **Display Name** | Contact telephone number |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | **Yes (disabled="true")** |

---

## Show/Hide Rules

**No show/hide rules for this step.**

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- All fields in this step are read-only (pre-populated from user profile/firm data).
- This step displays firm information and requestor details.

