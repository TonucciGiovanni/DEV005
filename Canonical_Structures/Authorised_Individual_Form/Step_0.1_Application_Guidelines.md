# Step 0.1: Application Guidelines - Canonical Structure

## Form Overview
- **Form Step**: 0.1 Application Guidelines
- **Entity**: `dfsa_Authorised_Individual` (337 rows in Excel)
- **Purpose**: Display application guidelines and obtain confirmation that the applicant has read and understood the instructions.

---

## Sections

### Section 1: General
- **Section Name**: `General`
- **Visible**: `false` (hidden section with system fields)

#### Hidden Fields:
| Field Logical Name | Display Name | Type |
|---|---|---|
| `dfsa_name` | Name | Text |
| `ownerid` | Owner | Lookup |
| `dfsa_defaultcompany` | Default company | Lookup |

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Guidelines for Completing Your Application
- **Section Name**: `introduction_authorised_individual_00`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `cr5f7_ihavereadandunderstoodtheinstructionsprovid` | I have read and understood the instructions provided | Two Options | No | Hidden in XML |
| `dfsa_iconfirmthatihavecarefullyreadandup` | I have read and understood the instructions provided | Choice | No | Visible confirmation checkbox |

---

## Show/Hide Logic Rules

**No show/hide logic** - This is a static informational step.

The JavaScript only performs:
1. Progress bar display ("Introduction" stage active)
2. Captcha repositioning under the Person_making_submission_details section
3. Custom next button click handler (returns true, no validation)

---

## Summary

### Show/Hide Rules Count: 0

### Subgrids Count: 0

### File Upload Fields: 0

### Key Characteristics:
- **Simple introductory step** displaying application guidelines
- Single confirmation checkbox to acknowledge understanding
- Progress bar showing 4 stages: Introduction, General Information, Specific Information, Common Information

---

## Notes

1. **Duplicate Confirmation Fields**: There are two confirmation fields - `cr5f7_ihavereadandunderstoodtheinstructionsprovid` (Two Options, hidden) and `dfsa_iconfirmthatihavecarefullyreadandup` (Choice, visible). Only the latter is displayed to users.

2. **Captcha Integration**: JavaScript repositions a captcha element under the form section for security purposes.

3. **Entity Size**: The main entity `dfsa_Authorised_Individual` contains 337 fields, indicating this is a comprehensive application form with many data points collected across steps.

