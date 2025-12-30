# CANONICAL STRUCTURE - STEP 2.1 CAREER HISTORY
# Form: Authorised Individual form 21 | Entity: dfsa_authorised_individual
# Version: 1.0

## Document Information
- **Step:** 2.1 Career History
- **Primary Entity:** dfsa_authorised_individual
- **Related Entity:** dfsa_roaf_authorised_individual_chccq30 (Career History Subgrid)
- **Form Name:** Authorised Individual form 21

---

## Master Field Table

| Step | Section Code | Section Name | Subsection | Display Order | Question/Field Label | Logical Name | Entity | Field Type | Required | Repeating | Section Entry Condition | Field Condition Flag | Field Condition Logic | Picklist Options | Validation Rule | Max Length | Default Value | Relationship Name | Notes |
|------|-------------|-------------|------------|---------------|---------------------|--------------|--------|------------|----------|-----------|------------------------|---------------------|----------------------|------------------|-----------------|------------|---------------|-------------------|-------|
| 2.1 | AUTH_CAREER | Career History | Candidate Career | 1 | Please provide full details of the candidate's career activities covering the last ten years, starting with the candidate's current or most recent activity. | Main_ROAF_Authorised_Individual_CHCCQ30 | dfsa_roaf_authorised_individual_chccq30 | Subgrid | No | Yes | Always | - | - | | | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Repeating Subgrid** - Career History details (10 years) |
| 2.1 | AUTH_PROFILE | Candidate Profile | Candidate Profile | 2 | Upload Curriculum Vitae (PDF, DOCX, JPG, PNG, PPTX, XLSX) | dfsa_pleaseuploadthecandidatescurriculumvitae | dfsa_authorised_individual | File | Yes | No | Always | - | - | | Allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf | | | | **File Upload** - Required |
| 2.1 | AUTH_PROFILE | Candidate Profile | Candidate Profile | 2 | Job description(PDF, DOCX, JPG, PNG, PPTX, XLSX) | dfsa_pleaseuploadthecandidatesjobdescription | dfsa_authorised_individual | File | Yes | No | Always | - | - | | Allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf | | | | **File Upload** - Required |

---

## Career History Subgrid Fields (dfsa_roaf_authorised_individual_chccq30)

| Step | Section Code | Section Name | Subsection | Display Order | Question/Field Label | Logical Name | Entity | Field Type | Required | Repeating | Section Entry Condition | Field Condition Flag | Field Condition Logic | Picklist Options | Validation Rule | Max Length | Default Value | Relationship Name | Notes |
|------|-------------|-------------|------------|---------------|---------------------|--------------|--------|------------|----------|-----------|------------------------|---------------------|----------------------|------------------|-----------------|------------|---------------|-------------------|-------|
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.1 | Activity | dfsa_activity | dfsa_roaf_authorised_individual_chccq30 | Choice | Yes | Yes | Always | - | - | Employed (356960000) / Self Employed (356960001) / Contractor (356960002) / Unemployed (356960003) / Career Break (356960004) / Education (356960005) / Maternity (356960006) / Medical (356960007) / Other (356960008) | | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Condition Flag** - Controls visibility of multiple fields, **Required** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.2 | Name of establishment | dfsa_nameofestablishment | dfsa_roaf_authorised_individual_chccq30 | Text | Yes | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional, Required when shown** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.3 | Date from | dfsa_datefrom | dfsa_roaf_authorised_individual_chccq30 | DateTime | Yes | Yes | Always | - | - | | Format: DateOnly, DD-MM-YYYY | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Required** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.4 | Date to (leave blank if current) | dfsa_dateto | dfsa_roaf_authorised_individual_chccq30 | DateTime | No | Yes | Always | - | - | | Format: DateOnly, DD-MM-YYYY, **Can be blank if current activity** | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Optional** - Leave blank if current |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.5 | Position / Title | dfsa_positiontitle | dfsa_roaf_authorised_individual_chccq30 | Text | Yes | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional, Required when shown** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.6 | Reason for leaving | dfsa_reasonforleaving | dfsa_roaf_authorised_individual_chccq30 | Choice | Yes | Yes | Always | - | - | Remain Employed (356960000) / Reassigned (356960001) / Redundancy (356960002) / Asked to resign (356960003) / Other (356960004) | | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Condition Flag** - Controls "Please Explain Reason for Leaving", **Required** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.7 | Please Explain Activity | dfsa_pleaseexplainactivity | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if = "356960008" (Other) | | | 4000 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** - Only shown when Activity = "Other" |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.8 | Please Explain Reason for Leaving | dfsa_pleaseexplainreasonforleaving | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_reasonforleaving | Show if = "356960004" (Other) | | | 4000 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** - Only shown when Reason for Leaving = "Other" |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.9 | Activities undertaken by the above noted establishment | dfsa_activitiesundertakenbyemployer | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 2000 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.10 | Address | dfsa_buildingnamenumber | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** - Label: "Address" |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.11 | Street name | dfsa_streetname | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.12 | District | dfsa_district | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.13 | City | dfsa_city | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.14 | Postcode \ PO box | dfsa_postcodepobox | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.15 | Telephone number | dfsa_telephonenumber | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.16 | Contact person within employer | dfsa_contactpersonwithinemployer | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.17 | Position / Title of contact person | dfsa_positiontitleofcontactperson | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.18 | Contact Telephone Number | dfsa_contacttelephonenumber | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | ^\+?[0-9\s\-\(\)]+$ | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.19 | Contact Email Address | dfsa_contactemailaddress | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | ^[\w\.-]+@[\w\.-]+\.\w{2,}$ | 100 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.20 | Is/was Firm regulated? | dfsa_iswasregulated | dfsa_roaf_authorised_individual_chccq30 | Two Options | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | Yes/No | | | No (False) | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Condition Flag** - Controls regulator fields visibility, Label: "Is/was Firm regulated?" |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.21 | Please Select: | dfsa_pleaseselect | dfsa_roaf_authorised_individual_chccq30 | Choice | No | Yes | Always | dfsa_iswasregulated | Show if = "1" (Yes) | ASIC, Australia (356960000) / Australian Prudential Regulatory Authority (APRA) (356960001) / Autoriti Monetari Brunei Darussalam (AMBD) (356960002) / BaFin, Germany (356960003) / Bangko Sentral Ng Pilipinas (356960004) / Bank Negara Malaysia (Central Bank of Malaysia) (356960005) / Bank of Mauritius (356960006) / Banking Control Commission of Lebanon (BCCL) (356960007) / Banking Regulation Supervision Agency, Turkey (356960008) / Banque de France (ACP) (356960009) / Banque du Liban (Central Bank), Lebanon (356960010) / Bermuda Monetary Authority (BMA) (356960011) / Board of Governor of Federal Reserve System, US (356960012) / CBFA, Belgium (356960013) / CSSF, Luxembourg (356960014) / Capital Market Authority (CMA), Saudi Arabia (356960015) / Capital Markets Authority (CMA), Kuwait (356960016) / Capital Markets Board of Turkey (356960017) / Cayman Islands Monetary Authority (CIMA) (356960018) / ... / Other (356960087) | | | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** - Only shown when Regulated = Yes, **Note:** Full list contains many more regulators |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.22 | Please provide details of the regulator | dfsa_pleaseprovidedetailsoftheregulator | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_pleaseselect | Show if = "356960087" (Other) | | | 2000 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** - Only shown when Please Select = "Other" |
| 2.1 | AUTH_CAREER | Career History | Career Details (Repeatable) | 1.23 | Please provide details of your activities with <Name of Establishment> (employee) | dfsa_pleaseprovidedetailsofyouractivitieswithn | dfsa_roaf_authorised_individual_chccq30 | Text | No | Yes | Always | dfsa_activity | Show if activity selected (356960000-356960008) | | | 4000 | | dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_ | **Conditional** |

---

## Section Summary

### Section 1: Candidate Career (AUTH_CAREER)
**Display Order:** 1  
**Entry Condition:** Always  
**Type:** Repeating Subgrid  
**Relationship:** dfsa_Authorised_Individual_ROAF_Authorised_Individual_CHCCQ30_dfsa_ROAF_Authorised_Individual_  
**Entity:** dfsa_roaf_authorised_individual_chccq30  
**Description:** "Please provide full details of the candidate's career activities covering the last ten years, starting with the candidate's current or most recent activity. The full ten year period must be detailed. Any gaps in activity of more than one month must be included and relevant details provided e.g. career break, unemployment, etc."

**Fields:** 23 (see subgrid fields table above)

### Section 2: Candidate Profile (AUTH_PROFILE)
**Display Order:** 2  
**Entry Condition:** Always  
**Fields:** 2 (both file uploads, both required)
- `dfsa_pleaseuploadthecandidatescurriculumvitae` - Upload Curriculum Vitae (Required)
- `dfsa_pleaseuploadthecandidatesjobdescription` - Job description (Required)

**Hidden Fields (not in PDF):**
- `ownerid` (visible: false)

---

## Condition Flags Registry

| Flag Name | Logical Name | Entity | Type | Default | Used In Sections | Condition Logic |
|-----------|--------------|--------|------|---------|-----------------|-----------------|
| ActivityFlag | dfsa_activity | dfsa_roaf_authorised_individual_chccq30 | Choice | - | AUTH_CAREER | If any activity selected (356960000-356960008): Show establishment, position, address, contact, regulated, and activities fields. If "Other" (356960008): Also show "Please Explain Activity". Options: Employed, Self Employed, Contractor, Unemployed, Career Break, Education, Maternity, Medical, Other |
| ReasonForLeavingFlag | dfsa_reasonforleaving | dfsa_roaf_authorised_individual_chccq30 | Choice | - | AUTH_CAREER | If "Other" (356960004): Show "Please Explain Reason for Leaving". Options: Remain Employed, Reassigned, Redundancy, Asked to resign, Other |
| IsRegulatedFlag | dfsa_iswasregulated | dfsa_roaf_authorised_individual_chccq30 | Two Options | No (False) | AUTH_CAREER | If "Yes" (1): Show "Please Select" dropdown. If "No" (0): Hide "Please Select" and "Please provide details of the regulator" |
| PleaseSelectFlag | dfsa_pleaseselect | dfsa_roaf_authorised_individual_chccq30 | Choice | - | AUTH_CAREER | If "Other" (356960087): Show "Please provide details of the regulator". Options include: ASIC Australia, APRA, AMBD, BaFin Germany, Bangko Sentral Ng Pilipinas, Bank Negara Malaysia, Bank of Mauritius, BCCL, Banking Regulation Supervision Agency Turkey, Banque de France, Banque du Liban, BMA, Federal Reserve System US, CBFA Belgium, CSSF Luxembourg, CMA Saudi Arabia, CMA Kuwait, Capital Markets Board Turkey, CIMA, and many more regulators worldwide |

---

## Show/Hide Logic Summary

### Subgrid Conditional Logic

#### Activity Field (`dfsa_activity`)
- **Condition Flag:** Controls visibility of multiple fields
- **Logic:**
  - If any activity selected (356960000-356960008): Show all establishment, address, contact, and regulated fields
  - If "Other" (356960008): Additionally show "Please Explain Activity" field
  - Fields shown: nameofestablishment, positiontitle, activitiesundertakenbyemployer, buildingnamenumber, streetname, district, city, postcodepobox, telephonenumber, contactpersonwithinemployer, positiontitleofcontactperson, contacttelephonenumber, contactemailaddress, iswasregulated, pleaseprovidedetailsofyouractivitieswithn

#### Reason for Leaving Field (`dfsa_reasonforleaving`)
- **Condition Flag:** Controls "Please Explain Reason for Leaving" visibility
- **Logic:**
  - If "Other" (356960004): Show "Please Explain Reason for Leaving" field
  - Otherwise: Hide the field

#### Is Regulated Field (`dfsa_iswasregulated`)
- **Condition Flag:** Controls regulator selection fields
- **Logic:**
  - If "Yes" (1): Show "Please Select" dropdown
  - If "No" (0): Hide "Please Select" dropdown and "Please provide details of the regulator"

#### Please Select Field (`dfsa_pleaseselect`)
- **Condition Flag:** Controls regulator details field
- **Logic:**
  - If "Other" (356960087): Show "Please provide details of the regulator" field
  - Otherwise: Hide the field

### File Upload Validation
- **CV Upload (`dfsa_pleaseuploadthecandidatescurriculumvitae`):**
  - Allowed file types: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf
  - Invalid file types trigger alert and prevent upload

### Date Validation (if applicable in subgrid)
- **Date of Birth (`cr5f7_dateofbirth1`):**
  - Minimum age: 20 years
  - Validation triggers alert if age < 20
  - Note: This validation appears in show/hide logic but may not be directly in Step 2.1

---

## Validation Rules Summary

| Field | Validation Type | Rule | Error Message |
|-------|----------------|------|---------------|
| dfsa_pleaseuploadthecandidatescurriculumvitae | File Type | Allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf | "Invalid file type! Please select only images, videos, documents, xls, or pdf files." |
| dfsa_pleaseuploadthecandidatesjobdescription | File Type | Allowed: jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, txt, xlsx, pdf | "Invalid file type! Please select only images, videos, documents, xls, or pdf files." |
| dfsa_contacttelephonenumber (subgrid) | Pattern | Phone number format | "Invalid phone number format" |
| dfsa_contactemailaddress (subgrid) | Pattern | Valid email format | "Invalid email address" |
| dfsa_datefrom (subgrid) | Date Format | DateOnly format, DD-MM-YYYY | - |
| dfsa_dateto (subgrid) | Date Format | DateOnly format, DD-MM-YYYY, Can be blank if current | - |
| dfsa_dateto (subgrid) | Date Range | Must be after or equal to dfsa_datefrom (if provided) | "Date to must be after or equal to Date from" |

---

## Statistics

### Overall Summary
- **Total Fields (Main Entity):** 2
- **Total Fields (Subgrid):** 23
- **Total Fields (All):** 25
- **Total Sections:** 2
- **Repeating Sections:** 1 (Career History subgrid)
- **Required Fields:** 6 (2 file uploads + 4 subgrid fields: Activity, Name of establishment, Date from, Position/Title, Reason for leaving)
- **Condition Flags:** 4
- **Conditional Fields:** 20 (in subgrid)
- **File Fields:** 2

### Field Type Breakdown (Main Entity)
- **File Fields:** 2

### Field Type Breakdown (Subgrid)
- **Choice Fields:** 3 (dfsa_activity, dfsa_reasonforleaving, dfsa_pleaseselect)
- **Two Options Fields:** 1 (dfsa_iswasregulated)
- **Text Fields:** 15
- **DateTime Fields:** 2 (dfsa_datefrom, dfsa_dateto)
- **Virtual Fields:** 4 (not included in PDF - display only)
- **Lookup Fields:** 1 (relationship field - not included in PDF)

---

## PDF Generation Notes

### Career History Subgrid
- This is a repeating section that must cover the last 10 years
- Any gaps of more than one month must be included
- Should be displayed as a table with one row per career entry
- **Required Fields:** Activity, Name of establishment, Date from, Position/Title, Reason for leaving
- **Date to** can be left blank if the activity is current
- Fields are conditionally shown based on Activity selection

### File Uploads
- Both CV and Job Description are required
- File type validation is enforced
- Should be displayed as file references/links in PDF

### Conditional Rendering
- Multiple fields in the Career History subgrid have conditional visibility based on:
  - Activity selection
  - Reason for leaving selection
  - Regulated status
  - Regulator selection
- All conditional fields are hidden by default and shown based on condition flags

### Field Placeholders
- All subgrid text fields have placeholder text defined in show/hide logic for better user experience

---

**Document Status:** Complete - All subgrid fields documented with show/hide logic

**Last Updated:** [Current Date]
**Version:** 1.0

