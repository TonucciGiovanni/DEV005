# General Requirements Form - Step 4.1: Final Stages

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_final_stages` |
| **Entity Display Name** | Final Stages |
| **Step Number** | 4.1 |
| **Step Name** | Final Stages |
| **Total Fields** | 122 |

> **Note:** This step uses a **separate entity** (`cr5f7_final_stages`) rather than the main form entity (`dfsa_general_requirements_fomr`).

---

## Data Source

| File | Status |
|------|--------|
| `form.html` | ✅ Present (placeholder) |
| `formxml.xml` | ❌ Not provided |
| `Step 4.1 Logic.txt` | ❌ Not provided |
| Excel file | ✅ **Used for structure** |

---

## Sections (Inferred from Excel)

### Section: Introduction/Guidelines
- Read and understood instructions confirmation

### Section: Fit and Proper Disclosure (Questions a-h)
Questions about the applicant firm and its members regarding:
- (a) General disclosure trigger
- (b) Disciplinary procedures
- (c) Contravention of financial services regulations
- (d) Refusal or restriction on registration/authorization
- (e) Adverse findings or agreements
- (f) Censure, discipline, or criticism
- (g) Warnings (public or private)
- (h) Withdrawal of applications

### Section: Additional Information
- Complaints received
- Other information disclosure
- Waiver/modification applications

### Section: Declaration
- Legal capacity confirmation
- Knowledge and belief declaration
- DFSA information provision agreement
- Article contravention understanding
- DIFC Data Protection compliance

### Section: Signature
- Signature control
- Authority basis selection
- Alternative signature upload option

---

## Fields

### Confirmation Fields

#### dfsa_fs_ihavereadandunderstoodtheinstructionspro
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_fs_ihavereadandunderstoodtheinstructionspro` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960001 | I confirm |

---

### Fit and Proper Disclosure Questions

#### cr5f7_hastheapplicantfirmoranymemberoftheapplic
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_hastheapplicantfirmoranymemberoftheapplic` |
| **Display Name** | Has the applicant firm or any member of the applicant... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_bbeenthesubjectofdisciplinaryproceduresby
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_bbeenthesubjectofdisciplinaryproceduresby` |
| **Display Name** | (b) Been the subject of disciplinary procedures by... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_ccontravenedanyprovisionoffinancialservices
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_ccontravenedanyprovisionoffinancialservices` |
| **Display Name** | (c) Contravened any provision of financial services... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_dbeenrefusedorhadarestrictionplacedonthe
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_dbeenrefusedorhadarestrictionplacedonthe` |
| **Display Name** | (d) Been refused or had a restriction placed on the... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_ebeenthesubjectofanadversefindingoranag
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_ebeenthesubjectofanadversefindingoranag` |
| **Display Name** | (e) Been the subject of an adverse finding or an agreement... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_fbeencensureddisciplinedcriticisedorthes
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_fbeencensureddisciplinedcriticisedorthes` |
| **Display Name** | (f) Been censured, disciplined, criticised or the subject... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_greceivedawarningwhetherpublicorprivate
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_greceivedawarningwhetherpublicorprivate` |
| **Display Name** | (g) Received a warning (whether public or private)... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_hwithdrawnorbeenrequestedtowithdrawanap
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_hwithdrawnorbeenrequestedtowithdrawanap` |
| **Display Name** | (h) Withdrawn (or been requested to withdraw) an application... |
| **Data Type** | Two Options (Boolean) |

---

### Explanation Fields (Conditional)

| Logical Name | Display Name | Shown When |
|--------------|--------------|------------|
| `cr5f7_pleaseprovideadetailedexplanationoftheevent` | Please provide a detailed explanation of the event | Main question = Yes |
| `cr5f7_2pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (2) | Question b = Yes |
| `cr5f7_3pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (3) | Question c = Yes |
| `cr5f7_4pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (4) | Question d = Yes |
| `cr5f7_5pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (5) | Question e = Yes |
| `cr5f7_6pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (6) | Question f = Yes |
| `cr5f7_7pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (7) | Question g = Yes |
| `cr5f7_8pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation (8) | Question h = Yes |
| `dfsa_pleaseprovideadetailedexplanationofthea` | Please provide a detailed explanation (a) | Question a = Yes |
| `dfsa_pleaseprovideadetailedexplanationofthe0` | Please provide a detailed explanation (0) | Related question = Yes |
| `dfsa_pleaseprovideadetailedexplanation` | Please provide a detailed explanation | General |

---

### Additional Information Fields

#### cr5f7_haveanyofthecontrollersshareholdersotherm
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_haveanyofthecontrollersshareholdersotherm` |
| **Display Name** | Have any of the Controllers, shareholders, other members... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_istheapplicantfirmoranymemberoftheapplica
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_istheapplicantfirmoranymemberoftheapplica` |
| **Display Name** | Is the applicant firm or any member of the applicant... |
| **Data Type** | Two Options (Boolean) |

#### dfsa_isthereanyotherinformationthattheapplicant
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_isthereanyotherinformationthattheapplicant` |
| **Display Name** | Is there any other information that the applicant... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_willanapplicationforawaiverormodificationo
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_willanapplicationforawaiverormodificationo` |
| **Display Name** | Will an application for a waiver or modification of... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_pleasestatethenumberofcomplaintsreceivedand
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleasestatethenumberofcomplaintsreceivedand` |
| **Display Name** | Please state the number of complaints received and... |
| **Data Type** | Text |

---

### Declaration Confirmations

#### dfsa_iconfirmthatihavethelegalcapacityandautho
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iconfirmthatihavethelegalcapacityandautho` |
| **Display Name** | I confirm that I have the legal capacity and authority... |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

#### dfsa_ideclarethattothebestofmyknowledgeandbe
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_ideclarethattothebestofmyknowledgeandbe` |
| **Display Name** | I declare that, to the best of my knowledge and belief... |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

#### dfsa_iagreetoprovidetothedfsamoredetailedinfor
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iagreetoprovidetothedfsamoredetailedinfor` |
| **Display Name** | I agree to provide to the DFSA more detailed information... |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

#### dfsa_iunderstandthatitisacontraventionofarticle
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_iunderstandthatitisacontraventionofarticle` |
| **Display Name** | I understand that it is a contravention of Article... |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

#### dfsa_forthepurposesofcomplyingwithdifcdataprote
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_forthepurposesofcomplyingwithdifcdataprote` |
| **Display Name** | For the purposes of complying with DIFC Data Protection... |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Signature Section

#### cr5f7_pleaseselectthebasisofyourauthoritytosign
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleaseselectthebasisofyourauthoritytosign` |
| **Display Name** | Please select the basis of your authority to sign |
| **Data Type** | Choice (Picklist) |

##### Picklist Options
| Value | Label |
|-------|-------|
| 612320000 | Proposed Senior Executive Officer/Principal Representative |
| 612320001 | Proposed Director/Partner |
| 612320002 | Director/Partner of head office/or Controller |
| 612320003 | Senior Manager of head office entity |
| 612320004 | Other |

#### cr5f7_pleaseprovideanexplanation
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_pleaseprovideanexplanation` |
| **Display Name** | Please provide an explanation |
| **Data Type** | Text |
| **Visibility** | Shown when Authority basis = "Other" (612320004) |

#### cr5f7_signatureofsection4a1
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_signatureofsection4a1` |
| **Display Name** | Signature of (Section 4.A1) |
| **Data Type** | Multiline Text |

#### cr5f7_alternativelypleaseselectyesbelowtouploada
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_alternativelypleaseselectyesbelowtouploada` |
| **Display Name** | Alternatively, please select yes below to upload a file... |
| **Data Type** | Two Options (Boolean) |

#### cr5f7_uploadafileheadofficerepresentative
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_uploadafileheadofficerepresentative` |
| **Display Name** | Upload a file (head office representative) |
| **Data Type** | File |
| **Visibility** | Shown when alternative upload = Yes |

---

### Document Upload Fields

| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `cr5f7_upload1` | Upload 1 | File |
| `cr5f7_upload2` | Upload 2 | File |
| `cr5f7_upload3` | Upload 3 | File |
| `cr5f7_upload4` | Upload 4 | File |
| `cr5f7_upload5` | Upload 5 | File |
| `cr5f7_upload6` | Upload 6 | File |

---

## Show/Hide Rules (Inferred)

Based on the field structure, the following show/hide rules are expected:

### Rule 1-8: Fit and Proper Explanation Fields
| # | Trigger Field | Condition | Target |
|---|---------------|-----------|--------|
| 1 | `cr5f7_hastheapplicantfirmoranymemberoftheapplic` | Yes | `cr5f7_pleaseprovideadetailedexplanationoftheevent` |
| 2 | `cr5f7_bbeenthesubjectofdisciplinaryproceduresby` | Yes | `cr5f7_2pleaseprovideadetailedexplanationofevent` |
| 3 | `cr5f7_ccontravenedanyprovisionoffinancialservices` | Yes | `cr5f7_3pleaseprovideadetailedexplanationofevent` |
| 4 | `cr5f7_dbeenrefusedorhadarestrictionplacedonthe` | Yes | `cr5f7_4pleaseprovideadetailedexplanationofevent` |
| 5 | `cr5f7_ebeenthesubjectofanadversefindingoranag` | Yes | `cr5f7_5pleaseprovideadetailedexplanationofevent` |
| 6 | `cr5f7_fbeencensureddisciplinedcriticisedorthes` | Yes | `cr5f7_6pleaseprovideadetailedexplanationofevent` |
| 7 | `cr5f7_greceivedawarningwhetherpublicorprivate` | Yes | `cr5f7_7pleaseprovideadetailedexplanationofevent` |
| 8 | `cr5f7_hwithdrawnorbeenrequestedtowithdrawanap` | Yes | `cr5f7_8pleaseprovideadetailedexplanationofevent` |

### Rule 9: Authority Basis "Other"
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_pleaseselectthebasisofyourauthoritytosign` |
| **Trigger Condition** | Value = 612320004 (Other) |
| **Action** | SHOW |
| **Target** | `cr5f7_pleaseprovideanexplanation` |

### Rule 10: Alternative Signature Upload
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_alternativelypleaseselectyesbelowtouploada` |
| **Trigger Condition** | Yes |
| **Action** | SHOW |
| **Target** | `cr5f7_uploadafileheadofficerepresentative` |

---

## Subgrids

**No subgrids in this step.**

---

## Relationship to Main Form

| Property | Value |
|----------|-------|
| **Parent Entity** | `dfsa_general_requirements_fomr` |
| **Relationship Field** | `dfsa_gr_4finalstages` (Lookup) |
| **Relationship Display** | `dfsa_gr_4finalstagesname` |

---

## Notes

1. **Separate Entity:** This step uses `cr5f7_final_stages` entity, linked to the main form via lookup.
2. **Fit and Proper Pattern:** Questions a-h follow the standard disclosure pattern seen in other forms.
3. **8+ Show/Hide Rules:** Each disclosure question shows its corresponding explanation field when Yes is selected.
4. **Signature Section:** Standard pattern with authority basis picklist and alternative upload option.
5. **Multiple Declaration Confirmations:** 5 separate "I confirm" acknowledgments required.
6. **Logic File Needed:** While the structure is now complete, the actual JavaScript logic file would confirm the exact show/hide implementation.
