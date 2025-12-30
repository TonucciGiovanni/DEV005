# Authorised Individual Principal Rep Form - Step 3.1: Declaration

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 3.1 |
| **Step Name** | Declaration |

---

## Show/Hide Rules Summary

This step has **4 show/hide rules**:

| # | Trigger Field | Condition | Action | Target |
|---|---------------|-----------|--------|--------|
| 1 | `dfsa__aiprf_fpq_pleaseselectthebasisof` | "Other" (356960004) | SHOW | `dfsa_aiprf_d_pleaseprovidedetailsdaf` |
| 2 | `dfsa_aiprf_d_ifnoisselectedanelectronicsigna` | Yes (1) | SHOW | Firm signature upload section |
| 3 | `dfsa_aiprf_d_ifnoisselectedanelectronicsig` | Yes (1) | SHOW | Candidate signature upload section |
| 4 | (duplicate) `dfsa_aiprf_d_ifnoisselectedanelectronicsigna` | Yes (1) | SHOW | `upload_file_section_1` |

---

## Show/Hide Rules Detail

### Rule 1: Authority Basis - Other
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa__aiprf_fpq_pleaseselectthebasisof` |
| **Display Name** | Please select the basis of your authority to sign |
| **Trigger Condition** | Value = "356960004" (Other) |
| **Action** | SHOW |
| **Target Field** | `dfsa_aiprf_d_pleaseprovidedetailsdaf` |

### Rule 2: Firm Signature Upload
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_d_ifnoisselectedanelectronicsigna` |
| **Display Name** | If no is selected, an electronic signature must be provided (Firm) |
| **Trigger Condition** | Value = 1 (Yes, upload preferred) |
| **Action** | SHOW |
| **Target Sections** | `table[data-name='upload_a_file']`, `table[data-name='upload_file_section_1']` |

### Rule 3: Candidate Signature Upload
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_d_ifnoisselectedanelectronicsig` |
| **Display Name** | If no is selected, an electronic signature must be provided (Candidate) |
| **Trigger Condition** | Value = 1 (Yes, upload preferred) |
| **Action** | SHOW |
| **Target Sections** | `table[data-name='upload_a_file_candidate']`, `table[data-name='upload_file_2']` |

---

## Key Picklist Options

### dfsa__aiprf_fpq_pleaseselectthebasisof
| Value | Label |
|-------|-------|
| 356960000 | Proposed Director/Partner |
| 356960001 | Proposed senior manager |
| 356960002 | Director of head office/or controlling entity |
| 356960003 | Senior manager of head office entity |
| 356960004 | Other |

---

## Declaration Fields (Single-Option Acknowledgments)

### Firm Declarations
| Logical Name | Display Name | Options |
|--------------|--------------|---------|
| `dfsa_aiprf_iconfirmthatihavetheauthoritytomake` | I confirm that I have the authority to make this application | I confirm |
| `dfsa_aiprf_ideclarethattothebestofmyknowled` | I declare that, to the best of my knowledge and belief... | I declare |
| `dfsa_aiprf_iunderstandthatitisanoffenceunder` | I understand that it is an offence under Article 66... | I understand |
| `dfsa_aiprf_ideclarethatthecandidatescompetence` | I declare that the candidate's competence has been assessed... | I declare |

### Candidate Declarations
| Logical Name | Display Name | Options |
|--------------|--------------|---------|
| `dfsa_aiprf_de_ideclarethattothebestofmyknowle` | I declare that, to the best of my knowledge... | I confirm |
| `dfsa_aiprf_de_ideclarethatiamfitandpropertoper` | I declare that I am fit and proper to perform... | I confirm |
| `dfsa_aiprf_de_iunderstandthatitisanoffenceunde` | I understand that it is an offence under... | I understand |
| `dfsa_aiprf_de_iaknowledgethatasaprincipalrepre` | I acknowledge that as a Principal Representative... | I confirm |
| `dfsa_aiprf_de_iaknowledgethatarepresentative` | I acknowledge that a Representative Office is permitted... | I confirm |
| `dfsa_aiprf_de_ideclaremyunderstandingthatthe` | I declare my understanding that the DFSA... | I confirm |
| `dfsa_aiprf_de_forthepurposesofcomplyingwith` | For the purposes of complying with DIFC Data Protection... | I confirm |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step has **two signature sections**: one for the firm and one for the candidate.
- Each signature section has an option to upload a file instead of using electronic signature.
- The "Other" authority basis triggers an explanation field.
- Includes PDF download button added via JavaScript.
- Form is disabled after submission (readonly mode).

