# General Requirements Form - Step 2.0: Specific Information Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 2.0 |
| **Step Name** | Guidelines for Specific Information Steps |

---

## Sections

### Section: title_introduction (Hidden Fields)
| Property | Value |
|----------|-------|
| **Section Name** | `title_introduction` |
| **Visible** | true (but contains hidden fields) |

#### Hidden Fields
- `dfsa_newcolumn` (Name)
- `ownerid` (Owner)

### Section: Guidelines for Specific Information Steps
| Property | Value |
|----------|-------|
| **Section Name** | `Guidelines for Specific Information Steps` |
| **Label** | Guidelines for Specific Information Steps |
| **Visible** | true |

### Section: Visibility_Control (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Visibility_Control` |
| **Visible** | false |
| **Purpose** | Data sync flags for step visibility |

---

## Fields

### Field: dfsa_fs_20_focusedguidelines_introduction_yesno
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_fs_20_focusedguidelines_introduction_yesno` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Two Options (Boolean) |
| **Required** | Yes |
| **Visible** | true |

---

## Visibility Control Fields (Hidden)

These fields store visibility state for subsequent steps:

| Logical Name | Display Name |
|--------------|--------------|
| `dfsa_datasyncgr20visibility` | Data Sync - GR 2.0 Visibility |
| `dfsa_datasyncgr21visibility` | Data Sync - GR 2.1 Visibility |
| `dfsa_2representativeofficevisibility` | 2.2 Representative Office Visibility |
| `dfsa_datasyncgr23visibility` | Data Sync - GR 2.3 Visibility |
| `dfsa_datasyncgr24visibility` | Data Sync - GR 2.4 Visibility |
| `dfsa_datasyncgr25visibility` | Data Sync - GR 2.5 Visibility |
| `dfsa_datasyncgr26visibility` | Data Sync - GR 2.6 Visibility |
| `dfsa_datasyncgr27visibility` | Data Sync - GR 2.7 Visibility |
| `dfsa_datasyncgr210visibility` | Data Sync - GR 2.10 Visibility |
| `dfsa_datasyncgr211visibility` | Data Sync - GR 2.11 Visibility |
| `dfsa_datasyncgr213visibility` | Data Sync - GR 2.13 Visibility |
| `dfsa_datasyncgr214visibility` | Data Sync - GR 2.14 Visibility |
| `dfsa_datasyncgr30visibility` | Data Sync - GR 3.0 Visibility |
| `dfsa_datasyncgr33visibility` | Data Sync - GR 3.3 Visibility |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript contains only progress bar UI injection.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is a **gateway step** for the "Specific Information" section of the form.
- Contains **visibility control fields** that sync with `2.x_Focused_Questions` steps.
- User must confirm reading the guidelines before proceeding.
- The visibility control fields are likely updated by backend/workflow logic based on Step 1.3 Permissions selections.

