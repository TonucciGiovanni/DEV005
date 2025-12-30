# General Requirements Form - Step 2.2: Representative Office

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_gr_repoffice` |
| **Entity Display Name** | GR Representative Office |
| **Step Number** | 2.2 |
| **Step Name** | Representative Office |
| **Parent Form** | General Requirements Form |
| **Visibility Condition** | Shown when Operating a Representative Office is selected in Step 1.1 |

---

## Sections

### Section: title_introduction (Hidden)
- Hidden system fields

### Section: Self_Certify
- FAQs reviewed confirmation
- Marketing activities confirmation
- Financial Service restriction acknowledgment
- REP Rule compliance confirmations
- Board approval questions
- Document uploads (Board resolution, financial statements)

### Section: Unregulated Activities
- Unregulated activities question (trigger)
- Percentage of unregulated activities
- Types of unregulated activities
- Detail field for unregulated activities
- Telephone marketing approval confirmation

### Section: Marketing
- Marketing target selection (trigger)
- Percentage splits for existing/new clients
- FS_RepOffQ119 subgrid (significant existing clients)
- FS_RepOffQ120 subgrid (significant locations)
- General sectors multi-select
- "Please specify" for Other
- Investment/mutual funds marketing question (trigger)

### Section: Fund Marketing
- FS_RepOffQ123 subgrid (foreign funds criteria)

### Section: Restricted Speculative Investments (RSIs) Marketing
- RSI marketing question (trigger)
- RSI self-certification fields
- Upload fields

### Section: Designated_Funds (Hidden)
- FS_RepOffQ124 subgrid

### Section: Non-Designated_Fund (Hidden)
- FS_RepOffQ125 subgrid

### Section: DIFC_proposed_operations (Human Resources)
- FS_RepOffQ129 subgrid (staffing overview)
- Principal Representative role question (trigger)
- Details field

### Section: Business_Continuity_Planning
- BCP confirmation

### Section: Oversight_Support
- Individual's name, position, contact details
- Contact frequency question (trigger)
- "How frequently" field for Other
- FS_RepOffQ135 subgrid (support functions)

---

## Show/Hide Rules

### Rule 1: Unregulated Activities (Q115)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_willtheapplicantundertakeanyunregulatedac` |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_ro_whatpercentageofactivitieswillbeunregulat`, `dfsa_ro_pleasedetailtheunregulatedactivities`, `dfsa_pleaseconfirmthattheapplicantwillobtainprio`, `dfsa_ingeneralwhatwilltheseunregulatedactivitie` |

### Rule 2: Unregulated Activities Detail (Q115B)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ingeneralwhatwilltheseunregulatedactivitie` (multi-select) |
| **Condition** | 356960003 selected |
| **Action** | SHOW |
| **Target** | `dfsa_pleaseconfirmthattheapplicantwillobtainprio` |
| **Condition** | 356960004 selected |
| **Action** | SHOW |
| **Target** | `dfsa_ro_pleasedetailtheunregulatedactivities` |

### Rule 3: Marketing Target (Q117)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_towhomwilltheapplicantprovidemarketing` |
| **Option 612320000** | Existing Group clients only → Show Q119 subgrid, Hide Q120 subgrid, Hide percentage rows |
| **Option 612320001** | New introductions → Hide Q119 subgrid, Show Q120 subgrid, Hide percentage rows |
| **Option 612320002** | Mix → Show both subgrids, Show percentage rows |

### Rule 4: RSI Marketing (Q122)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_willtheapplicantmarketrestrictedspeculativ` |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target Fields** | RSI self-certification fields, upload fields, related party confirmation fields |

### Rule 5: Principal Representative Roles (Q123)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_isitintendedthattheprincipalrepresentativ` |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target Field** | `dfsa_pleaseprovidedetails` |

### Rule 6: Contact Frequency "Other" (Qxx)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_howfrequentlywillthisindividualcontactthe` |
| **Trigger Condition** | Other (356960004) |
| **Action** | SHOW |
| **Target Field** | `dfsa_ro_howfrequently` |

### Rule 7: Investment/Mutual Funds (Q125)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_ro_willtheapplicantmarketinvestmentmutualfu` |
| **Trigger Condition** | Yes (1) |
| **Action** | SHOW |
| **Target** | FS_RepOffQ123 subgrid, Fund Marketing section |

### Rule 8: Marketing Focus Sectors
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_whatgeneralsectorswillmarketingfocusuponpl` (multi-select) |
| **Condition** | 356960013 (Other) selected |
| **Action** | SHOW |
| **Target** | `dfsa_ro_pleasespecify` |
| **Condition** | 356960002 (Wealth) OR 356960003/356960007 (Advisory) selected |
| **Action** | SHOW |
| **Target** | Investment/mutual funds question, RSI section |
| **Condition** | Wealth AND Advisory both selected |
| **Action** | SHOW |
| **Target** | RSI Marketing section |

---

## Subgrids

| Subgrid ID | Target Entity | Description |
|------------|---------------|-------------|
| `FS_RepOffQ119` | `dfsa_fs_financial_services_repoffq119` | Significant existing Group clients |
| `FS_RepOffQ120` | `dfsa_fs_financial_services_repoffq120` | Significant marketing locations |
| `FS_RepOffQ123` | `dfsa_fs_financial_services_repoffq123` | Foreign Fund criteria |
| `FS_RepOffQ124` | `dfsa_fs_financial_services_repoffq124` | Designated Funds (hidden) |
| `FS_RepOffQ125` | `dfsa_fs_financial_services_repoffq125` | Non-Designated Funds (hidden) |
| `FS_RepOffQ129` | `dfsa_fs_financial_services_repoffq129` | Staffing overview |
| `FS_RepOffQ135` | `dfsa_fs_financial_services_repoffq135` | Support functions |

---

## Notes

1. **7 Subgrids** - Most subgrid-heavy step in the Focused Questions.
2. **Complex Marketing Logic** - Cascading rules based on marketing target and sector selections.
3. **Conditional Sections** - Multiple sections show/hide based on multi-select choices.
4. **Specific to Rep Office** - Only appears for Representative Office applications.

