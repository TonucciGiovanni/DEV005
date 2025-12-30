# Authorised Individual Principal Rep Form - Step 2.2: Applicant Qualifications

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 2.2 |
| **Step Name** | Applicant Qualifications |

---

## Show/Hide Rules

**No show/hide rules for this step.**

---

## Subgrids

This step contains **4 subgrids** for different qualification types:

### Subgrid 1: Higher Education
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_he_highereducation` |
| **Label** | Higher Education |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_he_fullnameofuniversity` | Full name of University | Text |
| `dfsa_he_titleofqualification` | Title of qualification | Text |
| `dfsa_he_generalclassificationofqualification` | General classification of qualification | Choice |
| `dfsa_he_dateofaward` | Date of Award | DateTime |

---

### Subgrid 2: Professional Qualifications
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_pq_professionalqualifications` |
| **Label** | Professional Qualifications |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_pq_fullnameofinstitute` | Full name of Institute | Text |
| `dfsa_pq_fullnameofqualification` | Full name of qualification | Text |
| `dfsa_pq_dateofaward` | Date of Award | DateTime |

---

### Subgrid 3: Other Relevant Qualifications
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_orq_otherrelevantqualifications` |
| **Label** | Other Relevant Qualifications |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_orq_fullnameofinstitute` | Full name of Institute | Text |
| `dfsa_orq_fullnameofqualification` | Full name of qualification | Text |
| `dfsa_orq_dateofaward` | Date of Award | DateTime |

---

### Subgrid 4: Current Professional Memberships
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_cpm_currentprofessionalmemberships` |
| **Label** | Current Professional Memberships |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_cpm_fullnameoforganisation` | Full name of organisation | Text |
| `dfsa_cpm_briefexplanationoforganisation` | Brief Explanation of organisation | Text |
| `dfsa_cpm_dateofadmissionmembership` | Date of admission/membership | DateTime |

---

## Key Fields

### Field: dfsa_aiprf_epqe_yearsexperiencedoesthecandidat
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_aiprf_epqe_yearsexperiencedoesthecandidat` |
| **Display Name** | How many years' experience does the candidate have? |
| **Data Type** | Choice (Picklist) |
| **Required** | Yes |

#### Picklist Options
| Value | Label |
|-------|-------|
| 356960000 | Less than 1 year |
| 356960001 | 1 to 2 years |
| 356960002 | 2 to 3 years |
| 356960003 | 3 to 5 years |
| 356960004 | More than 5 years |

---

## Notes

- Captures educational and professional qualifications.
- Four separate subgrids for different qualification categories.
- Certificate uploads available for each qualification.

