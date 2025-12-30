# General Requirements Form - Step 0.1: Application Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 0.1 |
| **Step Name** | Application Guidelines |

---

## Sections

### Section: title_introduction
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Visible** | true |

### Section: Person_making_submission_details
| Property | Value |
|----------|-------|
| **Section Name** | `Person_making_submission_details` |
| **Label** | Guidelines for Completing Your Application |
| **Visible** | true |

### Section: Time_Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Time_Information` |
| **Visible** | false |

---

## Fields

### Field: cr5f7_firm
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_firm` |
| **Display Name** | Firm |
| **Data Type** | Lookup |
| **Visible** | true |
| **Read-Only** | **Yes** (disabled="true") |

### Field: dfsa_company_genreq (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_company_genreq` |
| **Display Name** | Company |
| **Data Type** | Lookup |
| **Visible** | false |

### Field: cr5f7_position (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Visible** | false |

### Field: dfsa_genreq_emailaddress (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_genreq_emailaddress` |
| **Display Name** | Email address |
| **Data Type** | Email |
| **Visible** | false |

### Field: cr5f7_contacttelephone (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_contacttelephone` |
| **Display Name** | Contact telephone |
| **Data Type** | Text (Single Line) |
| **Visible** | false |

### Field: cr5f7_iconfirmthatihavecarefullyreadandunderstoo
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_iconfirmthatihavecarefullyreadandunderstoo` |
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

### Field: dfsa_newcolumn (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_newcolumn` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Visible** | false |

### Field: ownerid (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Lookup |
| **Visible** | false |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript contains:
- Progress bar UI injection
- CAPTCHA positioning
- Custom next button click handler (no show/hide logic)

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is an introductory step with guidelines.
- The user must confirm they have read and understood the instructions.
- Contains two iframe elements (likely for portal embedding).
- CAPTCHA is repositioned via JavaScript.

