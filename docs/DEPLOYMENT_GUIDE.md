# Deployment Guide

This guide explains how to deploy the show/hide logic to both Dynamics 365 CRM and Power Pages.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Building the Web Resources](#building-the-web-resources)
3. [Deploying to Dynamics 365 CRM](#deploying-to-dynamics-365-crm)
4. [Deploying to Power Pages](#deploying-to-power-pages)
5. [Bulk Deployment (140+ Forms)](#bulk-deployment-140-forms)
6. [ALM & Solution Management](#alm--solution-management)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Development Environment

- Node.js 18+ installed
- Access to Dynamics 365 development environment
- Power Pages development portal access (if applicable)
- XrmToolBox (recommended for bulk operations)

### Setup

1. Clone/download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Validate configurations:
   ```bash
   npm run validate
   ```

---

## Building the Web Resources

### Build for CRM

```bash
npm run build:crm
```

Output: `dist/crm/FormShowHideLogic.js`

### Build for Power Pages

```bash
npm run build:portal
```

Output: `dist/portal/FormShowHideLogic.js`

### Build Both

```bash
npm run build:all
```

### Build with Minification

```bash
npm run build -- --minify
```

### Build Output Structure

```
dist/
├── crm/
│   ├── FormShowHideLogic.js      # Main CRM web resource
│   └── FormShowHideLogic.d.ts    # TypeScript definitions
├── portal/
│   └── FormShowHideLogic.js      # Portal script
└── CONFIG_REPORT.md              # Configuration summary
```

---

## Deploying to Dynamics 365 CRM

### Step 1: Upload Web Resource

#### Using Power Platform Admin Center / Make.powerapps.com

1. Navigate to your solution
2. Click **New** → **Web resource**
3. Configure:
   - **Display name**: FormShowHideLogic
   - **Name**: `new_/scripts/FormShowHideLogic.js` (use your publisher prefix)
   - **Type**: Script (JScript)
4. Click **Choose File** and select `dist/crm/FormShowHideLogic.js`
5. Click **Save and Publish**

#### Using XrmToolBox Web Resources Manager

1. Open XrmToolBox
2. Connect to your environment
3. Open **Web Resources Manager**
4. Click **Import Web Resources**
5. Select `dist/crm/FormShowHideLogic.js`
6. Set the appropriate name and publish

### Step 2: Configure Form Event Handlers

For each form that needs the show/hide logic:

#### 1. Open the Form Editor

- Navigate to **Tables** → Select your entity
- Select the form to edit
- Click **Edit** to open the form designer

#### 2. Add the Web Resource

- Click **Form libraries** (in the classic designer) or go to form properties
- Add the `FormShowHideLogic.js` web resource

#### 3. Configure OnLoad Event

- In form properties → **Events** tab
- Under **OnLoad**, click **+ Add**
- Configure:
  - **Library**: FormShowHideLogic.js
  - **Function**: `CrmFormHandler.onLoad`
  - **Pass execution context**: ☑ Checked

#### 4. Configure OnSave Event (Optional)

If you have save-time rules:
- Under **OnSave**, click **+ Add**
- Configure:
  - **Library**: FormShowHideLogic.js
  - **Function**: `CrmFormHandler.onSave`
  - **Pass execution context**: ☑ Checked

### Step 3: Set Default Visibility

In the Form Designer, for each conditionally shown field/section:

1. Select the field/section
2. In properties, uncheck **Visible by default**
3. This ensures fields start hidden and are shown by rules

### Step 4: Publish

1. Save the form
2. Click **Publish**
3. Test the form

---

## Deploying to Power Pages

### Step 1: Add the Script

#### Using Power Pages Management Portal

1. Go to **Portal Management** app
2. Navigate to **Web Files**
3. Create a new web file:
   - **Name**: FormShowHideLogic
   - **Website**: Select your website
   - **Parent Page**: (appropriate parent)
   - **Partial URL**: `FormShowHideLogic.js`
   - **Content Type**: application/javascript
4. Upload `dist/portal/FormShowHideLogic.js`
5. Publish

#### Using Power Pages Studio

1. Open your portal in Power Pages Studio
2. Navigate to **Custom Code**
3. Add the script to the appropriate page(s)

### Step 2: Reference the Script

Add to your page template or individual pages:

```html
<!-- Include jQuery if not already included -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

<!-- Include the show/hide logic -->
<script src="~/FormShowHideLogic.js"></script>

<!-- Initialize -->
<script>
$(document).ready(function() {
    PortalFormHandler.initialize({
        formId: 'your_form_id'  // Must match formId in configuration
    });
});
</script>
```

### Step 3: For Multi-Step Forms

```html
<script>
$(document).ready(function() {
    PortalFormHandler.initializeMultiStep({
        formId: 'application_form',
        stepSelector: '.form-step',
        activeStepClass: 'active'
    });
});
</script>
```

---

## Bulk Deployment (140+ Forms)

For large-scale deployment, use these strategies:

### Strategy 1: XrmToolBox Bulk Form Editor

1. Open XrmToolBox
2. Install **Bulk Form Editor** plugin
3. Select all forms that need the web resource
4. Add the library and event handlers in bulk
5. Publish all at once

### Strategy 2: Power Platform CLI

```bash
# Export solution
pac solution export --name YourSolution --path ./exported

# Unzip and modify form XML files
# Add library and event handlers

# Re-package and import
pac solution import --path ./modified-solution.zip
```

### Strategy 3: Dataverse Web API Script

Create a script to update form XML:

```javascript
// Example: Update form using Web API
async function addWebResourceToForm(formId) {
    const formXml = await getFormXml(formId);
    const updatedXml = addLibraryReference(formXml, 'new_FormShowHideLogic');
    await updateFormXml(formId, updatedXml);
}
```

### Strategy 4: Solution Component Manipulation

1. Export your unmanaged solution
2. Extract the customizations.xml
3. Use a script to add library references to all forms
4. Re-import the solution

Example Python script structure:

```python
import xml.etree.ElementTree as ET

def add_library_to_forms(customizations_file):
    tree = ET.parse(customizations_file)
    root = tree.getroot()
    
    for form in root.findall('.//form'):
        # Add library reference
        # Add event handlers
        pass
    
    tree.write(customizations_file)
```

---

## ALM & Solution Management

### Recommended Solution Structure

```
Solutions/
├── Core/
│   └── FormShowHideCore           # Contains shared web resources
├── EntitySolutions/
│   ├── AccountFormShowHide        # Account-specific rules
│   ├── ContactFormShowHide        # Contact-specific rules
│   └── ...
└── Deployment/
    └── FormShowHideAll            # Umbrella solution for deployment
```

### Environment Strategy

```
Development → UAT/Testing → Production
```

1. **Development**: Create/modify configurations
2. **Build**: Generate web resources
3. **Import to Dev**: Test in development
4. **Export as Managed**: Create managed solution
5. **Import to UAT**: Acceptance testing
6. **Import to Production**: Final deployment

### Version Control

Track all changes in Git:

```bash
# After making configuration changes
git add src/config/
git commit -m "Update account form rules - add credit limit logic"

# After building
git add dist/
git commit -m "Build: version 1.2.0"

# Tag releases
git tag -a v1.2.0 -m "Release 1.2.0 - Credit limit rules"
```

### CI/CD Pipeline (Example: Azure DevOps)

```yaml
trigger:
  - main

stages:
  - stage: Build
    jobs:
      - job: BuildWebResources
        steps:
          - task: NodeTool@0
            inputs:
              versionSpec: '18.x'
          
          - script: npm install
            displayName: 'Install dependencies'
          
          - script: npm run validate
            displayName: 'Validate configurations'
          
          - script: npm run build:all -- --minify
            displayName: 'Build web resources'
          
          - publish: $(System.DefaultWorkingDirectory)/dist
            artifact: WebResources

  - stage: DeployDev
    dependsOn: Build
    jobs:
      - deployment: DeployToDev
        environment: 'Development'
        strategy:
          runOnce:
            deploy:
              steps:
                - task: PowerPlatformToolInstaller@2
                - task: PowerPlatformDeploySolution@2
                  inputs:
                    authenticationType: 'PowerPlatformSPN'
                    PowerPlatformSPN: 'Dev-Connection'
                    SolutionInputFile: '$(Pipeline.Workspace)/solution.zip'
```

---

## Troubleshooting

### Common Issues

#### 1. "FormConfigurations is not defined"

**Cause**: The configuration wasn't loaded or form ID doesn't match.

**Solution**: 
- Verify the formId in configuration matches what's used in CRM
- Check browser console for loading errors
- Enable debug mode: `CrmFormHandler.setDebugMode(true)`

#### 2. Rules not triggering on field change

**Cause**: Field not in trigger list or event handler not attached.

**Solution**:
- Verify the trigger field name is correct (case-sensitive)
- Check that the field exists on the form
- Check console for errors during OnLoad

#### 3. Visibility changes not applying

**Cause**: Field/section/tab name mismatch.

**Solution**:
- CRM: Use the logical name, not display name
- For sections: Use the section label or name property
- For tabs: Use the tab label or name property

#### 4. "Execution context is undefined"

**Cause**: "Pass execution context" not checked in form event configuration.

**Solution**:
- Edit the form event handler
- Check "Pass execution context as first parameter"

#### 5. Performance issues with many rules

**Cause**: Too many rules evaluating on every change.

**Solution**:
- Be specific with trigger fields instead of using "*"
- Consolidate related rules
- Use conditions that can short-circuit early

### Debugging

#### Enable Debug Mode (CRM)

In browser console:
```javascript
CrmFormHandler.setDebugMode(true);
```

Then refresh the form. Watch console for:
- Rule evaluation logs
- Action execution logs
- Errors and warnings

#### Check Visibility States

```javascript
// Get current visibility states
var states = CrmFormHandler.getVisibilityStates();
console.log(states);
```

#### Manual Refresh

```javascript
// Force re-evaluate all rules
CrmFormHandler.refreshVisibility();
```

#### Check Field Values

```javascript
// In CRM form console
Xrm.Page.getAttribute('fieldname').getValue();
```

---

## Support & Maintenance

### Regular Maintenance Tasks

1. **Weekly**: Check error logs in browser console
2. **Monthly**: Review and update rules as business needs change
3. **Quarterly**: Performance audit - consolidate rules if needed
4. **Per Release**: Re-validate all configurations

### Getting Help

1. Check the configuration with `npm run validate`
2. Enable debug mode and check console output
3. Review the generated CONFIG_REPORT.md
4. Check field/section/tab names match exactly

