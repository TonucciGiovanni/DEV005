# Representative Office Authorisation Form - Step 3.1: Fit and Proper

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_representativeofficeauthorisationformsd` |
| **Entity Display Name** | Representative Office Authorisation Form |
| **Step Number** | 3.1 |
| **Step Name** | Fit and Proper |

---

## Show/Hide Rules Summary

This step has **10 show/hide rules** - all following the same pattern: if the question is answered "Yes", show the explanation field.

| # | Trigger Field | Condition | Action | Target Field |
|---|---------------|-----------|--------|--------------|
| 1 | `dfsa_roaf_istheapplicantoranymemberofup` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexplanation` |
| 2 | `dfsa_roaf_upbeenconvictedorfoundguiltybyany` | Yes (356960001) | SHOW | `cr5f7_roaf_leaseprovidedetailedexplanatione` |
| 3 | `dfsa_roaf_upbeenthesubjectofdisciplinary` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailede` |
| 4 | `dfsa_roaf_upcontravenedanyprovisionoffinancial` | Yes (356960001) | SHOW | `dfsa_roaf_provideadetailedexpcontravened` |
| 5 | `dfsa_roaf_upbeenrefusedorhadarestrictionplaced` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexprefused` |
| 6 | `dfsa_roaf_upbeenthesubjectofanadversefinding` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexpsubject` |
| 7 | `dfsa_roaf_upbeencensureddisciplinedcriticised` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexpcensured` |
| 8 | `dfsa_roaf_upreceivedawarningwhetherpublic` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexpreceived` |
| 9 | `dfsa_roaf_upwithdrawnorbeenrequestedtowithdraw` | Yes (356960001) | SHOW | `dfsa_roaf_pleaseprovideadetailedexpwithdrawn` |
| 10 | `dfsa_roaf_upthesubjectofanycomplaintsinthepast` | Yes (356960001) | SHOW | `dfsa_roaf_pleasestatenumbercomplaintsreceived` |
| 11 | `dfsa_roaf_isthereanyotherinformationapplicant` | Yes (1) | SHOW | `dfsa_roaf_pleaseprovideadetailedexpother` |

---

## Show/Hide Rules Detail

### Rule 1: Member of Group under Investigation
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_istheapplicantoranymemberofup` |
| **Display Name** | Is the applicant or any member of its Group under investigation? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexplanation` |

### Rule 2: Convicted or Found Guilty
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upbeenconvictedorfoundguiltybyany` |
| **Display Name** | Been convicted or found guilty by any court? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `cr5f7_roaf_leaseprovidedetailedexplanatione` |

### Rule 3: Subject of Disciplinary Proceedings
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upbeenthesubjectofdisciplinary` |
| **Display Name** | Been the subject of disciplinary proceedings? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailede` |

### Rule 4: Contravened Financial Services Law
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upcontravenedanyprovisionoffinancial` |
| **Display Name** | Contravened any provision of financial services law? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_provideadetailedexpcontravened` |

### Rule 5: Refused or Restriction Placed
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upbeenrefusedorhadarestrictionplaced` |
| **Display Name** | Been refused or had a restriction placed? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexprefused` |

### Rule 6: Subject of Adverse Finding
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upbeenthesubjectofanadversefinding` |
| **Display Name** | Been the subject of an adverse finding? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexpsubject` |

### Rule 7: Censured, Disciplined, or Criticised
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upbeencensureddisciplinedcriticised` |
| **Display Name** | Been censured, disciplined, or criticised? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexpcensured` |

### Rule 8: Received a Warning
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upreceivedawarningwhetherpublic` |
| **Display Name** | Received a warning (whether public or private)? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexpreceived` |

### Rule 9: Withdrawn Application
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upwithdrawnorbeenrequestedtowithdraw` |
| **Display Name** | Withdrawn (or been requested to withdraw) an application? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexpwithdrawn` |

### Rule 10: Subject of Complaints
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_upthesubjectofanycomplaintsinthepast` |
| **Display Name** | The subject of any complaints in the past year? |
| **Trigger Condition** | Value = "356960001" (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleasestatenumbercomplaintsreceived` |

### Rule 11: Other Information
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_roaf_isthereanyotherinformationapplicant` |
| **Display Name** | Is there any other information? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_roaf_pleaseprovideadetailedexpother` |

---

## Key Picklist Options (Common Pattern)

All "Fit and Proper" question fields use the same picklist:
| Value | Label |
|-------|-------|
| 356960000 | No |
| 356960001 | Yes |

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This step captures fit and proper declarations.
- All questions follow the same pattern: Yes/No with conditional explanation field.
- The picklist value "356960001" represents "Yes" (not 1).
- File upload available for supporting documents.
- **Important**: Each question's explanation field is shown independently. There is no cumulative OR logic.

