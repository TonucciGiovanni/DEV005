# General Requirements Form - Step 1.1: Standing Data

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 1.1 |
| **Step Name** | Standing Data |

---

## Show/Hide Rules Summary

This step has **extensive cascading show/hide logic** organized by section:

### Main Cascading Logic
| # | Trigger Field | Condition | Action | Target |
|---|---------------|-----------|--------|--------|
| 1 | `cr5f7_willtheapplicantbeapplyingforthefinancials` | Yes (Rep Office) | HIDE | Multiple sections |
| 2 | `cr5f7_willtheapplicantbeapplyingforthefinancials` | No | SHOW | Legal Status, sections |
| 3 | `cr5f7_pleaseselectthelegalstatusoftheapplicant` | DIFC Entity (0) | SHOW | Startup question, DIFC sections |
| 4 | `cr5f7_pleaseselectthelegalstatusoftheapplicant` | Non-DIFC (1) | SHOW | Head Office sections, Auditor |
| 5 | `dfsa_difcentitiesistheapplicantastartupentit` | Yes | SHOW | Risk-based, General Info |
| 6 | `dfsa_difcentitiesistheapplicantastartupentit` | No | SHOW | Head Office sections |
| 7 | `dfsa_pleaseselectthegeneralstructureoftheapplica` | Other (356960004) | SHOW | Details field |

### Section-Specific Rules
| Section | Trigger | Condition | Target |
|---------|---------|-----------|--------|
| Information about HOG | `cr5f7_doestheapplicantorparenthavealongtermcred` | Yes (1) | `Subgrid_ROAF_Rating` |
| Regulatory Information | `cr5f7_istheapplicantfromajurisdictionwheretherei` | Yes (1) | Regulator fields |
| Regulatory Information | `cr5f7_istheapplicantregulatedbytheabovenotedfina` | No (0) | Details field |
| External Audit | `cr5f7_nondifccompanieswillyoubeusingadfsaregi` | Yes (1) | DFSA Auditor fields |
| External Audit | `cr5f7_nondifccompanieswillyoubeusingadfsaregi` | No (0) | Manual Auditor fields |
| DIFC Premises | `cr5f7_doestheapplicanthaveorhastheapplicantalre` | Yes (1) | Premises details |
| DIFC Premises | `cr5f7_willthisofficebesharedwithanotherentit9` | Yes (0 or 1) | NOC question |
| DIFC Premises | `dfsa_sd_hasanoobjectiontosharingofficeslette` | Yes (1) | NOC upload |
| IT Systems | Multiple `cr5f7_pleasemakeaselection...` | Option _3 | "Please explain" fields |
| Cyber Security | Multiple fields | Option _2 or _3 | "Please explain" fields |
| Additional Comments | `cr5f7_doyouhaveanyadditionalcommentstomakeonany` | Yes (1) | Comments textarea |
| Sub-sector Selection | `cr5f7_whatgeneralfinancialservicessectorsisthehea` | Multi-select | Dynamic sub-sector options |

---

## Show/Hide Rules Detail

### Rule 1-2: Representative Office Master Switch
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_willtheapplicantbeapplyingforthefinancials` |
| **Display Name** | Will the applicant be applying for the Financial Service activity of Operating a Representative Office? |
| **Trigger Condition 1** | Yes (true/1) → Rep Office Mode |
| **Trigger Condition 2** | No (false/0) → Full Application Mode |

**Rep Office = Yes:**
- SHOW: Head Office Information, Information about HOG, Regulatory Information
- HIDE: Legal Status, Startup, Risk-based, General Info, External Audit, Non-DIFC Auditor

**Rep Office = No:**
- SHOW: Legal Status question
- Further cascading based on Legal Status selection

### Rule 3-4: Legal Status Cascading
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_pleaseselectthelegalstatusoftheapplicant` |
| **Display Name** | Please select the legal status of the applicant |
| **Option 0** | DIFC Entity → Show Startup question |
| **Option 1** | Non-DIFC Entity → Show Head Office sections |

### Rule 5-6: Startup Entity Cascading
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_difcentitiesistheapplicantastartupentit` |
| **Display Name** | DIFC entities. Is the applicant a 'Start Up' entity? |
| **Yes** | Show Risk-based approach, General Information |
| **No** | Show Head Office sections |

### Rule 7: General Structure "Other"
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_pleaseselectthegeneralstructureoftheapplica` |
| **Display Name** | Please select the general structure of the applicant |
| **Trigger Condition** | Value = "356960004" (Other) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_pleaseprovidethedetails2` |

### Rule 8: Long-term Credit Rating
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_doestheapplicantorparenthavealongtermcred` |
| **Display Name** | Does the applicant or Parent have a long-term credit rating? |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target** | `Subgrid_ROAF_Rating` (Credit Rating subgrid) |

### Rule 9-10: Regulatory Information
| Property | Value |
|----------|-------|
| **Trigger Field 1** | `cr5f7_istheapplicantfromajurisdictionwheretherei` |
| **Display Name 1** | Is the applicant from a jurisdiction where there is a bilateral MoU? |
| **Yes** | Show regulator selection, regulated question |
| **No** | Show manual regulator name field |
| **Trigger Field 2** | `cr5f7_istheapplicantregulatedbytheabovenotedfina` |
| **Display Name 2** | Is the applicant regulated by the above noted Financial Services Regulator? |
| **No** | Show details field |

### Rule 11-12: External Audit (Non-DIFC)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_nondifccompanieswillyoubeusingadfsaregi` |
| **Display Name** | Non-DIFC companies - will you be using a DFSA Registered Auditor? |
| **Yes (1)** | Show `dfsa_sd_auditor`, `cr5f7_pleaseprovidethenameoftheauditor` |
| **No (0)** | Show manual auditor fields (name, contact, telephone, email) |

### Rule 13-15: DIFC Premises Cascading
| Property | Value |
|----------|-------|
| **Trigger Field 1** | `cr5f7_doestheapplicanthaveorhastheapplicantalre` |
| **Display Name** | Does the applicant have premises within the DIFC? |
| **Yes (1)** | Show office details (number, building, district, telephone, shared question) |
| **Trigger Field 2** | `cr5f7_willthisofficebesharedwithanotherentit9` |
| **Yes (0 or 1)** | Show NOC question |
| **Trigger Field 3** | `dfsa_sd_hasanoobjectiontosharingofficeslette` |
| **Yes (1)** | Show NOC upload field |

### Rules 16-27: IT Systems "Please Explain" Fields
Each IT Systems question has an "Other/Not applicable" option (_3) that shows a "Please explain" field:

| Trigger Field | Target Field |
|---------------|--------------|
| `cr5f7_pleasemakeaselectionbelowtoindicatehowmuch` | `dfsa_sd_pleaseexplain` |
| `cr5f7_pleasemakeaselectionbelowtoindicatethecomp` | `dfsa_sd_pleaseexplain2` |
| `cr5f7_pleasemakeaselectionbelowtoindicatethevolu` | `dfsa_sd_pleaseexplain3` |
| `cr5f7_pleasemakeaselectionbelowtoindicatewhether` | `dfsa_sd_pleaseexplain4` |
| `cr5f7_pleasemakeselectionbelowtoindicatewhether` | `dfsa_sd_pleaseexplain5` |
| `cr5f7_pleasemakeselectionbelowtoindicatehether` | `dfsa_sd_pleaseexplain6` |
| `cr5f7_pleasemakeaselectionbelowtoindicatetheappl` | `dfsa_sd_pleaseexplain7` |
| `cr5f7_pleaseselectionbelowtoindicatetheappl` | `dfsa_sd_pleaseexplain8` |
| `cr5f7_it` | `dfsa_sd_pleaseexplain9` |

### Rules 28-30: Cyber Security "Please Explain" Fields
| Trigger Field | Condition | Target Field |
|---------------|-----------|--------------|
| `dfsa_sd_asecuritypolicyisunderdevelopment` | _3 | `dfsa_sd_pleaseexplain10` |
| `dfsa_sd_havecyberrisksthatrelatetotheapplicantb` | _2 | `dfsa_sd_pleaseexplain11` |
| `dfsa_sd_hastheapplicantimplementedacyberincident` | _2 | `dfsa_sd_pleaseexplain12` |

### Rule 31: Additional Comments
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_doyouhaveanyadditionalcommentstomakeonany` |
| **Display Name** | Do you have any additional comments to make on any of the answers provided in this section? |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target** | Next row (textarea) |

### Rules 32+: Sub-sector Dynamic Filtering
The sub-sector multi-select (`cr5f7_whichsubsectorwithinyourchosenbusinesssect`) shows/hides options based on selected general financial services sectors:

| General Sector Value | Sub-sector Items Shown |
|---------------------|------------------------|
| 612320000 (Banking) | Items 1-3 |
| 612320001 (Insurance) | Items 4-7 |
| 612320002 (Investment) | Items 8-12 |
| 612320003 (Advisory) | Items 13-16 |
| 612320004 (Securities) | Items 17-19 |
| 612320005 (Crowdfunding/Digital) | Items 20, 16, 21 |
| 612320006 (Credit Rating) | Item 22 |
| 612320007 (Virtual Currency) | Item 23 |
| 612320008 (Crowdfunding Types) | Items 24-27 |
| 612320009 (Money Services) | Items 28-29 |
| 612320010 (Ancillary) | Items 30-34 |
| 612320011, 612320012 | Item 35 |
| 612320013 | Show `dfsa_sd_pleasespecify_whatgeneralfsheadoffice` |

---

## Sections

### Legal_Status
Fields for legal status, general structure, startup status, and risk-based approach.

### General_Information
DIFC startup applicant information (name, contact, address).

### Head_Office1 (Head office - General Details)
Basic head office information for non-DIFC subsidiaries.

### Head_Office_Information
Full head office details (formation, address, contact).

### Information_about_HOG
Head office/group information, org charts, financial sectors, credit ratings.

### Regulatory_Information
Regulator details, MoU status, regulatory documents upload.

### External_Audit
Auditor selection (DFSA registered or external).

### DIFC_Premises
DIFC office details, shared office NOC.

### IT Systems
IT reliance assessment questions.

### Cyber_Security
Cyber risk management questions.

### Additional Comments
Optional additional comments.

---

## Subgrids

### Subgrid: Credit Rating (Subgrid_ROAF_Rating)
| Property | Value |
|----------|-------|
| **Target Entity** | `cr5f7_gr_informationabouthog_q26` |
| **Label** | Please complete the table below (Credit Ratings) |
| **Relationship** | `cr5f7_dfsa_General_Requirements_Fomr_GR_InformationAboutHOG_Q26` |
| **Visibility Condition** | `cr5f7_doestheapplicantorparenthavealongtermcred` = Yes |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `cr5f7_nameofcreditratingagency` | Name of Credit Rating Agency | Text |
| `dfsa_new_ratinggiven` | Rating Given | Text |
| `dfsa_cra_outlook` | Outlook | Text |

#### Subgrid Logic
- Placeholders set via JavaScript
- `html2canvas` snapshot capture on insert

---

## Key Picklist Options

### cr5f7_pleaseselectthelegalstatusoftheapplicant
| Value | Label |
|-------|-------|
| 612320000 | Entity incorporated/formed in the DIFC |
| 612320001 | Entity incorporated/formed outside the DIFC |

### dfsa_pleaseselectthegeneralstructureoftheapplica
| Value | Label |
|-------|-------|
| (Various) | Company, Partnership, Trust, etc. |
| 356960004 | Other |

### cr5f7_headoffice / cr5f7_wholegroup (Staff Numbers)
| Value | Label |
|-------|-------|
| 612320000 | Fewer than 10 |
| 612320001 | 10-25 |
| 612320002 | 26-50 |
| 612320003 | 51-100 |
| 612320004 | 101-500 |
| 612320005 | More than 500 |

### Region Activity Status (Europe, Africa, etc.)
| Value | Label |
|-------|-------|
| 612320000 | Applicant is active in region, but unregulated |
| 612320001 | Applicant is active in region and subject to regulation |
| 612320002 | A Group entity is active in region, but unregulated |
| 612320003 | A Group entity is active in region and subject to regulation |
| 612320004 | Neither applicant or Group are active in region |

### IT Systems Questions (Common Options)
| Value | Label |
|-------|-------|
| (varies)_0 | Low/Minimal |
| (varies)_1 | Medium |
| (varies)_2 | High |
| (varies)_3 | Other/Not applicable (triggers "Please explain") |

---

## Notes

- This is the **most complex step** in the General Requirements Form.
- Contains **30+ show/hide rules** with cascading dependencies.
- Master switch based on Representative Office selection.
- Dynamic sub-sector filtering based on multi-select choices.
- Cross-step data dependency on Legal Status and Startup values.
- Contains conditional mandatory field logic.

