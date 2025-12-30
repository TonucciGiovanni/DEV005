# Authorised Individual Principal Rep Form - Step 2.4: Fit and Proper

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 2.4 |
| **Step Name** | Fit and Proper |

---

## Show/Hide Rules Summary

This step has **19 cascading show/hide rules** following a two-tier pattern:

**Tier 1**: Primary question (Has the candidate ever...) → Shows secondary question
**Tier 2**: Secondary question (Yes/No) → Shows explanation field + upload section

| # | Tier 1 Trigger | Tier 2 Trigger | Target |
|---|----------------|----------------|--------|
| 1 | `dfsa_aiprf_fpq_hasthecandidateever` | `dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany` | Explanation + Upload |
| 2 | - | `dfsa_aiprf_fpq_beenthesubjectofdisciplinary` | Explanation + Upload |
| 3 | - | `dfsa_aiprf_fpq_contravenedanyprovisionoffina` | Explanation + Upload |
| 4 | - | `dfsa_aiprf_fpq_beenrefusedorrestrictedtheright` | Explanation + Upload |
| 5 | - | `dfsa_aiprf_fpq_beendismissedorrequestedtoresig` | Explanation + Upload |
| 6 | - | `dfsa_aiprf_fpq_beenconcernedwiththemanagement` | Explanation + Upload |
| 7 | - | `dfsa_aiprf_fpq_beenthesubjectofanadversefind` | Explanation + Upload |
| 8 | - | `dfsa_aiprf_fpq_beenthesubjectanadversefind` | Explanation + Upload |
| 9 | - | `dfsa_aiprf_fpq_beenthesubjectofanorderof` | Explanation + Upload |
| 10 | - | `dfsa_aiprf_fpq_beenadirectororconcernedin` | Explanation + Upload |
| 11 | - | `dfsa_aiprf_fpq_beenapartnerorconcernedinthe` | Explanation + Upload |
| 12 | - | `dfsa_aiprf_fpq_beenthesubjectofacomplaintin` | Explanation + Upload |
| 13 | - | `dfsa_aiprf_fpq_beencensureddisciplinedcriticis` | Explanation + Upload |
| 14 | - | `dfsa_aiprf_fpq_receivedawarningwhetherpubli` | Explanation + Upload |
| 15 | - | `dfsa_aiprf_fpq_thesubjectofanycriminal` | Explanation + Upload |
| 16 | - | `dfsa_aiprf_fpq_thesubjectofanyproceedings` | Explanation + Upload |
| 17 | - | `dfsa_aiprf_fpq_apartytoanycivilproceeding` | Explanation + Upload |
| 18 | - | `dfsa_aiprf_fpq_thesubjectofanyinvestigation` | Explanation + Upload |
| 19 | - | `dfsa_aiprf_fpq_isthereanyotherinformation` | Explanation + Upload |

---

## Show/Hide Rules Detail

### Rule 1: Primary Question - Criminal/Civil/Regulatory
| Property | Value |
|----------|-------|
| **Trigger Field** | `dfsa_aiprf_fpq_hasthecandidateever` |
| **Display Name** | Has the candidate ever been involved in criminal, civil, or regulatory matters? |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Field** | `dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany` |

### Rule 2-19: Secondary Questions (All follow same pattern)

Each secondary question follows this pattern:

| Property | Value |
|----------|-------|
| **Trigger Field** | Secondary question field (e.g., `dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany`) |
| **Trigger Condition** | Value = 1 (Yes) |
| **Action** | SHOW |
| **Target Fields** | Corresponding explanation field (e.g., `dfsa_aiprf_fpq_pleaseprovideadetailedexplce`) |
| **Target Section** | `table[data-name='please_upload_any_relevant']` (Document upload) |

---

## Fit and Proper Questions (Tier 2)

### Criminal/Civil/Regulatory Questions
1. **Been convicted or found guilty by any court** → `dfsa_aiprf_fpq_pleaseprovideadetailedexplce`
2. **Been the subject of disciplinary proceedings** → `dfsa_aiprf_fpq_provideadetailedexplanationce02`
3. **Contravened any provision of financial services law** → `dfsa_aiprf_fpq_provideadetailedexplanationce03`
4. **Been refused or restricted the right to carry on business** → `dfsa_aiprf_fpq_provideadetailedexplanationce04`
5. **Been dismissed or requested to resign from employment** → `dfsa_aiprf_fpq_provideadetailedexplanationce05`
6. **Been concerned with the management of a company that went into insolvency** → `dfsa_aiprf_fpq_provideadetailedexplanationce06`
7. **Been the subject of an adverse finding in civil proceedings** → `dfsa_aiprf_fpq_provideadetailedexplanationce07`
8. **Been the subject of an adverse finding by a professional body** → `dfsa_aiprf_fpq_provideadetailedexplanationce08`
9. **Been the subject of an order of disqualification** → `dfsa_aiprf_fpq_provideadetailedexplanationce09`
10. **Been a director or concerned in the management of a company that has been censured** → `dfsa_aiprf_fpq_provideadetailedexplanationce10`
11. **Been a partner or concerned in the management of a partnership that has been censured** → `dfsa_aiprf_fpq_provideadetailedexplanationce11`
12. **Been the subject of a complaint in relation to financial services** → `dfsa_aiprf_fpq_provideadetailedexplanationce12`
13. **Been censured, disciplined, criticised, or the subject of a court order** → `dfsa_aiprf_fpq_provideadetailedexplanationce13`
14. **Received a warning (whether public or private)** → `dfsa_aiprf_fpq_provideadetailedexplanationce14`

### Current/Pending Matters
15. **The subject of any criminal proceedings** → `dfsa_aiprf_fpq_provideadetailedexplanationcc01`
16. **The subject of any proceedings before a regulatory body** → `dfsa_aiprf_fpq_provideadetailedexplanationcc02`
17. **A party to any civil proceedings** → `dfsa_aiprf_fpq_provideadetailedexplanationcc03`
18. **The subject of any investigation by a regulatory authority** → `dfsa_aiprf_fpq_provideadetailedexplanationcc04`
19. **Is there any other information** → `dfsa_aiprf_fpq_provideadetailedexplanationcc05`

---

## Notes

- This step has **two-tier cascading logic**: Primary question → Secondary questions → Explanation fields.
- Each "Yes" answer shows both the explanation field AND the document upload section.
- The upload section is shared across all questions (single section shown if ANY question is "Yes").
- **Important**: The upload section visibility is controlled independently by each question, meaning it could be hidden if the last evaluated question is "No" even if previous questions were "Yes". Consider consolidating with OR logic for CRM implementation.

