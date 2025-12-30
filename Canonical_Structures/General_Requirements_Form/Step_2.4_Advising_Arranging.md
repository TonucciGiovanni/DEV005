# Step 2.4 Advising & Arranging - Canonical Structure

## Overview
- **Step Number:** 2.4
- **Step Name:** Advising & Arranging
- **Entity:** `cr5f7_AdvisingArranging` (separate entity linked to main form)
- **Purpose:** Capture advising and arranging activities for financial products

---

## Sections & Fields

### Section 1: Proposed Business
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Proposed business model mapping | `cr5f7_proposedbusiness` | Textarea | Always Visible |
| Advising on financial products | `dfsa_aa_advisingonfinancialproducts` | Multi-select Checkbox | **Cross-step** |
| Explanation (Advising - Other) | `dfsa_ana_explanation_advisingonfinancialproducts` | Textarea | **Conditional** |
| Arranging deals in investments | `dfsa_aa_arrangingdealsininvestments` | Multi-select Checkbox | **Cross-step** |
| Explanation (Arranging - Other) | `dfsa_ana_explanation_arrangingdealsininvestments` | Textarea | **Conditional** |
| Please review the table and tick relevant | `cr5f7_pleasereviewthetablebelowandticktherelevan` | Radio | Always Visible |
| Please provide explanation (Other services) | `cr5f7_pleaseprovideanexplanationofotherservices` | Textarea | **Conditional** |
| Who will develop products? | `dfsa_aa_whowilldevelopproductsthatwillbeoffered` | Multi-select Checkbox | **Conditional** |
| Products developed in house - describe | `dfsa_productsdevelopedinhousepleasedescribethe` | Textarea | **Conditional** |
| Please tick to confirm product selection | `dfsa_pleaseticktoconfirmaproductserviceselection` | Checkbox | **Conditional** |
| Products developed by others - please describe | `dfsa_aa_productsservicesdevelopedbyothersplease` | Textarea | **Conditional** |
| Please tick to confirm product service | `dfsa_pleaseticktoconfirmaproductservice` | Checkbox | **Conditional** |
| Corporate finance activities | `cr5f7_corporatefinanceactivities` | Multi-select | **Conditional** |
| Which corporate finance activities | `dfsa_aa_pleaseselectwhichofthefollowingcorporate` | Multi-select Checkbox | **Conditional** |
| Explanation (Other corporate finance) | `dfsa_aa_provideanexplanationoftheothercoporatefi` | Textarea | **Conditional** |

### Section 2: Online Investment Platforms
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Online investment platforms? | `cr5f7_onlineinvestmentplatforms` | Radio (Yes/No) | Always Visible |
| Confirm applicant will only offer | `dfsa_aa_pleaseconfirmthattheapplicantwillonlyoff` | Checkbox | **Conditional** |
| Does platform include any of the following? | `dfsa_aa_doestheplatformincludeanyofthefollowing` | Multi-select Checkbox | **Conditional** |
| Platform product inclusions (Other) | `cr5f7_platformproductinclusions` | Textarea | **Conditional** |
| How will applicant ensure platform compliance? | `cr5f7_provideanexplanation` | Textarea | **Conditional** |
| Confirm online investment platform compliance | `dfsa_aa_pleaseconfirmthattheonlineinvestmentpla` | Checkbox | **Conditional** |
| Trading hours of platform | `cr5f7_pleasestatebelowthetradinghoursofthep` | Textarea | **Conditional** |

### Section 3: Long Term Insurance (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Which products will be provided (LTI) | `dfsa_aa_whichofthefollowingproductswillbeprovide` | Multi-select Checkbox | **Cross-step** |
| Please specify (Other LTI) | `dfsa_aa_pleasespecify` | Textarea | **Conditional** |

### Section 4: Structured Products (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Structured products? | `cr5f7_structuredproducts` | Radio (Yes/No) | **Cross-step** |
| Please provide further details (origination) | `cr5f7_pleaseprovidefurtherdetailsinrelationtoorig` | Textarea | **Conditional** |
| Please tick to confirm (applicant firm) | `dfsa_aa_pleaseticktoconfirmthattheapplicantfirm` | Checkbox | **Conditional** |
| Will you market products developed by others? | `cr5f7_willyoumarketproductsdevelopedbyotherprovid` | Radio (Yes/No) | **Conditional** |
| Proposed activities meet DFSA's definition | `dfsa_aa_theproposedactivitiesmeetthedfsasdefini2` | Checkbox | **Conditional** |
| Appropriate suitability assessments | `dfsa_appropriatesuitabilityassessmentsandduedilige` | Checkbox | **Conditional** |
| Staff will have relevant knowledge | `dfsa_aa_thestaffwillhavetherelevantknowledgeand` | Checkbox | **Conditional** |

### Section 5: Units (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will you develop own products to market? | `cr5f7_willyoudevelopyourownproductstomarkettocl` | Radio (Yes/No) | Always Visible |
| Will applicant firm market group funds? | `cr5f7_willtheapplicantfirmmarketgroupfunds` | Radio (Yes/No) | **Conditional** |
| Please select the funds you will market | `dfsa_pleaseselectthefundsyouwillmarket` | Multi-select Checkbox | **Conditional** |
| Will applicant firm market credit funds? | `cr5f7_willtheapplicantfirmmarketcreditfunds` | Radio (Yes/No) | **Conditional** |
| Fund Marketing Subgrid | `Subgrid_new_1` | Subgrid | **Conditional** |
| Please ensure fund's prospectus includes | `dfsa_aa_pleaseensurethatthefundsprospectusinclud` | Checkbox | **Conditional** |
| Marketed foreign funds comply with DFSA | `dfsa_aa_hemarketedforeignfundscomplywiththedfsa` | Checkbox | **Conditional** |
| Cross-border requirements | `dfsa_aa_crossborderrequirementsinrespectofthemar` | Checkbox | **Conditional** |

### Section 6: Investment Research
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does applicant firm intend to prepare and publish? | `cr5f7_doestheapplicantfirmintendtoprepareand` | Radio (Yes/No) | Always Visible |
| Please tick to confirm applicant has policies | `dfsa_aa_pleaseticktoconfirmthattheapplicanthasp` | Checkbox | **Conditional** |

### Section 7: Additional Comments
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Do you have any additional comments? | `dfsa_aa_doyouhaveanyadditionalcommentstomakeon` | Radio (Yes/No) | Always Visible |
| Please note below and begin by quoting | `cr5f7_pleasenotebelowandbeginbyquotingthequestio` | Textarea | **Conditional** |
| Please upload supporting document | `dfsa_pleaseuploadsupportingdocument` | File Upload | **Conditional** |

---

## Show/Hide Logic Rules

### Rule 1: Other Services Explanation
**Trigger:** `cr5f7_pleasereviewthetablebelowandticktherelevan`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `612320002` (Other) | `cr5f7_pleaseprovideanexplanationofotherservices` | Show |
| Other values | Above field | Hide |

### Rule 2: Advising on Financial Products - Other
**Trigger:** `dfsa_aa_advisingonfinancialproducts` checkbox value `356960003`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960003` (Other) | `dfsa_ana_explanation_advisingonfinancialproducts` | Show |
| Not checked | Above field | Hide |

### Rule 3: Arranging Deals - Other
**Trigger:** `dfsa_aa_arrangingdealsininvestments` checkbox value `356960003`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960003` (Other) | `dfsa_ana_explanation_arrangingdealsininvestments` | Show |
| Not checked | Above field | Hide |

### Rule 4: Investments into Other Products Selected
**Trigger:** `dfsa_aa_advisingonfinancialproducts` OR `dfsa_aa_arrangingdealsininvestments` checkbox value `356960001`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960001` in either | `dfsa_aa_whowilldevelopproductsthatwillbeoffered` | Show |
| Not selected | Above field | Hide |

### Rule 5: Corporate Finance Assignments Selected
**Trigger:** `dfsa_aa_advisingonfinancialproducts` OR `dfsa_aa_arrangingdealsininvestments` checkbox value `356960002`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960002` in either | `dfsa_aa_pleaseselectwhichofthefollowingcorporate` | Show |
| Not selected | Above field | Hide |

### Rule 6: Who Develops Products (Complex)
**Trigger:** `dfsa_aa_whowilldevelopproductsthatwillbeoffered`

| Selected Value | Target Fields | Action |
|----------------|---------------|--------|
| `612320000` (In house) | `dfsa_productsdevelopedinhousepleasedescribethe`, `dfsa_pleaseticktoconfirmaproductserviceselection` | Show |
| `612320001` (By others) | `dfsa_aa_productsservicesdevelopedbyothersplease`, `dfsa_pleaseticktoconfirmaproductservice`, `cr5f7_corporatefinanceactivities` | Show |
| Both selected | All 5 fields | Show |
| Neither | All 5 fields | Hide |

### Rule 7: Other Corporate Finance
**Trigger:** `dfsa_aa_pleaseselectwhichofthefollowingcorporate` checkbox value `612320003`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320003` (Other) | `dfsa_aa_provideanexplanationoftheothercoporatefi` | Show |
| Not checked | Above field | Hide |

### Rule 8: Online Investment Platforms
**Trigger:** `cr5f7_onlineinvestmentplatforms`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_aa_pleaseconfirmthattheapplicantwillonlyoff`, `dfsa_aa_doestheplatformincludeanyofthefollowing`, `dfsa_aa_pleaseconfirmthattheonlineinvestmentpla`, `cr5f7_pleasestatebelowthetradinghoursofthep` | Show |
| No (`0`) | Above fields + `cr5f7_platformproductinclusions`, `cr5f7_provideanexplanation` | Hide |

### Rule 9: Platform Includes Other
**Trigger:** `dfsa_aa_doestheplatformincludeanyofthefollowing` checkbox value `612320004`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320004` (Other) | `cr5f7_platformproductinclusions` | Show |
| Any checkbox | `cr5f7_provideanexplanation` | Show |
| Not checked | Above fields | Hide |

### Rule 10: Structured Products - Own vs Others (Mutually Exclusive)
**Trigger:** `cr5f7_structuredproducts`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_pleaseprovidefurtherdetailsinrelationtoorig`, `dfsa_aa_pleaseticktoconfirmthattheapplicantfirm` | Show |
| Yes (`1`) | `cr5f7_willyoumarketproductsdevelopedbyotherprovid`, `dfsa_aa_theproposedactivitiesmeetthedfsasdefini2`, `dfsa_appropriatesuitabilityassessmentsandduedilige`, `dfsa_aa_thestaffwillhavetherelevantknowledgeand` | Hide |
| No (`0`) | `cr5f7_willyoumarketproductsdevelopedbyotherprovid` | Show |

### Rule 11: Market Products by Others (Structured)
**Trigger:** `cr5f7_willyoumarketproductsdevelopedbyotherprovid`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_aa_theproposedactivitiesmeetthedfsasdefini2`, `dfsa_appropriatesuitabilityassessmentsandduedilige`, `dfsa_aa_thestaffwillhavetherelevantknowledgeand` | Show |
| No (`0`) | Above fields | Hide |

### Rule 12: Develop Own Products to Market (Units)
**Trigger:** `cr5f7_willyoudevelopyourownproductstomarkettocl`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_willtheapplicantfirmmarketgroupfunds`, `dfsa_pleaseselectthefundsyouwillmarket`, `cr5f7_willtheapplicantfirmmarketcreditfunds`, `Subgrid_new_1`, `dfsa_aa_pleaseensurethatthefundsprospectusinclud`, `dfsa_pleaseuploadsupportingdocument`, `cr5f7_pleasenotebelowandbeginbyquotingthequestio` | Show |
| No (`0`) | Above fields | Hide |

### Rule 13: Market Credit Funds
**Trigger:** `cr5f7_willtheapplicantfirmmarketcreditfunds`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_aa_pleaseensurethatthefundsprospectusinclud` | Show |
| No (`0`) | Above field | Hide |

### Rule 14: Foreign Funds Selected
**Trigger:** `dfsa_pleaseselectthefundsyouwillmarket` checkbox value `612320000`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320000` (Foreign Funds) | `dfsa_aa_hemarketedforeignfundscomplywiththedfsa`, `dfsa_aa_crossborderrequirementsinrespectofthemar` | Show |
| Not checked | Above fields | Hide |

### Rule 15: Investment Research
**Trigger:** `cr5f7_doestheapplicantfirmintendtoprepareand`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_aa_pleaseticktoconfirmthattheapplicanthasp` | Show |
| No (`0`) | Above field | Hide |

### Rule 16: Additional Comments
**Trigger:** `dfsa_aa_doyouhaveanyadditionalcommentstomakeon`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_pleasenotebelowandbeginbyquotingthequestio` | Show |
| No (`0`) | Above field | Hide |

### Rule 17: LTI Products - Other
**Trigger:** `dfsa_aa_whichofthefollowingproductswillbeprovide` checkbox value `612320005`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320005` (Other) | `dfsa_aa_pleasespecify` | Show |
| Not checked | Above field | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Long Term Insurance Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_advisingonfinancialproducts`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA2 contains `356960005` | Fieldset "Long Term Insurance" | Show |
| Otherwise | Above | Hide |

### Structured Products Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_advisingonfinancialproducts`, `dfsa_3_banking_arrangingdealsininvestments`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND (FSA2 contains `356960006` OR FSA5 contains `356960005`) | Fieldset "Structured Products" | Show |
| Otherwise | Above | Hide |

### Units Fieldset
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_advisingonfinancialproducts`, `dfsa_3_banking_arrangingdealsininvestments`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND (FSA2 contains `356960007` OR FSA5 contains `356960006`) | Fieldset "Units" | Show |
| Otherwise | Above | Hide |

### Proposed Business Questions (Advising/Arranging visibility)
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_advisingonfinancialproducts`, `dfsa_3_banking_arrangingdealsininvestments`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA2 has value | Row with `dfsa_aa_advisingonfinancialproducts` | Show |
| Sector = `356960000` AND FSA5 has valid values | Row with `dfsa_aa_arrangingdealsininvestments` | Show |
| Otherwise | Above rows | Hide |

---

## Subgrids

### Subgrid: Fund Marketing
| Property | Value |
|----------|-------|
| Subgrid ID | `Subgrid_new_1` |
| Entity | `dfsa_SubgridAdvisingandArrangingFundMarketing` |
| Relationship | Related to parent |
| Visibility | Conditional (based on `cr5f7_willyoudevelopyourownproductstomarkettocl` = Yes) |

---

## Notes
1. This step has complex mutually exclusive logic for Structured Products (own vs others)
2. Three fieldsets (Long Term Insurance, Structured Products, Units) are controlled by cross-step logic from Step 1.3
3. The Advising/Arranging multi-selects visibility also depends on Step 1.3 selections
4. 17 distinct show/hide rules plus cross-step logic

