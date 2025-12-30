# Representative Office Authorisation Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Form Name** | Representative Office Authorisation Form |
| **Main Entity** | `dfsa_representativeofficeauthorisationformsd` |
| **Total Steps** | 9 |
| **Subgrid Entities** | 9 |
| **Subgrids with Show/Hide Logic** | 2 |

---

## Steps Summary

| Step | Name | Fields | Subgrids | Show/Hide Rules |
|------|------|--------|----------|-----------------|
| 0.1 | [Application Guidelines](Step_0.1_Application_Guidelines.md) | 4 | 0 | 0 |
| 0.2 | [DIFC Disclosure](Step_0.2_DIFC_Disclosure.md) | 3 | 0 | 0 |
| 0.3 | [Application Requestor](Step_0.3_Application_Requestor.md) | 7 | 0 | 0 |
| 1.1 | [Applicant Information](Step_1.1_Applicant_Information.md) | Many | 0 | 10 |
| 1.2 | [Ownership Information](Step_1.2_Ownership_Information.md) | 10+ | 2 | 4 |
| 2.1 | [Representative Office](Step_2.1_Representative_Office.md) | Many | 7 | 10+ |
| 3.1 | [Fit and Proper](Step_3.1_Fit_and_Proper.md) | 22 | 0 | 11 |
| 3.2 | [Declaration](Step_3.2_Declaration.md) | 8 | 0 | 2 |
| 3.3 | [Fees](Step_3.3_Fees.md) | 1 | 0 | 0 |

---

## Entities

### Main Entity: dfsa_representativeofficeauthorisationformsd
| Property | Value |
|----------|-------|
| **Display Name** | Representative Office Authorisation Form |
| **Total Fields** | 200+ (from Excel) |
| **Fields with Picklists** | 60+ (many country lists) |

### Subgrid Entities

#### Step 1.2 Subgrids

##### dfsa_are_ownershipinformationshareholders (Shareholders)
| Property | Value |
|----------|-------|
| **Display Name** | ARE_Ownership Information Shareholders |
| **Purpose** | Capture shareholder details |
| **Key Fields** | Type, Name, Percentage, UAE flags |
| **Show/Hide Rules** | 0 |

##### dfsa_are_ownershipinformationbe (Beneficial Owners)
| Property | Value |
|----------|-------|
| **Display Name** | ARE_Ownership Information Beneficial Owners |
| **Purpose** | Capture beneficial owner details |
| **Key Fields** | Name, DOB, Nationality, Passport, Percentage |
| **Show/Hide Rules** | 0 |

#### Step 2.1 Subgrids

##### dfsa_roaf_humanressource (Human Resources)
| Property | Value |
|----------|-------|
| **Display Name** | ROAF_HumanRessource |
| **Purpose** | Capture proposed staffing plan |
| **Key Fields** | Name, Job title, General function, Recruitment timing |
| **Show/Hide Rules** | 0 |

##### Applicant Function (ROAF_applicant_will_function)
| Property | Value |
|----------|-------|
| **Display Name** | ROAF Applicant Function |
| **Purpose** | Capture how the applicant will function |
| **Key Fields** | Type of function, Who provides service, Name of |
| **Show/Hide Rules** | 0 |

##### Marketing Significant Clients (ROAF_Mkting_significant_clients)
| Property | Value |
|----------|-------|
| **Display Name** | ROAF Marketing Significant Clients |
| **Purpose** | Capture significant client details |
| **Key Fields** | Location, Currently served by, Brief rationale |
| **Show/Hide Rules** | 0 |

##### Marketing Significant Locations (ROAF_Mkting_significant_locations)
| Property | Value |
|----------|-------|
| **Display Name** | ROAF Marketing Significant Locations |
| **Purpose** | Capture significant location details |
| **Key Fields** | Location, Brief overview of targeted sources |
| **Show/Hide Rules** | 0 |

##### Marketing Fund (Subgrid_ROAF_Mkting_Fund_marketing)
| Property | Value |
|----------|-------|
| **CRM Control Name** | `Subgrid_ROAF_Mkting_Fund_marketing` |
| **Display Name** | ROAF Marketing Fund |
| **Purpose** | Capture fund marketing details |
| **Key Fields** | Fund name, When launched, Designation, Fund size, Investors |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = Yes |
| **Show/Hide Rules** | 0 |

##### Marketing Designated Funds (Subgrid_Designated_Fund)
| Property | Value |
|----------|-------|
| **CRM Control Name** | `Subgrid_Designated_Fund` |
| **Display Name** | ROAF Marketing Designated Funds |
| **Purpose** | Capture designated fund details |
| **Key Fields** | Recognised jurisdiction, Is property fund, Offer method |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = Yes |
| **Show/Hide Rules** | **1** |

**Show/Hide Rule:**
| Trigger | Condition | Target Fields |
|---------|-----------|---------------|
| `dfsa_roaf_df_isthefundapropertyfund` | Yes (1) | `dfsa_roaf_df_pleaseselecttocertifythatfundis`, `dfsa_roaf_df_pleaseselecttheappropriateoffer` |

##### Marketing Non-Designated Funds (Subgrid_Non_Designated_Fund)
| Property | Value |
|----------|-------|
| **CRM Control Name** | `Subgrid_Non_Designated_Fund` |
| **Display Name** | ROAF Marketing Non-Designated Funds |
| **Purpose** | Capture non-designated fund details |
| **Key Fields** | Jurisdiction, Compliance method, Is property fund |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = Yes |
| **Show/Hide Rules** | **1** |

**Show/Hide Rule:**
| Trigger | Condition | Target Fields |
|---------|-----------|---------------|
| `dfsa_roaf_ndf_isthefundapropertyfund` | Yes (1) | `dfsa_roaf_ndf_pleaseticktocertifythatfundis`, `dfsa_roaf_m_ndf_pleaseselecttocertifythatfund` |

---

## Key Picklist Values Reference

### dfsa_roaf_iconfirmcarefullyunderstood
| Value | Label |
|-------|-------|
| 356960000 | I do not confirm |
| 356960001 | I confirm |

### dfsa_roaf_statusform
| Value | Label |
|-------|-------|
| 0 | Draft |
| 1 | Submitted |

### dfsa_pleaseselectthebasis (Authority Basis)
| Value | Label |
|-------|-------|
| 356960000 | Proposed Principal Representative |
| 356960001 | Director of Head Office/or controlling entity |
| 356960002 | Senior Manager of Head Office entity |
| 356960003 | Other |

### dfsa_generallegalstatus
| Value | Label |
|-------|-------|
| 356960000 | Company |
| 356960001 | Partnership |
| 356960002 | Trust |

### dfsa_headoffice (Employee Count)
| Value | Label |
|-------|-------|
| 356960001 | 10-25 |
| 356960002 | 26-50 |
| 356960003 | 51-100 |
| 356960004 | 101-500 |
| 356960005 | More than 500 |

### dfsa_roaf_howfrequentlywillthisindividual
| Value | Label |
|-------|-------|
| 356960000 | Daily |
| 356960001 | Weekly |
| 356960002 | Monthly |
| 356960003 | Quarterly |
| 356960004 | Other |

### dfsa_roaf_towhomwilltheapplicantprovide
| Value | Label |
|-------|-------|
| 356960000 | Existing Group clients only |
| 356960001 | New introductions for the Group only |
| 356960002 | A mix of existing clients and new introductions |

### dfsa_typeofshareholder
| Value | Label |
|-------|-------|
| 356960000 | Corporate entity |
| 356960001 | Publicly listed corporate entity |
| 356960002 | Natural person |

### dfsa_roaf_hr_generalfunction
| Value | Label |
|-------|-------|
| 356960000 | Principal Representative |
| 356960001 | Other management |
| 356960002 | Marketing |
| 356960003 | Administration |
| 612320001 | Money Laundering Reporting Officer |

### Region Activity Picklists (Common Pattern)
| Value | Label |
|-------|-------|
| 356960000 | Applicant is active in region, but unregulated |
| 356960001 | Applicant is active in region and subject to regulation |
| 356960002 | A Group entity is active in region, but unregulated |
| 356960003 | A Group entity is active in region and subject to regulation |
| 356960004 | Neither applicant or Group are active in region |

### Fit and Proper Questions (Common Pattern)
| Value | Label |
|-------|-------|
| 356960000 | No |
| 356960001 | Yes |

---

## Show/Hide Logic Summary

### Condition Flags by Step

**Step 1.1 - Applicant Information (10 rules)**
- Board directors approved
- Rep office established
- Applicant from recognized jurisdiction
- Financial statement overview (composite)
- DIFC premises
- Office shared with entity
- No objection letter
- Professional adviser
- DFSA rule modification

**Step 1.2 - Ownership Information (4 rules)**
- Controller of applicant
- Close links
- Close links remain operational
- Additional comments

**Step 2.1 - Representative Office (10+ rules)**
- Principal representative other responsibility
- Unregulated activities
- Contact frequency other
- Marketing target (clients/locations)
- Investment fund marketing
- RSI marketing
- Checkbox-based rules (wealth, advisory, brokerage, other)

**Step 3.1 - Fit and Proper (11 rules)**
- All follow pattern: If "Yes" → Show explanation field

**Step 3.2 - Declaration (2 rules)**
- Authority basis "Other"
- Upload signature preference

---

## Notes for CRM Script Generation

1. **Complex Cascading Logic**: Step 1.1 and 2.1 have cascading show/hide rules.
2. **Checkbox-Based Rules**: Step 2.1 uses checkbox fields (not picklists) for sector selection.
3. **Composite Rules**: Financial statement overview shows if ANY of 6 fields is "No".
4. **Picklist Text Matching**: Declaration step checks option text "Other", not value.
5. **Boolean Values**: "0" = No/False, "1" = Yes/True for Two Options fields.
6. **Picklist Yes/No**: Some fields use 356960001 for "Yes" (not 1).

## Notes for PDF Export

1. Country picklists are extensive (280+ options) - may need truncation.
2. Multiple subgrids in Step 1.2 with percentage calculations.
3. Long declaration texts require proper wrapping.
4. Signature field has upload alternative option.

