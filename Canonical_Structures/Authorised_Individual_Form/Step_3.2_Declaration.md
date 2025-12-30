# Step 3.2: Declaration - Canonical Structure

## Form Overview
- **Form Step**: 3.2 Declaration
- **Entity**: `dfsa_authorised_individual`
- **Purpose**: Collect declarations and signatures from both the candidate and the authorised firm.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `false`
- **Purpose**: Contains hidden system fields (Name, Owner)

### Section 2: Candidate Declaration
- **Section Name**: `Candidate Declaration`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `cr5f7_ideclarethattothebestofmyknowledgeandb2` | I declare that, to the best of my knowledge and belief... (complete and correct) | Choice | Yes |
| `dfsa_iunderstandthatitisanoffenceunderarticle2` | I understand that it is a contravention of Article 66... | Choice | Yes |
| `dfsa_ideclarethatiamfitandpropertoperform2` | I agree to provide to the DFSA more detailed information... | Choice | Yes |
| `dfsa_ideclaremyunderstandingthatthedfsamayre2` | I confirm that I have the legal capacity and authority... | Choice | Yes |
| `dfsa_forthepurposesofcomplyingwithdifcdatapro2` | For the purposes of complying with DIFC Data Protection Law... | Choice | Yes |
| `dfsa_iacknowledgethatarepresentativeofficeisper2` | I acknowledge that a Representative office is permitted... | Choice | Conditional |
| `dfsa_iacknowledgethatasaprincipalrepresentative2` | I acknowledge that as a Principal Representative... | Choice | Conditional |
| `dfsa_signatureofd1aif` | Sign here (Candidate Signature) | Signature | Conditional |
| `dfsa_ifnoisselectedanelectronicsignaturemustbe` | Alternatively, is an uploaded file containing the candidates signature preferred? | Two Options | Yes |
| `dfsa_uploadafilecandidate` | Upload a file (Candidate) | File | Conditional |

### Section 3: Authorised Firm Declaration
- **Section Name**: `Authorised Firm Declaration`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_nameofdesignatedindividualauthorisedtomaked` | Name of designated individual authorised to make declaration | Text | Yes |
| `dfsa_pleaseselectthebasisofyourauthoritytosign` | Please select the basis of your authority to sign this application | Choice | Yes |
| `dfsa_pleaseprovidedetails` | Please provide details | Text | Conditional |
| `dfsa_ideclarethatcandidatecompe` | I declare that the candidate's competence has been assessed... | Choice | Yes |
| `dfsa_ideclarethatthecandidatescompetencehasbee2` | I declare that, to the best of my knowledge and belief... | Choice | Yes |
| `dfsa_iunderstandthatitisanoffenceunderarticle22` | I understand that it is an offence under Article 66... | Choice | Yes |
| `dfsa_ideclarethattothebestofmyknowledgeandb2` | I declare that the candidate is fit and proper... | Choice | Yes |
| `dfsa_iconfirmthatihavetheauthoritytomake2` | I confirm that I have the authority to make this application... | Choice | Yes |
| `dfsa_signatureofd2aif` | Sign here (Firm Signature) | Signature | Conditional |
| `dfsa_alternativelyisanuploaded` | Do you want to upload a non-electronic signature? | Two Options | Yes |
| `dfsa_uploadafilecandidate2` | Upload a file (Firm) | File | Conditional |

---

## Show/Hide Logic Rules

### Rule 1: Q164 - Candidate Signature vs File Upload
- **Trigger**: `dfsa_ifnoisselectedanelectronicsignaturemustbe`
- **Condition**: 
  - Value = `1` (Yes - Upload preferred): Show file upload, hide signature
  - Value = `0` (No - Electronic signature): Show signature, hide file upload
- **Show/Hide**:
  - `dfsa_uploadafilecandidate` - Show when Yes
  - `dfsa_signatureofd1aif` - Show when No

### Rule 2: Q167 - Authority Basis "Other"
- **Trigger**: `dfsa_pleaseselectthebasisofyourauthoritytosign`
- **Condition**: Value = `356960004` (Other)
- **Show**: `dfsa_pleaseprovidedetails`
- **Hide**: When any other value selected

### Rule 3: Q171 - Firm Signature vs File Upload
- **Trigger**: `dfsa_alternativelyisanuploaded`
- **Condition**: 
  - Value = `1` (Yes - Upload preferred): Show file upload, hide signature
  - Value = `0` (No - Electronic signature): Show signature, hide file upload
- **Show/Hide**:
  - `dfsa_uploadafilecandidate2` - Show when Yes
  - `dfsa_signatureofd2aif` - Show when No

### Rule 4: Representative Office Acknowledgments (Cross-Step)
- **Trigger**: `dfsa_ai_pleaseindicatethefunctionsthecandidate` (from Step 1.1)
- **Condition**: Value = `356960000` (Principal Representative) OR `356960002` (MLRO/Principal Rep)
- **Show**: 
  - `dfsa_iacknowledgethatarepresentativeofficeisper2`
  - `dfsa_iacknowledgethatasaprincipalrepresentative2`
- **Hide**: When any other function selected

### Portal JavaScript Reference:
```javascript
function handleQ164Change() {
    var q164Value = $('#dfsa_ifnoisselectedanelectronicsignaturemustbe').find("input[type='radio']:checked").val();
    var q165Field = $('#dfsa_uploadafilecandidate').closest('tr');

    if (q164Value === "1") { // "Yes" - upload preferred
        q165Field.css('display', 'table-row');
    } else {
        q165Field.css('display', 'none');
    }
}

function onChangeEventQ167() {
    var varChangeQ167 = $('#dfsa_pleaseselectthebasisofyourauthoritytosign').val();
    if (varChangeQ167 === "356960004") { // "Other"
        $('#dfsa_pleaseprovidedetails').closest('tr').css('display', 'table-row');
    } else {
        $('#dfsa_pleaseprovidedetails').closest('tr').css('display', 'none');
    }
}

function handleQ171Change() {
    var q171Value = $('#dfsa_alternativelyisanuploaded').find("input[type='radio']:checked").val();
    var q172Field = $('#dfsa_uploadafilecandidate2').closest('tr');

    if (q171Value === "1") {
        q172Field.css('display', 'table-row');
    } else {
        q172Field.css('display', 'none');
    }
}

// Cross-step logic for representative office acknowledgments
function updateDeclarationRows(data) {
    var functionsValue = data["dfsa_ai_pleaseindicatethefunctionsthecandidate"];
    var targetPrincipalRepValue = 356960000;
    var targetMLROPrincipalRepValue = 356960002;
    var isCorrectFunction = ((functionsValue === targetPrincipalRepValue) || (functionsValue === targetMLROPrincipalRepValue));

    var $repOfficeColumn = $('tr').has('#dfsa_iacknowledgethatarepresentativeofficeisper2');
    var $principalRepColumn = $('tr').has('#dfsa_iacknowledgethatasaprincipalrepresentative2');

    if (isCorrectFunction) {
        $repOfficeColumn.show();
        $principalRepColumn.show();
    } else {
        $repOfficeColumn.hide();
        $principalRepColumn.hide();
    }
}
```

---

## Option Set Values

### Authority Basis (dfsa_pleaseselectthebasisofyourauthoritytosign)
| Value | Label |
|---|---|
| `356960000` | SEO |
| `356960001` | Licensed Director |
| `356960002` | Compliance Officer |
| `356960003` | Finance Officer |
| `356960004` | Other |

### Licensed Function (dfsa_ai_pleaseindicatethefunctionsthecandidate) - Cross-reference
| Value | Label |
|---|---|
| `356960000` | Principal Representative |
| `356960002` | MLRO/Principal Representative |
| *(Others)* | *(Other functions)* |

---

## Summary

### Show/Hide Rules Count: 4

### Subgrids Count: 0

### File Upload Fields: 2
- `dfsa_uploadafilecandidate` - Candidate signature file
- `dfsa_uploadafilecandidate2` - Firm signature file

### Signature Fields: 2
- `dfsa_signatureofd1aif` - Candidate electronic signature
- `dfsa_signatureofd2aif` - Firm electronic signature

### Key Characteristics:
- **Mutually exclusive signature options**: Electronic signature OR file upload for each declaration
- **Cross-step conditional logic**: Representative office acknowledgments depend on Step 1.1 function selection
- **Validation**: Either signature or file upload is required for each declaration section
- Part of "Common Information" phase (Step 3)

---

## Notes

1. **Signature/Upload Toggle**: The portal uses a toggle pattern where selecting "Yes" for upload hides the electronic signature field and shows file upload, and vice versa.

2. **Cross-Step Data Access**: The portal JavaScript uses an API call to fetch the function selected in Step 1.1 to determine visibility of representative office acknowledgment fields.

3. **Placeholder Text**: Name of designated individual field has placeholder: "Name of designated individual authorised to make declaration:"

4. **Validation Logic**: The portal includes sophisticated validation that:
   - Makes signature field required when upload is not selected
   - Makes file upload required when upload is selected
   - Shows appropriate error messages for each scenario

5. **Signature Controls**: The form uses `MscrmControls.Signature.SignatureControl` custom control for signature fields.

