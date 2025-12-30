# Step 3.7: Fit and Proper Questionnaire - Canonical Structure

## Form Overview
- **Form Step**: 3.7 Fit and Proper Questionnaire
- **Entity**: Uses General Requirements Form main entity
- **Purpose**: Collect disclosure information about the applicant firm and its Controllers/shareholders regarding regulatory history, legal matters, and fitness and propriety.

---

## Sections

### Section 1: General
- **Section Name**: `General`
- **Visible**: `false` (hidden section with system fields and data protection notice)

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Fit and Proper Questionnaire
- **Section Name**: `Fit and Proper Questionnaire`
- **Visible**: `true`

#### Fields:

| # | Field Logical Name | Display Name | Type | Notes |
|---|---|---|---|---|
| 1 | `cr5f7_istheapplicantfirmoranymemberoftheapplica` | Is the applicant firm under review by any regulatory authority? | Two Options | **Condition Flag** |
| 2 | `cr5f7_2pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 3 | `cr5f7_leaseprovideadetailedexplanaionofthe5` | Please provide a detailed explanation | Multiline Text | Static field |
| 4 | `cr5f7_haveanyofthecontrollersshareholdersotherm` | Have Controllers/shareholders been convicted of any offence? | Two Options | **Condition Flag** |
| 5 | `cr5f7_3pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 6 | `cr5f7_leaseprovideadetailedexplanationofthe3` | Please provide a detailed explanation | Multiline Text | Static field |
| 7 | `cr5f7_bbeenthesubjectofdisciplinaryproceduresby` | Been subject of disciplinary procedures by a government body? | Two Options | **Condition Flag** |
| 8 | `cr5f7_4pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 9 | `cr5f7_leaseprovideadetailedexplanationofthe4` | Please provide a detailed explanation | Multiline Text | Static field |
| 10 | `cr5f7_ccontravenedanyprovisionoffinancialservices` | Contravened any provision of financial services legislation? | Two Options | **Condition Flag** |
| 11 | `cr5f7_5pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 12 | `cr5f7_leaseprovideadetailedexplanationofthe6` | Please provide a detailed explanation | Multiline Text | Static field |
| 13 | `cr5f7_dbeenrefusedorhadarestrictionplacedonthe` | Been refused or had a restriction placed on the right to carry on trade/business? | Two Options | **Condition Flag** |
| 14 | `cr5f7_6pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 15 | `cr5f7_leaseprovideadetailedexplanationofthe7` | Please provide a detailed explanation | Multiline Text | Static field |
| 16 | `cr5f7_ebeenthesubjectofanadversefindingoranag` | Been subject of adverse finding/settlement >$10,000? | Two Options | **Condition Flag** |
| 17 | `cr5f7_7pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 18 | `cr5f7_leaseprovideadetailedexplanationofthe8` | Please provide a detailed explanation | Multiline Text | Static field |
| 19 | `cr5f7_fbeencensureddisciplinedcriticisedorthes` | Been censured/disciplined/criticized by regulatory authority? | Two Options | **Condition Flag** |
| 20 | `cr5f7_8pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 21 | `cr5f7_leaseprovideadetailedexplanationoftheevent` | Please provide a detailed explanation | Multiline Text | Static field |
| 22 | `cr5f7_greceivedawarningwhetherpublicorprivate` | Received a warning that enforcement action may be taken? | Two Options | **Condition Flag** |
| 23 | `cr5f7_9pleaseprovideadetailedexplanationofevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 24 | `cr5f7_pleaseprovideadetailedexplanationofthe1` | Please provide a detailed explanation | Multiline Text | Static field |
| 25 | `cr5f7_hwithdrawnorbeenrequestedtowithdrawanap` | Withdrawn an application during authorization/licensing process? | Two Options | **Condition Flag** |
| 26 | `cr5f7_pleaseprovideadetailedexplanationoftheevent` | Please provide a detailed explanation of the event(s) | Multiline Text | **Conditional** |
| 27 | `cr5f7_hastheapplicantfirmoranymemberoftheapplic` | Has applicant firm been subject of complaints in past year? | Two Options | **Condition Flag** |
| 28 | `cr5f7_pleasestatethenumberofcomplaintsreceivedand` | State the number of complaints and breakdown | Multiline Text | **Conditional** |
| 29 | `cr5f7_pleaseprovideadetailedexplanation` | Please provide a detailed explanation | Multiline Text | Static field |
| 30 | `dfsa_isthereanyotherinformationthattheapplicant` | Is there any other information to disclose? | Two Options | **Condition Flag** |
| 31 | `dfsa_pleaseprovideadetailedexplanation` | Please provide a detailed explanation | Multiline Text | **Conditional** |
| 32 | `cr5f7_upload1` | Upload 1 | File | Supporting document |
| 33 | `cr5f7_upload2` | Upload 2 | File | Supporting document |
| 34 | `cr5f7_upload3` | Upload 3 | File | Supporting document |
| 35 | `cr5f7_upload4` | Upload 4 | File | Supporting document |
| 36 | `cr5f7_upload5` | Upload 5 | File | Supporting document |
| 37 | `cr5f7_upload6` | Upload 6 | File | Supporting document |

---

## Show/Hide Logic Rules

### Rule 1: Regulatory Review Explanation
- **Trigger Field**: `cr5f7_istheapplicantfirmoranymemberoftheapplica`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_2pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 2: Conviction Explanation
- **Trigger Field**: `cr5f7_haveanyofthecontrollersshareholdersotherm`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_3pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 3: Disciplinary Procedures Explanation
- **Trigger Field**: `cr5f7_bbeenthesubjectofdisciplinaryproceduresby`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_4pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 4: Financial Services Contravention Explanation
- **Trigger Field**: `cr5f7_ccontravenedanyprovisionoffinancialservices`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_5pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 5: Restriction on Trade/Business Explanation
- **Trigger Field**: `cr5f7_dbeenrefusedorhadarestrictionplacedonthe`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_6pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 6: Adverse Finding Explanation
- **Trigger Field**: `cr5f7_ebeenthesubjectofanadversefindingoranag`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_7pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 7: Censure/Discipline Explanation
- **Trigger Field**: `cr5f7_fbeencensureddisciplinedcriticisedorthes`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_8pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 8: Warning Received Explanation
- **Trigger Field**: `cr5f7_greceivedawarningwhetherpublicorprivate`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_9pleaseprovideadetailedexplanationofevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 9: Application Withdrawal Explanation
- **Trigger Field**: `cr5f7_hwithdrawnorbeenrequestedtowithdrawanap`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_pleaseprovideadetailedexplanationoftheevent`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 10: Complaints Received - Details
- **Trigger Field**: `cr5f7_hastheapplicantfirmoranymemberoftheapplic`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `cr5f7_pleasestatethenumberofcomplaintsreceivedand`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

### Rule 11: Other Information Disclosure
- **Trigger Field**: `dfsa_isthereanyotherinformationthattheapplicant`
- **Trigger Condition**: Value = `1` (Yes)
- **Target Field**: `dfsa_pleaseprovideadetailedexplanation`
- **Action**: Show when "Yes", hide otherwise
- **Default State**: Hidden

---

## Summary

### Show/Hide Rules Count: 11
| Rule # | Trigger Field | Target Field | Condition |
|---|---|---|---|
| 1 | `cr5f7_istheapplicantfirmoranymemberoftheapplica` | `cr5f7_2pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 2 | `cr5f7_haveanyofthecontrollersshareholdersotherm` | `cr5f7_3pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 3 | `cr5f7_bbeenthesubjectofdisciplinaryproceduresby` | `cr5f7_4pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 4 | `cr5f7_ccontravenedanyprovisionoffinancialservices` | `cr5f7_5pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 5 | `cr5f7_dbeenrefusedorhadarestrictionplacedonthe` | `cr5f7_6pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 6 | `cr5f7_ebeenthesubjectofanadversefindingoranag` | `cr5f7_7pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 7 | `cr5f7_fbeencensureddisciplinedcriticisedorthes` | `cr5f7_8pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 8 | `cr5f7_greceivedawarningwhetherpublicorprivate` | `cr5f7_9pleaseprovideadetailedexplanationofevent` | Yes (1) → Show |
| 9 | `cr5f7_hwithdrawnorbeenrequestedtowithdrawanap` | `cr5f7_pleaseprovideadetailedexplanationoftheevent` | Yes (1) → Show |
| 10 | `cr5f7_hastheapplicantfirmoranymemberoftheapplic` | `cr5f7_pleasestatethenumberofcomplaintsreceivedand` | Yes (1) → Show |
| 11 | `dfsa_isthereanyotherinformationthattheapplicant` | `dfsa_pleaseprovideadetailedexplanation` | Yes (1) → Show |

### Subgrids Count: 0

### File Upload Fields: 6
- `cr5f7_upload1` through `cr5f7_upload6` - Supporting documents for disclosures

### Key Characteristics:
- **11 disclosure questions** with corresponding "show on Yes" explanation fields
- **Consistent pattern**: Each question is a Two Options (Yes/No) field, with a conditional multiline text field shown only when "Yes" is selected
- **Session storage** used to track first load and prevent radio buttons from being unchecked on subsequent page views
- All conditional fields are **hidden by default** on page load

---

## Notes

1. **Session Storage Pattern**: The JavaScript uses `sessionStorage` to track whether the form has been initialized, preventing radio buttons from being unchecked when the user navigates away and returns.

2. **Duplicate Explanation Fields**: There appear to be pairs of explanation fields for each question - one that shows on "Yes" and one that is always visible. This may be intentional design to separate the "event" explanation from general notes.

3. **Upload Section**: A dynamic text message "Please upload supporting documents, if applicable." is inserted before the upload fields via JavaScript.

4. **Placeholders**: All explanation fields have placeholder text "Please provide detailed explanation of event" set via JavaScript.

5. **Pattern Consistency**: All 11 rules follow the identical pattern of "show target when trigger = Yes (1)", making this step straightforward for CRM script migration.

