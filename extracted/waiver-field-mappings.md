# Application for Waiver - Field Mappings

## Entity Information
- **Entity Logical Name:** `cr5f7_applicationforawaiver`
- **Source Form:** Application_for_Waiver_Form (Power Pages Multi-step)
- **Target Form:** Application for a Waiver (CRM Model-driven)

---

## Show/Hide Rules

### Rule 1: Main Reason for Application
**Trigger:** `cr5f7_whatisthemainreasonforthisapplication` (Picklist)

| Option | Action |
|--------|--------|
| Option 1 or 2 | Show `cr5f7_whatisthedesiredoutcomeofthisapplicati`, Hide waiver questions |
| Option 3 (Other) | Hide desired outcome, Show `dfsa_whatsortoflightmodificationyouarelookingfo`, Show waiver questions |

---

### Rule 2: Applying for Standard Waiver
**Trigger:** `dfsa_aw_areyouapplyingforoneofthebelowwaivers` (Picklist)

| Value | Action |
|-------|--------|
| Yes | Show `dfsa_aw_whichstandardwaiverareyouapplyingfor`, Hide light modification |
| No | Hide waiver type selector, Show light modification |

---

### Rule 3: Standard Waiver Type Selection
**Trigger:** `dfsa_aw_whichstandardwaiverareyouapplyingfor` (Picklist)

| Option Value | Target Field | Description |
|--------------|--------------|-------------|
| 356960000 | `dfsa_aw_desc_pinrules432to434rule624andc` | PIN Rules 4.3.2 to 4.3.4, Rule 6.2.4 |
| 356960001 | `dfsa_aw_desc_genrule752` | GEN Rule 7.5.2 |
| 356960002 | `dfsa_aw_desc_genrule752andamlrule11213` | GEN Rule 7.5.2 and AML Rule 11.2.13 |
| 356960003 | `dfsa_aw_desc1_genrule752andamlrule11213` | GEN Rule 7.5.2 and AML Rule 11.2.13 (alt) |
| 356960004 | `dfsa_aw_desc_articles111` | Articles 11(1) |
| 356960005 | `dfsa_aw_desc_cirrule1321` | CIR Rule 13.2.1 |

---

### Rule 4: Content for Waiver/Modification Notice
**Trigger:** `cr5f7_areyoucontentforthewaivermodificationnotice` (Boolean)

| Value | Action |
|-------|--------|
| No (false) | Show `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` |
| Yes (true) | Hide reasons field |

---

### Rule 5: Other Information
**Trigger:** `dfsa_isthereanyotherinformationyouwouldliketos` (Boolean)

⚠️ **Note:** Portal code shows/hides TWO rows, not just one!

| Value | Action |
|-------|--------|
| Yes (true) | Show `cr5f7_pleaseaddtextandifrequireduploaddocuments` AND second field |
| No (false) | Hide BOTH additional info fields |

**Fields to show/hide:**
1. `cr5f7_pleaseaddtextandifrequireduploaddocuments` (Memo - text area)
2. [Second field - verify in CRM form designer]

---

### Rule 6: Q26 → Q27
**Trigger:** `cr5f7_2a_rsincethedfsalastapprovedandissueda` (Boolean)

| Value | Action |
|-------|--------|
| Yes (true) | Show `dfsa_providedetailsbelow` |
| No (false) | Hide Q27 |

---

### Rule 7: 3-1A_R Since DFSA Last Approved (Step 1.3)
**Trigger:** `cr5f7_1a_rsincethedfsalastapprovedandissuedth` (Boolean)

| Value | Action |
|-------|--------|
| Yes (true) | Show `cr5f7_1pleaseprovideafullandclearexplanationo` |
| No (false) | Hide explanation field |

---

### Rule 8: Precedent Question (Step 1.3)
**Trigger:** `cr5f7_isthereanyprecedentwherethedfsahasprevious` (Boolean)

| Value | Action |
|-------|--------|
| Yes (true) | Show `cr5f7_notice` (precedent details) |
| No (false) | Hide precedent details |

---

### Rule 9: Signature Upload Option (Step 2.1)
**Trigger:** `cr5f7_pleasecheckifyouwanttouploadanonelectroni` (Boolean)

| Value | Action |
|-------|--------|
| No (false) | Show electronic signature field, Hide upload |
| Yes (true) | Show upload field |

**Target Fields:**
- Electronic signature: `cr5f7_signature` (Memo)
- Upload signature: `cr5f7_uploadsignaturefile` (File/Virtual)

---

## Fields Verified in Dataverse

### Trigger Fields
| Portal ID | Logical Name | Type | Confirmed |
|-----------|--------------|------|-----------|
| `#cr5f7_whatisthemainreasonforthisapplication` | `cr5f7_whatisthemainreasonforthisapplication` | Picklist | ✅ |
| `#dfsa_aw_areyouapplyingforoneofthebelowwaivers` | `dfsa_aw_areyouapplyingforoneofthebelowwaivers` | Picklist | ✅ |
| `#dfsa_aw_whichstandardwaiverareyouapplyingfor` | `dfsa_aw_whichstandardwaiverareyouapplyingfor` | Picklist | ✅ |
| `#cr5f7_areyoucontentforthewaivermodificationnotice` | `cr5f7_areyoucontentforthewaivermodificationnotice` | Boolean | ✅ |
| `#dfsa_isthereanyotherinformationyouwouldliketos` | `dfsa_isthereanyotherinformationyouwouldliketos` | Boolean | ✅ |
| `#cr5f7_2a_rsincethedfsalastapprovedandissueda` | `cr5f7_2a_rsincethedfsalastapprovedandissueda` | Boolean | ✅ |

### Target Fields
| Logical Name | Display Name | Type | Confirmed |
|--------------|--------------|------|-----------|
| `cr5f7_whatisthedesiredoutcomeofthisapplicati` | What is the desired outcome | String | ✅ |
| `dfsa_whatsortoflightmodificationyouarelookingfo` | Light modification | String | ✅ |
| `dfsa_aw_desc_pinrules432to434rule624andc` | PIN Rules desc | Picklist | ✅ |
| `dfsa_aw_desc_genrule752` | GEN Rule desc | Picklist | ✅ |
| `dfsa_aw_desc_genrule752andamlrule11213` | GEN+AML desc | Picklist | ✅ |
| `dfsa_aw_desc1_genrule752andamlrule11213` | GEN+AML desc alt | Picklist | ✅ |
| `dfsa_aw_desc_articles111` | Articles desc | Picklist | ✅ |
| `dfsa_aw_desc_cirrule1321` | CIR Rule desc | Picklist | ✅ |
| `dfsa_providedetailsbelow` | Provide details (Q27) | Memo | ✅ |

---

## Portal JavaScript Source (by Step)

### Step 1.1 Requirement
- Main reason logic (cascading visibility)
- Applying for waiver logic
- Standard waiver type selection

### Step 1.2 Specific Details
- Content for notice logic
- Other information logic
- Q26/Q27 logic

### Step 1.3 Additional Information
- Yes/No to textarea visibility (generic pattern)

### Step 2.1 Declaration
- Signature upload option logic

