# Authorised Individual Principal Rep Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Form Name** | Authorised Individual Principal Rep Form |
| **Main Entity** | `dfsa_authorisedindividualprinci` |
| **Total Steps** | 9 |
| **Subgrid Entities** | 7 |

---

## Steps Summary

| Step | Name | Fields | Subgrids | Show/Hide Rules |
|------|------|--------|----------|-----------------|
| 0.1 | [Application Guidelines](Step_0.1_Application_Guidelines.md) | 1 | 0 | 0 |
| 0.2 | [DIFC Disclosure](Step_0.2_DIFC_Disclosure.md) | 1 | 0 | 0 |
| 0.3 | [Application Requestor](Step_0.3_Application_Requestor.md) | 6 | 0 | 0 |
| 1.1 | [Applicant Information](Step_1.1_Applicant_Information.md) | Many | 2 | 5 |
| 2.1 | [Career History](Step_2.1_Career_History.md) | 3 | 1 | 0 |
| 2.2 | [Applicant Qualifications](Step_2.2_Applicant_Qualifications.md) | 5 | 4 | 0 |
| 2.3 | [Other Holdings](Step_2.3_Other_Holdings.md) | 0 | 1 | 0 |
| 2.4 | [Fit and Proper](Step_2.4_Fit_and_Proper.md) | 38 | 0 | 19 |
| 3.1 | [Declaration](Step_3.1_Declaration.md) | 12 | 0 | 4 |

---

## Entities

### Main Entity: dfsa_authorisedindividualprinci
| Property | Value |
|----------|-------|
| **Display Name** | Authorised Individual Principal Rep Form |
| **Total Fields** | 150+ (from Excel) |
| **Fields with Picklists** | 25+ |

### Subgrid Entities

#### dfsa_aiprf_informationaboutthecandidat (Information about the Candidate - Step 1.1)
| Property | Value |
|----------|-------|
| **Display Name** | AIPRF_Information about the candidate |
| **Purpose** | Personal details from passport |
| **Key Fields** | Name, Title, DOB, Place of birth, Citizenships |

#### dfsa_aiprf_careerhistory (Career History - Step 2.1)
| Property | Value |
|----------|-------|
| **Display Name** | AIPRF_Career history |
| **Purpose** | 10-year career history |
| **Key Fields** | Date from/to, Activity, Employer details, Contact info |

#### dfsa_he_highereducation (Higher Education - Step 2.2)
| Property | Value |
|----------|-------|
| **Display Name** | Higher Education |
| **Purpose** | University qualifications |
| **Key Fields** | University, Title, Classification, Date |

#### dfsa_pq_professionalqualifications (Professional Qualifications - Step 2.2)
| Property | Value |
|----------|-------|
| **Display Name** | Professional Qualifications |
| **Purpose** | Professional certifications |
| **Key Fields** | Institute, Qualification, Date |

#### dfsa_orq_otherrelevantqualifications (Other Relevant Qualifications - Step 2.2)
| Property | Value |
|----------|-------|
| **Display Name** | Other Relevant Qualifications |
| **Purpose** | Additional qualifications |
| **Key Fields** | Institute, Qualification, Date |

#### dfsa_cpm_currentprofessionalmemberships (Current Professional Memberships - Step 2.2)
| Property | Value |
|----------|-------|
| **Display Name** | Current Professional Memberships |
| **Purpose** | Professional body memberships |
| **Key Fields** | Organisation, Explanation, Date |

#### dfsa_aiprf_otherholding (Other Holdings - Step 2.3)
| Property | Value |
|----------|-------|
| **Display Name** | AIPRF_Other holding |
| **Purpose** | Other directorships/partnerships |
| **Key Fields** | Entity name, Nature, Position, Ownership %, Regulated, Conflict |

---

## Key Picklist Values Reference

### dfsa_aiprf_in_iconfirmthatihavecarefullyread
| Value | Label |
|-------|-------|
| 356960000 | I do not confirm |
| 356960001 | I confirm |

### dfsa_statusform
| Value | Label |
|-------|-------|
| 0 | Draft |
| 1 | Submitted |

### dfsa_aiprf_iac_pleaseselectthelicensedfunction
| Value | Label |
|-------|-------|
| 356960000 | License Director |
| 356960001 | Licensed Partner |
| 356960002 | Senior Manager |
| 356960003 | Responsible Officer |

### dfsa_aiprf_iac_willthecandidatebeanexecutive
| Value | Label |
|-------|-------|
| 356960000 | Executive |
| 356960001 | Non Executive |

### dfsa__aiprf_fpq_pleaseselectthebasisof
| Value | Label |
|-------|-------|
| 356960000 | Proposed Director/Partner |
| 356960001 | Proposed senior manager |
| 356960002 | Director of head office/or controlling entity |
| 356960003 | Senior manager of head office entity |
| 356960004 | Other |

### dfsa_aiprf_epqe_yearsexperiencedoesthecandidat
| Value | Label |
|-------|-------|
| 356960000 | Less than 1 year |
| 356960001 | 1 to 2 years |
| 356960002 | 2 to 3 years |
| 356960003 | 3 to 5 years |
| 356960004 | More than 5 years |

### dfsa_aiprf_ou_nameofexternaloutsourcedservice
| Value | Label |
|-------|-------|
| 356960000 | Option 1 |
| 612320001 | Option 2 |
| 612320002 | Option 3 |
| 612320003 | Option 4 |
| 612320004 | Other |

---

## Show/Hide Logic Summary

### Condition Flags by Step

**Step 1.1 - Applicant Information (5 rules)**
- Previously held AI status → Show candidate selection
- Used other names → Show name change details
- Residence < 3 years → Show previous address
- Licensed function selection → Show function-specific fields (cascading)
- Holds AI status elsewhere → Show regulator details

**Step 2.4 - Fit and Proper (19 rules)**
- Two-tier cascading pattern
- Primary question → Secondary questions
- Secondary questions → Explanation field + Upload section

**Step 3.1 - Declaration (4 rules)**
- Authority basis "Other" → Show explanation
- Upload preferred (Firm) → Show upload section
- Upload preferred (Candidate) → Show upload section

---

## Notes for CRM Script Generation

1. **Two-Tier Cascading Logic**: Step 2.4 has a unique pattern where a primary question triggers visibility of secondary questions.
2. **Licensed Function Cascading**: Step 1.1 has complex logic based on the selected licensed function.
3. **Dual Signature Pattern**: Declaration step has separate signature sections for firm and candidate.
4. **Shared Upload Section**: In Step 2.4, the upload section is controlled by multiple questions (potential OR logic needed).
5. **Boolean Values**: "0" = No/False, "1" = Yes/True for Two Options fields.

## Notes for PDF Export

1. Career history spans 10 years - may be lengthy.
2. Multiple qualification subgrids (4 types).
3. Fit and Proper has 19 disclosure questions - conditional content.
4. Dual signature sections at the end.
5. Certificate uploads available for qualifications.

