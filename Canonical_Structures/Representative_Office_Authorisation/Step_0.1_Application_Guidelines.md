# Representative Office Authorisation Form - Step 0.1: Application Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 0.1 |
| **Step Name** | Application Guidelines |

---

## Sections

### Section: title_introduction
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Visible** | true |

### Section: Guidelines for Completing Your Application
| Property | Value |
|----------|-------|
| **Section Name** | `Person_making_submission_details` |
| **Label** | Guidelines for Completing Your Application |
| **Visible** | true |

### Section: Time Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Time_Information` |
| **Visible** | false (hidden) |

---

## Fields

### Field: dfsa_roaf_position (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Visible** | false |
| **Read-Only** | No |

---

### Field: dfsa_roaf_emailaddress (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_emailaddress` |
| **Display Name** | Email address |
| **Data Type** | Email |
| **Visible** | false |
| **Read-Only** | No |

---

### Field: dfsa_roaf_contacttelephonenumber (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_contacttelephonenumber` |
| **Display Name** | Contact telephone number |
| **Data Type** | Text (Single Line) |
| **Visible** | false |
| **Read-Only** | No |

---

### Field: dfsa_roaf_iconfirmcarefullyunderstood
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_iconfirmcarefullyunderstood` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I do not confirm |
| 356960001 | I confirm |

---

## Show/Hide Rules

**No show/hide rules for this step.**

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is an introductory step with guidelines.
- The user must confirm they have read and understood the instructions.
- Several fields are hidden in this step (position, email, telephone) - they appear in later steps.

