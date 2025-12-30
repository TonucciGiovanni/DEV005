# Application for Waiver Form - Step 2.1: Declaration

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 2.1 |
| **Step Name** | Declaration |

---

## Sections

### Section: Declaration
| Property | Value |
|----------|-------|
| **Section Name** | `Declaration` |
| **Label** | Declaration |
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

### Field: dfsa_nameofsignatory
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_nameofsignatory` |
| **Display Name** | Name of signatory |
| **Data Type** | Text (Single Line) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Placeholder** | Name of signatory |

---

### Field: dfsa_position
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_position` |
| **Display Name** | Position |
| **Data Type** | Text (Single Line) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Placeholder** | Position |

---

### Field: dfsa_datereviewed
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_datereviewed` |
| **Display Name** | Date Reviewed |
| **Data Type** | DateTime |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: dfsa_ideclarethattothebestofmyknowledge
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_ideclarethattothebestofmyknowledge` |
| **Display Name** | I declare that, to the best of my knowledge and belief, having made due and careful enquiry, the information contained in this application, including any supplementary or supporting information and attachments, is complete, current and correct. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I declare |

---

### Field: dfsa_iunderstandthatitisacontravention
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iunderstandthatitisacontravention` |
| **Display Name** | I understand that it is a contravention of Article 66 of the Regulatory Law 2004 (as amended) to provide to the DFSA any information which is false, misleading or deceptive or to conceal information where the concealment of such information is likely to mislead or deceive the DFSA. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I understand |

---

### Field: dfsa_iagreetoprovidetothedfsamoredetailed
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iagreetoprovidetothedfsamoredetailed` |
| **Display Name** | I agree to provide to the DFSA more detailed information upon request where the DFSA considers such information to be necessary to adequately assess this application. I consent to the DFSA contacting any professional organisations or any other body, authority or organisation, to verify any information contained in this application. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I agree |

---

### Field: dfsa_iconfirmthatihavethelegalcapacity
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iconfirmthatihavethelegalcapacity` |
| **Display Name** | I confirm that I have the legal capacity and authority to complete this application, to make these declarations as specified and sign this application for, or on behalf of, the applicant named in this application. I also confirm that I have the authority to give any consent specified above, if applicable. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_forthepurposesofcomplyingwithdifcdata
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_forthepurposesofcomplyingwithdifcdata` |
| **Display Name** | For the purposes of complying with DIFC Data Protection Law 2020 as amended (the DIFC DP Law), I understand that any Personal Data or Special Categories of Personal Data (as defined in the DIFC DP Law) provided to the DFSA will be used to discharge its regulatory functions under the Regulatory Law 2004 (as amended) and other relevant legislation and may be disclosed to third parties for those purposes, or otherwise as permitted by the DIFC DP Law. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I understand |

---

### Field: cr5f7_signature
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_signature` |
| **Display Name** | Sign here. Please click the save button to save your signature |
| **Data Type** | Multiline Text (Signature Control) |
| **Control Type** | MscrmControls.Signature.SignatureControl |
| **Required** | Conditional |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: cr5f7_pleasecheckifyouwanttouploadanonelectroni
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleasecheckifyouwanttouploadanonelectroni` |
| **Display Name** | Do you want to upload a non-electronic signature? |
| **Data Type** | Two Options (Boolean) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

---

### Field: dfsa_uploadthesign
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_uploadthesign` |
| **Display Name** | Upload the signature |
| **Data Type** | File |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

---

## Show/Hide Rules

### Rule 1: Non-Electronic Signature Upload (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_pleasecheckifyouwanttouploadanonelectroni` |
| **Trigger Condition** | Value = "1" (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_uploadthesign` (next row) |

### Rule 2: Non-Electronic Signature Upload (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_pleasecheckifyouwanttouploadanonelectroni` |
| **Trigger Condition** | Value = "0" (No) |
| **Action** | HIDE |
| **Target Fields** | `dfsa_uploadthesign` (next row) |
| **Additional Action** | SHOW digital signature field (previous row) |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step collects the formal declaration and signature.
- All declaration fields are single-option picklists requiring acknowledgment.
- The signature can be captured digitally (Signature Control) or uploaded as a file.
- The boolean field `cr5f7_pleasecheckifyouwanttouploadanonelectroni` determines which signature method is available.
- Initial state: Upload signature field is hidden by default.
