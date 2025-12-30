# CANONICAL STRUCTURE - STEP 3.1 FIT AND PROPER
# Form: Authorised Individual Form 3.1 | Entity: dfsa_authorised_individual
# Version: 1.0

## Document Information
- **Step:** 3.1 Fit and Proper
- **Primary Entity:** dfsa_authorised_individual
- **Related Entities:** None (no subgrids)
- **Form Name:** Authorised Individual Form 3.1

---

## Master Field Table

| Step | Section Code | Section Name | Subsection | Display Order | Question/Field Label | Logical Name | Entity | Field Type | Required | Repeating | Section Entry Condition | Field Condition Flag | Field Condition Logic | Picklist Options | Validation Rule | Max Length | Default Value | Relationship Name | Notes |
|------|-------------|-------------|------------|---------------|---------------------|--------------|--------|------------|----------|-----------|------------------------|---------------------|----------------------|------------------|-----------------|------------|---------------|-------------------|-------|
| 3.1 | FIT_REG | Regulatory Disclosures | - | 1 | Been convicted or found guilty by any court of competent jurisdiction in respect of any offence, other than a minor road traffic offence? | dfsa_beenconvictedorfoundguiltybyanycourtofcom | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q122 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 2 | Please provide a detailed explanation | dfsa_pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenconvictedorfoundguiltybyanycourtofcom | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q122 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 3 | Been the subject of disciplinary procedures by a government body, government agency, self-regulatory organisation or other professional body? | dfsa_beenthesubjectofdisciplinaryproceduresbyag | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q123 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 4 | Please provide a detailed explanation | cr5f7_q123pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenthesubjectofdisciplinaryproceduresbyag | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q123 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 5 | Contravened any provision of financial services legislation or of rules, regulations, statements, principles or codes of practice made under or by a recognised self-regulatory organisation, Authorised Market Institution, regulated exchange or regulated clearing house or Financial Services Regulator? | dfsa_contravenedanyprovisionoffinancialservicesle | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q125 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 6 | Please provide a detailed explanation | cr5f7_q125pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_contravenedanyprovisionoffinancialservicesle | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q125 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 7 | Been refused or restricted the right to carry on a trade, business or profession requiring a licence, registration or other authority? | dfsa_beenrefusedorrestrictedtherighttocarryona | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q127 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 8 | Please provide a detailed explanation | cr5f7_q127pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenrefusedorrestrictedtherighttocarryona | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q127 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 9 | Been dismissed or requested to resign from any office or employment? | dfsa_beendismissedorrequestedtoresignfromanyoff | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q129 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 10 | Please provide a detailed explanation | cr5f7_q129pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beendismissedorrequestedtoresignfromanyoff | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q129 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 11 | Been concerned with the management of a Body Corporate which has been or is currently the subject of an investigation into an allegation of misconduct or malpractice? | dfsa_beenconcernedwiththemanagementofabodycorpo | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q131 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 12 | Please provide a detailed explanation | cr5f7_q131pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenconcernedwiththemanagementofabodycorpo | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q131 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 13 | Been the subject of an adverse finding in a civil proceeding by any court of competent jurisdiction for any fraud, misfeasance, or other misconduct, whether in connection with the formation or management of a corporation or otherwise? | dfsa_beenthesubjectofanadversefindinginacivil | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q133 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 14 | Please provide a detailed explanation | cr5f7_q133pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenthesubjectofanadversefindinginacivil | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q133 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 15 | Been the subject an adverse finding or an agreed settlement in a civil action by any court or tribunal of competent jurisdiction resulting in an award against the candidate in excess of $10,000 or awards that total more than $10,000? | dfsa_beenthesubjectanadversefindingoranagreeds | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q135 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 16 | Please provide a detailed explanation | cr5f7_q135pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenthesubjectanadversefindingoranagreeds | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q135 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 17 | Been the subject of an order of disqualification as a director or to act in the management or conduct of the affairs of a corporation by a court of competent jurisdiction or regulator? | dfsa_beenthesubjectofanorderofdisqualificationa | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q137 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 18 | Please provide a detailed explanation | cr5f7_q137pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenthesubjectofanorderofdisqualificationa | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q137 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 19 | Been a director, or concerned in the management of a body corporate which has gone into liquidation or administration whilst the candidate was connected with that body corporate, or within one year of such a connection? | dfsa_beenadirectororconcernedinthemanagementof | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q139 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 20 | Please provide a detailed explanation | cr5f7_q139pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenadirectororconcernedinthemanagementof | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q139 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 21 | Been a partner or concerned in the management of a partnership where one or more partners have been made bankrupt whilst the candidate was connected with that partnership or within a year of such a connection? | dfsa_beenapartnerorconcernedinthemanagementofa | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q141 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 22 | Please provide a detailed explanation | cr5f7_q141pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenapartnerorconcernedinthemanagementofa | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q141 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 23 | Been the subject of a complaint in connection with a financial service, which relates to the candidate's integrity, competence or financial soundness? | dfsa_beenthesubjectofacomplaintinconnectionwith | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q143 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 24 | Please provide a detailed explanation | cr5f7_q143pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beenthesubjectofacomplaintinconnectionwith | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q143 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 25 | Been censured, disciplined, criticised by, or been the subject of a court order at the instigation of any officially appointed inquiry, or a Financial Services Regulator (including the DFSA), whether publicly or privately? | dfsa_beencensureddisciplinedcriticisedbyorbeen | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q145 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 26 | Please provide a detailed explanation | cr5f7_q145pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_beencensureddisciplinedcriticisedbyorbeen | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q145 explanation |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 27 | Received a warning (whether public or private) that enforcement action may be taken against the firm by the DFSA or a Financial Services Regulator? | dfsa_receivedawarningwhetherpublicorprivatetha | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q147 explanation visibility |
| 3.1 | FIT_REG | Regulatory Disclosures | - | 28 | Please provide a detailed explanation | cr5f7_q147pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_receivedawarningwhetherpublicorprivatetha | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q147 explanation |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 29 | The subject of any criminal investigation? | dfsa_thesubjectofanycriminalinvestigation | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q149 explanation visibility |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 30 | Please provide a detailed explanation | cr5f7_q149pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_thesubjectofanycriminalinvestigation | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q149 explanation |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 31 | The subject of any proceedings relating to any criminal offence? | dfsa_thesubjectofanyproceedingsrelatingtoanycri | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q151 explanation visibility |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 32 | Please provide a detailed explanation | cr5f7_q151pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_thesubjectofanyproceedingsrelatingtoanycri | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q151 explanation |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 33 | A party to any civil proceeding? | dfsa_apartytoanycivilproceeding | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q153 explanation visibility |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 34 | Please provide a detailed explanation | cr5f7_q153pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_apartytoanycivilproceeding | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q153 explanation |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 35 | The subject of any investigation, review or disciplinary procedures by any regulatory authority, professional body, Financial Services Regulator, self-regulatory organisation, Authorised Market Institution or regulated exchange or clearing house, government body or agency or any other officially appointed inquiry? | dfsa_thesubjectofanyinvestigationreviewordiscip | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q155 explanation visibility |
| 3.1 | FIT_LEGAL | Legal Disclosures | - | 36 | Please provide a detailed explanation | cr5f7_q155pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_thesubjectofanyinvestigationreviewordiscip | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q155 explanation |
| 3.1 | FIT_OTHER | Other Relevant Information | - | 37 | Is there any other information that the candidate would like to disclose that may be relevant to the DFSA's assessment of the candidate's fitness and propriety? | dfsa_isthereanyotherinformationthatthecandidate | dfsa_authorised_individual | Two Options | Yes | No | Always | - | - | Yes (1) / No (0) | | | | | **Condition Flag** - Controls Q157 explanation and file upload visibility |
| 3.1 | FIT_OTHER | Other Relevant Information | - | 38 | Please provide a detailed explanation | cr5f7_q157pleaseprovideadetailedexplanation | dfsa_authorised_individual | Text | Conditional | No | Always | dfsa_isthereanyotherinformationthatthecandidate | Show if = "1" (Yes) | | ^[\s\S]*$ | 4000 | | | **Conditional** - Q157 explanation |
| 3.1 | FIT_OTHER | Other Relevant Information | - | 39 | Please upload any supporting documents | dfsa_pleaseuploadanysupportingdocuments | dfsa_authorised_individual | File | Conditional | No | Always | dfsa_isthereanyotherinformationthatthecandidate | Show if = "1" (Yes) | | | | | | **Conditional File Upload** - Shown when "Other Relevant Information" = Yes |

---

## Hidden Fields (System Fields)

| Logical Name | Entity | Field Type | Notes |
|--------------|--------|------------|-------|
| ownerid | dfsa_authorised_individual | Owner | **System field** - visible="false" in form XML |

---

## Condition Flags Registry

| # | Flag Name | Logical Name | Entity | Type | Default | Controls Field(s) | Condition Logic |
|---|-----------|--------------|--------|------|---------|-------------------|-----------------|
| 1 | ConvictedFlag | dfsa_beenconvictedorfoundguiltybyanycourtofcom | dfsa_authorised_individual | Two Options | - | dfsa_pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 2 | DisciplinaryFlag | dfsa_beenthesubjectofdisciplinaryproceduresbyag | dfsa_authorised_individual | Two Options | - | cr5f7_q123pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 3 | ContravenedFlag | dfsa_contravenedanyprovisionoffinancialservicesle | dfsa_authorised_individual | Two Options | - | cr5f7_q125pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 4 | RefusedRightFlag | dfsa_beenrefusedorrestrictedtherighttocarryona | dfsa_authorised_individual | Two Options | - | cr5f7_q127pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 5 | DismissedFlag | dfsa_beendismissedorrequestedtoresignfromanyoff | dfsa_authorised_individual | Two Options | - | cr5f7_q129pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 6 | BodyCorpMgmtFlag | dfsa_beenconcernedwiththemanagementofabodycorpo | dfsa_authorised_individual | Two Options | - | cr5f7_q131pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 7 | AdverseCivilFlag | dfsa_beenthesubjectofanadversefindinginacivil | dfsa_authorised_individual | Two Options | - | cr5f7_q133pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 8 | AdverseSettlementFlag | dfsa_beenthesubjectanadversefindingoranagreeds | dfsa_authorised_individual | Two Options | - | cr5f7_q135pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 9 | DisqualificationFlag | dfsa_beenthesubjectofanorderofdisqualificationa | dfsa_authorised_individual | Two Options | - | cr5f7_q137pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 10 | DirectorLiquidationFlag | dfsa_beenadirectororconcernedinthemanagementof | dfsa_authorised_individual | Two Options | - | cr5f7_q139pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 11 | PartnerBankruptFlag | dfsa_beenapartnerorconcernedinthemanagementofa | dfsa_authorised_individual | Two Options | - | cr5f7_q141pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 12 | ComplaintFlag | dfsa_beenthesubjectofacomplaintinconnectionwith | dfsa_authorised_individual | Two Options | - | cr5f7_q143pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 13 | CensuredFlag | dfsa_beencensureddisciplinedcriticisedbyorbeen | dfsa_authorised_individual | Two Options | - | cr5f7_q145pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 14 | WarningFlag | dfsa_receivedawarningwhetherpublicorprivatetha | dfsa_authorised_individual | Two Options | - | cr5f7_q147pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 15 | CriminalInvestigationFlag | dfsa_thesubjectofanycriminalinvestigation | dfsa_authorised_individual | Two Options | - | cr5f7_q149pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 16 | CriminalProceedingsFlag | dfsa_thesubjectofanyproceedingsrelatingtoanycri | dfsa_authorised_individual | Two Options | - | cr5f7_q151pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 17 | CivilProceedingFlag | dfsa_apartytoanycivilproceeding | dfsa_authorised_individual | Two Options | - | cr5f7_q153pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 18 | InvestigationReviewFlag | dfsa_thesubjectofanyinvestigationreviewordiscip | dfsa_authorised_individual | Two Options | - | cr5f7_q155pleaseprovideadetailedexplanation | If "Yes" (1): Show explanation field. If "No" (0): Hide and clear explanation field. |
| 19 | OtherInformationFlag | dfsa_isthereanyotherinformationthatthecandidate | dfsa_authorised_individual | Two Options | - | cr5f7_q157pleaseprovideadetailedexplanation, dfsa_pleaseuploadanysupportingdocuments | If "Yes" (1): Show explanation field AND file upload. If "No" (0): Hide both fields. |

---

## Show/Hide Logic Summary

### Pattern: Boolean Question → Conditional Explanation Field

All 19 question pairs follow the same pattern:

**Trigger Field (Boolean):**
- Field Type: Two Options (Yes/No)
- Values: Yes = 1, No = 0
- Required: Yes

**Target Field (Text Explanation):**
- Field Type: Text (StringType)
- Max Length: 4000 characters
- Initially Hidden: Yes
- Condition: Show only when trigger field = "1" (Yes)
- Required When Shown: Yes (conditional required)

### JavaScript Logic (Portal):

```javascript
// Hide all explanation fields initially
$('td.clearfix.cell.textarea.form-control-cell').closest('tr').hide();

// On radio button change
$('.boolean-radio input[type="radio"]').on('change', function(){
    var selectedValue = $(this).val();
    var radioTr = $(this).closest('tr');
    var textareaTr = radioTr.next('tr').find('td.clearfix.cell.textarea.form-control-cell').closest('tr');

    if(selectedValue === '1') {  // Yes selected
        textareaTr.slideDown();   // Show explanation field
    } else {                      // No selected
        textareaTr.slideUp();     // Hide explanation field
        textareaTr.find('textarea').val('');  // Clear value
    }
});
```

### Special Case: File Upload Field

The file upload field (`dfsa_pleaseuploadanysupportingdocuments`) has additional logic:

**Trigger:** `dfsa_isthereanyotherinformationthatthecandidate`
- If "Yes" (1): Show file upload field
- If "No" (0): Hide file upload field

```javascript
var fileUploadRow = $('#dfsa_pleaseuploadanysupportingdocuments_label').closest('tr');
fileUploadRow.hide();  // Hidden initially

$('#dfsa_isthereanyotherinformationthatthecandidate_0, #dfsa_isthereanyotherinformationthatthecandidate_1').on('change', function () {
    var selectedValue = $(this).val();
    if (selectedValue === '1') {
        fileUploadRow.slideDown();
    } else {
        fileUploadRow.slideUp();
    }
});
```

---

## Section Summary

### Section 1: Regulatory Disclosures (FIT_REG)
**Display Order:** 1  
**Entry Condition:** Always  
**Type:** Main Entity Fields  
**Description:** Questions related to regulatory history and compliance matters.

**Fields:** 28 (14 Boolean questions + 14 explanation text fields)
- Q122: Convicted or found guilty
- Q123: Subject of disciplinary procedures
- Q125: Contravened financial services legislation
- Q127: Refused/restricted right to carry on business
- Q129: Dismissed or requested to resign
- Q131: Concerned with management of Body Corporate under investigation
- Q133: Adverse finding in civil proceeding
- Q135: Adverse finding/settlement exceeding $10,000
- Q137: Disqualification order
- Q139: Director of body corporate in liquidation
- Q141: Partner in partnership with bankrupt partners
- Q143: Subject of complaint in connection with financial service
- Q145: Censured/disciplined by regulator
- Q147: Received enforcement warning

### Section 2: Legal Disclosures (FIT_LEGAL)
**Display Order:** 2  
**Entry Condition:** Always  
**Type:** Main Entity Fields  
**Description:** Questions related to legal proceedings and investigations.

**Fields:** 8 (4 Boolean questions + 4 explanation text fields)
- Q149: Subject of criminal investigation
- Q151: Subject of criminal proceedings
- Q153: Party to civil proceeding
- Q155: Subject of investigation/review/disciplinary procedures

### Section 3: Other Relevant Information (FIT_OTHER)
**Display Order:** 3  
**Entry Condition:** Always  
**Type:** Main Entity Fields  
**Description:** Catch-all section for any other relevant disclosures.

**Fields:** 3 (1 Boolean question + 1 explanation text field + 1 file upload)
- Q157: Any other information to disclose
- File upload: Supporting documents

---

## Validation Rules Summary

| Field | Rule Type | Rule | Condition | Error Message |
|-------|-----------|------|-----------|---------------|
| All Boolean questions | Required | Must select Yes or No | Always | "Please select Yes or No" |
| dfsa_pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenconvictedorfoundguiltybyanycourtofcom = Yes | "A detailed explanation is required if the candidate has been convicted or found guilty of any offence." |
| cr5f7_q123pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenthesubjectofdisciplinaryproceduresbyag = Yes | "A detailed explanation is required if the candidate has been the subject of disciplinary procedures by a government body, government agency, self-regulatory organisation, or other professional body." |
| cr5f7_q125pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_contravenedanyprovisionoffinancialservicesle = Yes | "A detailed explanation is required if the candidate has contravened any provision of financial services legislation, rules, regulations, statements, principles, or codes of practice." |
| cr5f7_q127pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenrefusedorrestrictedtherighttocarryona = Yes | "A detailed explanation is required if the candidate has been refused or restricted the right to carry on a trade, business, or profession requiring a licence, registration, or other authority." |
| cr5f7_q129pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beendismissedorrequestedtoresignfromanyoff = Yes | "A detailed explanation is required if the candidate has been dismissed or requested to resign from any office or employment." |
| cr5f7_q131pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenconcernedwiththemanagementofabodycorpo = Yes | "A detailed explanation is required if the candidate has been concerned with the management of a Body Corporate which has been or is currently the subject of an investigation into an allegation of misconduct or malpractice." |
| cr5f7_q133pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenthesubjectofanadversefindinginacivil = Yes | "A detailed explanation is required if the candidate has been the subject of an adverse finding in a civil proceeding by any court of competent jurisdiction for fraud, misfeasance, or other misconduct." |
| cr5f7_q135pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenthesubjectanadversefindingoranagreeds = Yes | "A detailed explanation is required if the candidate has been the subject of an adverse finding or an agreed settlement in a civil action resulting in an award against the candidate in excess of $10,000." |
| cr5f7_q137pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenthesubjectofanorderofdisqualificationa = Yes | "A detailed explanation is required if the candidate has been the subject of an order of disqualification as a director or to act in the management or conduct of the affairs of a corporation." |
| cr5f7_q139pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenadirectororconcernedinthemanagementof = Yes | "A detailed explanation is required if the candidate has been a director or concerned in the management of a body corporate which has gone into liquidation or administration within one year of such a connection." |
| cr5f7_q141pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenapartnerorconcernedinthemanagementofa = Yes | "A detailed explanation is required if the candidate has been a partner or concerned in the management of a partnership where one or more partners have been made bankrupt within one year of such a connection." |
| cr5f7_q143pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beenthesubjectofacomplaintinconnectionwith = Yes | "A detailed explanation is required if the candidate has been the subject of a complaint in connection with a financial service relating to the candidate's integrity, competence, or financial soundness." |
| cr5f7_q145pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_beencensureddisciplinedcriticisedbyorbeen = Yes | "A detailed explanation is required if the candidate has been censured, disciplined, criticised by, or been the subject of a court order instigated by any officially appointed inquiry or a Financial Services Regulator." |
| cr5f7_q147pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_receivedawarningwhetherpublicorprivatetha = Yes | "A detailed explanation is required if the candidate has received a warning (public or private) that enforcement action may be taken against the firm by the DFSA or a Financial Services Regulator." |
| cr5f7_q149pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_thesubjectofanycriminalinvestigation = Yes | "A detailed explanation is required if the candidate has been the subject of any criminal investigation." |
| cr5f7_q151pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_thesubjectofanyproceedingsrelatingtoanycri = Yes | "A detailed explanation is required if the candidate has been the subject of any proceedings relating to any criminal offence." |
| cr5f7_q153pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_apartytoanycivilproceeding = Yes | "A detailed explanation is required if the candidate has been a party to any civil proceeding." |
| cr5f7_q155pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_thesubjectofanyinvestigationreviewordiscip = Yes | "A detailed explanation is required if the candidate has been the subject of any investigation, review, or disciplinary procedures by any regulatory authority, professional body, Financial Services Regulator, self-regulatory organisation, Authorised Market Institution, regulated exchange or clearing house, government body, or any other officially appointed inquiry." |
| cr5f7_q157pleaseprovideadetailedexplanation | Conditional Required | Must provide explanation | When dfsa_isthereanyotherinformationthatthecandidate = Yes | "A detailed explanation is required if the candidate has any other information they would like to disclose that may be relevant to the DFSA's assessment of their fitness and propriety." |
| dfsa_pleaseuploadanysupportingdocuments | Conditional Required | Must upload file | When dfsa_isthereanyotherinformationthatthecandidate = Yes | "Supporting documents are required if the candidate has any other relevant information to disclose." |

---

## Statistics

### Overall Summary
- **Total Fields:** 40 (39 visible + 1 hidden system field)
- **Total Sections:** 3
- **Repeating Sections:** 0 (no subgrids)
- **Required Fields:** 19 Boolean questions (always required)
- **Condition Flags:** 19
- **Conditional Fields:** 20 (19 text explanations + 1 file upload)
- **File Fields:** 1

### Field Type Breakdown
- **Two Options (Boolean) Fields:** 19
- **Text (StringType) Fields:** 20 (1 dfsa_ prefix + 19 cr5f7_ prefix)
- **File Fields:** 1
- **Owner (System) Fields:** 1 (hidden)

### Section Field Counts
| Section | Boolean Questions | Text Explanations | File Uploads | Total |
|---------|------------------|-------------------|--------------|-------|
| Regulatory Disclosures | 14 | 14 | 0 | 28 |
| Legal Disclosures | 4 | 4 | 0 | 8 |
| Other Relevant Information | 1 | 1 | 1 | 3 |
| **Total** | **19** | **19** | **1** | **39** |

---

## PDF Generation Notes

### Rendering Approach
- All 19 question pairs should be rendered as Q&A format
- Boolean answers should display as "Yes" or "No"
- Explanation fields should only be included in PDF if the corresponding Boolean = Yes
- File upload should be shown as reference/link if uploaded

### Conditional Rendering
- If Boolean question = No: Only show the question with "No" answer
- If Boolean question = Yes: Show question with "Yes" answer PLUS the explanation text

### Section Headers
- "Regulatory Disclosures" - Main section with 14 questions
- "Legal Disclosures" - Section with 4 questions  
- "Other Relevant Information" - Section with 1 question + file upload

---

## CRM Script Requirements

### For Model-Driven Form (Dynamics 365 CRM):
The show/hide logic needs to be implemented using `formContext` API:

**OnLoad Handler:**
1. Hide all 19 explanation text fields initially
2. Hide file upload field initially
3. Evaluate current values of all 19 Boolean fields
4. Show corresponding explanation fields where Boolean = true

**OnChange Handlers (for each Boolean field):**
1. Get the Boolean field value
2. If true (Yes): Show corresponding explanation field, set as required
3. If false (No): Hide explanation field, remove required, clear value

**Special Case - Other Relevant Information:**
- When `dfsa_isthereanyotherinformationthatthecandidate` changes:
  - Show/hide both explanation field AND file upload field

---

**Document Status:** Complete - All fields documented with show/hide logic

**Last Updated:** 2024  
**Version:** 1.0

