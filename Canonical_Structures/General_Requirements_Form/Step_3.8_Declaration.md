# Step 3.8: Declaration - Canonical Structure

## Form Overview
- **Form Step**: 3.8 Declaration
- **Entity**: Uses General Requirements Form main entity
- **Purpose**: Final declaration and signature step for the applicant, confirming accuracy of information provided and legal authority to submit.

---

## Sections

### Section 1: General
- **Section Name**: `General`
- **Visible**: `false` (hidden section with system fields)

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Declaration
- **Section Name**: `Declaration`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `dfsa_declaration_name` | Name | Text | No | Signatory name |
| `cr5f7_datereviewed` | Date Reviewed | Date | No | Date of declaration |
| `cr5f7_pleaseselectthebasisofyourauthoritytosign` | Please select the basis of your authority to sign | Choice | No | **Condition Flag** |
| `cr5f7_pleaseprovideanexplanation` | Please provide an explanation | Text | No | **Conditional** - for "Other" authority basis |
| `dfsa_ideclarethattothebestofmyknowledgeandbe` | Declaration statement 1 | Choice | No | Self-certification |
| `dfsa_iunderstandthatitisacontraventionofarticle` | Declaration statement 2 | Choice | No | Self-certification |
| `dfsa_iagreetoprovidetothedfsamoredetailedinfor` | Declaration statement 3 | Choice | No | Self-certification |
| `dfsa_iconfirmthatihavethelegalcapacityandautho` | Declaration statement 4 | Choice | No | Self-certification |
| `dfsa_forthepurposesofcomplyingwithdifcdataprote` | Data Protection consent | Choice | No | Self-certification |

### Section 4: Signature
- **Section Name**: `Signature`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `cr5f7_signatureofsection4a1` | Signature of authorised signatory | Signature Control | No | Digital signature capture |
| `cr5f7_alternativelypleaseselectyesbelowtouploada` | Alternatively, please select yes to upload a signature | Two Options | No | **Condition Flag** |

### Section 5: Upload Signature
- **Section Name**: `Upload Signature`
- **Visible**: Conditional (controlled by Section 4 option)

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `cr5f7_uploadafileheadofficerepresentative` | Upload a file (head office representative) | File | No | Alternative signature upload |

### Section 6: I Confirm FS
- **Section Name**: `I confirm FS`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `dfsa_fs_ihavereadandunderstoodtheinstructionspro` | I have read and understood the instructions provided | Choice | No | Final confirmation |

---

## Picklist Options

### `cr5f7_pleaseselectthebasisofyourauthoritytosign` (Authority Basis)
| Value | Label |
|---|---|
| (Standard options) | (Various authority bases) |
| 612320004 | Other (triggers explanation field) |

---

## Show/Hide Logic Rules

### Rule 1: Authority Basis - Other Explanation
- **Trigger Field**: `cr5f7_pleaseselectthebasisofyourauthoritytosign`
- **Trigger Condition**: Value = `612320004` (Other)
- **Target**: Declaration table row 4 (`cr5f7_pleaseprovideanexplanation`)
- **Action**: Show when "Other" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function onChangeEventQ30() {
    var Q5 = $('#cr5f7_pleaseselectthebasisofyourauthoritytosign').val();
    if (Q5 === "612320004") {
       $("table[data-name='Declaration'] tr:eq(4)").show();
    }
    else {
       $("table[data-name='Declaration'] tr:eq(4)").hide();
    } 
}
```

### Rule 2: Upload Signature Section
- **Trigger Field**: `cr5f7_alternativelypleaseselectyesbelowtouploada`
- **Trigger Condition**: Value = `1` (Yes)
- **Target**: Entire "Upload Signature" section (fieldset)
- **Action**: Show section when "Yes" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function onChangeEventOprQ171() {
    var $radioGroup = $('#cr5f7_alternativelypleaseselectyesbelowtouploada');
    var varChangeOprQ171 = $radioGroup.find("input[type='radio']:checked").val();
    var $uploadSection = $("fieldset[aria-label='Upload Signature']");
    if (varChangeOprQ171 == "1") {
        $uploadSection.show();
    } else {
        $uploadSection.hide();
    }
}
```

---

## Additional JavaScript Features

### PDF Download Button
The step includes a dynamically added PDF download button:
```javascript
$('.actions .col-md-6').append(
    '<button type="button" class="btn button pdf-btn">
        <i class="fa fa-download"></i> Download PDF
    </button>'
);
```

### User Type Based Navigation
The "Next" button is conditionally shown based on user type:
- Hidden initially
- Shown if user's `dfsa_usertype` is NOT `356960000`
- Fetches user data via `/_api/contacts({{user.id}})`

---

## Summary

### Show/Hide Rules Count: 2
| Rule # | Trigger Field | Target | Condition |
|---|---|---|---|
| 1 | `cr5f7_pleaseselectthebasisofyourauthoritytosign` | `cr5f7_pleaseprovideanexplanation` (row) | Other (612320004) → Show |
| 2 | `cr5f7_alternativelypleaseselectyesbelowtouploada` | Upload Signature section | Yes (1) → Show |

### Subgrids Count: 0

### File Upload Fields: 1
- `cr5f7_uploadafileheadofficerepresentative` - Alternative signature upload

### Signature Fields: 1
- `cr5f7_signatureofsection4a1` - Digital signature capture control

### Declaration/Self-Certification Statements: 5
1. **Knowledge and Belief**: Declares information is complete, current, and correct
2. **Contravention Understanding**: Acknowledges Article 66 violation consequences
3. **Agreement to Provide Information**: Consents to provide additional details and allow verification
4. **Legal Capacity Confirmation**: Confirms authority to complete and sign application
5. **Data Protection Compliance**: Consents to DIFC Data Protection Law requirements

---

## Notes

1. **Signature Options**: The form provides two signature methods:
   - Digital signature capture (primary)
   - File upload (alternative, shown only when selected)

2. **Row Index Targeting**: Rule 1 targets a specific row using `tr:eq(4)` which may be fragile if form structure changes. In CRM migration, this should be converted to field-level visibility control.

3. **User Type Check**: There's additional logic to hide/show the "Next" button based on the user type stored in the contacts entity. This may need to be handled differently in CRM.

4. **PDF Export**: The step includes a PDF download feature, indicating this is a summary/completion step where users can download their application.

5. **Form Submission Handling**: There's commented-out logic (`onChangeEventQ32`) that may have been related to form submission controls.

6. **Section-Level Visibility**: Rule 2 controls visibility at the section (fieldset) level, not individual field level. This is important for CRM migration as it requires tab/section visibility control.

