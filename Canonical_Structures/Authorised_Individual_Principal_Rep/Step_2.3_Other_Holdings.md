# Authorised Individual Principal Rep Form - Step 2.3: Other Holdings

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorisedindividualprinci` |
| **Entity Display Name** | Authorised Individual Principal Rep Form |
| **Step Number** | 2.3 |
| **Step Name** | Other Holdings |

---

## Show/Hide Rules

**No show/hide rules on the main form for this step.**

---

## Subgrids

### Subgrid: Other Holdings
| Property | Value |
|----------|-------|
| **Target Entity** | `dfsa_aiprf_otherholding` |
| **Label** | Other Holdings |

#### Subgrid Entity Fields
| Logical Name | Display Name | Data Type |
|--------------|--------------|-----------|
| `dfsa_aiprf_oh_nameofentity` | Name of entity | Text |
| `dfsa_aiprf_oh_natureofbusiness` | Nature of business | Text |
| `dfsa_aiprf_oh_address` | Address | Text |
| `dfsa_aiprf_oh_detailsofposition` | Details of position | Text |
| `dfsa_aiprf_oh_ownershipifapplicable` | Ownership % (if applicable) | Whole number |
| `dfsa_aiprf_oh_m_froms` | From | DateTime |
| `dfsa_aiprf_oh_m_toleaveblankifcurrents` | To (leave blank if current) | DateTime |
| `dfsa_dfsa_aiprf_oh_m_regulateds` | Regulated | Two Options |
| `dfsa_dfsa_aiprf_oh_anypotentialconflict` | Any potential conflict of interest | Two Options |

---

## Notes

- Captures other directorships, partnerships, or significant shareholdings.
- Used to identify potential conflicts of interest.
- "To" date can be left blank if the holding is current.

