# Application for Waiver - CRM Deployment Guide

## Overview

This guide covers deploying the show/hide logic for the **Application for a Waiver** form from Power Pages to Dynamics 365 CRM.

**Entity:** `cr5f7_applicationforawaiver`  
**Web Resource:** `ApplicationForWaiverLogic.js`  

---

## Show/Hide Logic Summary

This form has **7 main show/hide rules**:

| # | Trigger Field | Target Field(s) | Logic |
|---|--------------|-----------------|-------|
| 1 | `cr5f7_whatisthemainreasonforthisapplication` | Desired outcome, Light modification, Waiver question | Main reason cascading logic |
| 2 | `dfsa_aw_areyouapplyingforoneofthebelowwaivers` | Waiver type selector, Light modification | Yes/No toggle |
| 3 | `dfsa_aw_whichstandardwaiverareyouapplyingfor` | 6 waiver description fields | Show matching description |
| 4 | `cr5f7_areyoucontentforthewaivermodificationnotice` | Reasons field | Show if No |
| 5 | `dfsa_isthereanyotherinformationyouwouldliketos` | Additional info fields | Show if Yes |
| 6 | `cr5f7_2a_rsincethedfsalastapprovedandissueda` | `dfsa_providedetailsbelow` (Q27) | Show if Yes |
| 7 | `cr5f7_pleasecheckifyouwanttouploadanonelectroni` | Signature/Upload fields | Toggle based on option |

---

## Deployment Steps

### Step 1: Upload Web Resource

1. Navigate to **Power Apps** → **Solutions**
2. Open your solution (or create a new one)
3. Click **New** → **More** → **Web resource**
4. Fill in:
   - **Name:** `new_ApplicationForWaiverLogic` (or your publisher prefix)
   - **Display Name:** `Application For Waiver Logic`
   - **Type:** `Script (JScript)`
5. Click **Choose File** and upload:
   ```
   dist/crm/ApplicationForWaiverLogic.js
   ```
6. Click **Save** then **Publish**

### Step 2: Add to Form Libraries

1. Open the **Application for a Waiver** model-driven form
2. Click **Form Properties** (in the ribbon)
3. Under **Form Libraries**, click **Add**
4. Search for `ApplicationForWaiverLogic` and add it
5. Click **OK**

### Step 3: Configure OnLoad Event

1. In **Form Properties**, under **Event Handlers**
2. For the **OnLoad** event, click **Add**
3. Configure:
   - **Library:** `ApplicationForWaiverLogic.js`
   - **Function:** `ApplicationForWaiverHandler.onLoad`
   - ✅ **Pass execution context as first parameter**
4. Click **OK**

### Step 4: Set Default Visibility (Form Designer)

Configure these fields as **hidden by default** in the form designer:

**Section 1.1 - Requirement:**
- `cr5f7_whatisthedesiredoutcomeofthisapplicati` - Hidden
- `dfsa_whatsortoflightmodificationyouarelookingfo` - Hidden
- `dfsa_aw_areyouapplyingforoneofthebelowwaivers` - Hidden
- `dfsa_aw_whichstandardwaiverareyouapplyingfor` - Hidden

**Waiver Description Fields (all hidden):**
- `dfsa_aw_desc_pinrules432to434rule624andc`
- `dfsa_aw_desc_genrule752`
- `dfsa_aw_desc_genrule752andamlrule11213`
- `dfsa_aw_desc1_genrule752andamlrule11213`
- `dfsa_aw_desc_articles111`
- `dfsa_aw_desc_cirrule1321`

**Section 1.2 - Specific Details:**
- `cr5f7_pleasestateyourreasonswhyweshouldnotpublis` - Hidden
- `cr5f7_pleaseaddtextandifrequireduploaddocuments` - Hidden
- `dfsa_providedetailsbelow` - Hidden

### Step 5: Save and Publish

1. Click **Save**
2. Click **Publish**

---

## Testing

### Test Case 1: Main Reason Logic
1. Select **Option 1 or 2** for main reason → Should show "Desired outcome" field
2. Select **Option 3 (Other)** → Should hide "Desired outcome", show "Light modification" and "Applying for waiver" question

### Test Case 2: Applying for Waiver
1. Set main reason to Option 3
2. Select **Yes** for "Applying for waiver" → Should show waiver type selector
3. Select **No** → Should hide waiver type selector, show light modification field

### Test Case 3: Waiver Type Selection
1. With "Applying for waiver" = Yes
2. Select each waiver type option → Should show corresponding description field

### Test Case 4: Content for Notice
1. Select **No** → Should show reasons field
2. Select **Yes** → Should hide reasons field

### Test Case 5: Q26/Q27
1. Set Q26 to **Yes** → Should show Q27 (dfsa_providedetailsbelow)
2. Set Q26 to **No** → Should hide Q27

---

## Debugging

To enable debug logging in the browser console:

1. Open browser Developer Tools (F12)
2. In Console, run:
   ```javascript
   ApplicationForWaiverHandler.setDebugMode(true);
   ```
3. Trigger field changes to see log output

---

## Waiver Type Option Values

These are the option set values mapped to description fields:

| Value | Description Field |
|-------|------------------|
| 356960000 | `dfsa_aw_desc_pinrules432to434rule624andc` (PIN Rules 4.3.2-4.3.4) |
| 356960001 | `dfsa_aw_desc_genrule752` (GEN Rule 7.5.2) |
| 356960002 | `dfsa_aw_desc_genrule752andamlrule11213` (GEN Rule + AML Rule) |
| 356960003 | `dfsa_aw_desc1_genrule752andamlrule11213` (GEN Rule + AML Rule alt) |
| 356960004 | `dfsa_aw_desc_articles111` (Articles 11(1)) |
| 356960005 | `dfsa_aw_desc_cirrule1321` (CIR Rule 13.2.1) |

---

## Notes

- The field `dfsa_aw_areyouapplyingforoneofthebelowwaivers` is a **Picklist** (OptionSet), not a Boolean
- The "Applying for waiver" Yes option value may need to be verified in your environment (commonly 1 or 356960000)
- Test thoroughly in your DEV environment before promoting to production

