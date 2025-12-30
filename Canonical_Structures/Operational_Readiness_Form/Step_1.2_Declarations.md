# Operational Readiness Form - Step 1.2: Declarations

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_oprformmaterial` |
| **Entity Display Name** | OPR Form Material |
| **Step Number** | 1.2 |
| **Step Name** | Declarations |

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

### Section: Declaration
| Property | Value |
|----------|-------|
| **Section Name** | `Declaration` |
| **Label** | Declaration |
| **Visible** | true |

### Section: Signature
| Property | Value |
|----------|-------|
| **Section Name** | `signature` |
| **Label** | Signature |
| **Visible** | true |

### Section: Upload Signature
| Property | Value |
|----------|-------|
| **Section Name** | `uploadsignature` |
| **Label** | Upload Signature |
| **Visible** | Conditional (see rules) |

### Section: I confirm
| Property | Value |
|----------|-------|
| **Section Name** | `I_confirm_opr` |
| **Label** | I confirm |
| **Visible** | true |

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

### Field: dfsa_pleaseselectthebasisofyourauthoritytosign
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_pleaseselectthebasisofyourauthoritytosign` |
| **Display Name** | Please select the basis of your authority to sign this application. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | 1. Proposed Senior Executive Officer / Principal Representative |
| 356960001 | 2. Proposed Director / Partner |
| 356960002 | 3. Director / Partner of Head office / or Controlling entity |
| 356960003 | 4. Senior Manager of Head office Entity |
| 356960004 | 5. Other |

---

### Field: dfsa_opr_ideclarethattothebestofmyknowledgea
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_ideclarethattothebestofmyknowledgea` |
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

### Field: dfsa_opriunderstandthatitisa
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opriunderstandthatitisa` |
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

### Field: dfsa_opr_iagreetoprovidetothedfsamore
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_iagreetoprovidetothedfsamore` |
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

### Field: dfsa_opr_iconfirmthatihavethelegalcapacity
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_iconfirmthatihavethelegalcapacity` |
| **Display Name** | I confirm that I have the legal capacity and authority to complete this application, to make these declarations as specified and sign this application for, or on behalf of, the applicant named in this application. I also confirm that I have the authority to give any consent specified above, if applicable. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I Confirm |

---

### Field: dfsa_opr_forthepurposesofcomplyingwithdifc
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_forthepurposesofcomplyingwithdifc` |
| **Display Name** | For the purposes of complying with DIFC Data Protection Law, DIFC Law No. 5 of 2020 as amended (the DIFC DP Law), I understand that any Personal Data or Special Categories of Personal Data (as defined in the DIFC DP Law) provided to the DFSA will be used to discharge its regulatory functions under the Regulatory Law 2004 (as amended) and other relevant legislation and may be disclosed to third parties for those purposes, or otherwise as permitted by the DIFC DP Law. |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I understand |

---

### Field: dfsa_opr_signatureofpleaseselectthebasisofyour
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_opr_signatureofpleaseselectthebasisofyour` |
| **Display Name** | Signature of authorised signatory |
| **Data Type** | Multiline Text (Signature Control) |
| **Control Type** | MscrmControls.Signature.SignatureControl |
| **Required** | Conditional |
| **Visible** | true |
| **Read-Only** | No |

---

### Field: cr5f7_sig_alternativelyisanuploadedfilecontaini
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_sig_alternativelyisanuploadedfilecontaini` |
| **Display Name** | Alternatively, is an uploaded file containing a signature preferred? i.e. a print of this page with a pen signature in the box above. If no is selected, an electronic signature must be provided in the box above. |
| **Data Type** | Two Options (Boolean) |
| **Required** | No |
| **Visible** | true |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

---

### Field: dfsa_uploadsignature
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_uploadsignature` |
| **Display Name** | Upload Signature |
| **Data Type** | File |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

---

### Field: dfsa_iconfirmthatihavereadandunderstoodtheabov
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iconfirmthatihavereadandunderstoodtheabov` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960001 | I confirm |

---

## Show/Hide Rules

### Rule 1: Upload Signature (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_sig_alternativelyisanuploadedfilecontaini` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Section** | `uploadsignature` (table[data-name='uploadsignature']) |

### Rule 2: Upload Signature (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_sig_alternativelyisanuploadedfilecontaini` |
| **Trigger Condition** | Value = 0 (No) |
| **Action** | HIDE |
| **Target Section** | `uploadsignature` (table[data-name='uploadsignature']) |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is the final step with declaration and signature.
- All declaration fields are single-option picklists requiring acknowledgment.
- The signature can be captured digitally (Signature Control) or uploaded as a file.
- The boolean field `cr5f7_sig_alternativelyisanuploadedfilecontaini` controls whether the upload section is visible.
- Initial state: Upload signature section is hidden by default.
- Includes a PDF download button added via JavaScript.
