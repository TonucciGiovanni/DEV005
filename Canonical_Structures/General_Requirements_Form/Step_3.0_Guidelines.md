# General Requirements Form - Step 3.0: Common Information Guidelines

## Entity Information
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_general_requirements_fomr` |
| **Entity Display Name** | General Requirements Form |
| **Step Number** | 3.0 |
| **Step Name** | Guidelines for Common Information Steps |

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

### Section: Stage 3 – Step Guidance
| Property | Value |
|----------|-------|
| **Section Name** | `Stage 3 – Step Guidance` |
| **Label** | Guidelines for Common Information Steps |
| **Visible** | true |

### Section: Visibility_Control (Hidden)
| Property | Value |
|----------|-------|
| **Section Name** | `Visibility_Control` |
| **Visible** | false |
| **Columns** | 11 |

---

## Fields

### Field: dfsa_fs_30_common_questionsguidel_introduction_yesno
| Property | Value |
|----------|-------|
| **Logical Name** | `dfsa_fs_30_common_questionsguidel_introduction_yesno` |
| **Display Name** | I have read and understood the instructions provided |
| **Data Type** | Two Options (Boolean) |
| **Required** | Yes |
| **Visible** | true |

---

## Visibility Control Fields (Hidden)

| Logical Name | Display Name | Read-Only |
|--------------|--------------|-----------|
| `dfsa_datasyncgr30visibility` | Data Sync - GR 3.0 Visibility | Yes (disabled) |
| `dfsa_2representativeofficevisibility` | 2.2 Representative Office Visibility | No |

---

## Show/Hide Rules

**No show/hide rules for this step.**

The JavaScript contains only progress bar UI injection.

---

## Subgrids

**No subgrids in this step.**

---

## Notes

- This is a **gateway step** for the "Common Information" section of the form.
- Contains visibility control fields for `3.x_Common_Questions` steps.
- User must confirm reading the guidelines before proceeding.

