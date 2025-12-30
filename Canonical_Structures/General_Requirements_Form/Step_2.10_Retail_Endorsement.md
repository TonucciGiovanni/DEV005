# Step 2.10 Retail Endorsement - Canonical Structure

## Overview
- **Step Number:** 2.10
- **Step Name:** Retail Endorsement
- **Entity:** `cr5f7_RetailEndorsement` (separate entity linked to main form)
- **Purpose:** Capture retail endorsement requirements for serving retail clients

---

## Sections & Fields

### Section 1: General
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please explain rationale for seeking endorsement | `dfsa_pleaseexplaintheapplicantsrationaleforseeki` | Textarea | Always Visible |
| Further to section 1.5, permissions not used with Retail? | `dfsa_furthertosection15wheretheselectionofper` | Radio (Yes/No) | Always Visible |
| Please detail requested permissions not for Retail | `dfsa_pleasedetailtherequestedpermissionsthatwill` | Textarea | **Conditional** |

### Section 2: Specific Business Line Questions (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Additional info for Investment Business | `dfsa_re_additionalinformationforinvestmentbusiness` | Checkbox | **Cross-step** |
| Additional info for Investment Management | `dfsa_re_additionalinformationforinvestmentmanagemen` | Checkbox | **Cross-step** |
| Additional terms for Crowdfunding Platforms | `dfsa_re_additionaltermsforcrowdfundingplatformsas` | Checkbox | **Cross-step** |
| Additional info for Money Service Activities | `dfsa_re_additionalinformationformoneyserviceactivi` | Checkbox | **Cross-step** |

### Section 3: Restricted Speculative Investments (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Dealing in Restricted Speculative Investments? | `dfsa_restrictedspeculativeinvestments` | Radio (Yes/No) | Always Visible |
| Please upload following items | `dfsa_pleaseuploadthefollowingitems2` | File Upload | **Conditional** |
| Liability of retail client dealing in RSI | `dfsa_re_theliabilityofaretailclientdealinginres` | Checkbox | **Conditional** |
| Retail clients will not be offered incentives | `dfsa_re_retailclientswillnotbeofferedincentivest` | Checkbox | **Conditional** |
| Reasonable steps to ensure retail clients | `dfsa_re_reasonablestepswillbetakentoensurethatr` | Checkbox | **Conditional** |
| Referrals of retail clients by unregulated persons | `dfsa_re_referralsofretailclientsbyunregulatedpers` | Checkbox | **Conditional** |
| Reasonable steps to ensure that the | `dfsa_re_reasonablestepswillbetakentoensurethatt` | Checkbox | **Conditional** |
| Where regulated entities based outside DIFC | `dfsa_re_whereregulatedentitiesbasedoutsidethedifc` | Checkbox | **Conditional** |
| RSI Subgrid | `Subgrid_new_2` | Subgrid | **Conditional** |
| RSI 5 - Further to section 1.5 | `dfsa_rsi5furthertosection15wheretheselection` | Radio (Yes/No) | **Conditional** |
| Please detail requested permissions RSI5 | `dfsa_pleasedetailtherequestedpermissionsrsi5` | Textarea | **Conditional** |

### Section 4: Advising and Arranging High Commission Products (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant provide advising/arranging high commission? | `dfsa_advisingandarranginghighcommissionproducts` | Radio (Yes/No) | Always Visible |
| Please select which of following products | `dfsa_aa2pleaseselectwhichofthefollowingproduct` | Multi-select Checkbox | **Conditional** |
| Please provide the details (Q133) | `dfsa_req133pleaseprovidethedetails` | Textarea | **Conditional** |
| Describe the product and how it will work | `dfsa_describetheproductandhowitwillworkandthe` | Textarea | **Conditional** |
| Fees breakdown will be disclosed in client agreement | `dfsa_re_feesbreakdownwillbedisclosedintheclient` | Checkbox | **Conditional** |
| Appropriate suitability and approval measures | `dfsa_re_appropriatesuitabilityandapprovalmeasuresw` | Checkbox | **Conditional** |
| Describe product (insurance) | `dfsa_re_describetheproductandhowitwillworkandt` | Textarea | **Conditional** |
| Please tick to confirm (REQ135) | `dfsa_pleaseticktoconfirmthefollowingreq135` | Checkbox | **Conditional** |
| Please upload samples of insurance policies | `dfsa_repleaseuploadsamplesoftheinsurancepolicies` | File Upload | **Conditional** |
| Please provide overview of fees (AA4) | `dfsa_aa4pleaseprovideanoverviewofapplicantfirm` | Textarea | **Conditional** |
| Will fees arrangement be disclosed? (AA5) | `dfsa_aa5willfeesarrangementbedisclosed` | Radio (Yes/No) | **Conditional** |
| How will fees be disclosed in agreement | `dfsa_howwillfeesbedisclosedintheagreement` | Textarea | **Conditional** |
| Please provide rationale for not including fees | `dfsa_pleaseprovidetherationalefornotincludingfee` | Textarea | **Conditional** |
| How will clients pay for fees/commissions | `dfsa_howwillclientspayforfeescommissions` | Multi-select | **Conditional** |
| Provide an overview (fees other) | `dfsa_provideanoverview` | Textarea | **Conditional** |
| Please upload a client agreement | `dfsa_re_pleaseuploadaclientagreement` | File Upload | **Conditional** |
| How will client insurance monies/premiums | `dfsa_aa8howwillclientinsurancemoniespremiums` | Picklist | **Conditional** |
| Please tick boxes to certify (AA9) | `dfsa_aa9pleaseticktheboxesbelowtocertifythe` | Multi-select Checkbox | **Conditional** |
| Product Providers Subgrid | `Subgrid_new_1` | Subgrid | **Conditional** |
| As more than single product provider selected | `dfsa_re_asmorethanasingleproductproviderhasbeen` | Textarea | **Conditional** |
| Remuneration policy will comply | `dfsa_theapplicantfirmsremunerationpolicywillcomp` | Checkbox | **Conditional** |
| Remuneration policy will comply (2) | `dfsa_re_theapplicantfirmsremunerationpolicywillc` | Checkbox | **Conditional** |
| External advisors/consultants will be subject | `dfsa_re_theexternaladvisorsconsultantswillbesubje` | Checkbox | **Conditional** |
| Applicant firm accepts and will comply with | `dfsa_re_theapplicantfirmacceptsandwillcomplywith` | Checkbox | **Conditional** |
| Applicant firm understands that DFSA has | `dfsa_re_theapplicantfirmunderstandsthatthedfsaha` | Checkbox | **Conditional** |
| Applicant will not provide advising and arranging | `dfsa_re_theapplicantwillnotprovideadvisingandarr` | Checkbox | **Conditional** |
| Appropriate suitability and approval measures (2) | `dfsa_re_appropriatesuitabilityandapprovalmeasures` | Checkbox | **Conditional** |

### Section 5: Additional Fieldsets (Cross-step Conditional)
- Crowdfunding Platform
- Managing a Collective Investment Fund
- Managing Assets
- Providing credit
- Insurance and insurance related activities

---

## Show/Hide Logic Rules

### Rule 1: Permissions Not Used with Retail
**Trigger:** `dfsa_furthertosection15wheretheselectionofper`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| No (`0`) | `dfsa_pleasedetailtherequestedpermissionsthatwill` | Show |
| Yes (`1`) | Above field | Hide |

### Rule 2: Restricted Speculative Investments (Main)
**Trigger:** `dfsa_restrictedspeculativeinvestments`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | All RSI fields and subgrid, `dfsa_rsi5furthertosection15wheretheselection` | Show |
| No (`0`) | All RSI fields and subgrid | Hide |

### Rule 3: RSI 5 - Permissions
**Trigger:** `dfsa_rsi5furthertosection15wheretheselection`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| No (`0`) | `dfsa_pleasedetailtherequestedpermissionsrsi5` | Show |
| Yes (`1`) | Above field | Hide |

### Rule 4: High Commission Products - Will Provide
**Trigger:** `dfsa_advisingandarranginghighcommissionproducts`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | Approximately 25 fields including products selection, descriptions, certifications, subgrid, all AA fields | Show |
| No (`0`) | All above fields | Hide |

### Rule 5: Products Selection - Other
**Trigger:** `dfsa_aa2pleaseselectwhichofthefollowingproduct` checkbox value `356960007`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960007` (Other) | `dfsa_req133pleaseprovidethedetails` | Show |
| Not checked | Above field | Hide |

### Rule 6: Fees Disclosed (Mutually Exclusive)
**Trigger:** `dfsa_aa5willfeesarrangementbedisclosed`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_howwillfeesbedisclosedintheagreement` | Show |
| Yes (`1`) | `dfsa_pleaseprovidetherationalefornotincludingfee` | Hide |
| No (`0`) | `dfsa_pleaseprovidetherationalefornotincludingfee` | Show |
| No (`0`) | `dfsa_howwillfeesbedisclosedintheagreement` | Hide |

### Rule 7: Fees Payment - Other
**Trigger:** `dfsa_howwillclientspayforfeescommissions` value `356960004`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| `356960004` (Other) selected | `dfsa_provideanoverview` | Show |
| Not selected | Above field | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Additional Information Rows
| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA8 null AND FSA9 null | `dfsa_re_additionalinformationforinvestmentbusiness` | Show |
| Sector = `356960000` AND FSA12 not null | `dfsa_re_additionalinformationforinvestmentmanagemen` | Show |
| Sector = `356960000` AND FSA14 not null | `dfsa_re_additionaltermsforcrowdfundingplatformsas` | Show |
| Sector = `356960004` | `dfsa_re_additionalinformationformoneyserviceactivi` | Show |

### Multiple Fieldsets (Complex Cross-Step)
Each of these fieldsets requires:
1. Sector = `356960000` (or specific sector)
2. Specific FSA field has value
3. Endorsement radio = Yes
4. Endorsement selection contains `612320001`

| Fieldset | Additional Condition |
|----------|---------------------|
| Specific Business Line Questions | FSA2 or FSA5 has value |
| Crowdfunding Platform | FSA14 has value |
| Managing a Collective Investment Fund | FSA10 has value |
| Managing Assets | FSA12 has value |
| Providing credit | FSA16 has value |
| Insurance and insurance related activities | FSA8 or FSA9 has value, OR sector 356960001, OR sector 356960002 |
| Restricted Speculative Investments | Sector = `356960000` |
| Advising and arranging high commission products | FSA2 or FSA5 has value |

---

## Subgrids

### Subgrid 1: RSI
| Property | Value |
|----------|-------|
| Subgrid ID | `Subgrid_new_2` |
| Entity | TBD |
| Visibility | Conditional (based on RSI selection) |

### Subgrid 2: Product Providers (Q128)
| Property | Value |
|----------|-------|
| Subgrid ID | `Subgrid_new_1` |
| Entity | `RE_Q128` |
| Visibility | Conditional (based on high commission products) |

### Subgrid 3: Q136
| Property | Value |
|----------|-------|
| Subgrid ID | `RE_Q136` |
| Entity | TBD |
| Visibility | Conditional |

---

## Notes
1. **Most complex cross-step logic** - 8+ fieldsets controlled by combinations of sector, FSA values, and endorsement selections
2. High Commission Products section has ~25 fields that show/hide together
3. "No" response pattern is common (No→Show)
4. Multiple nested conditional layers
5. This step is essentially a "master" for Retail Endorsement touching many other permission areas

