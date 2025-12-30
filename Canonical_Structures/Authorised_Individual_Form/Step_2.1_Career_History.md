# Step 2.1: Career History - Canonical Structure

## Form Overview
- **Form Step**: 2.1 Career History
- **Entity**: `dfsa_Authorised_Individual`
- **Purpose**: Collect the candidate's career history covering the last ten years, including CV and job description uploads.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `true`
- **Purpose**: Progress bar display

### Section 2: Candidate Career
- **Section Name**: `Candidate Career`
- **Visible**: `true`

#### Subgrid:

| Subgrid ID | Target Entity | Display Name |
|---|---|---|
| `Main_ROAF_Authorised_Individual_CHCCQ30` | `dfsa_roaf_authorised_individual_chccq30` | Career History Records |

**Instructional Text**: "Please provide full details of the candidate's career activities covering the last ten years, starting with the candidate's current or most recent activity. The full ten year period must be detailed. Any gaps in activity of more than one month must be included and relevant details provided e.g. career break, unemployment, etc."

### Section 3: Candidate Profile
- **Section Name**: `Candidate Profile`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `dfsa_pleaseuploadthecandidatescurriculumvitae` | Upload Curriculum Vitae | File | No | Accepts PDF, DOCX, JPG, PNG, PPTX, XLSX |
| `dfsa_pleaseuploadthecandidatesjobdescription` | Job description | File | No | Accepts PDF, DOCX, JPG, PNG, PPTX, XLSX |

---

## Show/Hide Logic Rules

**No show/hide logic** - This step primarily uses a subgrid for data entry.

The JavaScript only handles:
1. Progress bar display ("Specific Information" stage active)
2. Descriptive text insertion before the career history section
3. File type validation for CV upload (allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf)
4. Age validation on date of birth field (minimum 20 years old)

---

## Subgrids Summary

| # | Subgrid ID | Target Entity | Purpose |
|---|---|---|---|
| 1 | `Main_ROAF_Authorised_Individual_CHCCQ30` | `dfsa_roaf_authorised_individual_chccq30` | Career history entries for 10-year period |

---

## Summary

### Show/Hide Rules Count: 0

### Subgrids Count: 1

### File Upload Fields: 2

### Key Characteristics:
- **Subgrid-based data entry** for multiple career history records
- **CV upload** with file type validation
- **Job description upload**
- **Age validation** (minimum 20 years)
- Part of "Specific Information" phase

---

## Notes

1. **Career History Subgrid**: The subgrid entity `dfsa_roaf_authorised_individual_chccq30` captures employment records with fields for employer details, position, dates, and activities.

2. **File Validation**: JavaScript validates file extensions to prevent upload of unsupported file types.

3. **Age Requirement**: The form enforces a minimum age of 20 years for applicants, validated client-side with date of birth calculations.

