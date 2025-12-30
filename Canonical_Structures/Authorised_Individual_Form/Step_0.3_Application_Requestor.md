# Step 0.3: Application Requestor - Canonical Structure

## Form Overview
- **Form Step**: 0.3 Application Requestor
- **Entity**: `dfsa_Authorised_Individual`
- **Purpose**: Capture firm information, requestor details, and proposed Authorised Individual name. This step also appears to be a comprehensive form that includes multiple tabs for the full application.

---

## Sections

### Section 1: Title Introduction (General)
- **Section Name**: `title_introduction`
- **Visible**: `true`
- Contains hidden owner field

### Section 2: Firm Information
- **Section Name**: `null_section_3`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Read-Only | Notes |
|---|---|---|---|---|---|
| `dfsa_firmnamesd` | Firm Name | Text | No | Yes | Pre-populated from system |
| `cr5f7_firmnumber` | Firm Number | Text | No | Yes | Pre-populated from system |

### Section 3: Requestor Information
- **Section Name**: `null_section_4`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Read-Only | Notes |
|---|---|---|---|---|---|
| `cr5f7_nameofpersonmakingthesubmission` | Name of person making the submission | Text | No | Yes | Pre-populated |
| `dfsa_positiontitleofcontactperson` | Position | Text | No | Yes | Pre-populated |
| `dfsa_ai_emailaddress` | Email address | Email | No | Yes | Pre-populated |
| `dfsa_contacttelephonenumber` | Contact Telephone Number | Text | No | Yes | Pre-populated |

### Section 4: Authorised Individual Information
- **Section Name**: `null_section_5`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `dfsa_proposedauthorisedindividualname` | What is the name of proposed Authorised Individual? | Text | No | User input field |

---

## Additional Tabs (Full Form Structure)

The XML reveals this form step contains the complete form structure with multiple tabs. The additional tabs are:

### Tab: Information about the candidate
Contains sections:
- **Candidate Identity**: Previous AI status, candidate selection, title, passport info, name changes
- **Candidate Address and Contact**: Address fields, residency duration, previous address
- **Licensed Function Selection**: Function selection, compliance confirmations
- **Candidate Position**: Job title, starting date, licence history

### Tab: Career history
Contains sections:
- **Application Guidelines**: Confirmation checkbox
- **Candidate Career**: Employment details, employer info, regulator details
- **Candidate Profile**: CV and job description uploads

### Tab: Education and professional qualifications
Contains sections:
- **Higher Education**: Educational awards, certificate uploads
- **Professional Qualification**: Professional qualifications
- **Other Qualifications**: Other relevant qualifications
- **Current Professional Memberships**: Membership details
- **Work Experience**: DIFC experience, role experience

### Tab: Fit & proper questionnaire
Contains sections:
- **Regulatory Disclosures**: 15+ disclosure questions with explanation fields
- **Legal Disclosures**: Criminal/civil proceedings questions
- **Other Relevant Information**: Additional disclosure
- **Disclosure Documents**: Supporting document uploads

### Tab: Fees
Contains fee information display

### Tab: Declarations
Contains sections:
- **Candidate Declaration**: Multiple declaration statements, signature
- **Authorised Firm Declaration**: Firm representative declarations, signature

### Tab: Other Holdings
Contains other positions/holdings information

---

## Show/Hide Logic Rules

**No show/hide logic in this step** - The JavaScript only handles:
1. Progress bar display
2. Placeholder text for firm number, firm name, and position fields

---

## Summary

### Show/Hide Rules Count: 0 (for this specific step)

### Subgrids Count: 0 (in this step's active sections)

### File Upload Fields: 0 (in this step's active sections)

### Key Characteristics:
- **Read-only firm and requestor information** pre-populated from system
- **Single editable field** for proposed Authorised Individual name
- **Full form structure** visible in XML but only first sections active in this step

---

## Notes

1. **Form Architecture**: The XML shows the complete form with all tabs, but this step only utilizes the initial sections. Other steps will activate different tabs/sections.

2. **Read-Only Fields**: All firm and requestor information fields are disabled (read-only), indicating they are pre-populated from the user's profile or associated firm record.

3. **Placeholders**: JavaScript sets placeholder text for the read-only fields for UI consistency.

4. **Progress Bar**: Shows "Introduction (2/3 steps completed)" indicating this is the third step in the introduction phase.

