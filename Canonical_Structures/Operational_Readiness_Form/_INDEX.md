# Operational Readiness Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Form Name** | Operational Readiness Form |
| **Main Entity** | `dfsa_oprformmaterial` |
| **Total Steps** | 5 |
| **Subgrid Entities** | 1 |

---

## Steps Summary

| Step | Name | Fields | Subgrids | Show/Hide Rules |
|------|------|--------|----------|-----------------|
| 0.1 | [Application Guidelines](Step_0.1_Application_Guidelines.md) | 4 | 0 | 0 |
| 0.2 | [DIFC Disclosure](Step_0.2_DIFC_Disclosure.md) | 3 | 0 | 0 |
| 0.3 | [Applicant Details](Step_0.3_Applicant_Details.md) | 8 | 0 | 0 |
| 1.1 | [Conditions](Step_1.1_Conditions.md) | 7+ | 1 | 0 (main) + 1 (subgrid) |
| 1.2 | [Declarations](Step_1.2_Declarations.md) | 10 | 0 | 2 |

---

## Entities

### Main Entity: dfsa_oprformmaterial
| Property | Value |
|----------|-------|
| **Display Name** | OPR Form Material |
| **Total Fields** | 90+ (from Excel) |
| **Fields with Picklists** | 15+ |

### Subgrid Entities

#### dfsa_inprincipalconditions (In Principal Conditions - Step 1.1)
| Property | Value |
|----------|-------|
| **Display Name** | In principal Conditions |
| **Purpose** | Capture conditions from In Principal authorisation letter |
| **Key Fields** | In principal Conditions Matrix, Please state the condition, Upload a file |

---

## Key Picklist Values Reference

### dfsa_doyouconsenttothedisclosureoftheinformatio
| Value | Label |
|-------|-------|
| 356960000 | I do not consent |
| 356960001 | I consent |

### dfsa_ihavereadandunderstoodtheinstructionsprovid
| Value | Label |
|-------|-------|
| 356960000 | I do not confirm |
| 356960001 | I confirm |

### dfsa_pleaseselectthebasisofyourauthoritytosign
| Value | Label |
|-------|-------|
| 356960000 | 1. Proposed Senior Executive Officer / Principal Representative |
| 356960001 | 2. Proposed Director / Partner |
| 356960002 | 3. Director / Partner of Head office / or Controlling entity |
| 356960003 | 4. Senior Manager of Head office Entity |
| 356960004 | 5. Other |

### dfsa_ipc_inprincipalconditionsmatrix (Subgrid)
| Value | Label |
|-------|-------|
| 612320000 | 1. Confirmation that Draft License Notice / Registration Notice is correct |
| 612320001 | 2. Registration with the ROC |
| 612320002 | 3. Incorporation with the ROC |
| 612320003 | 4. Evidence of Capital (Bank Letter) |
| 612320004 | 5. Operational Premises (+ PII Cover) |
| 612320005 | 6. Appointment of Internal Auditor |
| 612320006 | 7. Appointment of External Auditor |
| 612320007 | 8. Appointment of Finance Officer |
| 612320008 | 9. Appointment of Compliance Officer |
| 612320009 | 10. Appointment of mlro |
| 612320010 | 11. Letter of Good Standing |
| 612320011 | 12. Other |

### dfsa_statusform
| Value | Label |
|-------|-------|
| 0 | Draft |
| 1 | Submited |
| 356960001 | Failed |

### Self-Certification Picklists (All same pattern)
| Value | Label |
|-------|-------|
| 356960000 | I Confirm / I declare / I understand / I agree |

---

## Show/Hide Logic Summary

### Main Form Condition Flags
1. `cr5f7_sig_alternativelyisanuploadedfilecontaini` → Controls visibility of upload signature section

### Subgrid Condition Flags (dfsa_inprincipalconditions)
1. `dfsa_ipc_inprincipalconditionsmatrix` → When "Other" (612320011) is selected, show the text field

---

## Read-Only Fields

The following fields are pre-populated and read-only:
- `dfsa_defaultcompany` (Step 0.3)
- `dfsa_opr_firmnumber` (Step 0.3)

---

## Notes for CRM Script Generation

1. **Initial State**: Upload signature section should be hidden on form load
2. **Subgrid Logic**: Simple show/hide for "Other" option
3. **Boolean Values**: In Power Pages, "0" = No/False, "1" = Yes/True
4. **Self-Certification Pattern**: All use single-option picklists requiring acknowledgment
5. **Signature Control**: Uses MscrmControls.Signature.SignatureControl

## Notes for PDF Export

1. All declaration fields have long labels - ensure proper wrapping
2. Subgrid data should be included as tables
3. Conditional upload field should only appear if filled
4. Signature field renders as an image from the Signature Control

