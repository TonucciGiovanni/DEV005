# Step 3.1: Fit and Proper - Canonical Structure

## Form Overview
- **Form Step**: 3.1 Fit and Proper
- **Entity**: `dfsa_authorised_individual`
- **Purpose**: Collect regulatory and legal disclosure information to assess candidate's fitness and propriety.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `false`
- **Purpose**: Progress bar display

### Section 2: Regulatory Disclosures
- **Section Name**: `Regulatory Disclosures`
- **Section ID**: `{354667d3-d705-40a7-b365-53e2dbe8c682}`
- **Visible**: `true`

#### Fields (Paired Yes/No + Explanation):

| Question Field | Explanation Field | Question Text |
|---|---|---|
| `dfsa_beenconvictedorfoundguiltybyanycourtofcom` | `dfsa_pleaseprovideadetailedexplanation` | Been convicted or found guilty by any court? |
| `dfsa_beenthesubjectofdisciplinaryproceduresbyag` | `cr5f7_q123pleaseprovideadetailedexplanation` | Subject of disciplinary procedures? |
| `dfsa_contravenedanyprovisionoffinancialservicesle` | `cr5f7_q125pleaseprovideadetailedexplanation` | Contravened financial services legislation? |
| `dfsa_beenrefusedorrestrictedtherighttocarryona` | `cr5f7_q127pleaseprovideadetailedexplanation` | Refused/restricted right to carry on business? |
| `dfsa_beendismissedorrequestedtoresignfromanyoff` | `cr5f7_q129pleaseprovideadetailedexplanation` | Dismissed or requested to resign? |
| `dfsa_beenconcernedwiththemanagementofabodycorpo` | `cr5f7_q131pleaseprovideadetailedexplanation` | Concerned with management under investigation? |
| `dfsa_beenthesubjectofanadversefindinginacivil` | `cr5f7_q133pleaseprovideadetailedexplanation` | Subject of adverse finding for fraud/misconduct? |
| `dfsa_beenthesubjectanadversefindingoranagreeds` | `cr5f7_q135pleaseprovideadetailedexplanation` | Subject of adverse finding >$10,000? |
| `dfsa_beenthesubjectofanorderofdisqualificationa` | `cr5f7_q137pleaseprovideadetailedexplanation` | Subject of disqualification order? |
| `dfsa_beenadirectororconcernedinthemanagementof` | `cr5f7_q139pleaseprovideadetailedexplanation` | Director of company in liquidation? |
| `dfsa_beenapartnerorconcernedinthemanagementofa` | `cr5f7_q141pleaseprovideadetailedexplanation` | Partner in bankrupt partnership? |
| `dfsa_beenthesubjectofacomplaintinconnectionwith` | `cr5f7_q143pleaseprovideadetailedexplanation` | Subject of financial services complaint? |
| `dfsa_beencensureddisciplinedcriticisedbyorbeen` | `cr5f7_q145pleaseprovideadetailedexplanation` | Censured/disciplined by regulator? |
| `dfsa_receivedawarningwhetherpublicorprivatetha` | `cr5f7_q147pleaseprovideadetailedexplanation` | Received enforcement warning? |

### Section 3: Legal Disclosures
- **Section Name**: `Legal Disclosures`
- **Visible**: `true`

#### Fields (Paired Yes/No + Explanation):

| Question Field | Explanation Field | Question Text |
|---|---|---|
| `dfsa_thesubjectofanycriminalinvestigation` | `cr5f7_q149pleaseprovideadetailedexplanation` | Subject of criminal investigation? |
| `dfsa_thesubjectofanyproceedingsrelatingtoanycri` | `cr5f7_q151pleaseprovideadetailedexplanation` | Subject of criminal proceedings? |
| `dfsa_apartytoanycivilproceeding` | `cr5f7_q153pleaseprovideadetailedexplanation` | Party to civil proceedings? |
| `dfsa_thesubjectofanyinvestigationreviewordiscip` | `cr5f7_q155pleaseprovideadetailedexplanation` | Subject of regulatory investigation? |

### Section 4: Other Relevant Information
- **Section Name**: `Other Relevant Information`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_isthereanyotherinformationthatthecandidate` | Is there any other information to disclose? | Two Options | No |
| `cr5f7_q157pleaseprovideadetailedexplanation` | Please provide a detailed explanation | Multiline Text | Conditional |
| `dfsa_pleaseuploadanysupportingdocuments` | Please upload any supporting documents | File | Conditional |

---

## Show/Hide Logic Rules

### Pattern: Yes/No Question → Explanation Field
Each Yes/No question follows the same pattern:
- **Trigger**: Yes/No field
- **Condition**: Value = `1` (Yes)
- **Show**: Corresponding explanation field
- **Hide**: When No (`0`) or undefined

### Regulatory Disclosures Rules (14 rules):

| Rule # | Trigger Field | Show Field |
|---|---|---|
| 1 | `dfsa_beenconvictedorfoundguiltybyanycourtofcom` | `dfsa_pleaseprovideadetailedexplanation` |
| 2 | `dfsa_beenthesubjectofdisciplinaryproceduresbyag` | `cr5f7_q123pleaseprovideadetailedexplanation` |
| 3 | `dfsa_contravenedanyprovisionoffinancialservicesle` | `cr5f7_q125pleaseprovideadetailedexplanation` |
| 4 | `dfsa_beenrefusedorrestrictedtherighttocarryona` | `cr5f7_q127pleaseprovideadetailedexplanation` |
| 5 | `dfsa_beendismissedorrequestedtoresignfromanyoff` | `cr5f7_q129pleaseprovideadetailedexplanation` |
| 6 | `dfsa_beenconcernedwiththemanagementofabodycorpo` | `cr5f7_q131pleaseprovideadetailedexplanation` |
| 7 | `dfsa_beenthesubjectofanadversefindinginacivil` | `cr5f7_q133pleaseprovideadetailedexplanation` |
| 8 | `dfsa_beenthesubjectanadversefindingoranagreeds` | `cr5f7_q135pleaseprovideadetailedexplanation` |
| 9 | `dfsa_beenthesubjectofanorderofdisqualificationa` | `cr5f7_q137pleaseprovideadetailedexplanation` |
| 10 | `dfsa_beenadirectororconcernedinthemanagementof` | `cr5f7_q139pleaseprovideadetailedexplanation` |
| 11 | `dfsa_beenapartnerorconcernedinthemanagementofa` | `cr5f7_q141pleaseprovideadetailedexplanation` |
| 12 | `dfsa_beenthesubjectofacomplaintinconnectionwith` | `cr5f7_q143pleaseprovideadetailedexplanation` |
| 13 | `dfsa_beencensureddisciplinedcriticisedbyorbeen` | `cr5f7_q145pleaseprovideadetailedexplanation` |
| 14 | `dfsa_receivedawarningwhetherpublicorprivatetha` | `cr5f7_q147pleaseprovideadetailedexplanation` |

### Legal Disclosures Rules (4 rules):

| Rule # | Trigger Field | Show Field |
|---|---|---|
| 15 | `dfsa_thesubjectofanycriminalinvestigation` | `cr5f7_q149pleaseprovideadetailedexplanation` |
| 16 | `dfsa_thesubjectofanyproceedingsrelatingtoanycri` | `cr5f7_q151pleaseprovideadetailedexplanation` |
| 17 | `dfsa_apartytoanycivilproceeding` | `cr5f7_q153pleaseprovideadetailedexplanation` |
| 18 | `dfsa_thesubjectofanyinvestigationreviewordiscip` | `cr5f7_q155pleaseprovideadetailedexplanation` |

### Other Relevant Information Rule:

| Rule # | Trigger Field | Show Fields |
|---|---|---|
| 19 | `dfsa_isthereanyotherinformationthatthecandidate` | `cr5f7_q157pleaseprovideadetailedexplanation`, `dfsa_pleaseuploadanysupportingdocuments` |

### Portal JavaScript Reference:
```javascript
$(document).ready(function(){
    // Hide all textarea rows initially
    $('td.clearfix.cell.textarea.form-control-cell').closest('tr').hide();

    // Attach change event to all Yes/No radio buttons
    $('.boolean-radio input[type="radio"]').on('change', function(){
        var selectedValue = $(this).val();
        var radioTr = $(this).closest('tr');
        var textareaTr = radioTr.next('tr').find('td.clearfix.cell.textarea.form-control-cell').closest('tr');

        if(selectedValue === '1') {
            textareaTr.slideDown();
        } else {
            textareaTr.slideUp();
            textareaTr.find('textarea').val('');
        }
    });
});
```

---

## Summary

### Show/Hide Rules Count: 19

### Subgrids Count: 0

### File Upload Fields: 1
- `dfsa_pleaseuploadanysupportingdocuments` - Supporting documents for disclosures

### Key Characteristics:
- **Consistent pattern**: All Yes/No questions follow same show/hide pattern
- **Conditional explanations**: Each "Yes" answer requires detailed explanation
- **Validation**: Explanation fields are required when corresponding question is "Yes"
- Part of "Common Information" phase (Step 3)
- Critical for fitness and propriety assessment

---

## Notes

1. **Placeholder Text**: All explanation fields have placeholder: "Please provide a detailed explanation"

2. **Session Persistence**: Portal JavaScript includes session storage to persist form state across page navigation.

3. **Validation Configuration**: The portal JavaScript includes a `signatureFieldsConfig` array that defines:
   - Field IDs and labels
   - Trigger field IDs
   - Validator IDs
   - Custom error messages for each field

4. **Field Prefix Pattern**: 
   - Question fields use `dfsa_` prefix
   - Explanation fields use either `dfsa_` or `cr5f7_` prefix depending on the question number

5. **File Upload**: Supporting documents upload only appears when "Other Relevant Information" question is "Yes"

