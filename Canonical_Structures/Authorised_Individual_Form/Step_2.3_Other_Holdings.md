# Step 2.3: Other Holdings - Canonical Structure

## Form Overview
- **Form Step**: 2.3 Other Holdings
- **Entity**: `dfsa_authorised_individual`
- **Purpose**: Collect information about candidate's current and past positions as Controller, Director, or Partner with any entities.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `false`
- **Purpose**: Progress bar display

### Section 2: Other Positions
- **Section Name**: `Other Positions`
- **Section ID**: `{354667d3-d705-40a7-b365-53e2dbe8c682}`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_name` | Name | Text | No (Hidden) |
| `ownerid` | Owner | Owner | No (Hidden) |
| `dfsa_doesthecandidatecurrentlyholdorhasthecand` | Does the candidate currently hold, or has the candidate in the past 10 years ever held, any positions of Controller, Director or Partner with any entity? | Two Options | Yes |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Relationship | Display Name |
|---|---|---|---|
| `Other_Holdings_Matrix` | `dfsa_roaf_authorised_individual_opohq117` | `dfsa_Authorised_Individual_ROAF_Authorised_Individual_OPOHQ117_dfsa_ROAF_Authorised_Individual` | Other Holdings Matrix |

---

## Show/Hide Logic Rules

### Rule 1: Other Holdings Subgrid
- **Trigger**: `dfsa_doesthecandidatecurrentlyholdorhasthecand`
- **Condition**: Value = `1` (Yes)
- **Show**: `Other_Holdings_Matrix` subgrid and all subsequent rows
- **Hide**: When No (`0`) or undefined

### Portal JavaScript Reference:
```javascript
function toggleFormElements() {
    var selectedValue = $('#dfsa_doesthecandidatecurrentlyholdorhasthecand input[type="radio"]:checked').val();
    if (selectedValue === '1') { // "Yes" selected
        $('#dfsa_doesthecandidatecurrentlyholdorhasthecand').closest('tr').nextAll().show();
    } else { // "No" selected
        $('#dfsa_doesthecandidatecurrentlyholdorhasthecand').closest('tr').nextAll().hide();
    }
}
```

---

## Subgrids Summary

| # | Subgrid ID | Section | Target Entity | Purpose |
|---|---|---|---|---|
| 1 | `Other_Holdings_Matrix` | Other Positions | `dfsa_roaf_authorised_individual_opohq117` | Capture Controller/Director/Partner positions |

---

## Subgrid Entity Fields (dfsa_roaf_authorised_individual_opohq117)

| Logical Name | Display Name | Data Type | Notes |
|---|---|---|---|
| `dfsa_nameofentity` | Name of entity | Text | - |
| `dfsa_natureofbusiness` | Nature of business | Text | - |
| `dfsa_address` | Address | Text | - |
| `dfsa_detailsofposition` | Details of position | Text | - |
| `dfsa_ownershipifapplicable` | Ownership % (if applicable) | Whole Number | - |
| `dfsa_from` | From | DateTime | Start date |
| `dfsa_to` | To | DateTime | End date (blank if current) |
| `dfsa_regulated` | Regulated | Two Options | Yes/No |
| `dfsa_anypotentialconflictofinterest` | Any potential conflict of interest | Two Options | Yes/No |

---

## Summary

### Show/Hide Rules Count: 1

### Subgrids Count: 1

### File Upload Fields: 0

### Key Characteristics:
- **Single conditional subgrid** based on Yes/No question
- Part of "Specific Information" phase (Step 2)
- Captures positions held in the past 10 years
- Used to identify potential conflicts of interest

---

## Notes

1. **Conditional Visibility**: The subgrid is only visible when "Yes" is selected for the controller/director/partner question.

2. **Validation**: When "Yes" is selected, at least one record should be added to the subgrid.

3. **Subgrid Views Available**:
   - Default View ID: `{94ACBC2A-EBCC-EF11-8EE9-6045BD159FCC}`
   - Additional Views: `{C1B223DC-E145-4840-9C30-E47153236D72}`, `{D5D0DD5E-C031-440C-A85F-45E97136C6D4}`

4. **To Date Field**: Can be left blank if the holding is current.

