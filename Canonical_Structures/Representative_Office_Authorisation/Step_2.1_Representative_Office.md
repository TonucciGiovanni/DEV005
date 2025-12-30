# Representative Office Authorisation Form - Step 2.1: Representative Office

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 2.1 |
| **Step Name** | Representative Office |

---

## Show/Hide Rules Summary

This step has **10 show/hide rules**:

| # | Trigger Field | Condition | Action | Target Fields/Sections |
|---|---------------|-----------|--------|------------------------|
| 1 | `dfsa_roaf_isitintendedthattheprincipal` | Yes (1) | SHOW | `dfsa_roaf_pleaseprovidedetailshr` |
| 2 | `dfsa_roaf_willtheapplicantundertakeanyun` | Yes (1) | SHOW | Unregulated activities details |
| 3 | `dfsa_roaf_howfrequentlywillthisindividual` | Other (356960004) | SHOW | `dfsa_roaf_otherfrequentlyindividualcontact` |
| 4 | `dfsa_roaf_towhomwilltheapplicantprovide` | Existing (356960000) | SHOW | `ROAF_Mkting_significant_clients` section |
| 4b | `dfsa_roaf_towhomwilltheapplicantprovide` | New (356960001) | SHOW | `ROAF_Mkting_significant_locations` section |
| 4c | `dfsa_roaf_towhomwilltheapplicantprovide` | Mix (356960002) | SHOW | Both sections + `dfsa_roaf_estimatedpercentageexisting` + `dfsa_roaf_estimatedpercentagenewintroductions` |
| 5 | `dfsa_roaf_willtheapplicantmarketinvestment` | Yes (1) | SHOW | Fund marketing sections |
| 6 | `dfsa_roaf_willtheapplicantmarketrestricted` | Yes (1) | SHOW | RSI sections |
| 7 | Checkbox: Wealth management OR Advisory | Checked | SHOW | Investment marketing question |
| 8 | Checkbox: Brokerage OR Advisory | Checked | SHOW | RSI marketing question |
| 9 | Checkbox: Advisory and arranging | Checked | SHOW | Self-certification labels |
| 10 | Checkbox: Other | Checked | SHOW | Other focus field |

---

## Show/Hide Rules Detail

### Rule 1: Principal Representative Other Responsibility
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_isitintendedthattheprincipal` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovidedetailshr` |

### Rule 2: Unregulated Activities
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_willtheapplicantundertakeanyun` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_pleaseprovideabriefoverviewof`, `dfsa_roaf_whatpercentageofactivitieswillbeun` |

### Rule 3: Contact Frequency Other
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_howfrequentlywillthisindividual` |
| **Trigger Condition** | Value = 356960004 (Other) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_otherfrequentlyindividualcontact` |

### Rule 4: Marketing Target
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_towhomwilltheapplicantprovide` |
| **Default State** | No default selection, visible OnLoad |
| **Conditional Fields** | `dfsa_roaf_estimatedpercentageexisting`, `dfsa_roaf_estimatedpercentagenewintroductions` |
| **Conditional Sections** | `ROAF_Mkting_significant_clients`, `ROAF_Mkting_significant_locations` |

**OnLoad State:**
- `dfsa_roaf_estimatedpercentageexisting` - HIDDEN
- `dfsa_roaf_estimatedpercentagenewintroductions` - HIDDEN
- Section `ROAF_Mkting_significant_clients` - HIDDEN
- Section `ROAF_Mkting_significant_locations` - HIDDEN

**Selection: "Existing Group clients only" (356960000):**
| Action | Target |
|--------|--------|
| SHOW | Section `ROAF_Mkting_significant_clients` |
| HIDE | Section `ROAF_Mkting_significant_locations` |
| HIDE | `dfsa_roaf_estimatedpercentageexisting` |
| HIDE | `dfsa_roaf_estimatedpercentagenewintroductions` |

**Selection: "New introductions for the Group only" (356960001):**
| Action | Target |
|--------|--------|
| HIDE | Section `ROAF_Mkting_significant_clients` |
| SHOW | Section `ROAF_Mkting_significant_locations` |
| HIDE | `dfsa_roaf_estimatedpercentageexisting` |
| HIDE | `dfsa_roaf_estimatedpercentagenewintroductions` |

**Selection: "A mix of existing clients and new introductions" (356960002):**
| Action | Target |
|--------|--------|
| SHOW | Section `ROAF_Mkting_significant_clients` |
| SHOW | Section `ROAF_Mkting_significant_locations` |
| SHOW | `dfsa_roaf_estimatedpercentageexisting` |
| SHOW | `dfsa_roaf_estimatedpercentagenewintroductions` |

### Rule 5: Investment Fund Marketing
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_willtheapplicantmarketinvestment` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Sections** | Fund marketing table, Designation type, Designated Fund, Non-Designated Fund |

### Rule 6: Restricted Speculative Investments
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_willtheapplicantmarketrestricted` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Sections** | COB Rule upload, Self-certification points |

### Rule 7: Show Investment Marketing Question (Checkbox)
| Property | Value |
|----------|-------|
| **Trigger Fields** | `dfsa_roaf_wealthmanagement` OR `dfsa_roaf_advisoryandarranging` |
| **Trigger Condition** | Either is checked |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_willtheapplicantmarketinvestment` |

### Rule 8: Show RSI Marketing Question (Checkbox)
| Property | Value |
|----------|-------|
| **Trigger Fields** | `dfsa_roaf_brokerage` OR `dfsa_roaf_advisoryandarranging` |
| **Trigger Condition** | Either is checked |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_willtheapplicantmarketrestricted` |

### Rule 9: Show Self-Certification Labels (Checkbox)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_advisoryandarranging` |
| **Trigger Condition** | Checked |
| **Action** | SHOW |
| **Target Fields** | RSI self-certification labels |

### Rule 10: Other Focus (Checkbox)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_other` |
| **Trigger Condition** | Checked |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_otherfocusupon` |

---

## Key Picklist Options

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

### dfsa_roaf_whatpercentageofactivitieswillbeun
| Value | Label |
|-------|-------|
| 356960000 | Less than 10% |
| 356960001 | 10% to 25% |
| 356960002 | 25% to 50% |
| 356960003 | Greater than 50% |

### dfsa_roaf_whatgeneralsectorswillmarketing
| Value | Label |
|-------|-------|
| 356960000 | Banking |
| 356960001 | Insurance |
| 356960002 | Wealth management |
| 356960003 | Advisory and arranging |
| 356960004 | Brokerage |
| 356960005 | Financial Technology (FinTech) |
| 356960006 | Credit Rating Agency |
| 356960007 | Representative Office |
| 356960008 | Crowdfunding |
| 356960009 | Money Services |
| 356960010 | Regulatory Technology (RegTech) |
| 356960011 | Technology Provider |
| 356960012 | Exchange |

---

## Subgrids

This step has **7 subgrids**:

| # | Subgrid Name | Entity | Show/Hide Rules |
|---|--------------|--------|-----------------|
| 1 | Human Resources | `dfsa_roaf_humanressource` | 0 |
| 2 | Applicant Function | (TBD) | 0 |
| 3 | Marketing Significant Clients | (TBD) | 0 |
| 4 | Marketing Significant Locations | (TBD) | 0 |
| 5 | Marketing Fund | (TBD) | 0 |
| 6 | Marketing Designated Funds | (TBD) | 1 |
| 7 | Marketing Non-Designated Funds | (TBD) | 1 |

---

### Subgrid 1: Human Resources (ROAF_DIFC_proposed_operations_hr)
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_roaf_humanressource` |
| **Label** | Proposed staffing for first 12 months |
| **Show/Hide Rules** | None |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_roaf_hr_name` | Name | Text |
| `dfsa_roaf_hr_jobtitle` | Job title | Text |
| `dfsa_roaf_hr_generalfunction` | General function | Choice |
| `dfsa_roaf_hr_approximatetimeofrecruitment` | Approximate time of recruitment | Choice |
| `dfsa_roaf_dfsareferencepreviouslyanauthorised` | DFSA Individual Reference (if available) | Text |
| `dfsa_roaf_dpo_nameifknown` | Name (if known) | Text |

#### General Function Picklist
| Value | Label |
|-------|-------|
| 356960000 | Principal Representative |
| 356960001 | Other management |
| 356960002 | Marketing |
| 356960003 | Administration |
| 612320001 | Money Laundering Reporting Officer |

#### Approximate Time of Recruitment Picklist
| Value | Label |
|-------|-------|
| 356960000 | At licensing |
| 356960001 | Month 1 |
| 356960002 | Month 2 |
| ... | ... |
| 356960012 | Month 12 |

---

### Subgrid 2: Applicant Function (ROAF_applicant_will_function)
| Property | Value |
|----------|-------|
| **Target Entity** | (TBD - requires verification) |
| **Label** | How the applicant will function |
| **Show/Hide Rules** | None |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_roaf_typeofapplicantfonction` | Type of Applicant Function | Choice |
| `dfsa_roaf_whoprovidesservice` | Who provides service | Choice |
| `dfsa_roaf_af_nameof` | Name of | Choice |

---

### Section 3: Marketing Significant Clients (ROAF_Mkting_significant_clients)
| Property | Value |
|----------|-------|
| **Type** | Individual fields (NOT a subgrid) |
| **Label** | Please complete the table below for the five most significant existing Group clients |
| **Rows** | 5 |
| **Columns** | 3 (Location, Currently Served By, Brief Rationale) |
| **Show/Hide Rules** | Controlled by main form logic |
| **Visibility** | Shown when `dfsa_roaf_towhomwilltheapplicantprovide` = 356960000 (Existing) or 356960002 (Mix) |

#### Section Fields (15 total)
| Row | Location | Currently Served By | Brief Rationale |
|-----|----------|---------------------|-----------------|
| 1 | `dfsa_locationclient1` | `dfsa_currentlyservedby1` | `dfsa_briefrationaleforwhytheapplicant1` |
| 2 | `dfsa_locationclient2` | `dfsa_currentlyservedby2` | `dfsa_briefrationaleforwhytheapplicant2` |
| 3 | `dfsa_locationclient3` | `dfsa_currentlyservedby3` | `dfsa_briefrationaleforwhytheapplicant3` |
| 4 | `dfsa_locationclient4` | `dfsa_currentlyservedby4` | `dfsa_briefrationaleforwhytheapplicant4` |
| 5 | `dfsa_locationclient5` | `dfsa_currentlyservedby5` | `dfsa_briefrationaleforwhytheapplicant5` |

---

### Section 4: Marketing Significant Locations (ROAF_Mkting_significant_locations)
| Property | Value |
|----------|-------|
| **Type** | Individual fields (NOT a subgrid) |
| **Label** | Please complete the table below for the most significant locations where the applicant will be marketing |
| **Rows** | 5 |
| **Columns** | 2 (Location, Brief Overview) |
| **Show/Hide Rules** | Controlled by main form logic |
| **Visibility** | Shown when `dfsa_roaf_towhomwilltheapplicantprovide` = 356960001 (New) or 356960002 (Mix) |

#### Section Fields (10 total)
| Row | Location | Brief Overview |
|-----|----------|----------------|
| 1 | `dfsa_location1` | `dfsa_briefoverviewoftargetedsources1` |
| 2 | `dfsa_location2` | `dfsa_briefoverviewoftargetedsources2` |
| 3 | `dfsa_location3` | `dfsa_briefoverviewoftargetedsources3` |
| 4 | `dfsa_location4` | `dfsa_briefoverviewoftargetedsources4` |
| 5 | `dfsa_location5` | `dfsa_briefoverviewoftargetedsources5` |

---

### Subgrid 5: Marketing Fund (ROAF_Mkting_Fund_marketing)
| Property | Value |
|----------|-------|
| **Target Entity** | (TBD - requires verification) |
| **Label** | Fund marketing details |
| **Show/Hide Rules** | None |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = 1 (Yes) |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_roaf_fm_fundname` | Fund name | Text |
| `dfsa_roaf_fm_whenlaunched` | When launched | Text |
| `dfsa_designationpleaseselect` | Designation | Choice |
| `dfsa_roaf_fm_fundsizeusd` | Fund size USD | Decimal |
| `dfsa_roaf_fm_noinvestors` | No. investors | Decimal |
| `dfsa_roaf_fm_minimumsubscriptionusd` | Minimum subscription USD | Decimal |

---

### Subgrid 6: Marketing Designated Funds (ROAF_Designated_Fund)
| Property | Value |
|----------|-------|
| **Target Entity** | (TBD - requires verification) |
| **Label** | Designated Funds |
| **Show/Hide Rules** | **1 rule** |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = 1 (Yes) |

#### Show/Hide Rules

| # | Trigger Field | Condition | Action | Target Fields |
|---|---------------|-----------|--------|---------------|
| 1 | `dfsa_roaf_df_isthefundapropertyfund` | Yes (1) | SHOW | `dfsa_roaf_df_pleaseselecttocertifythatfundis`, `dfsa_roaf_df_pleaseselecttheappropriateoffer` |

**Rule Detail:**
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_df_isthefundapropertyfund` |
| **Trigger Question** | Is the Fund a Property Fund? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_df_pleaseselecttocertifythatfundis` (Property fund certification checkbox), `dfsa_roaf_df_pleaseselecttheappropriateoffer` (Appropriate offer method) |
| **Default State** | Hidden |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_roaf_df_recognisedjurisdiction` | Recognised jurisdiction | Choice |
| `dfsa_roaf_df_isthefundapropertyfund` | Is the Fund a Property Fund? | Boolean |
| `dfsa_roaf_df_pleaseselecttocertifythatfundis` | Property fund certification | Checkbox |
| `dfsa_roaf_df_pleaseselecttheappropriateoffer` | Appropriate offer method | Choice |

---

### Subgrid 7: Marketing Non-Designated Funds (ROAF_Non_Designated_Fund)
| Property | Value |
|----------|-------|
| **Target Entity** | (TBD - requires verification) |
| **Label** | Non-Designated Funds |
| **Show/Hide Rules** | **1 rule** |
| **Visibility** | Shown when `dfsa_roaf_willtheapplicantmarketinvestment` = 1 (Yes) |

#### Show/Hide Rules

| # | Trigger Field | Condition | Action | Target Fields |
|---|---------------|-----------|--------|---------------|
| 1 | `dfsa_roaf_ndf_isthefundapropertyfund` | Yes (1) | SHOW | `dfsa_roaf_ndf_pleaseticktocertifythatfundis`, `dfsa_roaf_m_ndf_pleaseselecttocertifythatfund` |

**Rule Detail:**
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_ndf_isthefundapropertyfund` |
| **Trigger Question** | Is the Fund a Property Fund? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_ndf_pleaseticktocertifythatfundis` (Property fund certification checkbox), `dfsa_roaf_m_ndf_pleaseselecttocertifythatfund` (Fund certification select) |
| **Default State** | Hidden |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_roaf_ndf_jurisdictionoffund` | Jurisdiction of fund | Choice |
| `dfsa_roaf_ndf_howdoesthefundcomply` | How does the Fund comply? | Choice |
| `dfsa_roaf_ndf_isthefundapropertyfund` | Is the Fund a Property Fund? | Boolean |
| `dfsa_roaf_ndf_pleaseticktocertifythatfundis` | Property fund certification | Checkbox |
| `dfsa_roaf_m_ndf_pleaseselecttocertifythatfund` | Fund certification select | Choice |

---

## Notes

- This is the most complex step with extensive show/hide logic.
- Includes checkbox-based show/hide rules for marketing sectors.
- Fund marketing and RSI sections are conditionally displayed based on sector selection.
- Human Resources subgrid captures proposed staffing plan.
- **7 subgrids total**, with **2 subgrids having show/hide logic** (Designated Funds and Non-Designated Funds).
- Subgrid entity logical names need verification from Excel file.

