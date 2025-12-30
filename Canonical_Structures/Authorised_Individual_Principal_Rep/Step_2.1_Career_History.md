# Authorised Individual Principal Rep Form - Step 2.1: Career History

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 2.1 |
| **Step Name** | Career History |

---

## Sections

### Section: title_specific_information
| Property | Value |
|----------|-------|
| **Section Name** | `title_specific_information` |
| **Visible** | true |

### Section: Career History
| Property | Value |
|----------|-------|
| **Section Name** | `career_history_matrix` |
| **Label** | Career History (Last 10 Years) |
| **Visible** | true |

---

## Show/Hide Rules

**No show/hide rules for this step.**

This step contains file upload validation only.

---

## Subgrids

### Subgrid: Career History (career_history_matrix)
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_aiprf_careerhistory` |
| **Label** | Career History |
| **Description** | Full details of candidate's career activities covering the last ten years |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_aiprf_ch_datefrom` | Date from | DateTime |
| `dfsa_aiprf_ch_dateto` | Date to | DateTime |
| `dfsa_aiprf_ch_activity` | Activity | Choice |
| `dfsa_aiprf_ch_activitiesundertakenbyemployer` | Activities undertaken by (employer) | Text |
| `dfsa_aiprf_ch_detailsofyouractivitieswith` | Please provide details of your activities with | Text |
| `dfsa_aiprf_ch_buildingnamenumber` | Building name/number | Text |
| `dfsa_aiprf_ch_city` | City | Text |
| `dfsa_aiprf_ch_contactpersonwithinemployer` | Contact person within employer | Text |
| `dfsa_aiprf_ch_contactemailaddress` | Contact Email Address | Text |
| `dfsa_aiprf_ch_contacttelephonenumber` | Contact Telephone Number | Text |

---

## File Uploads

### Field: dfsa_aiprf_ch_curriculumvitae
| Property | Value |
|----------|-------|
| **Display Name** | Curriculum Vitae |
| **Data Type** | File |
| **Allowed Extensions** | jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, xls, txt, xlsx, pdf |

### Field: dfsa_aiprf_ch_jobdescription
| Property | Value |
|----------|-------|
| **Display Name** | Job Description |
| **Data Type** | File |
| **Allowed Extensions** | jpg, jpeg, png, gif, mp4, mov, wmv, doc, docx, xls, txt, xlsx, pdf |

---

## Notes

- Captures 10-year career history.
- Any gaps of more than one month must be explained (career break, unemployment, etc.).
- CV and job description file uploads with validation.
- Subgrid entries for each employment period.

