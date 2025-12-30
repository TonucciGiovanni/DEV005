# General Requirements Form - Step 0.3: Application Requestor

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 0.3 |
| **Step Name** | Application Requestor |

---

## Sections

### Section: Firm_Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Firm_Information` |
| **Visible** | false |

### Section: title_introduction
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Label** | multistep_stages |
| **Visible** | true |

### Section: Person_making_submission_details
| Property | Value |
|----------|-------|
| **Section Name** | `Person_making_submission_details` |
| **Label** | Firm Information |
| **Visible** | true |

### Section: Requestor_Information
| Property | Value |
|----------|-------|
| **Section Name** | `Requestor_Information` |
| **Label** | Requestor Information |
| **Visible** | true |

### Section: Time_Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Time_Information` |
| **Visible** | false |

---

## Fields

### Field: dfsa_company_genreq
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_company_genreq` |
| **Display Name** | Firm Name |
| **Data Type** | Lookup |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: cr5f7_firmnumber
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_firmnumber` |
| **Display Name** | Firm number |
| **Data Type** | Text (Single Line) |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: cr5f7_nameofpersonmakingthesubmission
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_nameofpersonmakingthesubmission` |
| **Display Name** | Name of person making the submission |
| **Data Type** | Text (Single Line) |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: cr5f7_position
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: dfsa_genreq_emailaddress
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_genreq_emailaddress` |
| **Display Name** | Email address |
| **Data Type** | Email |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: cr5f7_contacttelephone
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_contacttelephone` |
| **Display Name** | Contact telephone number |
| **Data Type** | Text (Single Line) |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

---

## Show/Hide Rules

**No show/hide rules for this step.**

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- All fields are read-only (pre-populated from user profile/firm data).
- Standard requestor information step.

