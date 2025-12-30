# Step 2.2: Applicant Qualifications - Canonical Structure

## Form Overview
- **Form Step**: 2.2 Applicant Qualifications (Education and Professional Qualifications)
- **Entity**: `dfsa_Authorised_Individual`
- **Purpose**: Collect the candidate's educational background, professional qualifications, memberships, and work experience.

---

## Sections

### Section 1: General (Hidden)
- **Section Name**: `General`
- **Visible**: `false`
- Contains system fields (Name, Owner)

### Section 2: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `true`
- **Purpose**: Progress bar display

### Section 3: Higher Education
- **Section Name**: `null_section_3`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_doesthecandidatehaveanyhighereducationalawa` | Does the candidate have any higher educational awards? | Two Options | No |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_1` | `dfsa_authorised_individual_aiciq` | Higher Education Records |

### Section 4: Professional Qualification
- **Section Name**: `null_section_4`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_doesthecandidatehaveanyprofessionalqualifica` | Does the candidate have any professional qualifications? | Two Options | No |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_2` | `dfsa_authorised_individual_aiciq96` | Professional Qualification Records |

### Section 5: Other Qualifications
- **Section Name**: `null_section_5`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_doesthecandidatehaveanyotherrelevantqualifi` | Does the candidate have any other relevant qualifications? | Two Options | No |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_3` | `dfsa_authorised_individual_aiciq99` | Other Qualification Records |

### Section 6: Current Professional Memberships
- **Section Name**: `null_section_9`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_doesthecandidatehaveanycurrentprofession22` | Does the candidate have any professional qualifications? (memberships) | Two Options | No |

#### Subgrid (Conditional):

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Subgrid_new_4` | `dfsa_authorised_individual_aiciq102` | Professional Membership Records |

### Section 7: Work Experience
- **Section Name**: `null_section_7`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_hasthecandidatepreviouslyworkedinthedifc` | Has the candidate previously worked in the DIFC? | Two Options | No |
| `dfsa_pleaseprovideanoverviewofdifcexperience` | Please provide an overview of DIFC experience | Text | Conditional |
| `dfsa_pleaseexplainhowthecandidatewillobtainrelev` | Please explain how the candidate will obtain relevant DIFC knowledge? | Text | Conditional |
| `dfsa_hasthecandidatepreviouslyworkedinasimilarr` | Has the candidate previously worked in a similar role? | Two Options | No |
| `dfsa_howmanyyearsexperiencedoesthecandidatehave` | How many years' experience? | Choice | Conditional |
| `dfsa_howwillthecandidateobtaintherelevantexperie` | How will the candidate obtain relevant experience? | Text | Conditional |

---

## Show/Hide Logic Rules

### Rule 1: Higher Education Subgrid
- **Trigger**: `dfsa_doesthecandidatehaveanyhighereducationalawa`
- **Condition**: Value = `1` (Yes)
- **Show**: `Subgrid_new_1` (Higher Education subgrid)
- **Hide**: When No or undefined

### Rule 2: Professional Qualification Subgrid
- **Trigger**: `dfsa_doesthecandidatehaveanyprofessionalqualifica`
- **Condition**: Value = `1` (Yes)
- **Show**: `Subgrid_new_2` (Professional Qualification subgrid)
- **Hide**: When No or undefined

### Rule 3: Other Qualifications Subgrid
- **Trigger**: `dfsa_doesthecandidatehaveanyotherrelevantqualifi`
- **Condition**: Value = `1` (Yes)
- **Show**: `Subgrid_new_3` (Other Qualifications subgrid)
- **Hide**: When No or undefined

### Rule 4: Professional Memberships Subgrid
- **Trigger**: `dfsa_doesthecandidatehaveanycurrentprofession22`
- **Condition**: Value = `1` (Yes)
- **Show**: `Subgrid_new_4` (Memberships subgrid)
- **Hide**: When No or undefined

### Rule 5: DIFC Experience (Mutually Exclusive)
- **Trigger**: `dfsa_hasthecandidatepreviouslyworkedinthedifc`
- **Conditions**:
  - **Value = 1 (Yes)**: Show `dfsa_pleaseprovideanoverviewofdifcexperience`, Hide `dfsa_pleaseexplainhowthecandidatewillobtainrelev`
  - **Value = 0 (No)**: Hide overview field, Show knowledge explanation field

### Rule 6: Similar Role Experience (Mutually Exclusive)
- **Trigger**: `dfsa_hasthecandidatepreviouslyworkedinasimilarr`
- **Conditions**:
  - **Value = 1 (Yes)**: Show `dfsa_howmanyyearsexperiencedoesthecandidatehave`, Hide experience acquisition field
  - **Value = 0 (No)**: Hide years field, Show `dfsa_howwillthecandidateobtaintherelevantexperie`

---

## Subgrids Summary

| # | Subgrid ID | Section | Target Entity | Purpose |
|---|---|---|---|---|
| 1 | `Subgrid_new_1` | Higher Education | `dfsa_authorised_individual_aiciq` | Educational awards |
| 2 | `Subgrid_new_2` | Professional Qualification | `dfsa_authorised_individual_aiciq96` | Professional qualifications |
| 3 | `Subgrid_new_3` | Other Qualifications | `dfsa_authorised_individual_aiciq99` | Other relevant qualifications |
| 4 | `Subgrid_new_4` | Current Memberships | `dfsa_authorised_individual_aiciq102` | Professional memberships |

---

## Summary

### Show/Hide Rules Count: 6

### Subgrids Count: 4

### File Upload Fields: 0 (certificates uploaded via subgrids)

### Key Characteristics:
- **Four conditional subgrids** based on Yes/No questions
- **Mutually exclusive fields** for DIFC experience and similar role experience
- **Conditional validation** making subgrid entries required when "Yes" is selected
- Part of "Specific Information" phase

---

## Notes

1. **Conditional Required Fields**: When "Yes" is selected for any qualification/experience question, the corresponding subgrid or follow-up field becomes required (validated via JavaScript).

2. **Mutually Exclusive Pattern**: The DIFC experience and similar role questions use a mutually exclusive pattern where one field shows while the other hides based on Yes/No selection.

3. **Subgrid Validation**: JavaScript includes custom validation to ensure at least one record is added to visible subgrids when the related question is "Yes".

4. **Subgrid Entities**:
   - `dfsa_authorised_individual_aiciq` - Higher education records (AIQ93)
   - `dfsa_authorised_individual_aiciq96` - Professional qualifications
   - `dfsa_authorised_individual_aiciq99` - Other qualifications
   - `dfsa_authorised_individual_aiciq102` - Professional memberships

