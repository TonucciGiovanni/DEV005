# Step 2.6 Asset Management - Canonical Structure

## Overview
- **Step Number:** 2.6
- **Step Name:** Asset Management
- **Entity:** `cr5f7_AssetManagement` (separate entity linked to main form)
- **Purpose:** Capture asset management business activities and operational details

---

## Sections & Fields

### Section 1: Business Activities
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm employ leverage? | `cr5f7_willtheapplicantfirmemployleverageasa` | Radio (Yes/No) | Always Visible |
| Please select typical leverage as multiple | `dfsa_am_pleaseselectthetypicalleverageasamultip` | Radio (Picklist) | **Conditional** |
| Typical average as multiple - please specify | `dfsa_am_typicalaverageasamultiplepleasespecify` | Textarea | **Conditional** |
| Which geographical area typically will invest | `cr5f7_whichgeographicalareatypicallywillinvest` | Multi-select Checkbox | Always Visible |
| Geographical areas typically - please specify | `dfsa_am_geographicalareastypicallypleasespecify` | Textarea | **Conditional** |
| Has an index/indices been selected for benchmarking? | `dfsa_am_assetmanagement_hasanindexprindicesbeen` | Radio (Yes/No) | Always Visible |
| Please provide details of the Index or Indices | `dfsa_am_pleaseprovidedetailsoftheindexorindices` | Textarea | **Conditional** |

### Section 2: Business Model
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does applicant firm have any previous experience? | `dfsa_am_assetmanagement_doestheapplicantfirmhavean` | Radio (Yes/No) | Always Visible |
| Provide further information | `dfsa_am_providefurtherinformation` | Textarea | **Conditional** |
| Will the investment team be based in DIFC? | `cr5f7_willtheinvestmentteamwillbebasedinthe` | Radio (Yes/No) | Always Visible |
| Please explain how investment details will be made | `dfsa_am_pleaseexplainhowinvestmentdetailswillbed` | Textarea | **Conditional** |
| Will applicant firm have an investment committee? | `dfsa_am_assetmanagement_willtheapplicantfirmhavea` | Radio (Yes/No) | Always Visible |
| Upload TOR | `cr5f7_assets_upload22` | File Upload | **Conditional** |

### Section 3: Information Regarding Role of Authorised Firm
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| From an operational perspective does the applicant | `dfsa_am_fromanoperationalperspectivedoestheapp` | Multi-select Checkbox | Always Visible |
| Please specify (Other operational) | `dfsa_am_pleasespecify` | Textarea | **Conditional** |
| Does applicant firm receive any instructions? | `dfsa_am_doestheapplicantfirmareceiveanyinstru` | Radio (Yes/No) | Always Visible |
| Provide detailed explanation of instructions | `dfsa_am_provideadetailedexplanationofinstructions` | Textarea | **Conditional** |
| Are these instructions recorded in writing? | `dfsa_aretheseinstructionsrecordedinwriting` | Radio (Yes/No) | **Conditional** |
| Does applicant firm receive advice and reports? | `dfsa_am_doestheapplicantfirmreceiveadviceandre` | Radio (Yes/No) | Always Visible |
| Are these instructions recorded in writing (2)? | `dfsa_am_aretheseinstructionsrecordedinwriting2` | Radio (Yes/No) | **Conditional** |
| In relation to any delegated services | `dfsa_am_assetmanagement_inrelationtoanydelegatedse` | Multi-select Checkbox | Always Visible |
| Please specify (Delegated services) | `dfsa_am_pleasespecify3` | Textarea | **Conditional** |
| Does applicant firm have a mandate for engagement? | `dfsa_am_doestheapplicantfirmhaveamandateforenga` | Radio (Yes/No) | **Conditional** |
| Is applicant firm paid for delegated services? | `dfsa_am_assetmanagement_istheapplicantfirmpaidfor` | Radio (Yes/No) | **Conditional** |
| How are these fees paid? | `dfsa_am_assetmanagement_howarethesefeespaid` | Radio (Picklist) | **Conditional** |
| These fees paid - please specify (Other) | `dfsa_am_thesefeespaidpleasespecify` | Textarea | **Conditional** |

### Section 4: AUM Tracking
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| AUM Tracking Subgrid | `GR_AssetManagement_AUM_Tracking` | Subgrid | Always Visible |

### Section 5: Business Activities (Detail)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Business Activities Subgrid | `GR_AssetManagement_BusinessActivities` | Subgrid | Always Visible |

### Section 6: Headcount
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Fund managers | `dfsa_am_fundmanagers` | Whole Number | Always Visible |
| Fund administrators | `dfsa_am_fundadministrators` | Whole Number | Always Visible |
| Front office - Investment advisors | `dfsa_am_frontofficestaffinvestmentadvisors` | Whole Number | Always Visible |
| Front office - Investor relations | `dfsa_am_frontofficestaffinvestorrelations` | Whole Number | Always Visible |
| Front office - Others functions | `dfsa_am_frontofficestaffothersfunctions` | Whole Number | Always Visible |
| Middle/Back office - Fund administrators | `dfsa_am_middlebackofficestafffundadministrators` | Whole Number | Always Visible |
| Middle/Back office - Custody services | `dfsa_am_middlebackofficestaffcustodyservices` | Whole Number | Always Visible |
| Middle/Back office - Others functions | `dfsa_am_middlebackofficestaffothersfunctions` | Whole Number | Always Visible |
| Support staff - Human resources | `dfsa_am_supportstaffhumanresources` | Whole Number | Always Visible |
| Finance | `dfsa_am_finance` | Whole Number | Always Visible |
| Support staff - IT | `dfsa_am_supportstaffit` | Whole Number | Always Visible |
| Support staff - Others functions | `dfsa_am_supportstaffothersfunctions` | Whole Number | Always Visible |

---

## Show/Hide Logic Rules

### Rule 1: Leverage Selection
**Trigger:** `cr5f7_willtheapplicantfirmemployleverageasa`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_pleaseselectthetypicalleverageasamultip` | Show |
| No (`0`) | `dfsa_am_pleaseselectthetypicalleverageasamultip`, `dfsa_am_typicalaverageasamultiplepleasespecify` | Hide |

### Rule 2: Leverage Type - Other
**Trigger:** `dfsa_am_pleaseselectthetypicalleverageasamultip` (requires Yes on leverage)

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `11` (Other - checking `_11`) AND leverage Yes | `dfsa_am_typicalaverageasamultiplepleasespecify` | Show |
| Other values | Above field | Hide |

### Rule 3: Geographical Area - Other
**Trigger:** `cr5f7_whichgeographicalareatypicallywillinvest` checkbox value `612320017`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320017` (Other) | `dfsa_am_geographicalareastypicallypleasespecify` | Show |
| Not checked | Above field | Hide |

### Rule 4: Benchmarking Index
**Trigger:** `dfsa_am_assetmanagement_hasanindexprindicesbeen`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_pleaseprovidedetailsoftheindexorindices` | Show |
| No (`0`) | Above field | Hide |

### Rule 5: Previous Experience
**Trigger:** `dfsa_am_assetmanagement_doestheapplicantfirmhavean`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_providefurtherinformation` | Show |
| No (`0`) | Above field | Hide |

### Rule 6: Investment Team in DIFC
**Trigger:** `cr5f7_willtheinvestmentteamwillbebasedinthe`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_pleaseexplainhowinvestmentdetailswillbed` | Hide |
| No (`0`) | Above field | Show |

### Rule 7: Investment Committee
**Trigger:** `dfsa_am_assetmanagement_willtheapplicantfirmhavea`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_assets_upload22` (TOR upload) | Show |
| No (`0`) | Above field | Hide |

### Rule 8: Operational Perspective - Other
**Trigger:** `dfsa_am_fromanoperationalperspectivedoestheapp` checkbox value `612320012`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320012` (Other) | `dfsa_am_pleasespecify` | Show |
| Not checked | Above field | Hide |

### Rule 9: Instructions Received
**Trigger:** `dfsa_am_doestheapplicantfirmareceiveanyinstru`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_provideadetailedexplanationofinstructions`, `dfsa_aretheseinstructionsrecordedinwriting` | Show |
| No (`0`) | Above fields | Hide |

### Rule 10: Instructions Not in Writing
**Trigger:** `dfsa_aretheseinstructionsrecordedinwriting`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| No (`0`) | Row 5 in "Information_regarding" table (explanation) | Show |
| Yes (`1`) | Above row | Hide |

### Rule 11: Advice and Reports Received
**Trigger:** `dfsa_am_doestheapplicantfirmreceiveadviceandre`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_aretheseinstructionsrecordedinwriting2` | Show |
| No (`0`) | Above field | Hide |

### Rule 12: Delegated Services Selected (Complex)
**Trigger:** `dfsa_am_assetmanagement_inrelationtoanydelegatedse` (any checkbox selected)

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Any checkbox selected | `dfsa_am_pleasespecify3`, `dfsa_am_doestheapplicantfirmhaveamandateforenga`, `dfsa_am_assetmanagement_istheapplicantfirmpaidfor`, `dfsa_am_assetmanagement_howarethesefeespaid` | Show |
| No checkbox selected | Above fields | Hide |

### Rule 13: Delegated Services - Other
**Trigger:** `dfsa_am_assetmanagement_inrelationtoanydelegatedse` item5 (Other)

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| Item 5 (Other) | `dfsa_am_pleasespecify3` | Show |
| Not checked | Above field | Hide |

### Rule 14: Paid for Delegated Services
**Trigger:** `dfsa_am_assetmanagement_istheapplicantfirmpaidfor` (requires delegated services selected)

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_am_assetmanagement_howarethesefeespaid` | Show |
| No (`0`) | `dfsa_am_assetmanagement_howarethesefeespaid`, `dfsa_am_thesefeespaidpleasespecify` | Hide |

### Rule 15: Fees Paid - Other
**Trigger:** `dfsa_am_assetmanagement_howarethesefeespaid`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `2` (Other - checking `_2`) | `dfsa_am_thesefeespaidpleasespecify` | Show |
| Other values | Above field | Hide |

---

## Subgrids

### Subgrid 1: AUM Tracking
| Property | Value |
|----------|-------|
| Subgrid ID | `GR_AssetManagement_AUM_Tracking` |
| Entity | TBD from Excel |
| Visibility | Always Visible |

### Subgrid 2: Business Activities
| Property | Value |
|----------|-------|
| Subgrid ID | `GR_AssetManagement_BusinessActivities` |
| Entity | TBD from Excel |
| Visibility | Always Visible |

---

## Notes
1. **15 distinct show/hide rules** - one of the more complex steps
2. Cascading logic: Leverage → Leverage Type → Other specification
3. Cascading logic: Delegated Services → Paid → How Paid → Other
4. The DIFC team location uses inverted logic (No shows field)
5. Instructions in writing uses inverted logic (No shows explanation)
6. Extensive headcount section with 12 numeric input fields

