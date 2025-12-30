# Operational Readiness Form - Step 1.1: Conditions

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_oprformmaterial` |
| **Entity Display Name** | OPR Form Material |
| **Step Number** | 1.1 |
| **Step Name** | Conditions |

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

### Section: In principal Conditions
| Property | Value |
|----------|-------|
| **Section Name** | `In_principal_Conditions_Matrix` |
| **Label** | In principal Conditions |
| **Visible** | true |

### Section: Other In Principal Conditions (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `other_in_principal_conditions` |
| **Label** | Other In Principal Conditions |
| **Visible** | false (hidden by default) |

### Section: Self Certifications
| Property | Value |
|----------|-------|
| **Section Name** | `self_certifications` |
| **Label** | Self Certifications |
| **Visible** | true |

### Section: Additional Information (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `additional_information` |
| **Label** | Additional Information |
| **Visible** | false (hidden) |

### Section: In principal Conditions (Hidden Legacy)
| Property | Value |
|----------|-------|
| **Section Name** | `In_principal_conditions ` |
| **Label** | In principal Conditions |
| **Visible** | false (hidden) |

---

## Fields

### Field: dfsa_opr_name (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_name` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Visible** | false (in hidden section) |

---

### Field: ownerid (Hidden)
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Owner (Lookup) |
| **Visible** | false (in hidden section) |

---

### Field: cr5f7_pleasestatetheinprincipalconditionandhowit
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleasestatetheinprincipalconditionandhowit` |
| **Display Name** | Please state the In Principal Condition and how it |
| **Data Type** | Text (Single Line) |
| **Required** | Conditional |
| **Visible** | Conditional (in hidden section) |
| **Read-Only** | No |

---

### Field: dfsa_whereapplicabletheinformationprovidedabovei
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_whereapplicabletheinformationprovidedabovei` |
| **Display Name** | Where applicable, the information provided above is consistent with the information provided in my Firm's most recent application to the DFSA (if applicable) unless otherwise disclosed. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_thepremisesaredeemedoperationaliefullyfit
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_thepremisesaredeemedoperationaliefullyfit` |
| **Display Name** | The premises are deemed operational i.e. fully fitted, equipped and staffed. (Not applicable to Representative Offices) |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_aleaseagreementhasbeensignedandenacted
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aleaseagreementhasbeensignedandenacted` |
| **Display Name** | A lease agreement has been signed and enacted. (Not applicable to Representative Offices) |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_unlessotherwiseapprovedmandatoryfunctionsare
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_unlessotherwiseapprovedmandatoryfunctionsare` |
| **Display Name** | Unless otherwise approved, Mandatory Functions are based in the DIFC in accordance with GEN Rules 5.3.22 to 5.3.27 (as applicable). |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_theapplicantunderstandsthatitmustmakeanapp
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_theapplicantunderstandsthatitmustmakeanapp` |
| **Display Name** | The applicant understands that it must make an application to vary its Licence prior to commencing any business activity. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_opr_pleaseuploadacopyoftheleaseagreement
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_pleaseuploadacopyoftheleaseagreement` |
| **Display Name** | Please upload a copy of the lease agreement |
| **Data Type** | File |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |

---

## Show/Hide Rules

**No show/hide rules on the main form for this step.**

The JavaScript logic contains only file type validation for uploads.

---

## Subgrids

### Subgrid: In Principal Conditions (Subgrid_Principal_Condition)
| Property | Value |
|----------|-------|
| **Subgrid ID** | `Subgrid_Principal_Condition` |
| **Target Entity** | `dfsa_inprincipalconditions` |
| **Relationship Name** | `dfsa_InprincipalConditions_dfsa_OPRFormMaterial_dfsa_OPRFormMaterial` |
| **View ID** | `{8617473E-5C44-4E7A-A9CA-A581202C4EDE}` |
| **Label** | Please pick the relevant In Principal Conditions as per your In Principal authorisation letter |
| **Records Per Page** | 2 |

#### Subgrid Entity: dfsa_inprincipalconditions

##### Subgrid Fields

| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_inc_name` | Name | Text |
| `dfsa_ipc_inprincipalconditionsmatrix` | In principal Conditions | Choice |
| `dfsa_ipc_pleasestatetheinprincipalcondition` | Please state the In principal condition | Text |
| `dfsa_ipc_additionalcomment` | Additional Comment | Multiline Text |
| `dfsa_ipc_uploadafile` | Upload a file | File |
| `dfsa_oprformmaterial` | OPR Form Material | Lookup |

##### In principal Conditions Matrix Picklist (dfsa_ipc_inprincipalconditionsmatrix)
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

##### Subgrid Show/Hide Rules

###### Subgrid Rule 1: Other Condition Selected
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ipc_inprincipalconditionsmatrix` |
| **Trigger Condition** | Value = 612320011 (Other) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_ipc_pleasestatetheinprincipalcondition` |

###### Subgrid Rule 2: Non-Other Condition Selected
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ipc_inprincipalconditionsmatrix` |
| **Trigger Condition** | Value ≠ 612320011 |
| **Action** | HIDE |
| **Target Fields** | `dfsa_ipc_pleasestatetheinprincipalcondition` |

---

## Notes

- This step captures in-principal conditions via a subgrid.
- The main form has multiple self-certification fields requiring "I Confirm" selection.
- The subgrid has one show/hide rule: when "Other" (612320011) is selected, show the text field for specifying the condition.
- Several sections are hidden by default (legacy/unused sections).
- The hidden "In principal Conditions" section contains individual input/upload fields for each condition type (not used in the subgrid approach).
