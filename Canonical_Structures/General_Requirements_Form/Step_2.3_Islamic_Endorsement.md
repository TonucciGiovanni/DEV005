# Step 2.3 Islamic Endorsement - Canonical Structure

## Overview
- **Step Number:** 2.3
- **Step Name:** Islamic Endorsement
- **Entity:** `cr5f7_IslamicEndorsement` (separate entity linked to main form)
- **Purpose:** Capture details for Islamic Financial Business endorsement applications

---

## Sections & Fields

### Section 1: Introduction
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Progress Bar | N/A | UI Element | Always Visible |

### Section 2: Type of Islamic Endorsement
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| What type of Islamic endorsement is required? | `dfsa_ie_whattypeofislamicendorsementisrequired` | Radio (Picklist) | Always Visible |
| Constitutional documents state entire Islamic Financial | `dfsa_ie_constitutionaldocumentsstatethattheentire` | Checkbox | **Conditional** |
| Islamic financial business can be audited separately | `dfsa_ie_islamicfinancialbusinesscanbeauditedsepar` | Checkbox | **Conditional** |
| Relevant disclosures will be made if Islamic funds | `dfsa_ie_relevantdisclosureswillbemadeifislamicfu` | Checkbox | **Conditional** |
| Systems and controls will be in place to separate | `dfsa_ie_systemsandcontrolswillbeinplacetosepara` | Checkbox | **Conditional** |

### Section 3: Experience
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does the firm/group have experience conducting Islamic? | `dfsa_ie_doesthefirmorgrouphaveexperienceofcondu` | Radio (Yes/No) | Always Visible |
| How many years experience? | `dfsa_ie_howmanyyearsexperiencedoesthefirmorgrou` | Whole Number | **Conditional** |
| Please provide an overview of experience | `dfsa_ie_pleaseprovideanoverviewofexperience` | Textarea | **Conditional** |
| Please provide detailed explanation of how Islamic will be managed | `dfsa_ie_pleaseprovideadetailedexplanationofhowis` | Textarea | **Conditional** |

### Section 4: Shari'a Supervisory Board
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please confirm at point of licensing (IFR Rule 3.4.1) | `dfsa_ie_pleaseconfirmthatatthepointo` | Radio (Yes/No) | Always Visible |
| Please provide overview of how compliance maintained | `dfsa_ie_pleaseprovideanoverviewofhowcompliancewi` | Textarea | **Conditional** |
| Will a consultancy provide a Shari'a supervisor? | `dfsa_ie_willaconsultancyprovideashariasupervisor` | Radio (Yes/No) | Always Visible |
| Please provide details of the consultancy | `dfsa_ie_pleaseprovidedetailsoftheconsultancy` | Textarea | **Conditional** |
| Please list the names of the proposed Shari'a | `dfsa_ie_pleaselistthenamesoftheproposedsharia` | Textarea | **Conditional** |
| Has a documented assessment been undertaken? | `dfsa_ie_hasadocumentedassessmentbeenundertakent` | Radio (Yes/No) | Always Visible |
| Please provide detailed explanation (assessment done) | `dfsa_ie_pleaseprovideadetailedexplanationthatshou` | Textarea | **Conditional** |
| Please explain why not conducted | `dfsa_ie_pleaseexplainwhythishasnotbeenconducted` | Textarea | **Conditional** |
| Please confirm no member of Shari'a has conflicts | `dfsa_ie_pleaseconfirmthatnomemberofthesharia` | Radio (Yes/No) | Always Visible |
| Please provide detailed explanation (conflicts) | `dfsa_ie_34_pleaseprovideadetailedexplanation` | Textarea | **Conditional** |
| Will the Shari'a Supervisory Board have any involvement? | `dfsa_ie_willtheshariasupervisoryboardhaveanyi` | Radio (Yes/No) | Always Visible |
| Please select where involvement | `dfsa_ie_pleaseselectwheretheshariasupervisory` | Multi-select | **Conditional** |
| Please explain (Other involvement) | `dfsa_ie_pleaseexplain` | Textarea | **Conditional** |
| Please describe how involvement will be managed | `dfsa_ie_pleasedescribehowthisinvolvementwillbema` | Textarea | **Conditional** |

### Section 5: Compliance
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will any other management information be collected? | `dfsa_ie_willanyothermanagementinformationbecollec` | Radio (Yes/No) | Always Visible |
| Please provide explanation (other mgmt info) | `dfsa_ie_pleaseprovideanexplanation_willanyotherma` | Textarea | **Conditional** |
| Will written policies/procedures ensure marketing? | `dfsa_ie_willwrittenpoliciesproceduresensuremar` | Radio (Yes/No) | Always Visible |
| Please provide detailed explanation (written policies) | `dfsa_ie_pleaseprovideadetailedexplanation_writtenp` | Textarea | **Conditional** |
| Has the SSB approved the Shari'a aspects? | `dfsa_ie_hasthessbapprovedtheshariaaspectsoft` | Radio (Yes/No) | Always Visible |
| Please specify (SSB not approved) | `dfsa_ie_pleasespecify_hasthessbapprovedthesharia` | Textarea | **Conditional** |
| Please confirm there is a compliance individual | `dfsa_ie_pleaseconfirmthereisacomplianceindividu` | Radio (Yes/No) | Always Visible |
| Please provide detailed explanation (no compliance) | `dfsa_ie_pleaseprovideadetailedexplanationoftheev` | Textarea | **Conditional** |
| Upload disclosures | `dfsa_disclosures1` | File Upload | Always Visible |

### Section 6: Specific Sectors (Checkbox-based visibility)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please select if any specific sectors | `dfsa_ie_pleaseselectifanyofthespecificsectorsli` | Multi-select Checkbox | Always Visible |

### Section 7: Profit Sharing Investment Accounts (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| The authorized firm will prior to managing a PSIA | `dfsa_ie_theauthorisedfirmwillpriortomanagingap` | Checkbox | **Conditional** |
| In addition to matters referred to in COB Section | `dfsa_ie_inadditiontomattersreferredtoincobsecti` | Checkbox | **Conditional** |
| In addition to requirements of COB Section | `dfsa_ie_inadditiontotherequirementsofcobsection` | Checkbox | **Conditional** |
| Where an authorized firm manages a PSIA | `dfsa_ie_whereanauthorisedfirmmanagesapsiaitsis` | Checkbox | **Conditional** |
| Unless clearly expressed in the contract | `dfsa_ie_unlessclearlyexpressedinthecontractbetwee` | Checkbox | **Conditional** |
| Please attach a flowchart (PSIA) | `dfsa_ie_pleaseattachaflowchartidentifyingtheunder` | File Upload | **Conditional** |

### Section 8: Takaful Insurance (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| The nature of the contracts between Takaful | `dfsa_is_thenatureofthecontractsbetweenthetakeful` | Checkbox | **Conditional** |
| The method of calculation of any fees or share | `dfsa_is_themethodofcalculationofanyffesorshare` | Checkbox | **Conditional** |
| The basis on which any surpluses in the Takaful | `dfsa_is_thebasisonwhichanysurplusesinthetakeful` | Checkbox | **Conditional** |
| Please attach a flowchart (Takaful) | `dfsa_pleaseattachaflowchartidentifyingtheunderlyi` | File Upload | **Conditional** |

### Section 9: Asset Management (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| The investment strategy and investment selections | `dfsa_theinvestmentstrategyandinvestmentselections` | Checkbox | **Conditional** |
| The firm will establish and maintain systems | `dfsa_thefirmwillestablishandmaintainsystemsandc` | Checkbox | **Conditional** |

---

## Show/Hide Logic Rules

### Rule 1: Islamic Endorsement Type
**Trigger:** `dfsa_ie_whattypeofislamicendorsementisrequired`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960000` (IFI) | `dfsa_ie_constitutionaldocumentsstatethattheentire` | Show |
| `356960001` (Islamic Window) | `dfsa_ie_islamicfinancialbusinesscanbeauditedsepar`, `dfsa_ie_relevantdisclosureswillbemadeifislamicfu`, `dfsa_ie_systemsandcontrolswillbeinplacetosepara` | Show |
| Other | All above | Hide |

### Rule 2: Experience
**Trigger:** `dfsa_ie_doesthefirmorgrouphaveexperienceofcondu`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_howmanyyearsexperiencedoesthefirmorgrou`, `dfsa_ie_pleaseprovideanoverviewofexperience` | Show |
| Yes (`1`) | `dfsa_ie_pleaseprovideadetailedexplanationofhowis` | Hide |
| No (`0`) | `dfsa_ie_pleaseprovideadetailedexplanationofhowis` | Show |
| No (`0`) | `dfsa_ie_howmanyyearsexperiencedoesthefirmorgrou`, `dfsa_ie_pleaseprovideanoverviewofexperience` | Hide |

### Rule 3: Compliance at Point of Licensing
**Trigger:** `dfsa_ie_pleaseconfirmthatatthepointo`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | Next TR (compliance overview) | Hide |
| No (`0`) | Next TR (`dfsa_ie_pleaseprovideanoverviewofhowcompliancewi`) | Show |

### Rule 4: Consultancy
**Trigger:** `dfsa_ie_willaconsultancyprovideashariasupervisor`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleaseprovidedetailsoftheconsultancy`, `dfsa_ie_pleaselistthenamesoftheproposedsharia` | Show |
| No (`0`) | Above fields | Hide |

### Rule 5: Documented Assessment
**Trigger:** `dfsa_ie_hasadocumentedassessmentbeenundertakent`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleaseprovideadetailedexplanationthatshou` | Show |
| Yes (`1`) | `dfsa_ie_pleaseexplainwhythishasnotbeenconducted` | Hide |
| No (`0`) | `dfsa_ie_pleaseexplainwhythishasnotbeenconducted` | Show |
| No (`0`) | `dfsa_ie_pleaseprovideadetailedexplanationthatshou` | Hide |

### Rule 6: No Conflicts Confirmation
**Trigger:** `dfsa_ie_pleaseconfirmthatnomemberofthesharia`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_34_pleaseprovideadetailedexplanation` | Hide |
| No (`0`) | `dfsa_ie_34_pleaseprovideadetailedexplanation` | Show |

### Rule 7: Shari'a Board Involvement (Complex)
**Trigger:** `dfsa_ie_willtheshariasupervisoryboardhaveanyi`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleaseselectwheretheshariasupervisory` | Show |
| No (`0`) | `dfsa_ie_pleaseselectwheretheshariasupervisory`, `dfsa_ie_pleaseexplain`, `dfsa_ie_pleasedescribehowthisinvolvementwillbema` | Hide |

**Sub-Rule (Multi-select within involvement):**
| Checkbox Value | Target Fields | Action |
|----------------|---------------|--------|
| `612320003` (Other) | `dfsa_ie_pleaseexplain` | Show |
| `612320000-612320002` (Clients/Products/Distribution) | `dfsa_ie_pleasedescribehowthisinvolvementwillbema` | Show |

### Rule 8: Other Management Information
**Trigger:** `dfsa_ie_willanyothermanagementinformationbecollec`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleaseprovideanexplanation_willanyotherma` | Show |
| No (`0`) | Above field | Hide |

### Rule 9: Written Policies/Procedures
**Trigger:** `dfsa_ie_willwrittenpoliciesproceduresensuremar`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleaseprovideadetailedexplanation_writtenp` | Hide |
| No (`0`) | Above field | Show |

### Rule 10: SSB Approval
**Trigger:** `dfsa_ie_hasthessbapprovedtheshariaaspectsoft`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ie_pleasespecify_hasthessbapprovedthesharia` | Hide |
| No (`0`) | Above field | Show |

### Rule 11: Compliance Individual
**Trigger:** `dfsa_ie_pleaseconfirmthereisacomplianceindividu`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`0`) | `dfsa_ie_pleaseprovideadetailedexplanationoftheev` | Show |
| No (`1`) | Above field | Hide |

### Rule 12: Profit Sharing Section (Checkbox-based)
**Trigger:** `dfsa_ie_pleaseselectifanyofthespecificsectorsli` checkbox value `612320000`

| Checkbox Selected | Target | Action |
|-------------------|--------|--------|
| `612320000` checked | Fieldset "Profit Sharing Investment Accounts" and all related fields | Show |
| Not checked | Above | Hide |

### Rule 13: Takaful Insurance Section (Checkbox-based)
**Trigger:** `dfsa_ie_pleaseselectifanyofthespecificsectorsli` checkbox value `612320001`

| Checkbox Selected | Target | Action |
|-------------------|--------|--------|
| `612320001` checked | Fieldset "Takaful Insurance" and all related fields | Show |
| Not checked | Above | Hide |

### Rule 14: Asset Management Section (Checkbox-based)
**Trigger:** `dfsa_ie_pleaseselectifanyofthespecificsectorsli` checkbox value `612320002`

| Checkbox Selected | Target | Action |
|-------------------|--------|--------|
| `612320002` checked | Fieldset "Asset Management" and all related fields | Show |
| Not checked | Above | Hide |

---

## Subgrids
No subgrids identified in this step.

---

## Key Picklist Values

### `dfsa_ie_whattypeofislamicendorsementisrequired`
| Value | Label |
|-------|-------|
| `356960000` | Conducting Islamic Financial Business as an Islamic Financial Institution |
| `356960001` | Conducting Islamic Financial Business through an Islamic Window |

### `dfsa_ie_pleaseselectifanyofthespecificsectorsli` (Multi-select)
| Value | Label |
|-------|-------|
| `612320000` | Profit Sharing Investment Accounts |
| `612320001` | Takaful Insurance |
| `612320002` | Asset Management |

### `dfsa_ie_pleaseselectwheretheshariasupervisory` (Multi-select)
| Value | Label |
|-------|-------|
| `612320000` | Clients |
| `612320001` | Products |
| `612320002` | Distribution channels |
| `612320003` | Other |

---

## Notes
1. This step has extensive show/hide logic with 14 distinct rules
2. Three entire fieldsets are conditionally shown based on a single multi-select checkbox field
3. The "No" response pattern is inverted for compliance individual question (Yes=0, No=1)
4. Cross-step logic may apply from Step 1.3 Permissions

