# General Requirements Form - Step 1.3: Permissions

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 1.3 |
| **Step Name** | Permissions |

---

## Show/Hide Rules Summary

This step has **complex show/hide logic** for sector-specific sections:

| # | Trigger Field | Condition | Action | Target |
|---|---------------|-----------|--------|--------|
| 1 | Rep Office (Step 1.1) | Yes | HIDE | All sector sections |
| 2 | `cr5f7_hastheapplicantreceivedlegaladviceinrelatio` | Yes (1) | SHOW | Legal advice fields |
| 3 | `dfsa_3_financialservicesbusinesssectors` | Banking (356960000) | SHOW | Banking section |
| 4 | `dfsa_3_financialservicesbusinesssectors` | Insurance General (356960001) | SHOW | Insurance General section |
| 5 | `dfsa_3_financialservicesbusinesssectors` | Insurance Life (356960002) | SHOW | Insurance Life section |
| 6 | `dfsa_3_financialservicesbusinesssectors` | EMPS (356960003) | SHOW | EMPS section |
| 7 | `dfsa_3_financialservicesbusinesssectors` | Money Services (356960004) | SHOW | Money Services section |
| 8 | `cr5f7_doyouwanttoaddarestriction` | Yes (1) | SHOW | Restriction type question |
| 9 | `cr5f7_doyouconsidertheproposedrestrictiontobesta` | Standard (612320000) | SHOW | Standard restrictions |
| 10 | `cr5f7_doyouconsidertheproposedrestrictiontobesta` | Non-standard (612320001) | SHOW | Non-standard field |
| 11 | `cr5f7_doyouwanttoaddalicenseendorsement` | Yes (1) | SHOW | License endorsement selection |
| 12 | FSA checkboxes (8, 9, 10) | Selected | SHOW | Islamic endorsement options |

---

## Show/Hide Rules Detail

### Rule 1: Rep Office Master Switch (Cross-Step)
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_willtheapplicantbeapplyingforthefinancials` (from Step 1.1) |
| **Trigger Condition** | Yes (true) |
| **Action** | HIDE |
| **Target Sections** | Sector, Banking, Insurance General, Insurance Life, EMPS, Money Services, Restrictions, Endorsement |

### Rule 2: Legal Advice
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_hastheapplicantreceivedlegaladviceinrelatio` |
| **Display Name** | Has the applicant received legal advice in relation to this application? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Rows** | Legal Advice table rows 2-7 (firm name, author, upload fields) |

### Rules 3-7: Sector-Based Section Visibility
| Trigger Field | Value | Section Shown |
|---------------|-------|---------------|
| `dfsa_3_financialservicesbusinesssectors` | 356960000 | Banking_and_investment_business |
| `dfsa_3_financialservicesbusinesssectors` | 356960001 | Insurance_business_General |
| `dfsa_3_financialservicesbusinesssectors` | 356960002 | Insurance_business_Life |
| `dfsa_3_financialservicesbusinesssectors` | 356960003 | EMPS |
| `dfsa_3_financialservicesbusinesssectors` | 356960004 | Money_Services_Business |

### Rules 8-10: Restrictions Cascading
| Property | Value |
|----------|-------|
| **Trigger Field 1** | `cr5f7_doyouwanttoaddarestriction` |
| **Display Name** | Do you want to add a restriction? |
| **Yes (1)** | Show restriction type question |
| **Trigger Field 2** | `cr5f7_doyouconsidertheproposedrestrictiontobesta` |
| **Standard (612320000)** | Show standard restrictions multi-select |
| **Non-standard (612320001)** | Show non-standard text field |

### Rule 11: License Endorsement
| Property | Value |
|----------|-------|
| **Trigger Field** | `cr5f7_doyouwanttoaddalicenseendorsement` |
| **Display Name** | Do you want to add a license endorsement? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_licenceendorsementselection` |

### Rule 12: Islamic Business Endorsement Options
| Property | Value |
|----------|-------|
| **Trigger Fields** | `dfsa_3_banking_insuranceintermediation`, `dfsa_3_banking_insurancemanagement`, `dfsa_3_banking_managingacollectiveinvestmentfund` |
| **Condition** | If 356960000 (Islamic Financial Business) is selected |
| **Action** | Show specific endorsement items (5, 6) |

---

## Sections

### Legal_Advice
| Property | Value |
|----------|-------|
| **Section Name** | `Legal_Advice` |
| **Label** | Legal Advice |
| **Conditional Fields** | Firm name, Author, Upload (shown when Yes) |

### Sector
| Property | Value |
|----------|-------|
| **Section Name** | `Sector` |
| **Label** | Sector Selection |
| **Contains** | `dfsa_3_financialservicesbusinesssectors` (radio buttons) |

### Banking_and_investment_business
| Property | Value |
|----------|-------|
| **Visibility** | Sector = Banking (356960000) |
| **Contains** | Financial service type selections |

### Insurance_business_General
| Property | Value |
|----------|-------|
| **Visibility** | Sector = Insurance General (356960001) |
| **Contains** | General insurance class selections |

### Insurance_business_Life
| Property | Value |
|----------|-------|
| **Visibility** | Sector = Insurance Life (356960002) |
| **Contains** | Life insurance class selections |

### EMPS
| Property | Value |
|----------|-------|
| **Visibility** | Sector = EMPS (356960003) |
| **Contains** | Employee Money Purchase Scheme fields |

### Money_Services_Business
| Property | Value |
|----------|-------|
| **Visibility** | Sector = Money Services (356960004) |
| **Contains** | Money services type selections |

### Restrictions to a Licence
| Property | Value |
|----------|-------|
| **Contains** | Standard/Non-standard restriction fields |
| **Cascading** | Yes → Type → Fields |

### Licence Endorsement
| Property | Value |
|----------|-------|
| **Contains** | Multi-select endorsement options |
| **Dynamic Items** | Islamic items based on FSA selections |

---

## Key Picklist Options

### dfsa_3_financialservicesbusinesssectors
| Value | Label |
|-------|-------|
| 356960000 | Banking / Investment Business |
| 356960001 | Insurance Business (General) |
| 356960002 | Insurance Business (Life) |
| 356960003 | Employee Money Purchase Scheme |
| 356960004 | Money Services Business |

### cr5f7_doyouconsidertheproposedrestrictiontobesta
| Value | Label |
|-------|-------|
| 612320000 | Standard |
| 612320001 | Non-standard |

### cr5f7_licenceendorsementselection (Items)
| Item | Description |
|------|-------------|
| Item 1-4 | Standard endorsements |
| Item 5 | Islamic Financial Business (Insurance) - shown if FSA8/9 selected |
| Item 6 | Islamic Financial Business (Funds) - shown if FSA10 selected |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- **Cross-step dependency** on Rep Office value from Step 1.1.
- **Mutually exclusive sections** based on sector selection (only one sector section visible at a time).
- **Cascading restrictions logic** with standard/non-standard options.
- **Dynamic license endorsement** items based on Islamic Financial Business selections.
- "Select All" functionality removed from license endorsement multi-select.
- Uses API fetch to get Rep Office value on page load.

