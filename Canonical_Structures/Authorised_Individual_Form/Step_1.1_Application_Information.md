# Step 1.1: Application Information - Canonical Structure

## Form Overview
- **Form Step**: 1.1 Application Information
- **Entity**: `dfsa_Authorised_Individual`
- **Purpose**: Collect detailed information about the candidate including identity, address, licensed functions, and position details.

---

## Sections

### Section 1: General (Hidden)
- **Section Name**: `General`
- **Visible**: `false`
- Contains hidden system fields and some candidate selection fields

### Section 2: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `true`
- **Purpose**: Progress bar display

### Section 3: Applicant Information
- **Section Name**: `Applicant_Information`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_ai_isthecandidateapplyingonbehalfofarepres` | Is the Candidate applying on behalf of a Representative Office? | Two Options | No |
| `dfsa_ai_pleaseindicatethefunctionsthecandidate` | Please indicate the function(s) the Candidate is applying for within the Representative Office | Choice | No |

### Section 4: Candidate Identity
- **Section Name**: `Candidate_Identity`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_hasthecandidatepreviouslyheldauthorisedindiv` | Has the candidate previously applied or held Authorised Individual status with the DFSA? | Two Options | No |
| `cr5f7_pleaseselectcandidateup` | Please Select Candidate from the list | Lookup | No |
| `cr5f7_areyouapplyingasanmlro` | Are you applying as a Money Laundering Reporting Officer (MLRO)? | Two Options | No |

### Section 5: Candidate Passport Details
- **Section Name**: `career_history_matrix`
- **Visible**: `true`

#### Subgrid:

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_1` | `dfsa_roaf_authorised_individual_aiciq12` | Candidate Passport Details |

### Section 6: Candidate Other Names
- **Section Name**: `null_section_12`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_hasthecandidateeverusedothernamesorchanged` | Has the candidate ever used other names or changed names? | Two Options | No |
| `dfsa_stateothernames` | State other names | Text | Conditional |
| `dfsa_nameinnativelanguageifapplicable` | Name in native language (if applicable) | Text | No |
| `cr5f7_datenamechanged1` | Date name changed | DateTime | Conditional |
| `dfsa_reasonforchangeofname` | Reason for change of name | Text | Conditional |

### Section 7: Candidate Citizenship
- **Section Name**: `null_section_11`
- **Visible**: `true`

#### Subgrid:

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_2` | `dfsa_roaf_authorised_individual_aiciq13` | Candidate Citizenship Information |

### Section 8: Candidate Address and Contact
- **Section Name**: `Candidate Address and Contact`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_address` | Address | Multiline Text | No |
| `dfsa_postcodepobox` | Postcode / PO box | Text | No |
| `dfsa_countryauthindividual` | Country | Choice | No |
| `dfsa_mobiletelephonenumber` | Mobile telephone number | Text | No |
| `dfsa_contactemailaddress` | Contact Email Address | Text | No |
| `cr5f7_howlonghasthecandidateresidedattheabov` | For how long has the candidate resided at the above address? | Choice | No |

### Section 9: Previous Address
- **Section Name**: `previous_address`
- **Visible**: Conditional (shown if residency < 3 years)

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_buildingnamenumber` | Address (Previous) | Text | No |
| `dfsa_postcode_pobox` | Postcode / PO box | Text | No |
| `dfsa_country2` | Country | Choice | No |

### Section 10: Licensed Functions
- **Section Name**: `Licensed_Functions`
- **Visible**: Conditional

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_pleaseselectthelicensedfunctiontobecarried` | Please select the Licensed Function | Choice | No |
| `dfsa_pleaseindicateifthecandidatewillalsocarryo` | Please indicate mandatory Licensed Functions | Choice | No |
| `dfsa_ml_seniorexecutiveofficer` | Senior Executive Officer | Two Options | No |
| `dfsa_ml_financeofficer` | Finance Officer | Two Options | No |
| `dfsa_ml_complianceofficer1` | Compliance Officer | Two Options | No |
| `dfsa_ml_moneylaunderingreportingofficer` | Money Laundering Reporting Officer | Two Options | No |
| `dfsa_ml_nomandatoryfunction` | No mandatory function | Two Options | No |
| `cr5f7_theapplicanthassignificantresponsibilityfort` | Significant responsibility for management | Choice | No |
| `cr5f7_theapplicantexercisesasignificantinfluenceon` | Exercises significant influence | Choice | No |
| `cr5f7_theapplicantisnotanemployeeoftheauthorised` | Not an Employee of Authorised Firm | Choice | No |
| `dfsa_ai_willthecandidatebeanexecutiveornonexecu` | Executive or non-executive director/partner? | Choice | No |

### Section 11: Candidate Position
- **Section Name**: `Candidate Position`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_whatisthecandidatesproposedjobtitle` | What is the candidate's proposed job title? | Text | No |
| `new_ai_doyouhaveproposedstartingdate` | Do you have proposed starting date? | Two Options | No |
| `cr5f7_whatisthecandidatesproposedstartingdate` | What is the candidate's proposed starting date? | DateTime | No |
| `new_ai_pleaseexplain` | Please explain | Multiline Text | No |
| `dfsa_doesthecandidateholdorhaspreviouslyheldin` | Does the candidate hold/held licence with Financial Services Regulator? | Two Options | No |
| `new_ai_willthecandidateapplyingforprincipalrepre` | Will candidate for Principal Representative also be MLRO? | Two Options | No |

### Section 12: Regulatory History
- **Section Name**: `career_history_matrix_1`
- **Visible**: Conditional

#### Subgrid:

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `License_Details` | `dfsa_roaf_authorised_individual_aiciq28` | Regulatory History / Licence Details |

---

## Show/Hide Logic Rules

### Rule 1: Representative Office Application
- **Trigger**: `dfsa_ai_isthecandidateapplyingonbehalfofarepres`
- **Condition**: Value = `1` (Yes)
- **Show**: `dfsa_ai_pleaseindicatethefunctionsthecandidate`
- **Hide**: Section `Licensed_Functions` fieldset
- **Reverse**: When No, hide Rep Office function field, show Licensed Functions section

### Rule 2: Previous AI Status - Candidate Selection
- **Trigger**: `dfsa_hasthecandidatepreviouslyheldauthorisedindiv`
- **Condition**: Value = `1` (Yes)
- **Show**: `cr5f7_pleaseselectcandidateup` row (candidate selection dropdown)
- **Hide**: When No

### Rule 3: Name Change Details
- **Trigger**: `dfsa_hasthecandidateeverusedothernamesorchanged`
- **Condition**: Value = `1` (Yes)
- **Show**: 
  - `dfsa_stateothernames`
  - `dfsa_nameinnativelanguageifapplicable`
  - `cr5f7_datenamechanged1`
  - `dfsa_reasonforchangeofname`
- **Note**: These fields become conditionally required when shown

### Rule 4: Previous Address (Residency Duration)
- **Trigger**: `cr5f7_howlonghasthecandidateresidedattheabov`
- **Condition**: Value = `612320000` (Less than 3 years)
- **Show**: Section `previous_address`
- **Hide**: When other values selected

### Rule 5: Proposed Starting Date
- **Trigger**: `new_ai_doyouhaveproposedstartingdate`
- **Condition**: Value = `1` (Yes)
- **Show**: `cr5f7_whatisthecandidatesproposedstartingdate`
- **Hide**: `new_ai_pleaseexplain`
- **Reverse**: When No, hide date, show explanation

### Rule 6: Licensed Function Selection (Q22)
- **Trigger**: `dfsa_pleaseselectthelicensedfunctiontobecarried`
- **Conditions**:
  - **Value = 1 or 2 (Licensed Director/Partner)**: Show Q24 (mandatory functions), Q25 (executive type)
  - **Value = 3 (Senior Manager)**: Show Q24 only
  - **Value = 4 (Responsible Officer)**: Show Q26-Q28 (responsibility confirmation fields)
  - **No value**: Show Q24 only

### Rule 7: Mandatory Licensed Function (Mutually Exclusive)
- **Trigger**: Each of `dfsa_ml_seniorexecutiveofficer`, `dfsa_ml_financeofficer`, `dfsa_ml_complianceofficer1`, `dfsa_ml_moneylaunderingreportingofficer`
- **Logic**: When one is checked, hide the others (except Compliance and MLRO can coexist)
- **Details**:
  - Senior Executive Officer checked → Hide Finance, Compliance, MLRO, No mandatory
  - Finance Officer checked → Hide SEO, Compliance, MLRO, No mandatory
  - Compliance Officer checked → Hide SEO, Finance, No mandatory; MLRO remains visible
  - MLRO checked → Hide SEO, Finance, No mandatory; Compliance remains visible

### Rule 8: Previous Licence/Registration
- **Trigger**: `dfsa_doesthecandidateholdorhaspreviouslyheldin`
- **Condition**: Value = `1` (Yes)
- **Show**: 
  - `dfsa_regulator` (Regulator dropdown)
  - `dfsa_datestarted` (Date field)
  - Section `career_history_matrix_1` (Regulatory History subgrid)

### Rule 9: Regulator - Other Selection
- **Trigger**: `dfsa_regulator`
- **Condition**: Value = `356960087` (Other)
- **Show**: `dfsa_regulatorrownumberinq28pleaseprovidedet` (Please provide details)

---

## Subgrids Summary

| # | Subgrid ID | Section | Target Entity | Purpose |
|---|---|---|---|---|
| 1 | `Subgrid_new_1` | Candidate Passport Details | `dfsa_roaf_authorised_individual_aiciq12` | Passport information |
| 2 | `Subgrid_new_2` | Candidate Citizenship | `dfsa_roaf_authorised_individual_aiciq13` | Citizenship records |
| 3 | `License_Details` | Regulatory History | `dfsa_roaf_authorised_individual_aiciq28` | Previous licence details |

---

## Summary

### Show/Hide Rules Count: 9

### Subgrids Count: 3

### File Upload Fields: 0 (in main form; passport upload via subgrid)

### Key Characteristics:
- **Complex conditional visibility** based on application type (Rep Office vs standard)
- **Cascading logic** for Licensed Functions affecting multiple field groups
- **Mutually exclusive checkboxes** for mandatory functions (with exception for Compliance/MLRO)
- **Conditional required fields** for name change details
- **Previous address shown based on residency duration**
- **Three subgrids** for passport, citizenship, and regulatory history

---

## Notes

1. **Licensed Function Picklist Values**:
   - `1` = Licensed Director
   - `2` = Licensed Partner
   - `3` = Senior Manager
   - `4` = Responsible Officer

2. **Residency Duration Picklist**:
   - `612320000` = Less than 3 years (triggers previous address)

3. **Regulator Picklist**:
   - `356960087` = Other (triggers details field)

4. **Conditional Validation**: The JavaScript includes custom validators that make name change fields required when "Yes" is selected.

5. **Date Validation**: Expiry date field has future-date validation enforced via JavaScript.

