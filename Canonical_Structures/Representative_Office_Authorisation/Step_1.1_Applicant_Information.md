# Representative Office Authorisation Form - Step 1.1: Applicant Information

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 1.1 |
| **Step Name** | Applicant Information |

---

## Show/Hide Rules Summary

This step has **10 show/hide rules**:

| # | Trigger Field | Condition | Action | Target Fields/Sections |
|---|---------------|-----------|--------|------------------------|
| 1 | `dfsa_roaf_sd_ci_avetheboarddirectorsapproved` | Yes (1) | SHOW | Board resolution upload section |
| 2 | `dfsa_roaf_sd_ihog_repofficeestablished` | No (0) | SHOW | `dfsa_roaf_sd_ihog_providorepofficejurisdiction` |
| 3 | `dfsa_roaf_sd_ri_applicantfromajurisdiction` | Yes (1) | SHOW | Regulator picklist, regulated financial services |
| 3b | `dfsa_roaf_sd_ri_applicantfromajurisdiction` | No (0) | SHOW | `dfsa_roaf_sd_ri_detailswhomregapplicant` |
| 4 | 6 financial statement fields | Any = No (0) | SHOW | `dfsa_roaf_sd_fi_finstatoverviewselected` |
| 5 | `dfsa_roaf_sd_dp_dapplicantalready` | Yes (1) | SHOW | Office details (number, building, district, phone, shared) |
| 6 | `dfsa_roaf_sd_dp_willofficesharedentity` | Yes (1) | SHOW | Shared office details |
| 7 | `dfsa_roaf_sd_dp_objectionletterreceivedfrom` | Yes (1) | SHOW | No objection letter upload |
| 8 | `dfsa_roaf_sd_pa_firmusingprofessionaladviser` | Yes (1) | SHOW | Professional adviser details |
| 9 | `dfsa_roaf_sd_mddr_willapplicantrequireanydfsa` | Yes (1) | SHOW | DFSA contact section |

---

## Show/Hide Rules Detail

### Rule 1: Board Directors Approved
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_ci_avetheboarddirectorsapproved` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target** | `table[data-name='Please_upload_Board_resolution_any_associated_documents']` |

### Rule 2: Representative Office Established
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_ihog_repofficeestablished` |
| **Trigger Condition** | Value = 0 (No) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_sd_ihog_providorepofficejurisdiction` |

### Rule 3: Applicant from Recognized Jurisdiction
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_ri_applicantfromajurisdiction` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_sd_ri_pleaseselectaregulatorfromthe`, `dfsa_roaf_sd_ri_applicantregabovefinancial` |
| **Also** | HIDE `dfsa_roaf_sd_ri_detailswhomregapplicant` |

### Rule 4: Financial Statement Overview (Composite Rule)
| Property | Value |
|----------|-------|
| **Trigger Fields** | `dfsa_roaf_sd_fi_financialstatementsaudited`, `dfsa_roaf_sd_fi_auditorhasgivenanunqualified`, `dfsa_roaf_sd_fi_representrecentlyconcludedfin`, `dfsa_roaf_sd_fi_firmconsideredgoingconcern`, `dfsa_roaf_sd_fi_statementfinancialposition`, `dfsa_roaf_sd_fi_sufficientfundsexisttosupport` |
| **Trigger Condition** | ANY field = 0 (No) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_sd_fi_finstatoverviewselected` |

### Rule 5: DIFC Premises
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_dp_dapplicantalready` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_sd_dp_officenumber`, `dfsa_roaf_sd_dp_building`, `dfsa_roaf_sd_dp_difcdistrict`, `dfsa_roaf_sd_dp_officetelephonenumber`, `dfsa_roaf_sd_dp_willofficesharedentity` |

### Rule 6: Office Shared with Entity
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_dp_willofficesharedentity` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_sd_dp_willofficesharedgroupentity`, `dfsa_roaf_sd_dp_objectionletterreceivedfrom` |

### Rule 7: No Objection Letter
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_dp_objectionletterreceivedfrom` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_sd_dp_uploadthenoobjectionletter` |

### Rule 8: Professional Adviser
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_pa_firmusingprofessionaladviser` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | `dfsa_roaf_sd_pa_selectotheriftheadvisersdetail`, `dfsa_roaf_sd_pa_contactname`, `dfsa_roaf_sd_pa_contactemail`, `dfsa_roaf_sd_pa_contacttelephonenumber`, `dfsa_roaf_sd_pa_wouldlikecopycorrespondence`, `dfsa_roaf_sd_pa_otherpleasespecify` |

### Rule 9: DFSA Rule Modification
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_sd_mddr_willapplicantrequireanydfsa` |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Section** | `table[data-name='please_contact_the_DFSA_before_submitting']` |

---

## Key Picklist Options

### dfsa_roaf_sd_ri_pleaseselectaregulatorfromthe (Regulator List)
| Value | Label |
|-------|-------|
| 612320014 | ADGM, Financial Services Regulatory Authority (FSRA) |
| 356960000 | ASIC, Australia |
| 356960001 | Australian Prudential Regulatory Authority (APRA) |
| 356960002 | Autoriti Monetari Brunei Darussalam (AMBD) |
| 356960003 | BaFin, Germany |
| ... | (many more regulators) |

### dfsa_generallegalstatus
| Value | Label |
|-------|-------|
| 356960000 | Company |
| 356960001 | Partnership |
| 356960002 | Trust |

### dfsa_headoffice (Information about Head office)
| Value | Label |
|-------|-------|
| 356960001 | 10-25 |
| 356960002 | 26-50 |
| 356960003 | 51-100 |
| 356960004 | 101-500 |
| 356960005 | More than 500 |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is a complex step with many conditional fields.
- Multiple cascading show/hide rules exist (e.g., DIFC premises → shared office → no objection letter).
- The financial statement overview rule is composite - shows if ANY of 6 fields is "No".
- File uploads have validation for allowed file types (images, videos, documents, PDF).

