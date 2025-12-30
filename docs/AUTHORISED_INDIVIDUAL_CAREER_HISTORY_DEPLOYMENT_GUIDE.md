# Authorised Individual - Career History Subgrid Deployment Guide

## Overview

This guide covers deploying show/hide logic for:
1. **Career History Subgrid Form** (`dfsa_roaf_authorised_individual_chccq30`) - Complex conditional logic
2. **Main Form Step 2.1** (`dfsa_authorised_individual`) - Basic file uploads (no show/hide logic)

---

## Part 1: Deploy Career History Subgrid Logic

### Step 1: Create the Web Resource

1. Open **Power Apps** (make.powerapps.com) or **Dynamics 365 Advanced Settings**
2. Navigate to **Settings** → **Customizations** → **Customize the System**
3. In the left panel, expand **Web Resources**
4. Click **New** to create a new web resource

### Step 2: Configure the Web Resource

| Property | Value |
|----------|-------|
| **Name** | `dfsa_/scripts/AuthorisedIndividualCareerHistoryLogic.js` |
| **Display Name** | `Authorised Individual Career History Logic` |
| **Type** | `Script (JScript)` |
| **Language** | English |

### Step 3: Upload the Script

1. Click **Browse** or **Text Editor**
2. Upload/paste the contents of: `dist/crm/AuthorisedIndividualCareerHistoryLogic.js`
3. Click **Save**
4. Click **Publish**

### Step 4: Find the Career History Entity Form

1. In the Solution Explorer, expand **Entities**
2. Find the entity: **`dfsa_roaf_authorised_individual_chccq30`** (Career History)
   - Display Name might be: "ROAF Authorised Individual CHCCQ30" or similar
3. Expand the entity and click on **Forms**
4. You'll see forms like:
   - **Quick Create** form (used when adding new records from the subgrid)
   - **Main** form (used when opening a record in full view)
   - **Quick View** form (read-only preview)

### Step 5: Identify Which Form to Edit

**Important**: The show/hide logic needs to be on the form where users **enter data**:

| Form Type | When Used | Add Logic? |
|-----------|-----------|------------|
| **Quick Create** | When clicking "+" button on subgrid | ✅ **YES - Primary target** |
| **Main Form** | When opening record in full form | ✅ **YES - Also add here** |
| Quick View | Read-only preview | ❌ No |

### Step 6: Add Web Resource to Quick Create Form

1. Open the **Quick Create** form for `dfsa_roaf_authorised_individual_chccq30`
2. Click **Switch to classic** (if in modern editor) or use Classic Form Editor
3. Navigate to **Form Properties**:
   - In Classic: Click **Form Properties** button in the ribbon
   - In Modern: Click **⚙️ Settings** → **Events**

### Step 7: Add Form Library

1. In Form Properties, find the **Form Libraries** section
2. Click **Add**
3. Search for: `dfsa_/scripts/AuthorisedIndividualCareerHistoryLogic.js`
4. Select it and click **Add**

### Step 8: Configure OnLoad Event

1. In Form Properties, find the **Event Handlers** section
2. Under **Form Events**, select **OnLoad**
3. Click **Add**
4. Configure:

| Property | Value |
|----------|-------|
| **Library** | `dfsa_/scripts/AuthorisedIndividualCareerHistoryLogic.js` |
| **Function** | `CareerHistoryHandler.onLoad` |
| **Enabled** | ✅ Checked |
| **Pass execution context as first parameter** | ✅ **Checked (IMPORTANT!)** |

5. Click **OK**

### Step 9: Repeat for Main Form

Repeat Steps 6-8 for the **Main Form** of `dfsa_roaf_authorised_individual_chccq30`.

### Step 10: Set Default Field Visibility (Form Designer)

For the show/hide logic to work correctly, set conditional fields to **hidden by default**:

1. While in the form editor, select each of these fields and set **Visible by default = No**:

**Activity-Dependent Fields (hide by default):**
- `dfsa_nameofestablishment`
- `dfsa_positiontitle`
- `dfsa_activitiesundertakenbyemployer`
- `dfsa_buildingnamenumber`
- `dfsa_streetname`
- `dfsa_district`
- `dfsa_city`
- `dfsa_postcodepobox`
- `dfsa_telephonenumber`
- `dfsa_contactpersonwithinemployer`
- `dfsa_positiontitleofcontactperson`
- `dfsa_contacttelephonenumber`
- `dfsa_contactemailaddress`
- `dfsa_iswasregulated`
- `dfsa_pleaseprovidedetailsofyouractivitieswithn`

**Other Conditional Fields (hide by default):**
- `dfsa_pleaseexplainactivity`
- `dfsa_pleaseexplainreasonforleaving`
- `dfsa_pleaseselect`
- `dfsa_pleaseprovidedetailsoftheregulator`

### Step 11: Save and Publish

1. Click **Save**
2. Click **Publish**
3. Close the form editor

---

## Part 2: Deploy Main Form Logic (Step 2.1)

Since you're already familiar with main form deployment, here's a quick reference:

### Web Resource Details

| Property | Value |
|----------|-------|
| **Name** | `dfsa_/scripts/AuthorisedIndividualStep21Logic.js` |
| **Display Name** | `Authorised Individual Step 2.1 Logic` |
| **Type** | `Script (JScript)` |

### OnLoad Configuration

| Property | Value |
|----------|-------|
| **Library** | `dfsa_/scripts/AuthorisedIndividualStep21Logic.js` |
| **Function** | `AuthorisedIndividualStep21.onLoad` |
| **Pass execution context** | ✅ Checked |

---

## Part 3: Testing the Subgrid Logic

### Test 1: Quick Create Form

1. Navigate to an Authorised Individual record
2. Find the Career History subgrid
3. Click **+ New** (or the add button)
4. The Quick Create form should open
5. **Verify Initial State**: All conditional fields should be hidden

### Test 2: Activity Selection

1. In the Quick Create form, select an Activity (e.g., "Employed")
2. **Expected**: All establishment, address, and contact fields should appear
3. Select "Other" as Activity
4. **Expected**: "Please Explain Activity" field should appear

### Test 3: Reason for Leaving

1. Select a Reason for Leaving (e.g., "Reassigned")
2. **Expected**: "Please Explain Reason for Leaving" should stay hidden
3. Select "Other" as Reason for Leaving
4. **Expected**: "Please Explain Reason for Leaving" should appear

### Test 4: Is Regulated Cascade

1. With an Activity selected, find "Is/was Firm regulated?"
2. Select "Yes"
3. **Expected**: "Please Select" (regulator dropdown) should appear
4. From the regulator list, select "Other"
5. **Expected**: "Please provide details of the regulator" should appear
6. Change "Is/was Firm regulated?" back to "No"
7. **Expected**: Both regulator fields should hide

### Test 5: Console Logging

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Perform the actions above
4. **Expected**: You should see log messages like:
   ```
   [CareerHistory] === Career History Form OnLoad ===
   [CareerHistory] Registered handler for: dfsa_activity
   [CareerHistory] Activity changed to: 356960000
   [CareerHistory] Set dfsa_nameofestablishment visible: true
   ```

---

## Troubleshooting

### Issue: Fields not showing/hiding

**Check 1**: Form Library Added?
- Open Form Properties → Form Libraries
- Verify the script is listed

**Check 2**: OnLoad Event Configured?
- Open Form Properties → Event Handlers → OnLoad
- Verify function name is exactly: `CareerHistoryHandler.onLoad`
- Verify "Pass execution context" is checked

**Check 3**: Fields on the Form?
- Ensure all conditional fields exist on the form
- Check logical names match exactly (case-sensitive)

**Check 4**: Console Errors?
- Open F12 Developer Tools → Console
- Look for JavaScript errors

### Issue: Quick Create vs Main Form Confusion

- **Quick Create**: Opens as a side panel when clicking "+" on subgrid
- **Main Form**: Opens as full page when clicking on existing record

Both forms need the logic if you want show/hide in both contexts.

### Issue: Subgrid Not Using Quick Create

By default, subgrids may open the Main Form instead of Quick Create. To enable Quick Create:

1. Edit the parent form (Authorised Individual)
2. Select the Career History subgrid control
3. In Properties, look for "Open in Quick Create form" or similar option
4. Enable it

---

## Files Reference

| File | Purpose | Deploy To |
|------|---------|-----------|
| `dist/crm/AuthorisedIndividualCareerHistoryLogic.js` | Subgrid show/hide logic | `dfsa_roaf_authorised_individual_chccq30` Quick Create & Main forms |
| `dist/crm/AuthorisedIndividualStep21Logic.js` | Main form logic (minimal) | `dfsa_authorised_individual` main form |

---

## Show/Hide Logic Summary

| Trigger Field | Condition | Fields Shown |
|--------------|-----------|--------------|
| `dfsa_activity` | Any value selected | 15+ establishment/contact fields |
| `dfsa_activity` | = "Other" (356960008) | + `dfsa_pleaseexplainactivity` |
| `dfsa_reasonforleaving` | = "Other" (356960004) | `dfsa_pleaseexplainreasonforleaving` |
| `dfsa_iswasregulated` | = Yes (true) | `dfsa_pleaseselect` |
| `dfsa_pleaseselect` | = "Other" (356960087) | `dfsa_pleaseprovidedetailsoftheregulator` |

---

**Document Version:** 1.0  
**Last Updated:** December 2024

