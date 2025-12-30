# Step 3.6: Fees - Canonical Structure

## Form Overview
- **Form Step**: 3.6 Fees
- **Entity**: Uses General Requirements Form main entity
- **Purpose**: Display fee information message to applicant

---

## Sections

### Section 1: General
- **Section Name**: `General`
- **Visible**: `false` (hidden section with system fields)

### Section 2: Title Introduction
- **Section Name**: `title_introduction`
- **Visible**: `true`
- **Purpose**: Progress bar/navigation display

### Section 3: Fees
- **Section Name**: `Fees`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required | Notes |
|---|---|---|---|---|
| `cr5f7_oncedfsahasreceivedacompletedapplication` | Fee notification | Two Options | No | Static informational text (radio hidden via JS) |

**Display Label**: "Once the DFSA has received a completed application, an invoice for the required fees will be sent to the individual noted as the main contact."

---

## Show/Hide Logic Rules

**No show/hide logic** - This is a static informational step.

The JavaScript only performs UI adjustments:
1. Progress bar display
2. Hiding tab title
3. Hiding radio buttons and labels for the informational field (making it display as text only)

---

## Summary

### Show/Hide Rules Count: 0

### Subgrids Count: 0

### File Upload Fields: 0

### Key Characteristics:
- **Simple informational step** with no user input requirements
- Radio buttons hidden to display the fee notice as static text
- Acts as a notification that fees will be invoiced separately

---

## Notes

1. This is one of the simplest steps in the General Requirements Form, serving only as an informational notice to applicants about the fee process.

2. The field `cr5f7_oncedfsahasreceivedacompletedapplication` is technically a Two Options (Yes/No) field but is rendered as read-only informational text by hiding the radio buttons.

