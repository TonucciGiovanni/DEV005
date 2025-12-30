# Operational Readiness Form - Step 0.1: Application Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_oprformmaterial` |
| **Entity Display Name** | OPR Form Material |
| **Step Number** | 0.1 |
| **Step Name** | Application Guidelines |

---

## Sections

### Section: ColorStrip
| Property | Value |
|----------|-------|
| **Section Name** | `ColorStrip` |
| **Visible** | true |

### Section: CardHeader
| Property | Value |
|----------|-------|
| **Section Name** | `CardHeader` |
| **Visible** | true |

### Section: CardDetails
| Property | Value |
|----------|-------|
| **Section Name** | `CardDetails` |
| **Visible** | true |

### Section: CardFooter
| Property | Value |
|----------|-------|
| **Section Name** | `CardFooter` |
| **Visible** | true |

---

## Fields

### Field: statuscode
| Property | Value |
|----------|-------|
| **Logical Name** | `statuscode` |
| **Display Name** | Status Reason |
| **Data Type** | Status |
| **Required** | System |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: dfsa_opr_name
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_name` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: ownerid
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Owner (Lookup) |
| **Required** | System |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: createdon
| Property | Value |
|----------|-------|
| **Logical Name** | `createdon` |
| **Display Name** | Created On |
| **Data Type** | DateTime |
| **Required** | System |
| **Visible** | true |
| **Read-Only** | Yes |

---

## Show/Hide Rules

**No show/hide rules for this step.**

This step is a card-style overview with basic information.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is a card-style form for displaying basic application information.
- Shows status, name, owner, and creation date.
- This appears to be an introductory/overview step.
