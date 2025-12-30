# Representative Office Authorisation Form - Step 3.2: Declaration

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 3.2 |
| **Step Name** | Declaration |

---

## Show/Hide Rules Summary

This step has **2 show/hide rules**:

| # | Trigger Field | Condition | Action | Target |
|---|---------------|-----------|--------|--------|
| 1 | `dfsa_pleaseselectthebasis` | "Other" selected | SHOW | `dfsa_roaf_pleaseprovideanexplanation` |
| 2 | `dfsa_roaf_alternativelyisanuploadedfile` | Yes (1) | SHOW | Upload signature section |

---

## Show/Hide Rules Detail

### Rule 1: Authority Basis - Other
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_pleaseselectthebasis` |
| **Trigger Condition** | Option text = "Other" |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideanexplanation` |

**Note**: This rule checks the option text, not the value.

### Rule 2: Upload Signature
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_alternativelyisanuploadedfile` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Section** | `table[data-name='Upload_file_Head_Office_representative']` |

---

## Key Fields

### Field: dfsa_pleaseselectthebasis
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_pleaseselectthebasis` |
| **Display Name** | Please select the basis of your authority to sign this application |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Condition Flag** | Yes |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | Proposed Principal Representative |
| 356960001 | Director of Head Office/or controlling entity |
| 356960002 | Senior Manager of Head Office entity |
| 356960003 | Other |

---

### Declaration Fields (Single-Option Acknowledgments)

#### dfsa_roaf_d_ideclarethattothebestofmyknowled
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_d_ideclarethattothebestofmyknowled` |
| **Display Name** | I declare that, to the best of my knowledge and belief... |
| **Data Type** | Choice |
| **Options** | 356960001: I confirm |

#### dfsa_roaf_d_iunderstandthatitisacontraventiono
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_d_iunderstandthatitisacontraventiono` |
| **Display Name** | I understand that it is a contravention of Article 66... |
| **Data Type** | Choice |
| **Options** | 356960001: I understand |

#### dfsa_roaf_d_iconsenttothedfsacontactinganypro
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_d_iconsenttothedfsacontactinganypro` |
| **Display Name** | I consent to the DFSA contacting any professional organisation... |
| **Data Type** | Choice |
| **Options** | 356960001: I agree |

#### dfsa_roaf_d_iconfirmthatihavethelegalcapaci
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_d_iconfirmthatihavethelegalcapaci` |
| **Display Name** | I confirm that I have the legal capacity and authority... |
| **Data Type** | Choice |
| **Options** | 356960001: I confirm |

#### dfsa_roaf_d_forthepurposesofcomplyingwithdifcd
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_d_forthepurposesofcomplyingwithdifcd` |
| **Display Name** | For the purposes of complying with DIFC Data Protection Law... |
| **Data Type** | Choice |
| **Options** | 356960001: I confirm |

---

### Signature Fields

#### dfsa_roaf_alternativelyisanuploadedfile
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_roaf_alternativelyisanuploadedfile` |
| **Display Name** | Alternatively, is an uploaded file containing a signature preferred? |
| **Data Type** | Two Options (Boolean) |
| **Condition Flag** | Yes |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step captures declaration and signature.
- All declaration fields are single-option picklists requiring acknowledgment.
- The signature can be captured digitally or uploaded as a file.
- The authority basis "Other" triggers an explanation field.
- JavaScript sets localStorage flag `IsLast` when Next is clicked (for tracking last step).

