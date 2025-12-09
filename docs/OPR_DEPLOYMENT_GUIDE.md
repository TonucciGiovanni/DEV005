# OPR Form Material - Deployment Guide

This guide provides step-by-step instructions for deploying the show/hide logic from Power Pages "Operational Readiness Form_New" to the CRM "OPR Form Material" model-driven form.

## Prerequisites

- [ ] Access to Dynamics 365 development environment
- [ ] Extracted form logic (run extraction tool first)
- [ ] Generated CRM script (`dist/crm/OprFormMaterialLogic.js`)
- [ ] System Administrator or Customizer security role

## Step 1: Run the Extraction and Generation Pipeline

### 1.1 Configure Credentials

1. Copy `tools/config.template.json` to `tools/config.json`
2. Fill in your credentials:

```json
{
  "dataverseUrl": "https://YOUR_ORG.crm4.dynamics.com",
  "tenantId": "YOUR_TENANT_ID",
  "clientId": "YOUR_CLIENT_ID",
  "clientSecret": "YOUR_CLIENT_SECRET",
  "multistepFormName": "Operational Readiness Form_New"
}
```

### 1.2 Run Extraction

```bash
cd C:\Users\DELL\Desktop\DEV005
node tools/extract-portal-logic.js
```

This creates:
- `extracted/operational-readiness-form_new-steps.json`
- `extracted/extraction-summary.md`

### 1.3 Run Analysis

```bash
node tools/analyze-logic.js
```

This creates:
- `extracted/opr-field-mappings.md`
- `extracted/opr-analysis.json`

### 1.4 Generate CRM Script

```bash
node tools/generate-crm-script.js
```

This creates:
- `dist/crm/OprFormMaterialLogic.js`

## Step 2: Review and Customize Generated Script

Open `dist/crm/OprFormMaterialLogic.js` and:

1. **Review TODO sections** - The generator creates skeleton code. Fill in the actual logic based on the original Portal JavaScript.

2. **Update field names** - Ensure all field logical names match your Dataverse schema:
   - Portal may use different selectors than CRM logical names
   - Check the field mappings document for translations

3. **Update tab/section names** - The CRM form tabs are:
   - `tab_0_1_application_guidelines` (adjust to actual name)
   - `tab_0_2_difc_disclosure`
   - `tab_0_3_applicant_details`
   - `tab_1_1_conditions`
   - `tab_1_2_declarations`

   To find actual names, check the form XML or form designer.

4. **Test logic locally** - Enable debug mode:
   ```javascript
   OprFormMaterialHandler.setDebugMode(true);
   ```

## Step 3: Upload Web Resource

### Using Power Apps Maker Portal

1. Go to [make.powerapps.com](https://make.powerapps.com)
2. Select your environment
3. Go to **Solutions** → Select your solution
4. Click **New** → **More** → **Web resource**
5. Configure:
   - **Display name**: OPR Form Material Logic
   - **Name**: `new_/scripts/OprFormMaterialLogic.js`
   - **Type**: Script (JScript)
6. Click **Choose File** → Select `dist/crm/OprFormMaterialLogic.js`
7. Click **Save**

### Using XrmToolBox

1. Open XrmToolBox → Connect to your environment
2. Open **Web Resources Manager**
3. Click **New Web Resource**
4. Configure name and type
5. Load the file content
6. Save and publish

## Step 4: Configure Form Events

### Open the Form

1. Go to **Tables** → **OPR Form Material**
2. Select **Forms** → **OPR Form Material formulaire principal**
3. Click **Edit form**

### Add Form Library

1. Click on the form header/background
2. In the right panel, go to **Events**
3. Under **Form Libraries**, click **+ Add library**
4. Search for `OprFormMaterialLogic`
5. Select and add it

### Configure OnLoad Event

1. Under **Event Handlers** → **On Load**
2. Click **+ Event Handler**
3. Configure:
   - **Library**: `new_/scripts/OprFormMaterialLogic.js`
   - **Function**: `OperationalReadinessForm_NewHandler.onLoad`
   - **Enabled**: Yes
   - **Pass execution context as first parameter**: ✓ Checked
4. Click **Done**

### Configure OnSave Event (Optional)

If you have save-time validation:
1. Under **Event Handlers** → **On Save**
2. Click **+ Event Handler**
3. Configure:
   - **Library**: `new_/scripts/OprFormMaterialLogic.js`
   - **Function**: `OperationalReadinessForm_NewHandler.onSave`
   - **Pass execution context as first parameter**: ✓ Checked

## Step 5: Set Default Visibility

For fields that should be hidden by default:

1. Select the field in form designer
2. In properties panel, expand **Components**
3. Uncheck **Visible by default**

Or, let the JavaScript handle initial visibility by evaluating rules on load (already configured in the generated script).

## Step 6: Test in Development

### Enable Debug Mode

Open browser console (F12) and run:
```javascript
OperationalReadinessForm_NewHandler.setDebugMode(true);
```

Then interact with the form and watch console output.

### Test Scenarios

| Scenario | Steps | Expected Result |
|----------|-------|-----------------|
| Initial load | Open new record | Fields show/hide based on default values |
| Field change | Change trigger field | Dependent fields update visibility |
| All values | Test each option | Verify all conditions work |

### Common Issues

**Fields not hiding/showing:**
- Check field logical names match exactly (case-sensitive)
- Verify the field exists on the form
- Check browser console for errors

**OnLoad not firing:**
- Verify "Pass execution context" is checked
- Verify library is added to form
- Check function name spelling

**Multiple controls:**
- Some fields have multiple controls (e.g., header + body)
- The script handles all controls by default

## Step 7: Publish and Deploy

### Publish in Dev

1. Save the form
2. Click **Publish**
3. Test thoroughly

### Export Solution

1. Go to **Solutions**
2. Select your solution
3. Click **Export**
4. Choose **Managed** for production
5. Download the ZIP file

### Import to Production

1. Go to Production environment
2. **Solutions** → **Import**
3. Select the exported ZIP
4. Follow import wizard

## Maintenance

### Updating the Logic

When Portal logic changes:

1. Re-run extraction: `node tools/extract-portal-logic.js`
2. Re-run analysis: `node tools/analyze-logic.js`
3. Compare with existing CRM script
4. Update the CRM script manually
5. Upload new version of web resource
6. Test and publish

### Version Tracking

Consider adding version comments in the script:
```javascript
/**
 * Version: 1.0.0
 * Last Updated: 2024-01-15
 * Changes: Initial deployment
 */
```

## Form Tab/Section Reference

Based on the CRM form screenshot, the tabs are:

| Tab Display Name | Use in Script |
|------------------|---------------|
| 0.1 Application Guidelines | `formContext.ui.tabs.get("tab_name")` |
| 0.2 DIFC Disclosure | Get actual name from form XML |
| 0.3 Applicant Details | |
| 1.1 Conditions | |
| 1.2 Declarations | |

To get actual tab names:
1. Open form in classic designer
2. Click on tab → check Name property
3. Or export form XML and search for `<tab>` elements

## Support

If you encounter issues:

1. Enable debug mode and check console
2. Verify field names using browser DevTools:
   ```javascript
   Xrm.Page.getAttribute("fieldname")
   ```
3. Check the extraction summary for original Portal logic
4. Compare with field mappings document

