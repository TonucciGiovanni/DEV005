# Step 0.2: DIFC Disclosure - Canonical Structure

## Form Overview
- **Form Step**: 0.2 DIFC Disclosure
- **Entity**: `dfsa_Authorised_Individual`
- **Purpose**: Obtain consent for disclosure of application information to the Dubai International Financial Centre Authority (DIFCA).

---

## Sections

### Section 1: General
- **Section Name**: `General`
- **Visible**: `false` (hidden section with system fields)

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Disclosure of Information to DIFCA
- **Section Name**: `Introduction_Principal_Representative`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `cr5f7_doyouconsenttothedisclosureoftheinformatio` | Do you consent to the disclosure of the information in this application by the DFSA to the DIFCA? | Two Options | No | Yes/No consent question |

---

## Show/Hide Logic Rules

**No show/hide logic** - This is a simple consent step.

The JavaScript only displays the progress bar showing "Introduction (1/3 steps completed)".

---

## Summary

### Show/Hide Rules Count: 0

### Subgrids Count: 0

### File Upload Fields: 0

### Key Characteristics:
- **Simple consent step** with a single Yes/No question
- Required for regulatory compliance with DIFC data sharing requirements
- Part of the Introduction phase of the application

---

## Notes

1. This step is mandatory for all Authorised Individual applications to establish consent for information sharing between DFSA and DIFCA.

