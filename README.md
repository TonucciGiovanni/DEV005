# Dynamics 365 & Power Pages Show/Hide Logic Synchronization

A unified framework for managing complex show/hide logic across **140+ forms** and **3000+ questions** in both Dynamics 365 CRM (Model-Driven Apps) and Power Pages (Portal).

## 🎯 Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      CONFIGURATION LAYER                        │
│         (JSON form definitions, field mappings, rules)          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CORE BUSINESS LOGIC                          │
│      (Platform-agnostic rules engine - pure functions)          │
│   • evaluateCondition()  • shouldShowField()  • getRuleSet()    │
└─────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│      CRM ADAPTER        │     │   POWER PAGES ADAPTER   │
│   (formContext API)     │     │    (jQuery/DOM API)     │
│                         │     │                         │
│ • setFieldVisible()     │     │ • setFieldVisible()     │
│ • setSectionVisible()   │     │ • setSectionVisible()   │
│ • setTabVisible()       │     │ • setTabVisible()       │
│ • getFieldValue()       │     │ • getFieldValue()       │
│ • attachEventHandlers() │     │ • attachEventHandlers() │
└─────────────────────────┘     └─────────────────────────┘
```

## 📁 Project Structure

```
DEV005/
├── src/
│   ├── core/                    # Platform-agnostic business logic
│   │   ├── RulesEngine.js       # Core rules evaluation engine
│   │   ├── ConditionEvaluator.js # Condition parsing and evaluation
│   │   └── index.js             # Core module exports
│   │
│   ├── adapters/
│   │   ├── CrmAdapter.js        # Dynamics 365 formContext wrapper
│   │   └── PowerPagesAdapter.js # Power Pages jQuery/DOM wrapper
│   │
│   ├── config/
│   │   ├── forms/               # Individual form configurations
│   │   │   ├── form_account.json
│   │   │   ├── form_contact.json
│   │   │   └── ...
│   │   ├── shared-rules.json    # Reusable rule definitions
│   │   └── field-mappings.json  # CRM ↔ Portal field name mappings
│   │
│   └── main/
│       ├── CrmFormHandler.js    # Main CRM entry point
│       └── PortalFormHandler.js # Main Portal entry point
│
├── dist/                        # Built/bundled files for deployment
│   ├── crm/                     # CRM Web Resources (upload to Dataverse)
│   └── portal/                  # Portal Web Files
│
├── tools/
│   ├── build.js                 # Build script for web resources
│   ├── validate-config.js       # Configuration validation
│   └── migration-helper.js      # Migrate existing portal logic
│
├── docs/
│   ├── CONFIGURATION_GUIDE.md   # How to configure forms and rules
│   ├── DEPLOYMENT_GUIDE.md      # How to deploy to CRM/Portal
│   └── MIGRATION_GUIDE.md       # Migrating existing portal code
│
└── examples/
    └── sample-form/             # Complete example implementation
```

## 🚀 Quick Start

### 1. Define Your Rules (Configuration)

Create a form configuration in `src/config/forms/`:

```json
{
  "formId": "account_main",
  "entityName": "account",
  "rules": [
    {
      "id": "show_credit_limit",
      "description": "Show credit limit when account type is Customer",
      "trigger": {
        "field": "accounttype",
        "events": ["onchange", "onload"]
      },
      "condition": {
        "field": "accounttype",
        "operator": "equals",
        "value": 1
      },
      "actions": [
        { "type": "setFieldVisible", "target": "creditlimit", "visible": true },
        { "type": "setSectionVisible", "target": "section_credit", "visible": true }
      ]
    }
  ]
}
```

### 2. Build for CRM

```bash
npm run build:crm
```

This generates a single JavaScript Web Resource in `dist/crm/`.

### 3. Deploy to Dynamics 365

1. Upload the generated JS file as a Web Resource
2. Attach to forms with OnLoad and OnChange handlers
3. Set default visibility in Form Designer

## 📋 Configuration Reference

### Supported Operators

| Operator | Description | Example |
|----------|-------------|---------|
| `equals` | Exact match | `{ "operator": "equals", "value": 1 }` |
| `notEquals` | Not equal | `{ "operator": "notEquals", "value": null }` |
| `contains` | String contains | `{ "operator": "contains", "value": "test" }` |
| `in` | Value in array | `{ "operator": "in", "value": [1, 2, 3] }` |
| `greaterThan` | Numeric comparison | `{ "operator": "greaterThan", "value": 100 }` |
| `lessThan` | Numeric comparison | `{ "operator": "lessThan", "value": 50 }` |
| `isEmpty` | Null/empty check | `{ "operator": "isEmpty" }` |
| `isNotEmpty` | Has value check | `{ "operator": "isNotEmpty" }` |

### Complex Conditions (AND/OR)

```json
{
  "condition": {
    "type": "and",
    "conditions": [
      { "field": "accounttype", "operator": "equals", "value": 1 },
      { "field": "revenue", "operator": "greaterThan", "value": 100000 }
    ]
  }
}
```

### Action Types

| Action | Description | Parameters |
|--------|-------------|------------|
| `setFieldVisible` | Show/hide a field | `target`, `visible` |
| `setSectionVisible` | Show/hide a section | `target`, `visible` |
| `setTabVisible` | Show/hide a tab | `target`, `visible` |
| `setFieldRequired` | Set field requirement | `target`, `required` |
| `setFieldDisabled` | Enable/disable field | `target`, `disabled` |
| `setFieldValue` | Set field value | `target`, `value` |

## 🔧 Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

```bash
npm install
```

### Commands

```bash
npm run build:crm      # Build CRM web resources
npm run build:portal   # Build Portal web files
npm run build:all      # Build both
npm run validate       # Validate all configurations
npm run test           # Run unit tests
```

## 📊 Scaling Strategy

For managing 140+ forms efficiently:

1. **Shared Rules**: Define common patterns in `shared-rules.json`
2. **Rule Templates**: Use rule inheritance for similar forms
3. **Bulk Configuration**: XrmToolBox for mass form updates
4. **Version Control**: Track all changes in Git
5. **Automated Deployment**: Solution export/import pipelines

## 🔄 Migration from Existing Portal Code

See `docs/MIGRATION_GUIDE.md` for step-by-step instructions on:

1. Extracting business logic from existing jQuery code
2. Converting to configuration-driven rules
3. Testing parity between old and new implementations

---

**License**: MIT

