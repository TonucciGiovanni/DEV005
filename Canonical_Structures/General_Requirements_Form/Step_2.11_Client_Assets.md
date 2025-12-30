# Step 2.11 Client Assets - Canonical Structure

## Overview
- **Step Number:** 2.11
- **Step Name:** Client Assets
- **Entity:** `cr5f7_ClientAssets` (separate entity linked to main form)
- **Purpose:** Capture client assets endorsement requirements

---

## Sections & Fields

### Section 1: General
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please explain rationale for seeking endorsement | `dfsa_pleaseexplainfullytherationaleforseekingthe` | Textarea | Always Visible |
| Please explain how applicant proposes to hold | `dfsa_pleaseexplainhowtheapplicantfirmproposesto` | Textarea | Always Visible |

### Section 2: Control of Client Assets
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm only control client assets? | `dfsa_willtheapplicantfirmonlycontrolclientassets` | Radio (Yes/No) | Always Visible |
| Please explain systems and controls in place | `dfsa_pleaseexplainthesystemsandcontrolsinplace` | Textarea | **Conditional** |

### Section 3: Power of Attorney
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm obtain a power of attorney? | `dfsa_willtheapplicantfirmobtainapowerofattorney` | Radio (Yes/No) | Always Visible |
| Please highlight nature of power sought | `dfsa_pleasehighlightthenatureofthepowersought` | Textarea | **Conditional** |
| Please upload examples of power of attorney | `dfsa_pleaseuploadexamplesofthepowerofattorneydr` | File Upload | **Conditional** |

### Section 4: Suitability Assessment
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Has a suitability assessment been conducted? | `dfsa_hasasuitabilityassessmentbeenconductedonthe` | Radio (Yes/No) | Always Visible |
| Please tick to confirm assessment completed | `dfsa_ca_pleaseticktoconfirmthattheassessmentcomp` | Checkbox | **Conditional** |
| Please explain why not conducted | `dfsa_pleaseexplainwhytheapplicantfirmhasnotcond` | Textarea | **Conditional** |

### Section 5: Third Party Agents
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please provide names of Third Party Agents | `dfsa_pleaseprovidethenamesofthirdpartyagentstha` | Textarea | Always Visible |

### Section 6: Fund Holdings
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm hold or control? | `dfsa_willtheapplicantfirmholdorcontrolyesno` | Radio (Yes/No) | Always Visible |
| Please provide information on Fund Manager | `dfsa_pleaseprovideinformationonthefundmanagerand` | Textarea | **Conditional** |

### Section 7: Client Assets Control (Cross-step)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant firm hold or control client assets? | `dfsa_ca_willtheapplicantfirmholdorcontrolclient` | Radio (Yes/No) | **Cross-step** |

### Section 8: Arranging Custody (Cross-step)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Proposed activities will comply with DFSA's Rules | `dfsa_ca_theproposedactivitieswillcomplywithdfsas` | Checkbox | **Cross-step** |
| Proposed activities comply with DFSA's COB Module | `dfsa_ca_theproposedactivitiescomplywithdfsascob` | Checkbox | **Cross-step** |
| Activity will be conducted on referral basis | `dfsa_ca_theactivitywillbeconductedonreferralbasi` | Checkbox | **Cross-step** |

### Section 9: Account Types
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please tick to indicate type of accounts | `dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp` | Multi-select Checkbox | Always Visible |
| Individual client accounts - please provide brief | `dfsa_individualclientaccountspleaseprovideabrief` | Textarea | **Conditional** |
| Omnibus accounts - please provide brief | `dfsa_omnibusaccountspleaseprovideabriefexplanati` | Textarea | **Conditional** |

### Section 10: Procedures
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Applicant firm will produce client money reports | `dfsa_ca_theapplicantfirmwillproducebothclientmon` | Checkbox | **Conditional** |
| All client assets held will be reconciled | `dfsa_ca_allclientassetsheldbytheapplicantwillbe` | Checkbox | **Conditional** |
| Complete policies procedures concerning the activity | `dfsa_ca_completepoliciesproceduresconcerningthea` | Checkbox | Always Visible |
| Please describe transaction monitoring process | `dfsa_pleasedescribetheapplicantfirmstransactionm` | Textarea | **Conditional** |
| Please describe systems and controls (Q32) | `dfsa_furthertoquestion32pleasedescribethesyste` | Textarea | Always Visible |
| Please describe complaints handling procedure | `dfsa_pleasedescribetheapplicantfirmscomplaintsha` | Textarea | Always Visible |
| Please provide names and positions of individuals | `dfsa_pleaseprovidethenamesandpositionsofthe` | Textarea | Always Visible |
| Please explain client reporting process | `dfsa_pleaseexplaintheapplicantfirmsclientreporti` | Textarea | Always Visible |
| Please describe reconciliation process | `dfsa_pleasedescribetheapplicantfirmsreconciliatio` | Textarea | Always Visible |
| Please describe senior management responsibilities | `dfsa_pleasedescribetheapplicantfirmsseniormanage` | Textarea | Always Visible |

---

## Show/Hide Logic Rules

### Rule 1: Only Control Client Assets (Mutually Exclusive with Procedures)
**Trigger:** `dfsa_willtheapplicantfirmonlycontrolclientassets`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseexplainthesystemsandcontrolsinplace` | Show |
| Yes (`1`) | `dfsa_ca_theapplicantfirmwillproducebothclientmon`, `dfsa_ca_allclientassetsheldbytheapplicantwillbe` | Hide |
| No (`0`) | `dfsa_pleaseexplainthesystemsandcontrolsinplace` | Hide |
| No (`0`) | `dfsa_ca_theapplicantfirmwillproducebothclientmon`, `dfsa_ca_allclientassetsheldbytheapplicantwillbe` | Show |

### Rule 2: Power of Attorney
**Trigger:** `dfsa_willtheapplicantfirmobtainapowerofattorney`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleasehighlightthenatureofthepowersought`, `dfsa_pleaseuploadexamplesofthepowerofattorneydr` | Show |
| No (`0`) | Above fields | Hide |

### Rule 3: Suitability Assessment (Mutually Exclusive)
**Trigger:** `dfsa_hasasuitabilityassessmentbeenconductedonthe`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ca_pleaseticktoconfirmthattheassessmentcomp` | Show |
| Yes (`1`) | `dfsa_pleaseexplainwhytheapplicantfirmhasnotcond` | Hide |
| No (`0`) | `dfsa_pleaseexplainwhytheapplicantfirmhasnotcond` | Show |
| No (`0`) | `dfsa_ca_pleaseticktoconfirmthattheassessmentcomp` | Hide |

### Rule 4: Fund Holdings
**Trigger:** `dfsa_willtheapplicantfirmholdorcontrolyesno`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_pleaseprovideinformationonthefundmanagerand` | Show |
| No (`0`) | Above field | Hide |

### Rule 5: Account Types - Individual
**Trigger:** `dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp` checkbox value `356960000`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960000` (Individual Client Accounts) | `dfsa_individualclientaccountspleaseprovideabrief` | Show |
| Not checked | Above field | Hide |

### Rule 6: Account Types - Omnibus
**Trigger:** `dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp` checkbox value `356960001`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960001` (Omnibus accounts) | `dfsa_omnibusaccountspleaseprovideabriefexplanati` | Show |
| Not checked | Above field | Hide |

### Rule 7: Complete Policies Procedures
**Trigger:** `dfsa_ca_completepoliciesproceduresconcerningthea`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Checked (`_0`) | `dfsa_pleasedescribetheapplicantfirmstransactionm` | Show |
| Not checked | Above field | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Client Assets Control TR
**Source Fields:** `cr5f7_pleaseselectfromthelistbelowageneraldescri`, `cr5f7_managingassets`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `612320000` AND FSA12 contains valid values (`612320000`-`612320007`) | Row `dfsa_ca_willtheapplicantfirmholdorcontrolclient` | Show |
| Otherwise | Above | Hide |

### Arranging Custody TRs
**Source Fields:** `cr5f7_pleaseselectfromthelistbelowageneraldescri`, `cr5f7_arrangingcustody`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `612320000` AND FSA4 contains valid values (`612320000`-`612320007`) | All 3 Arranging Custody rows | Show |
| Otherwise | Above | Hide |

---

## Notes
1. Rule 1 creates inverse relationship: Yes on "only control" hides the procedures checkboxes, showing systems explanation instead
2. Three rows are controlled by cross-step logic from Permissions
3. Account types checkbox has two independent show rules (Individual and Omnibus)
4. The "Complete policies" checkbox shows transaction monitoring on check (unusual pattern - usually checkboxes don't trigger show/hide)
5. Multiple "please describe" textarea fields are always visible regardless of other selections

