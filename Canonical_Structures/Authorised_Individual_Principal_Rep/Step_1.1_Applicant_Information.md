# Authorised Individual Principal Rep Form - Step 1.1: Applicant Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 1.1 |
| **Step Name** | Applicant Information |

---

## Show/Hide Rules Summary

This step has **5 show/hide rules**:

| # | Trigger Field | Condition | Action | Target Fields |
|---|---------------|-----------|--------|---------------|
| 1 | `dfsa_aiprf_iac_hasthecandidatepreviouslyheld` | Yes (1) | SHOW | Candidate selection fields |
| 2 | `dfsa_aiprf_iac_hasthecandidateeverusedother` | Yes (1) | SHOW | Other names fields |
| 3 | `dfsa_aiprf_iac_forhowlonghasthecandidateresid` | No (0) | SHOW | Previous address fields |
| 4 | `dfsa_aiprf_iac_pleaseselectthelicensedfunction` | Value-based | SHOW/HIDE | Various function-related fields |
| 5 | `dfsa_aiprf_iac_doesthecandidateholdor` | Yes (1) | SHOW | Regulator fields and matrix |

---

## Show/Hide Rules Detail

### Rule 1: Previously Held Position
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_iac_hasthecandidatepreviouslyheld` |
| **Display Name** | Has the candidate previously held an Authorised Individual status with the DFSA? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_aiprf_iac_pleaseselectcadidatefromthelist`, `dfsa_aiprf_iac_pleaseselectcandidateup` |

### Rule 2: Other Names Used
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_iac_hasthecandidateeverusedother` |
| **Display Name** | Has the candidate ever used other names? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_aiprf_iac_stateothernames`, `dfsa_aiprf_iac_datenamechanged`, `dfsa_aiprf_iac_reasonforchangeofname` |

### Rule 3: Residence Duration (Less than 3 years)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_iac_forhowlonghasthecandidateresid` |
| **Display Name** | For how long has the candidate resided at their current address? |
| **Trigger Condition** | Value = 0 (Less than 3 years) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_aiprf_iac_fhlbuildingnamenumber`, `dfsa_aiprf_iac_fhlstreetname`, `dfsa_aiprf_iac_fhldistrict`, `dfsa_aiprf_iac_fhlcity`, `dfsa_aiprf_iac_fhlpostcodepobox` |

### Rule 4: Licensed Function Selection (Cascading)
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_iac_pleaseselectthelicensedfunction` |
| **Display Name** | Please select the Licensed Function to be carried out |
| **Trigger Condition 1** | Value = "356960003" (Responsible Officer) → SHOW: Name fields (A, B, C) |
| **Trigger Condition 2** | Value ≠ "356960003" and value exists → SHOW: Mandatory function checkboxes |
| **Trigger Condition 3** | Value = "356960000" or "356960001" (Director/Partner) → SHOW: Executive/Non-executive question |

#### Licensed Function Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | License Director |
| 356960001 | Licensed Partner |
| 356960002 | Senior Manager |
| 356960003 | Responsible Officer |

### Rule 5: Holds Authorised Individual Status
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_iac_doesthecandidateholdor` |
| **Display Name** | Does the candidate hold or has held an authorised individual status with another financial services regulator? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_aiprf_iac_regulator`, `dfsa_aiprf_iac_datestarted` |
| **Target Section** | `table[data-name='career_history_matrix']` |

---

## Key Picklist Options

### dfsa_aiprf_iac_pleaseselectthelicensedfunction
| Value | Label |
|-------|-------|
| 356960000 | License Director |
| 356960001 | Licensed Partner |
| 356960002 | Senior Manager |
| 356960003 | Responsible Officer |

### dfsa_aiprf_iac_willthecandidatebeanexecutive
| Value | Label |
|-------|-------|
| 356960000 | Executive |
| 356960001 | Non Executive |

### dfsa_aiprf_iac_regulator (Partial List)
| Value | Label |
|-------|-------|
| 356960000 | ASIC, Australia |
| 356960001 | Australian Prudential Regulatory Authority (APRA) |
| 356960002 | Autoriti Monetari Brunei Darussalam (AMBD) |
| 356960003 | BaFin, Germany |
| ... | (many more regulators) |

---

## Subgrids

### Subgrid 1: Information about the Candidate
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_aiprf_informationaboutthecandidat` |
| **Label** | Information about the candidate |

#### Subgrid Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_aiprf_iac_name` | Name | Text |
| `dfsa_aiprf_iac_nameasitappearsin` | Name, as it appears in the principal passport | Text |
| `dfsa_aiprf_iac_title` | Title | Choice |
| `dfsa_aiprf_iac_dateofbirth` | Date of birth | DateTime |
| `dfsa_aiprf_iac_placeofbirth` | Place of birth | Text |
| `dfsa_aiprf_iac_nocitizenships` | No. citizenships | Choice |
| `dfsa_aiprf_iac_othernames` | Other names | Text |
| `dfsa_aiprf_iac_uaeresident` | UAE resident | Two Options |

### Subgrid 2: Information about the Candidate (Citizenships)
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_aiprf_informationaboutth_1` |
| **Label** | Citizenships held by the candidate |

---

## Notes

- This step captures detailed candidate information.
- Licensed Function selection triggers cascading show/hide logic.
- UAE residency is required for certain functions (SEO, CO, MLRO, Principal Rep).
- Multiple subgrids for candidate and citizenship information.

