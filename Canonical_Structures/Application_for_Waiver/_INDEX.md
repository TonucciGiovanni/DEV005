# Application for Waiver Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Form Name** | Application for Waiver |
| **Main Entity** | `cr5f7_applicationforawaiver` |
| **Total Steps** | 8 |
| **Subgrid Entities** | 2 |

---

## Steps Summary

| Step | Name | Fields | Subgrids | Show/Hide Rules |
|------|------|--------|----------|-----------------|
| 0.1 | [Application Guidelines](Step_0.1_Application_Guidelines.md) | 4 | 0 | 0 |
| 0.2 | [DIFC Disclosure](Step_0.2_DIFC_Disclosure.md) | 3 | 0 | 0 |
| 0.3 | [Requestor Information](Step_0.3_Requestor_Information.md) | 8 | 0 | 0 |
| 1.1 | [Requirement](Step_1.1_Requirement.md) | 16 | 1 | 5 (main) + 4 (subgrid) |
| 1.2 | [Specific Details](Step_1.2_Specific_Details.md) | 7 | 1 | 4 |
| 1.3 | [Additional Information](Step_1.3_Additional_Information.md) | 6 | 0 | 2 |
| 2.1 | [Declaration](Step_2.1_Declaration.md) | 13 | 0 | 2 |
| 2.2 | [Fees](Step_2.2_Fees.md) | 3 | 0 | 0 |

---

## Entities

### Main Entity: cr5f7_applicationforawaiver
| Property | Value |
|----------|-------|
| **Display Name** | Application for a Waiver |
| **Total Fields** | 80+ (from Excel) |
| **Fields with Picklists** | 20+ |

### Subgrid Entities

#### dfsa_awf_waiversubgrid (Waiver Rules - Step 1.1)
| Property | Value |
|----------|-------|
| **Display Name** | AWF_WaiverSubgrid |
| **Purpose** | Capture waiver/modification rules selection |
| **Key Fields** | Module, Section, Sub Section, Requirement, Precedent Relief |

#### dfsa_afw_risksubgrid (Risk Assessment - Step 1.2)
| Property | Value |
|----------|-------|
| **Display Name** | AFW_RiskSubgrid |
| **Purpose** | Capture risks and mitigations |
| **Key Fields** | Risk Identified, Risk Mitigation |

---

## Key Picklist Values Reference

### cr5f7_whatisthemainreasonforthisapplication
| Value | Label |
|-------|-------|
| 612320000 | To renew an existing waiver/modification |
| 612320001 | To amend an existing waiver/modification |
| 612320002 | To apply for a new waiver/modification |

### dfsa_aw_areyouapplyingforoneofthebelowwaivers
| Value | Label |
|-------|-------|
| 356960000 | Yes |
| 356960001 | No (Default) |

### dfsa_aw_whichstandardwaiverareyouapplyingfor
| Value | Label |
|-------|-------|
| 356960000 | PIN Rules 4.3.2 to 4.3.4, Rule 6.2.4 and Chapter 7 |
| 356960001 | GEN Rule 7.5.2 |
| 356960002 | GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| 356960003 | GEN Rule 7.5.2 and AML Rule 11.2.1(3) |
| 356960004 | Articles 11(1) and 14 of the Markets Law, GEN Rule 3.1.2 and MKT Rule 2.1.1 |
| 356960005 | CIR Rule 13.2.1 |

### dfsa_module (Subgrid - Module Selection)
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

### dfsa_requirement (Subgrid - Waiver Type)
| Value | Label |
|-------|-------|
| 356960000 | Waived completely |
| 356960001 | Modified |

---

## Show/Hide Logic Summary

### Main Form Condition Flags
1. `cr5f7_whatisthemainreasonforthisapplication` → Controls visibility of notice selection vs. new application flow
2. `dfsa_aw_areyouapplyingforoneofthebelowwaivers` → Controls visibility of standard waiver selector
3. `dfsa_aw_whichstandardwaiverareyouapplyingfor` → Controls which waiver description field is shown
4. `cr5f7_areyoucontentforthewaivermodificationnotice` → Controls visibility of reasons field
5. `dfsa_isthereanyotherinformationyouwouldliketos` → Controls visibility of additional info fields
6. `cr5f7_2isthereanyotherinformationyouwouldlike` → Controls visibility of text area
7. `cr5f7_pleasecheckifyouwanttouploadanonelectroni` → Controls visibility of signature upload

### Subgrid Condition Flags (dfsa_awf_waiversubgrid)
1. `dfsa_requirement` → Controls which explanation field is shown (Waived vs Modified)
2. `dfsa_precedentrelief` → Controls visibility of precedent details

---

## Read-Only Fields

The following fields are pre-populated and read-only in Step 0.3:
- `cr5f7_firmname`
- `cr5f7_firmnumber`
- `cr5f7_nameofpersonmakingthesubmis`
- `cr5f7_position`
- `cr5f7_emailaddress`
- `cr5f7_contacttelephonenumber`

---

## Notes for CRM Script Generation

1. **Initial State**: Most conditional fields should be hidden on form load
2. **Cascading Logic**: Step 1.1 has 3-level cascading logic that must be handled in order
3. **Subgrid Events**: Subgrid create/update forms need their own show/hide handlers
4. **Boolean Values**: In Power Pages, "0" = No/False, "1" = Yes/True
5. **Picklist Values**: All picklist values from Excel are included for accurate mapping

## Notes for PDF Export

1. All field labels and values should be exportable
2. Conditional fields should only appear in PDF if they were visible/filled
3. Subgrid data should be included as tables in the export
4. Declaration picklists show only "I confirm/declare/understand" options

