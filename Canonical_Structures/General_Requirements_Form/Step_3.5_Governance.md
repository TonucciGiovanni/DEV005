# Step 3.5: Governance - Canonical Structure

## Form Overview
- **Form Step**: 3.5 Governance
- **Entity**: `dfsa_Governance` (134 rows in Excel)
- **Purpose**: Collect information about the applicant firm's governance structure, governing body, senior management, committees, management information, and internal audit arrangements.

---

## Sections

### Section 1: Introduction
- **Section Name**: `Introduction`
- **Visible**: `false` (hidden section containing owner field)

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Governing Body
- **Section Name**: `Governing Body`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `Subgrid_new_1` | Governing Body Members | Subgrid | - | Entity: `dfsa_fs_g_gb21` |
| `dfsa_buildingnamenumber` | Building name/number | Text | No | Address field |
| `dfsa_streetname` | Street name | Text | No | Address field |
| `dfsa_district` | District | Text | No | Address field |
| `dfsa_city` | City | Text | No | Address field |
| `dfsa_postcodepobox` | Postcode/PO box | Text | No | Address field |
| `dfsa_telephone_number` | Telephone number | Whole Number | No | |
| `dfsa_contactemailaddress` | Contact Email address | Email | No | |
| `dfsa_country` | Country | Choice | No | Country picklist |
| `dfsa_doesacharterforthegoverningbodyexist` | Does a charter for the Governing Body exist? | Two Options | No | **Condition Flag** - Yes/No (0/1) |
| `dfsa_pleaseprovideadetailedexplanation1` | Please provide a detailed explanation | Multiline Text | No | **Conditional** |
| `dfsa_doesadocumentedandagreedmechanismexisttom` | Does a documented and agreed mechanism exist to manage a Board dispute? | Two Options | No | **Condition Flag** |
| `dfsa_pleaseprovidedetails` | Please provide details | Multiline Text | No | **Conditional** |
| `dfsa_intheeventofatiedvotepleaseexplainwhowi` | In the event of a tied vote, please explain who will have the casting vote? | Multiline Text | No | |
| `dfsa_inthefirst12monthsafterlicensinghowfreque` | In the first 12 months after licensing, how frequently will the Governing Body meet? | Choice | No | **Condition Flag** |
| `dfsa_gov_pleasespecify` | Please specify | Text | No | **Conditional** - for "Other" frequency |
| `Subgrid_new_3` | Committees Selection | Subgrid | - | Entity: `dfsa_fs_g_gb28` |
| `dfsa_9pleasedescribehowthegoverningbodyandco` | Please describe how the Governing Body and committees will make decisions, monitor and control risk | Multiline Text | No | |
| `dfsa_pleaseuploadanorganisationchartthatdisplays` | Please upload an organisation chart that displays reporting lines of each committee | File | No | |
| `dfsa_chartertermsofreferenceforthegoverningbody` | Charter/terms of reference for the Governing Body will exist | Choice | No | Self-certification |
| `dfsa_charterstermsofreferencefortheproposedcom` | Charter(s)/terms of reference for the proposed committee(s) will exist | Choice | No | Self-certification |
| `dfsa_boarddisputeresolutionpoliciesandproceduresh` | Board dispute resolution policies and procedures will exist | Choice | No | Self-certification |

### Section 4: Senior Management
- **Section Name**: `Senior Management`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `Subgrid_new_5` | Licensed Functions | Subgrid | - | Entity: `dfsa_fs_g_sm_31` |
| `Subgrid_new_6` | Significant Responsibilities/Key Roles | Subgrid | - | Entity: `dfsa_35governance_27` |
| `dfsa_allstaffinvolvedwithdifcoperationshavebeen1` | All staff assessed as fit and proper (GEN Rule 5.3.19) | Choice | No | Self-certification |
| `dfsa_allstaffinvolvedwithdifcoperationshavebeen2` | All staff assessed as competent and capable (GEN Rule 5.3.19) | Choice | No | Self-certification |
| `dfsa_allstaffinvolvedwithdifcoperationswillbeap` | All staff will be appropriately trained at Authorisation | Choice | No | Self-certification |
| `dfsa_theapplicantfirmhaspoliciesandatrainingpla` | Applicant firm has policies and training plan (GEN Chapter 7) | Choice | No | Self-certification |
| `dfsa_4howwillseniormanagementandtheboarddeci` | How will senior management and the Board decide on changes to business strategy? | Text | No | |

### Section 5: Management Information
- **Section Name**: `Management information`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `Subgrid_new_4` | Management Information Types | Subgrid | - | Entity: `dfsa_fs_g_mi_41` |
| `dfsa_isthereanyothermanagementinformationthatis` | Is there any other management information collected? | Two Options | No | **Condition Flag** |
| `dfsa_pleaseprovideinformationontheadditionalrepo` | Please provide information on additional reports | Multiline Text | No | **Conditional** |
| `dfsa_pleaseprovidedetailsonwhohasresponsibilities` | Details on who creates, reviews, approves management information | Multiline Text | No | |
| `dfsa_3pleaseprovidedetailsonmanagementinformat` | Details on management information flows | Multiline Text | No | |

### Section 6: Internal Audit
- **Section Name**: `Internal Audit`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `dfsa_1pleaseconfirmwhowillbetheinternalaudit` | Please confirm who will be the internal auditor | Text | No | |
| `dfsa_pleaseconfirmthattheinternalauditorselected` | Confirm internal auditor will comply with GEN Rule 5.3.13 | Choice | No | Self-certification |
| `dfsa_2whenwillthefirstinternalaudittakeplace` | When will the first internal audit take place? | Choice | No | **Condition Flag** |
| `dfsa_pleasespecify` | Please specify | Text | No | **Conditional** - for "Other" timing |
| `dfsa_3whatwillbethefrequencyofinternalaudits` | What will be the frequency of internal audits? | Choice | No | **Condition Flag** |
| `dfsa__governance_internal_audit_other_frequency` | Please specify (frequency) | Text | No | **Conditional** - for "Other" frequency |
| `dfsa_pleaseconfirmthatinternalauditfindingswill` | Confirm internal audit findings will be shared with DFSA | Choice | No | Self-certification |
| `dfsa__governa_pleaseticktheboxesbelowtoindicate` | Areas scoped for first internal audit | Choices (Multi-select) | No | **Condition Flag** |
| `dfsa_pleasespecify2` | Please specify (audit areas) | Text | No | **Conditional** - for "Other" area |
| `dfsa_5pleaseuploadanorganisationchartthatshow` | Upload organisation chart showing separation of functions | File | No | |

### Section 7: Business Activities
- **Section Name**: `Business Activities`
- **Visible**: `false` (hidden section with legacy/unused fields)

### Section 8: Over the Counter Instruments
- **Section Name**: `Over the Counter Instruments`
- **Visible**: `false` (hidden section with legacy/unused fields)

---

## Subgrids

### Subgrid 1: Governing Body Members
- **Subgrid ID**: `Subgrid_new_1`
- **Entity**: `dfsa_fs_g_gb21` (52 rows in Excel)
- **Relationship**: `dfsa_Governance_FS_G_GB21_dfsa_FS_G_GB21`
- **Purpose**: Capture chair and members of the Governing Body

#### Subgrid Fields:
| Field Logical Name | Display Name | Type |
|---|---|---|
| `dfsa_name` | Name | Text |
| `dfsa_difcexperience` | DIFC experience | Choice |
| `dfsa_financialservicesexperience` | Financial services experience | Choice |
| `dfsa_comments` | Comments | Text |

### Subgrid 2: Committees
- **Subgrid ID**: `Subgrid_new_3`
- **Entity**: `dfsa_fs_g_gb28` (42 rows in Excel)
- **Relationship**: `dfsa_Governance_FS_G_GB28_dfsa_FS_G_GB28`
- **Purpose**: Select committees the applicant firm will establish

### Subgrid 3: Licensed Functions (Senior Management)
- **Subgrid ID**: `Subgrid_new_5`
- **Entity**: `dfsa_fs_g_sm_31` (51 rows in Excel)
- **Relationship**: `dfsa_Governance_FS_G_SM_31_dfsa_FS_G_SM_31`
- **Purpose**: Indicate who will carry out Licensed Functions (requires AI/Principal Rep applications)

### Subgrid 4: Significant Responsibilities/Key Roles
- **Subgrid ID**: `Subgrid_new_6`
- **Entity**: `dfsa_35governance_27` (46 rows in Excel)
- **Relationship**: `dfsa_Governance_Governance_Boardexperience_dfsa_35Governance_27`
- **Purpose**: Display staff with significant responsibilities (e.g., Fund Manager, Risk Officer, Deputy MLRO)

### Subgrid 5: Management Information
- **Subgrid ID**: `Subgrid_new_4`
- **Entity**: `dfsa_fs_g_mi_41` (40 rows in Excel)
- **Relationship**: `dfsa_Governance_FS_G_MI_41_dfsa_FS_G_MI_41`
- **Purpose**: Indicate what management information will be collected per GEN Rule 5.3.17

---

## Picklist Options

### `dfsa_inthefirst12monthsafterlicensinghowfreque` (Governing Body Meeting Frequency)
| Value | Label |
|---|---|
| 356960000 | Quarterly |
| 356960001 | Bimonthly |
| 356960002 | Monthly |
| 356960003 | Other |

### `dfsa_2whenwillthefirstinternalaudittakeplace` (First Internal Audit Timing)
| Value | Label |
|---|---|
| 356960000 | Within 3 months of obtaining a DFSA Licence |
| 356960001 | Within 6 months of obtaining a DFSA Licence |
| 356960002 | Within 9 months of obtaining a DFSA Licence |
| 356960003 | Within 12 months of obtaining a DFSA Licence |
| 356960004 | More than 12 months after obtaining a DFSA Licence |
| 356960005 | Other |

### `dfsa_3whatwillbethefrequencyofinternalaudits` (Internal Audit Frequency)
| Value | Label |
|---|---|
| 356960000 | Quarterly |
| 356960001 | Semi-annual |
| 356960002 | Annual |
| 356960003 | Every 2 years |
| 356960004 | More than every 2 years |
| 356960005 | Other |

### `dfsa__governa_pleaseticktheboxesbelowtoindicate` (Internal Audit Scope - Multi-select)
| Value | Label |
|---|---|
| 356960000 | Compliance |
| 356960001 | AML |
| 356960002 | General Accounting |
| 356960003 | Risk Management |
| 356960004 | Other |

---

## Show/Hide Logic Rules

### Rule 1: Charter Explanation on "Yes"
- **Trigger Field**: `dfsa_doesacharterforthegoverningbodyexist`
- **Trigger Condition**: `#dfsa_doesacharterforthegoverningbodyexist_0` is checked (Yes = 0 in this two-option pattern)
- **Target Field**: `dfsa_pleaseprovideadetailedexplanation1`
- **Action**: Show when "Yes" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function onChangeEventQ1() {
    if ($("#dfsa_doesacharterforthegoverningbodyexist_0").prop("checked")) {
        $("tr").has("#dfsa_pleaseprovideadetailedexplanation1").show();
    } else {
        $("tr").has("#dfsa_pleaseprovideadetailedexplanation1").hide();
    }
}
```

### Rule 2: Board Dispute Details on "Yes"
- **Trigger Field**: `dfsa_doesadocumentedandagreedmechanismexisttom`
- **Trigger Condition**: `#dfsa_doesadocumentedandagreedmechanismexisttom_0` is checked (Yes)
- **Target Field**: `dfsa_pleaseprovidedetails`
- **Action**: Show when "Yes" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function onChangeEventQ2() {
    if ($("#dfsa_doesadocumentedandagreedmechanismexisttom_0").prop("checked")) {
        $("tr").has("#dfsa_pleaseprovidedetails").show();
    } else {
        $("tr").has("#dfsa_pleaseprovidedetails").hide();
    }
}
```

### Rule 3: Additional Management Information Details on "Yes"
- **Trigger Field**: `dfsa_isthereanyothermanagementinformationthatis`
- **Trigger Condition**: `#dfsa_isthereanyothermanagementinformationthatis_1` is checked (Yes = 1)
- **Target Field**: `dfsa_pleaseprovideinformationontheadditionalrepo`
- **Action**: Show when "Yes" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function onChangeEventQ3() {
    if ($("#dfsa_isthereanyothermanagementinformationthatis_1").prop("checked")) {
        $("tr").has("#dfsa_pleaseprovideinformationontheadditionalrepo").show();
    } else {
        $("tr").has("#dfsa_pleaseprovideinformationontheadditionalrepo").hide();
    }
}
```

### Rule 4: Governing Body Meeting Frequency - Other Specification
- **Trigger Field**: `dfsa_inthefirst12monthsafterlicensinghowfreque`
- **Trigger Condition**: Value = `356960003` (Other)
- **Target Field**: `dfsa_gov_pleasespecify`
- **Action**: Show when "Other" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function toggleGovPleaseSpecify() {
    var selectedValue = $('input[name="...dfsa_inthefirst12monthsafterlicensinghowfreque"]:checked').val();
    if (selectedValue === '356960003') {
        $('tr').has('#dfsa_gov_pleasespecify').show();
    } else {
        $('tr').has('#dfsa_gov_pleasespecify').hide();
    }
}
```

### Rule 5: First Internal Audit - Other Timing Specification
- **Trigger Field**: `dfsa_2whenwillthefirstinternalaudittakeplace`
- **Trigger Condition**: `#dfsa_2whenwillthefirstinternalaudittakeplace_5` is checked (Other = index 5 = value 356960005)
- **Target Field**: `dfsa_pleasespecify`
- **Action**: Show when "Other" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function toggleFirstInternalAuditRow() {
    if ($("#dfsa_2whenwillthefirstinternalaudittakeplace_5").prop("checked")) {
        $("tr").has("#dfsa_pleasespecify").show();
    } else {
        $("tr").has("#dfsa_pleasespecify").hide();
    }
}
```

### Rule 6: Internal Audit Frequency - Other Specification
- **Trigger Field**: `dfsa_3whatwillbethefrequencyofinternalaudits`
- **Trigger Condition**: `#dfsa_3whatwillbethefrequencyofinternalaudits_5` is checked (Other = index 5 = value 356960005)
- **Target Field**: `dfsa__governance_internal_audit_other_frequency`
- **Action**: Show when "Other" is selected, hide otherwise

**JavaScript Reference**:
```javascript
function toggleInternalAuditFrequencyRow() {
    if ($("#dfsa_3whatwillbethefrequencyofinternalaudits_5").prop("checked")) {
        $("tr").has("#dfsa__governance_internal_audit_other_frequency").show();
    } else {
        $("tr").has("#dfsa__governance_internal_audit_other_frequency").hide();
    }
}
```

### Rule 7: Internal Audit Scope - Other Areas Specification
- **Trigger Field**: `dfsa__governa_pleaseticktheboxesbelowtoindicate` (multi-select checkboxes)
- **Trigger Condition**: Checkbox with value `356960004` (Other) is checked
- **Target Field**: `dfsa_pleasespecify2`
- **Action**: Show when "Other" checkbox is selected, hide otherwise

**JavaScript Reference**:
```javascript
function togglePleaseSpecifyField() {
    var isOtherSelected = false;
    $('#dfsa__governa_pleaseticktheboxesbelowtoindicate_Container input[type="checkbox"]').each(function () {
        if ($(this).is(':checked') && $(this).val() === '356960004') {
            isOtherSelected = true;
        }
    });
    if (isOtherSelected) {
        $('tr').has('#dfsa_pleasespecify2').show();
    } else {
        $('tr').has('#dfsa_pleasespecify2').hide();
    }
}
```

---

## Summary

### Show/Hide Rules Count: 7
| Rule # | Trigger Field | Target Field | Condition |
|---|---|---|---|
| 1 | `dfsa_doesacharterforthegoverningbodyexist` | `dfsa_pleaseprovideadetailedexplanation1` | Yes (0) → Show |
| 2 | `dfsa_doesadocumentedandagreedmechanismexisttom` | `dfsa_pleaseprovidedetails` | Yes (0) → Show |
| 3 | `dfsa_isthereanyothermanagementinformationthatis` | `dfsa_pleaseprovideinformationontheadditionalrepo` | Yes (1) → Show |
| 4 | `dfsa_inthefirst12monthsafterlicensinghowfreque` | `dfsa_gov_pleasespecify` | Other (356960003) → Show |
| 5 | `dfsa_2whenwillthefirstinternalaudittakeplace` | `dfsa_pleasespecify` | Other (356960005) → Show |
| 6 | `dfsa_3whatwillbethefrequencyofinternalaudits` | `dfsa__governance_internal_audit_other_frequency` | Other (356960005) → Show |
| 7 | `dfsa__governa_pleaseticktheboxesbelowtoindicate` | `dfsa_pleasespecify2` | Other checkbox (356960004) checked → Show |

### Subgrids Count: 5
| # | Subgrid ID | Entity | Purpose |
|---|---|---|---|
| 1 | `Subgrid_new_1` | `dfsa_fs_g_gb21` | Governing Body Members |
| 2 | `Subgrid_new_3` | `dfsa_fs_g_gb28` | Committees Selection |
| 3 | `Subgrid_new_5` | `dfsa_fs_g_sm_31` | Licensed Functions |
| 4 | `Subgrid_new_6` | `dfsa_35governance_27` | Key Roles/Responsibilities |
| 5 | `Subgrid_new_4` | `dfsa_fs_g_mi_41` | Management Information |

### File Upload Fields: 2
- `dfsa_pleaseuploadanorganisationchartthatdisplays` - Organisation chart (committee reporting lines)
- `dfsa_5pleaseuploadanorganisationchartthatshow` - Organisation chart (separation of functions)

### Self-Certification Statements: 8
1. Charter/terms of reference for the Governing Body will exist
2. Charter(s)/terms of reference for proposed committee(s) will exist
3. Board dispute resolution policies and procedures will exist
4. All staff assessed as fit and proper (GEN Rule 5.3.19)
5. All staff assessed as competent and capable (GEN Rule 5.3.19)
6. All staff will be appropriately trained at Authorisation
7. Applicant firm has policies and training plan (GEN Chapter 7)
8. Confirm internal audit findings will be shared with DFSA

---

## Notes

1. **Two-Option Field Index Convention**: In this form, the "Yes" option is at index `_0` for some fields (e.g., `dfsa_doesacharterforthegoverningbodyexist_0`) but at index `_1` for others (e.g., `dfsa_isthereanyothermanagementinformationthatis_1`). This inconsistency requires careful handling in CRM script migration.

2. **Hidden Sections**: The "Business Activities" and "Over the Counter Instruments" sections are marked as hidden and contain legacy/unused fields related to authorised individuals that appear to be managed elsewhere.

3. **Multi-select Checkbox Logic**: Rule 7 uses a multi-select checkbox field where the logic iterates through all checkboxes to check if the "Other" option is selected.

4. **Placeholders**: The JavaScript sets numerous placeholder attributes for input fields to provide guidance to users.

5. **Progress Bar**: The form displays a progress bar showing "Common Information (4/8 steps completed)" navigation context.

