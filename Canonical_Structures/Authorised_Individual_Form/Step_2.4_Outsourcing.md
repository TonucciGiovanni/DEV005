# Step 2.4: Outsourcing - Canonical Structure

## Form Overview
- **Form Step**: 2.4 Outsourcing
- **Entity**: `dfsa_authorised_individual`
- **Purpose**: Capture information about outsourced individual arrangements and external service providers.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `false`
- **Purpose**: Progress bar display (contains owner field, hidden)

### Section 2: Outsourcing
- **Section Name**: `outsourcing`
- **Section ID**: `{354667d3-d705-40a7-b365-53e2dbe8c682}`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `cr5f7_isthecandidateapplyingasanoutsourcedindivid` | Is the candidate applying as an outsourced individual? | Two Options | Yes |
| `cr5f7_nameofexternaloutsourcedserviceprovider` | Name of external outsourced service provider | Lookup | Conditional |
| `cr5f7_pleasespecify` | Please Specify (If Other) | Text | Conditional |
| `dfsa_4_pleaseprovideanexplanationtodemonstrate` | Please provide an explanation to demonstrate the competence and capability of the candidate | Text | Conditional |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Relationship | Display Name |
|---|---|---|---|
| `Subgrid_Outsourced_positions` | `dfsa_ai_outsourcing_q114` | `dfsa_Authorised_Individual_AI_Outsourcing_Q114_dfsa_AI_Outsourcing_Q114` | Outsourced Positions |

---

## Show/Hide Logic Rules

### Rule 1: Q112 - Outsourced Individual Fields
- **Trigger**: `cr5f7_isthecandidateapplyingasanoutsourcedindivid`
- **Condition**: Value = `1` (Yes)
- **Show**: 
  - `cr5f7_nameofexternaloutsourcedserviceprovider` (Name of external provider)
  - `Subgrid_Outsourced_positions` (Outsourced positions table)
  - `dfsa_4_pleaseprovideanexplanationtodemonstrate` (Explanation field)
- **Hide**: When No (`0`) or undefined

### Rule 2: Q113 - External Provider "Other"
- **Trigger**: `cr5f7_nameofexternaloutsourcedserviceprovider`
- **Condition**: Value = `612320037` (Other)
- **Show**: `cr5f7_pleasespecify`
- **Hide**: When any other value selected

### Portal JavaScript Reference:
```javascript
function onChangeEventQ112() {
    var varChangeQ111 = $('#cr5f7_isthecandidateapplyingasanoutsourcedindivid').find("input[type='radio']:checked").val();
    if (varChangeQ111 === '1') {
       $("table[data-name='outsourcing'] tr:eq(1), table[data-name='outsourcing'] tr:eq(3)").show();
    }
    else {
       $("table[data-name='outsourcing'] tr:eq(1), table[data-name='outsourcing'] tr:eq(3)").hide();
    } 
}

function onChangeEventQ113() {
    var varChangeQ112 = $('#cr5f7_nameofexternaloutsourcedserviceprovider').val();
    if (varChangeQ112 === "612320037") {
        $("table[data-name='outsourcing'] tr:eq(2)").show();
    } else {
        $("table[data-name='outsourcing'] tr:eq(2)").hide();
    }
}

function onChangeEventQ115() {
    var varChangeQ111 = $('#cr5f7_isthecandidateapplyingasanoutsourcedindivid').find("input[type='radio']:checked").val();
    if (varChangeQ111 === "1") {
        $("tr").has("#dfsa_4_pleaseprovideanexplanationtodemonstrate").show();
    } else {
        $("tr").has("#dfsa_4_pleaseprovideanexplanationtodemonstrate").hide();
    }
}
```

---

## Subgrids Summary

| # | Subgrid ID | Section | Target Entity | Purpose |
|---|---|---|---|---|
| 1 | `Subgrid_Outsourced_positions` | Outsourcing | `dfsa_ai_outsourcing_q114` | Capture outsourced positions details |

---

## Subgrid Entity Fields (dfsa_ai_outsourcing_q114)

| Logical Name | Display Name | Data Type | Notes |
|---|---|---|---|
| `dfsa_positiontitle` | Position/Title | Text | - |
| `dfsa_nameofestablishment` | Name of establishment | Text | - |
| `dfsa_from` | From | DateTime | Start date |
| `dfsa_to` | To | DateTime | End date |
| `dfsa_regulated` | Regulated | Two Options | Yes/No |

---

## Option Set Values

### External Provider (cr5f7_nameofexternaloutsourcedserviceprovider)
| Value | Label |
|---|---|
| `612320037` | Other |
| *(Other values)* | *(Named providers)* |

---

## Summary

### Show/Hide Rules Count: 3

### Subgrids Count: 1

### File Upload Fields: 0

### Key Characteristics:
- **Cascading conditional logic** - provider field and subgrid depend on outsourced question
- **"Other" option** triggers additional text field for specification
- Part of "Specific Information" phase (Step 2)
- Explanation field required when outsourced to demonstrate competence

---

## Notes

1. **Cascading Dependencies**: The external provider field and subgrid only appear when "Yes" is selected for the outsourced question. The "Please Specify" field only appears when "Other" is selected in the provider dropdown.

2. **Placeholder Text**: The portal sets a placeholder on the explanation field: "Please provide an explanation to demonstrate the competence and capability of the candidate"

3. **Subgrid Views Available**:
   - Default View ID: `{9A3149E4-73D3-EF11-8EE9-0022480D800A}`
   - Additional View: `{1409BC9C-6C06-4D01-A2DE-32EA3526FF5C}`

4. **Field Prefix**: Note that some fields use `cr5f7_` prefix (custom solution prefix) rather than `dfsa_`.

