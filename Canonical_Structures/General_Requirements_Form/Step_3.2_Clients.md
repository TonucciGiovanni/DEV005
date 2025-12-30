# Step 3.2 Clients - Canonical Structure

## Overview
- **Step Number:** 3.2
- **Step Name:** Clients
- **Entity:** `dfsa_clientsform` (linked to main form)
- **Purpose:** Capture client information, onboarding procedures, and complaints handling

---

## Sections & Fields

### Section 1: Clients and Onboarding
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Types and Numbers of Clients Subgrid | `Subgrid_new_1` | Subgrid | Always Visible |
| Expected Sources of Clients Subgrid | `Subgrid_new_6` | Subgrid | Always Visible |
| Please confirm onboarding of transferred clients | `dfsa_co_pleaseconfirmthatonboardingofclientstrans` | Checkbox | Always Visible |
| Are reassigned clients from UAE onshore entity? | `dfsa_co_arethereassignedclientssourcedfromarela` | Radio (Yes/No) | Always Visible |
| Please provide further details (onshore) | `dfsa_co_pleaseprovidefurtherdetailsincludingname` | Textarea | **Conditional** |
| Intended method of obtaining income | `dfsa_co_howistheapplicantfirmchargingitsclients` | Multi-select Checkbox | Always Visible |
| Please specify (Other) | `dfsa_co_pleasespecify` | Text | **Conditional** |
| Please provide more information on charges | `dfsa_pleaseprovidemoreinformationoneachofthecha` | Text | **Conditional** |
| Top Five Clients Subgrid | `Subgrid_new_7` | Subgrid | Always Visible |
| Geographical Location Subgrid | `Subgrid_new_8` | Subgrid | Always Visible |
| Are any proposed clients PEPs? | `dfsa_areanyoftheproposedclientspoliticallyexpose` | Radio (Yes/No) | Always Visible |
| Please provide detailed overview (PEP) | `dfsa_pleaseprovidedetailedoverview` | Text | **Conditional** |
| Are any clients from grey/black list jurisdictions? | `dfsa_areanyoftheproposedclientsfromjurisdictions` | Radio (Yes/No) | Always Visible |
| Please provide detailed overview (high risk) | `dfsa_providedetailsforclientsfromhighriskjurisdi` | Text | **Conditional** |
| How will firm determine accepted jurisdictions | `dfsa_howwilltheapplicantfirmdeterminewhichjurisd` | Text | Always Visible |
| List jurisdictions not accepting clients from | `dfsa_listjurisdictionstheapplicantfirmwillnotacc` | Text | Always Visible |
| Responsible Persons Subgrid | `Subgrid_new_2` | Subgrid | Always Visible |
| Expect to maintain ongoing client relationships? | `dfsa_co_doestheapplicantfirmexpecttomaintaino` | Radio (Yes/No) | Always Visible |
| Please provide detailed overview (ongoing) | `dfsa_pleaseprovidefurtherdetailsincludingnamenat` | Text | **Conditional** |
| Expect to conduct non-face-to-face business? | `dfsa_doestheapplicantfirmexpecttoconductbu` | Radio (Yes/No) | Always Visible |
| Please provide detailed overview (non-face) | `dfsa_providedetailsforpoliticallyexposedpersonsif` | Text | **Conditional** |

### Section 2: Self-Certification Statements
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Policies for onboarding clients ready | `dfsa_co_policiesandproceduresfortheonboardingof` | Checkbox | Always Visible |
| Policies for best execution ready | `dfsa_co_whereappropriatepoliciesandprocedurestoe` | Checkbox | Always Visible |
| Client Agreement ready | `dfsa_co_aclientagreementhasbeencreatedandisread` | Checkbox | Always Visible |
| List of excluded jurisdictions ready | `dfsa_co_alistofjurisdictionsfromwheretheapplican` | Checkbox | Always Visible |

### Section 3: Complaints Handling and Dispute Resolution
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| GEN Chapter 9 reviewed | `dfsa_co_chapter9ofthegenmoduleofthedfsaruleboo` | Checkbox | Always Visible |
| Adequate policies for complaints handling | `dfsa_co_atauthorisationtheapplicantfirmwillhave` | Checkbox | Always Visible |
| Training on complaint handling provided | `dfsa_co_trainingoncomplainthandlingpoliciesandpro` | Checkbox | Always Visible |
| Briefly describe complaints rights | `dfsa_pleasebrieflydescribethecomplaintsrights` | Text | Always Visible |

---

## Show/Hide Logic Rules

### Rule 1: Reassigned Clients from UAE Onshore
**Trigger:** `dfsa_co_arethereassignedclientssourcedfromarela`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_co_pleaseprovidefurtherdetailsincludingname` | Show |
| No (`_0`) | Above field | Hide |

### Rule 2: Politically Exposed Persons
**Trigger:** `dfsa_areanyoftheproposedclientspoliticallyexpose`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_pleaseprovidedetailedoverview` | Show |
| No (`_0`) | Above field | Hide |

### Rule 3: High-Risk Jurisdictions
**Trigger:** `dfsa_areanyoftheproposedclientsfromjurisdictions`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_providedetailsforclientsfromhighriskjurisdi` | Show |
| No (`_0`) | Above field | Hide |

### Rule 4: Ongoing Client Relationships
**Trigger:** `dfsa_co_doestheapplicantfirmexpecttomaintaino`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_pleaseprovidefurtherdetailsincludingnamenat` | Show |
| No (`_0`) | Above field | Hide |

### Rule 5: Non-Face-to-Face Business
**Trigger:** `dfsa_doestheapplicantfirmexpecttoconductbu`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `dfsa_providedetailsforpoliticallyexposedpersonsif` | Show |
| No (`_0`) | Above field | Hide |

### Rule 6: Charging Method - Other
**Trigger:** `dfsa_co_howistheapplicantfirmchargingitsclients` checkbox value `356960006`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960006` (Other) checked | `dfsa_co_pleasespecify` | Show |
| Not checked | Above field | Hide |

### Rule 7: Charging Method - Any Selection
**Trigger:** `dfsa_co_howistheapplicantfirmchargingitsclients` any value `356960000`-`356960006`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Any option checked | `dfsa_pleaseprovidemoreinformationoneachofthecha` | Show |
| None checked | Above field | Hide |

---

## Subgrids

| Subgrid ID | Entity | Purpose | Visibility |
|------------|--------|---------|------------|
| `Subgrid_new_1` | `cr5f7_gr_clients_q109` | Types and Numbers of Clients (3 years) | Always |
| `Subgrid_new_6` | `dfsa_gr_clients_22` | Expected Sources of Clients | Always |
| `Subgrid_new_7` | `dfsa_gr_clients_24` | Top Five Clients | Always |
| `Subgrid_new_8` | `dfsa_gr_clients_25` | Geographical Location of Clients | Always |
| `Subgrid_new_2` | `cr5f7_gr_clients_q129` | Responsible Persons for Tasks | Always |

---

## Picklist Values (from Excel)

### Charging Method Options
| Value | Label |
|-------|-------|
| `356960000` | Management fees |
| `356960001` | Performance fees |
| `356960002` | Commissions |
| `356960003` | Subscription fees |
| `356960004` | Administration fees |
| `356960005` | Interest |
| `356960006` | Other |

---

## Notes
1. **5 subgrids** - Second most subgrid-heavy step in Common Questions
2. All rules follow standard "Yes→Show" pattern
3. Charging method has two rules: Rule 6 for "Other" and Rule 7 for any selection
4. Multiple detailed overview fields with similar naming but different purposes (PEP, high-risk, ongoing, non-face)
5. No cross-step logic - all rules are self-contained
6. Form has a hidden "Visibility_Control" section with `dfsa_datasyncgr33visibility` field (used for data sync)

