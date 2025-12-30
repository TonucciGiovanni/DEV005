# Application for Waiver Form - Step 1.1: Requirement

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `cr5f7_applicationforawaiver` |
| **Entity Display Name** | Application for a Waiver |
| **Step Number** | 1.1 |
| **Step Name** | Requirement |

---

## Sections

### Section: General requirements for your application
| Property | Value |
|----------|-------|
| **Section Name** | `Generation requirements for your application` |
| **Label** | General requirements for your application |
| **Visible** | true |

---

## Fields

### Field: cr5f7_newcolumn
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_newcolumn` |
| **Display Name** | Name |
| **Data Type** | Text (Single Line) |
| **Required** | No |
| **Visible** | false (hidden) |
| **Read-Only** | No |

---

### Field: ownerid
| Property | Value |
|----------|-------|
| **Logical Name** | `ownerid` |
| **Display Name** | Owner |
| **Data Type** | Owner (Lookup) |
| **Required** | System |
| **Visible** | false (hidden) |
| **Read-Only** | No |

---

### Field: cr5f7_whatisthemainreasonforthisapplication
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_whatisthemainreasonforthisapplication` |
| **Display Name** | What is the main reason for this application? |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

#### Picklist Options
| Value | Label |
|-------|-------|
| 612320000 | To renew an existing waiver/modification |
| 612320001 | To amend an existing waiver/modification |
| 612320002 | To apply for a new waiver/modification |

---

### Field: dfsa_pleaseselectthenoticenumberofthewaivermodi
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_pleaseselectthenoticenumberofthewaivermodi` |
| **Display Name** | Please select the notice number of the waiver/modification that you are applying for a renewal of |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | No active waivers exist |

*Note: This picklist is dynamically populated based on firm's existing waivers.*

---

### Field: cr5f7_whatisthedesiredoutcomeofthisapplicati
| Property | Value |
|----------|-------|
| **Logical Name** | `cr5f7_whatisthedesiredoutcomeofthisapplicati` |
| **Display Name** | What is the desired outcome of this application? |
| **Data Type** | Multiline Text |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Placeholder** | Desired outcome of the application |

---

### Field: dfsa_aw_areyouapplyingforoneofthebelowwaivers
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_areyouapplyingforoneofthebelowwaivers` |
| **Display Name** | Are you applying for one of the below waivers? |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |
| **Default Value** | 356960001 (No) |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | Yes |
| 356960001 | No |

---

### Field: dfsa_whatsortoflightmodificationyouarelookingfo
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_whatsortoflightmodificationyouarelookingfo` |
| **Display Name** | What sort of light modification you are looking for? |
| **Data Type** | Multiline Text |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Placeholder** | Light modification you are looking for |

---

### Field: dfsa_aw_whichstandardwaiverareyouapplyingfor
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_whichstandardwaiverareyouapplyingfor` |
| **Display Name** | What are you applying for? (Which standard waiver) |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |
| **Condition Flag** | Yes (triggers show/hide logic) |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | PIN Rules 4.3.2 to 4.3.4, Rule 6.2.4 and Chapter 7 |
| 356960001 | GEN Rule 7.5.2 |
| 356960002 | GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| 356960003 | GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| 356960004 | Articles 11(1) and 14 of the Markets Law, GEN Rule 3.1.2 and MKT Rule 2.1.1 |
| 356960005 | CIR Rule 13.2.1 |

---

### Field: dfsa_aw_desc_pinrules432to434rule624andc
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc_pinrules432to434rule624andc` |
| **Display Name** | AW_Desc_PIN Rules 4.3.2 to 4.3.4, Rule 6.2.4 and C |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_aw_desc_genrule752
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc_genrule752` |
| **Display Name** | AW_Desc_GEN Rule 7.5.2 |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_aw_desc_genrule752andamlrule11213
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc_genrule752andamlrule11213` |
| **Display Name** | AW_Desc_GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_aw_desc1_genrule752andamlrule11213
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc1_genrule752andamlrule11213` |
| **Display Name** | AW_Desc1_GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_aw_desc_cirrule1321
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc_cirrule1321` |
| **Display Name** | AW_Desc_CIR Rule 13.2.1 |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_aw_desc_articles111
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aw_desc_articles111` |
| **Display Name** | AW_Desc_Articles 11(1) |
| **Data Type** | Choice (Picklist) |
| **Required** | Conditional |
| **Visible** | Conditional (see rules) |
| **Read-Only** | No |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | I confirm |

---

### Field: dfsa_pleaseprovideafullandclearexplanationofwhy
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_pleaseprovideafullandclearexplanationofwhy` |
| **Display Name** | Please provide a full and clear explanation of why you need the waiver/modification? |
| **Data Type** | Text (Single Line) |
| **Required** | Yes |
| **Visible** | true |
| **Read-Only** | No |
| **Placeholder** | Full explanation of why you need the waiver/modification |

---

## Show/Hide Rules

### Rule 1: Main Reason Selection (Renew or Amend)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_whatisthemainreasonforthisapplication` |
| **Trigger Condition** | Value = 612320000 (Renew) OR 612320001 (Amend) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_pleaseselectthenoticenumberofthewaivermodi` (row), `cr5f7_whatisthedesiredoutcomeofthisapplicati` (row) |
| **Additional Action** | HIDE `dfsa_aw_areyouapplyingforoneofthebelowwaivers` row, HIDE `dfsa_aw_whichstandardwaiverareyouapplyingfor`, Force `dfsa_aw_areyouapplyingforoneofthebelowwaivers` to "No" |

### Rule 2: Main Reason Selection (New Application)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_whatisthemainreasonforthisapplication` |
| **Trigger Condition** | Value = 612320002 (New) |
| **Action** | HIDE |
| **Target Fields** | `dfsa_pleaseselectthenoticenumberofthewaivermodi` (row) |
| **Additional Action** | SHOW `dfsa_aw_areyouapplyingforoneofthebelowwaivers` row, SHOW `dfsa_whatsortoflightmodificationyouarelookingfo` |

### Rule 3: Applying for Standard Waiver (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aw_areyouapplyingforoneofthebelowwaivers` |
| **Trigger Condition** | Value = 356960000 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_aw_whichstandardwaiverareyouapplyingfor` |
| **Additional Action** | HIDE `dfsa_whatsortoflightmodificationyouarelookingfo` |

### Rule 4: Applying for Standard Waiver (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aw_areyouapplyingforoneofthebelowwaivers` |
| **Trigger Condition** | Value = 356960001 (No) |
| **Action** | HIDE |
| **Target Fields** | `dfsa_aw_whichstandardwaiverareyouapplyingfor`, all waiver description fields |
| **Additional Action** | SHOW `dfsa_whatsortoflightmodificationyouarelookingfo` |

### Rule 5: Standard Waiver Type Selection (Cascading)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aw_whichstandardwaiverareyouapplyingfor` |
| **Trigger Condition** | Value selected |
| **Action** | SHOW corresponding description field only |

#### Waiver Type Mapping
| Waiver Value | Target Field to Show |
|--------------|---------------------|
| 356960000 | `dfsa_aw_desc_pinrules432to434rule624andc` |
| 356960001 | `dfsa_aw_desc_genrule752` |
| 356960002 | `dfsa_aw_desc_genrule752andamlrule11213` |
| 356960003 | `dfsa_aw_desc1_genrule752andamlrule11213` |
| 356960004 | `dfsa_aw_desc_articles111` |
| 356960005 | `dfsa_aw_desc_cirrule1321` |

---

## Subgrids

### Subgrid: Waiver Rules Selection (Subgrid_new_1)
| Property | Value |
|----------|-------|
| **Subgrid ID** | `Subgrid_new_1` |
| **Target Entity** | `dfsa_awf_waiversubgrid` |
| **Relationship Name** | `dfsa_cr5f7_ApplicationforaWaiver_cr5f7_ApplicationforaWaiver_dfsa_AWF_WaiverSubgrid` |
| **View ID** | `{78F8C564-108C-4ABD-BFF8-7E16B12ACEB2}` |
| **Label** | Please use the table below to select the rule(s) or articles you would like waived/modified. |
| **Records Per Page** | 4 |

#### Subgrid Entity: dfsa_awf_waiversubgrid

##### Subgrid Fields

| Logical Name | Display Name | Data Type | Picklist Options |
|--------------|--------------|-----------|------------------|
| `dfsa_module` | Module | Choice | See below |
| `dfsa_section` | Section | Choice | 1-20, App 1-11, Part 1-9 |
| `dfsa_subsection` | Sub Section | Choice | 1-32 |
| `dfsa_subsection2` | Sub Section 2 | Choice | 1-30 |
| `dfsa_subsection3` | Sub Section 3 | Text | - |
| `dfsa_titleheadingifprovided` | Title/heading if provided | Text | - |
| `dfsa_requirement` | Requirement | Choice | 356960000: Waived completely, 356960001: Modified |
| `dfsa_ruleimpact` | Rule Impact | Text | - |
| `dfsa_rulecomplianceexplanation` | Rule Compliance Explanation | Text | - |
| `dfsa_rulemodificationcomplianceexplanation` | Rule Modification Compliance Explanation | Text | - |
| `dfsa_rulemodificationdraft` | Rule Modification Draft | Text | - |
| `dfsa_precedentrelief` | Precedent Relief | Two Options (Boolean) | Yes/No |
| `dfsa_waivermodificationprecedentdetails` | Waiver/modification Precedent Details | Text | - |

##### Module Picklist Options (dfsa_module)
| Value | Label |
|-------|-------|
| 356960000 | AML - Anti-Money Laundering, Counter-Terrorist Financing and Sanctions Module |
| 356960001 | AMI - Authorised Market Institutions |
| 356960002 | AUD - Auditor Module |
| 356960003 | COB - Conduct of Business Module |
| 356960004 | CIR - Collective Investment Rules |
| 356960005 | FER - Fees Module |
| 356960006 | FPR - Fund Protocol Rules |
| 356960007 | GEN - General Module |
| 356960008 | GLO - Glossary Module |
| 356960009 | IFR - Islamic Finance Rules |
| 356960010 | MKT - Markets Rules |
| 356960011 | PRS - Price Stabilisation Module |
| 356960012 | PIN - Prudential — Insurance Business Module |
| 356960013 | PIB - Prudential — Investment, Insurance Intermediation and Banking Module |
| 356960014 | RAR - Recovery and Resolution |
| 356960015 | REC - Recognition |
| 356960016 | REP - Representative Office Module |
| 356960017 | TKO - Takeover Rules Module |
| 356960018 | MLAW - Markets Law |

##### Subgrid Show/Hide Rules

###### Subgrid Rule 1: Requirement Type (Waived completely)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_requirement` |
| **Trigger Condition** | Value = 356960000 (Waived completely) |
| **Action** | SHOW `dfsa_rulecomplianceexplanation`, HIDE `dfsa_rulemodificationcomplianceexplanation`, HIDE `dfsa_rulemodificationdraft` |

###### Subgrid Rule 2: Requirement Type (Modified)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_requirement` |
| **Trigger Condition** | Value = 356960001 (Modified) |
| **Action** | HIDE `dfsa_rulecomplianceexplanation`, SHOW `dfsa_rulemodificationcomplianceexplanation`, SHOW `dfsa_rulemodificationdraft` |

###### Subgrid Rule 3: Precedent Relief (Yes)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_precedentrelief` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW `dfsa_waivermodificationprecedentdetails` |

###### Subgrid Rule 4: Precedent Relief (No)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_precedentrelief` |
| **Trigger Condition** | Value = 0 (No) |
| **Action** | HIDE `dfsa_waivermodificationprecedentdetails` |

---

## Notes

- This is the most complex step with cascading show/hide logic.
- The main form has 3 condition flags that cascade: Main Reason → Applying for Standard Waiver → Which Standard Waiver.
- The subgrid has 2 condition flags: Requirement type and Precedent Relief.
- Initial state: All conditional rows are hidden by default.
