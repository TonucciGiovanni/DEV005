# Step 3.4 Risk Management & Compliance - Canonical Structure

## Overview
- **Step Number:** 3.4
- **Step Name:** Risk Management and Compliance
- **Entity:** `cr5f7_riskmanagementandcompliance` (linked to main form)
- **Purpose:** Capture compliance culture, training, AML/CTF, risk management, and business continuity

---

## Sections & Fields

### Section 1: General
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| How compliance culture will be embedded | `dfsa_rmc_how_compliance_culture_will_be_embedded` | Textarea | Always Visible |
| Systems and controls for compliance monitoring | `dfsa_rmc_pleasespecifythesystems_that_will_be_in_pl` | Textarea | Always Visible |
| Role of compliance function | `dfsa_describetheroleofyourcompliancefunctionple` | Textarea | Always Visible |
| Role of AML function | `dfsa_rmc_roleofcompliancefunction` | Textarea | Always Visible |

### Section 2: Training (Multiple Self-Certifications)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Compliance with AML requirements | `dfsa_compliancewithamlrequirements` | Checkbox | Always |
| Compliance with targeted financial sanctions | `dfsa_compliancewithtargetedfinancialsanctionsrequi` | Checkbox | Always |
| Compliance with CTF requirements | `dfsa_compliancewithcounterterroristfinancingctf` | Checkbox | Always |
| Compliance with non-proliferation | `dfsa_compliancewitharrangementstosafeguardthetrea` | Checkbox | Always |
| Overview of DIFC and DFSA | `dfsa_overviewofthedifcandtherolesandresponsibil` | Checkbox | Always |
| DFSA reporting requirements | `dfsa_dfsareportingrequirementsforexampleprudenti` | Checkbox | Always |
| Overview of DFSA laws and rules | `dfsa_anoverviewofthedfsaadministeredlawsandrul` | Checkbox | Always |
| Overview of products and services | `dfsa_generaloverviewoftheproductsandservicesthe` | Checkbox | Always |
| Client suitability assessments | `dfsa_clientsuitabilityassessments` | Checkbox | Always |
| Business continuity | `dfsa_businesscontinuity` | Checkbox | Always |
| Financial Crime Training (9 items) | Various | Checkbox | Always |
| Training in additional areas? | `dfsa_rmc_willtrainingtakeplaceinanyadditionalare` | Radio (Yes/No) | Always |
| Additional training details | `cr5f7_pleaseprovidedetailsoftheadditionaltraining` | Textarea | **Conditional** |
| All staff trained prior to authorisation | `dfsa_allstaffwillbeappropriatelytrainedpriortoa` | Checkbox | Always |
| New joiners trained | `dfsa_newjoinerswillreceivetrainingassoonasreaso` | Checkbox | Always |
| Continuous training programme | `dfsa_staffwillbesubjectedtoaprogrammeofcontinuo` | Checkbox | Always |
| Training frequency details | `cr5f7_pleaseprovidedetailsofthefrequencyofongoing` | Textarea | **Conditional** |
| How will training be delivered | `cr5f7_howwilltrainingbedelivered` | Multi-select | Always |
| Staff tested after training? | `cr5f7_willstaffbetestedaftertraining` | Radio (Yes/No) | Always |
| Assessment details | `cr5f7_providedetailsofassessmentspassratesandpr` | Textarea | **Conditional** |
| Who provides training | `cr5f7_whoprovidesthetraining` | Multi-select | Always |
| Training provider details | `cr5f7_pleaseprovidedetails` | Textarea | **Conditional** |

### Section 3: Compliance Officer/MLRO (6 Self-Certifications)
- CO documented role, CO unrestricted access, CO subject to oversight
- MLRO documented role, MLRO unrestricted access, MLRO subject to oversight

### Section 4: Financial Crime Manuals (3 Self-Certifications)
- Compliance procedures manual
- Financial crime procedures
- Risk management procedures

### Section 5: Monitoring
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Compliance monitoring programme | `dfsa_acompliancemonitoringprogrammehasbeenprepare` | Checkbox | Always |
| Financial crime monitoring programme | `dfsa_amonitoringprogrammethatisappropriate2` | Checkbox | Always |
| Compliance monitoring frequency | `dfsa_rmc_compliancemonitoring_frequency` | Radio | Always |
| Compliance monitoring details | `cr5f7_compliancemonitoringdetails` | Textarea | **Conditional** |
| Financial crime monitoring frequency | `dfsa_rmc_financialcrimemonitoring_frequency` | Radio | Always |
| Financial crime monitoring details | `cr5f7_financialcrimemonitoringdetails` | Textarea | **Conditional** |

### Section 6: Specific Financial Crime Prevention (10 Self-Certifications + Conditionals)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Risk-Based Approach | `dfsa_rmc1_riskbasedapproachseniormanagementaresa` | Checkbox | Always |
| AML Systems and Controls | `dfsa_rmc1_amlsystemsandcontrolsseniormanagementa` | Checkbox | Always |
| AML Business Risk Assessment | `dfsa_rmc1_amlbusinessriskassessmenttoidentifyand` | Checkbox | Always |
| Customer Risk Assessment | `dfsa_rmc1_customerriskassessmentseniormanagementa` | Checkbox | Always |
| Customer Due Diligence | `dfsa_rmc1_customerduediligenceseniormanagementare` | Checkbox | Always |
| Targeted Financial Sanctions | `dfsa_rmc1_applicationoftargetedfinancialsanctions` | Checkbox | Always |
| AML Training and Awareness | `dfsa_rmc1_amltrainingandawarenessseniormanagement` | Checkbox | Always |
| Money Laundering Reporting Officer | `dfsa_rmc1_moneylaunderingreportingofficerseniorma` | Checkbox | Always |
| Suspicious Activity Reports | `dfsa_rmc1_suspiciousactivityreportsseniormanagemen` | Checkbox | Always |
| Record Keeping | `dfsa_rmc1_recordkeepingseniormanagementaresatisf` | Checkbox | Always |
| Assessment confirmation | `dfsa_rmc1_pleaseticktoconfirmthatyouhaveassessed` | Checkbox | Always |
| Software to screen subjects? | `dfsa_rmc_atauthorisationwilltheapplicantfirmhave` | Radio (Yes/No) | Always |
| Compliance details (if No) | `cr5f7_providecompliancewithtargetedfinancialsanctio` | Textarea | **Conditional** |
| Which software system | `cr5f7_whichsoftwaresystemwillbeused` | Multi-select | **Conditional** |
| Software specify (Other) | `dfsa_whichsoftwaresystemwillbeusedotherpleasesp` | Text | **Conditional** |
| New technologies in AML? | `cr5f7_newtechnologiesinamlframework` | Radio (Yes/No) | Always |
| New technologies details | `cr5f7_providedetailsonamlframework` | Textarea | **Conditional** |
| Cash acceptance? | `cr5f7_cashacceptanceinbusinessactivities` | Radio (Yes/No) | Always |
| Cash acceptance details | `cr5f7_providedetailsoncashacceptance` | Textarea | **Conditional** |

### Section 7: Suitability (5 Self-Certifications)
- COB 3.4 reviewed, Both Buy/Sell sides, Monitoring programme, Thematic review, Training

### Section 8: Risk Management
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Risk assessment identification? | `cr5f7_notinuseriskassessmentidentification` | Radio (Yes/No) | Always |
| Risk assessment details | `cr5f7_externalinternalrisksmanagement` | Textarea | **Conditional** |
| Risk advisor appointed? | `cr5f7_appointmentofriskadvisor` | Radio (Yes/No) | Always |
| Risk advisor details | `cr5f7_providedetailsonriskadvisor` | Textarea | Always |
| Risk appetite set | `dfsa_rmc_thegoverningbodyhassetariskappetitefo` | Checkbox | **Conditional** |
| Risk assessment approved | `dfsa_rmc_anassessmentofriskstogetherwiththeirma` | Checkbox | **Conditional** |
| Risk management policies prepared | `dfsa_rmc_riskmanagementpolicieshavebeenpreparedth` | Checkbox | **Conditional** |
| Senior management ensures independence | `dfsa_rmc_seniormanagementwillensuretheriskmanage` | Checkbox | **Conditional** |

### Section 9: Business Continuity and Disaster Recovery
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| BC/DR plan per GEN 5.3.23? | `cr5f7_businesscontinuityandrecoveryplanconfirmation` | Radio (Yes/No) | Always |
| IT systems breach steps | `dfsa_rmc1_stepstotakeifthereisanitsystemsbreac` | Checkbox | **Conditional** |
| Alternative communications | `dfsa_rmc1_alternativemeansofcommunicationsifemail` | Checkbox | **Conditional** |
| Emergency contacts | `dfsa_rmc1_emergencycontactdetailsofallstaff` | Checkbox | **Conditional** |
| Regular backups | `dfsa_rmc1_regularbackupsofdataheldoffsite` | Checkbox | **Conditional** |
| Alternative premises | `dfsa_rmc1_alternativepremises` | Checkbox | **Conditional** |
| Detailed explanation | `cr5f7_detailedexplanationforrecoveryplan` | Textarea | **Conditional** |

### Section 10: Records (2 Self-Certifications)
- Records per GEN 5.3.24-27
- CO unrestricted access to records

---

## Show/Hide Logic Rules

### Rule 1: Additional Training
**Trigger:** `dfsa_rmc_willtrainingtakeplaceinanyadditionalare`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_pleaseprovidedetailsoftheadditionaltraining` | Show |
| No (`_0`) | Above field | Hide |

### Rule 2: Training Frequency Details
**Trigger:** Any of `dfsa_allstaffwillbeappropriatelytrainedpriortoa`, `dfsa_newjoinerswillreceivetrainingassoonasreaso`, `dfsa_staffwillbesubjectedtoaprogrammeofcontinuo`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Any checked | `cr5f7_pleaseprovidedetailsofthefrequencyofongoing` | Show |
| None checked | Above field | Hide |

### Rule 3: Tested After Training
**Trigger:** `cr5f7_willstaffbetestedaftertraining`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_providedetailsofassessmentspassratesandpr` | Show |
| No (`_0`) | Above field | Hide |

### Rule 4: Training Provider Details
**Trigger:** `cr5f7_whoprovidesthetraining` (any selection)

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Any selected | `cr5f7_pleaseprovidedetails` | Show |
| None selected | Above field | Hide |

### Rule 5: Compliance Monitoring - Other
**Trigger:** `dfsa_rmc_compliancemonitoring_frequency`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `_4` (Other) | `cr5f7_compliancemonitoringdetails` | Show |
| Other values | Above field | Hide |

### Rule 6: Financial Crime Monitoring - Other
**Trigger:** `dfsa_rmc_financialcrimemonitoring_frequency`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `_4` (Other) | `cr5f7_financialcrimemonitoringdetails` | Show |
| Other values | Above field | Hide |

### Rule 7: Software to Screen Subjects (Mutually Exclusive)
**Trigger:** `dfsa_rmc_atauthorisationwilltheapplicantfirmhave`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_whichsoftwaresystemwillbeused_label` | Show |
| Yes (`_1`) | `cr5f7_providecompliancewithtargetedfinancialsanctio` | Hide |
| No (`_0`) | `cr5f7_providecompliancewithtargetedfinancialsanctio` | Show |
| No (`_0`) | `cr5f7_whichsoftwaresystemwillbeused_label` | Hide |

### Rule 8: Software System - Other
**Trigger:** `cr5f7_whichsoftwaresystemwillbeused` checkbox value `612320006`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `612320006` (Other) | `dfsa_whichsoftwaresystemwillbeusedotherpleasesp` | Show |
| Not checked | Above field | Hide |

### Rule 9: New Technologies in AML
**Trigger:** `cr5f7_newtechnologiesinamlframework`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_providedetailsonamlframework` | Show |
| No (`_0`) | Above field | Hide |

### Rule 10: Cash Acceptance
**Trigger:** `cr5f7_cashacceptanceinbusinessactivities`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_providedetailsoncashacceptance` | Show |
| No (`_0`) | Above field | Hide |

### Rule 11: Risk Assessment Identification
**Trigger:** `cr5f7_notinuseriskassessmentidentification`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_externalinternalrisksmanagement` | Show |
| No (`_0`) | Above field | Hide |

### Rule 12: Risk Advisor Appointed (Multiple Targets)
**Trigger:** `cr5f7_appointmentofriskadvisor`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | `cr5f7_providedetailsonriskadvisor` | Show |
| Yes (`_1`) | `dfsa_rmc_thegoverningbodyhassetariskappetitefo`, `dfsa_rmc_anassessmentofriskstogetherwiththeirma`, `dfsa_rmc_riskmanagementpolicieshavebeenpreparedth`, `dfsa_rmc_seniormanagementwillensuretheriskmanage` | Show |
| No (`_0`) | Above checkboxes | Hide |
| No (`_0`) | `cr5f7_providedetailsonriskadvisor` | Show (always) |

### Rule 13: Business Continuity Plan (Mutually Exclusive)
**Trigger:** `cr5f7_businesscontinuityandrecoveryplanconfirmation`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`_1`) | 5 BC/DR checkboxes | Show |
| Yes (`_1`) | `cr5f7_detailedexplanationforrecoveryplan` | Hide |
| No (`_0`) | 5 BC/DR checkboxes | Hide |
| No (`_0`) | `cr5f7_detailedexplanationforrecoveryplan` | Show |

---

## Notes
1. **No subgrids** - All fields are standard form controls
2. **Heavy self-certification** - 40+ checkbox confirmations
3. Multiple "Yes→Show details, No→Hide" patterns
4. Rule 2 uses OR logic across multiple checkboxes
5. Rules 7 and 13 create mutually exclusive field visibility
6. Rule 12 shows risk details regardless, but hides 4 additional checkboxes on "No"
7. No cross-step logic - all rules are self-contained within this step

