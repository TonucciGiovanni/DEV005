# General Requirements Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Form Name** | General Requirements Form |
| **Main Entity** | `dfsa_general_requirements_fomr` |
| **Total Main Steps** | 8 (in Main_GR_Steps) |
| **Additional Steps** | Multiple in 2.x_Focused_Questions and 3.x_Common_Questions |
| **Total Fields (Main Entity)** | 482 |

---

## Main Steps Summary (Main_GR_Steps)

| Step | Name | Fields | Subgrids | Show/Hide Rules | Status |
|------|------|--------|----------|-----------------|--------|
| 0.1 | Application Guidelines | 8 | 0 | 0 | ✅ Complete |
| 0.2 | DIFC Disclosure | 1 | 0 | 0 | ✅ Complete |
| 0.3 | Application Requestor | 6 | 0 | 0 | ✅ Complete |
| 1.1 | Standing Data | 100+ | 1 | 30+ | ✅ Complete |
| 1.2 | Ownership Information | 15+ | 2 | 7 | ✅ Complete |
| 1.3 | Permissions | 50+ | 0 | 12 | ✅ Complete |
| 2.0 | Specific Info Guidelines | 16 | 0 | 0 | ✅ Complete |
| 3.0 | Common Info Guidelines | 3 | 0 | 0 | ✅ Complete |
| 4.1 | Final Stages | 122 | 0 | 10 | ✅ Complete (Excel) |

---

## Subgrid Entities

### 1. Credit Rating (Step 1.1)
| Property | Value |
|----------|-------|
| **Entity Name** | `cr5f7_gr_informationabouthog_q26` |
| **Display Name** | GR Information About HOG Q26 |
| **Subgrid ID** | `Subgrid_ROAF_Rating` |
| **Record Count** | 42 rows (Excel) |

### 2. Shareholders (Step 1.2)
| Property | Value |
|----------|-------|
| **Entity Name** | `dfsa_gr_ownershipinfoshareholde` |
| **Display Name** | GR Ownership Info Shareholders |
| **Subgrid ID** | `gr_shareholder` |
| **Record Count** | 47 rows (Excel) |

### 3. Beneficial Owners (Step 1.2)
| Property | Value |
|----------|-------|
| **Entity Name** | `cr5f7_gr_beneficial_owners` |
| **Display Name** | GR Beneficial Owners |
| **Subgrid ID** | `Beneficial_Owners_Subgrid` |
| **Record Count** | 45 rows (Excel) |

---

## Related Entity (Step 4.1)

### Final Stages Entity
| Property | Value |
|----------|-------|
| **Entity Name** | `cr5f7_final_stages` |
| **Display Name** | Final Stages |
| **Relationship** | Linked to main form via `dfsa_gr_4finalstages` lookup |
| **Total Fields** | 122 |
| **Purpose** | Fit and Proper disclosures + Declaration + Signature |

---

## Form Structure (4 Stages)

```
Stage 0: Introduction (Steps 0.1 - 0.3)
├── 0.1 Application Guidelines
├── 0.2 DIFC Disclosure
└── 0.3 Application Requestor

Stage 1: General Information (Steps 1.1 - 1.3)
├── 1.1 Standing Data (COMPLEX - 30+ rules)
├── 1.2 Ownership Information (2 subgrids)
└── 1.3 Permissions (sector-based visibility)

Stage 2: Specific Information (2.0 + 2.x_Focused_Questions)
├── 2.0 Guidelines (gateway)
└── 2.x Steps (conditional based on permissions)

Stage 3: Common Information (3.0 + 3.x_Common_Questions)
├── 3.0 Guidelines (gateway)
└── 3.x Steps (conditional)

Stage 4: Final (4.1)
└── 4.1 Final Stages (Separate Entity: cr5f7_final_stages)
    ├── Fit and Proper Disclosures (8 questions)
    ├── Declaration Confirmations (5 fields)
    └── Signature Section
```

---

## Key Conditional Logic Patterns

### Master Switches
1. **Representative Office** (`cr5f7_willtheapplicantbeapplyingforthefinancials`)
   - Controls visibility of almost all sections
   - Yes = Rep Office flow (simplified)
   - No = Full Application flow

2. **Legal Status** (`cr5f7_pleaseselectthelegalstatusoftheapplicant`)
   - DIFC Entity (612320000) vs Non-DIFC (612320001)
   - Affects startup, head office, and auditor sections

3. **Startup Entity** (`dfsa_difcentitiesistheapplicantastartupentit`)
   - Yes = Show startup-specific sections
   - No = Show head office documentation

### Sector-Based Visibility (Step 1.3)
| Sector Value | Sections Shown |
|--------------|----------------|
| 356960000 | Banking_and_investment_business |
| 356960001 | Insurance_business_General |
| 356960002 | Insurance_business_Life |
| 356960003 | EMPS |
| 356960004 | Money_Services_Business |

### Step Visibility Sync
Steps 2.x and 3.x are conditionally shown based on `dfsa_datasyncgrXXvisibility` fields set in Steps 2.0 and 3.0.

---

## Key Picklist Options

### cr5f7_iconfirmthatihavecarefullyreadandunderstoo (Confirmation)
| Value | Label |
|-------|-------|
| 612320000 | I do not confirm |
| 612320001 | I confirm |

### cr5f7_pleaseselectthelegalstatusoftheapplicant (Legal Status)
| Value | Label |
|-------|-------|
| 612320000 | Entity incorporated/formed in the DIFC |
| 612320001 | Entity incorporated/formed outside the DIFC |

### dfsa_3_financialservicesbusinesssectors (Business Sector)
| Value | Label |
|-------|-------|
| 356960000 | Banking / Investment Business |
| 356960001 | Insurance Business (General) |
| 356960002 | Insurance Business (Life) |
| 356960003 | Employee Money Purchase Scheme |
| 356960004 | Money Services Business |

### cr5f7_headoffice / cr5f7_wholegroup (Staff Numbers)
| Value | Label |
|-------|-------|
| 612320000 | Fewer than 10 |
| 612320001 | 10-25 |
| 612320002 | 26-50 |
| 612320003 | 51-100 |
| 612320004 | 101-500 |
| 612320005 | More than 500 |

### Region Activity (Multiple Fields)
| Value | Label |
|-------|-------|
| 612320000 | Applicant is active in region, but unregulated |
| 612320001 | Applicant is active in region and subject to regulation |
| 612320002 | A Group entity is active in region, but unregulated |
| 612320003 | A Group entity is active in region and subject to regulation |
| 612320004 | Neither applicant or Group are active in region |

### cr5f7_doyouconsidertheproposedrestrictiontobesta (Restriction Type)
| Value | Label |
|-------|-------|
| 612320000 | Standard |
| 612320001 | Non-standard |

### cr5f7_pleaseselectthebasisofyourauthoritytosign (Authority Basis - Step 4.1)
| Value | Label |
|-------|-------|
| 612320000 | Proposed Senior Executive Officer/Principal Representative |
| 612320001 | Proposed Director/Partner |
| 612320002 | Director/Partner of head office/or Controller |
| 612320003 | Senior Manager of head office entity |
| 612320004 | Other |

---

## Financial Services Types (Investments)

### Common Investment Products
| Value | Label |
|-------|-------|
| 356960000 | Certificate |
| 356960001 | Debenture |
| 356960002 | Future |
| 356960003 | Option |
| 356960004 | Share |
| 356960005 | Rights under a Long Term Insurance Contract |
| 356960006 | Structured Product |
| 356960007 | Unit |
| 356960008 | Warrant |
| 356960009 | Deposit |

### Insurance Classes (General)
| Value | Label |
|-------|-------|
| 612320000 | Class 1, Accident |
| 612320001 | Class 2, Sickness |
| 612320002 | Class 3, Land vehicles |
| 612320003 | Class 4, Marine, aviation and transport |
| 612320004 | Class 5, Fire and other property damage |
| 612320005 | Class 6, Liability |
| 612320006 | Class 7a, Credit |
| 612320007 | Class 7b, Suretyship |

### Insurance Classes (Life)
| Value | Label |
|-------|-------|
| 612320000 | Class I, Life and annuity |
| 612320001 | Class II, Marriage and birth |
| 612320002 | Class III, Linked long term |
| 612320003 | Class IV, Permanent health |
| 612320004 | Class V, Tontines |
| 612320005 | Class VI, Capital redemption |
| 612320006 | Class VII, Pension fund management |

---

## Additional Step Folders (Not in Main_GR_Steps)

### 2.x_Focused_Questions
Contains sector-specific detailed questions that appear based on Step 1.3 selections.
*(Requires separate canonical structure generation)*

### 3.x_Common_Questions
Contains common questions applicable to all applicants.
*(Requires separate canonical structure generation)*

---

## Cross-Step Dependencies

| Source Step | Target Step | Field | Logic |
|-------------|-------------|-------|-------|
| 1.1 | 1.2 | `cr5f7_willtheapplicantbeapplyingforthefinancials` | Rep Office hides most 1.2 sections |
| 1.1 | 1.2 | `cr5f7_pleaseselectthelegalstatusoftheapplicant` | Legal status controls startup/HO sections |
| 1.1 | 1.2 | `dfsa_difcentitiesistheapplicantastartupentit` | Startup controls initial capital section |
| 1.1 | 1.3 | `cr5f7_willtheapplicantbeapplyingforthefinancials` | Rep Office hides all 1.3 sections |
| 1.3 | 2.x | Sector selection | Controls which 2.x steps are shown |

---

## Notes

1. **Most Complex Form** - This is by far the most complex form in the system.
2. **482 Fields** in the main entity alone.
3. **3 Subgrid Entities** with 130+ combined fields.
4. **Multi-stage structure** with conditional step visibility.
5. **Step 4.1 uses separate entity** - `cr5f7_final_stages` (122 fields) linked via lookup.
6. **2.x and 3.x Steps** - Additional step folders exist but are not part of Main_GR_Steps.

