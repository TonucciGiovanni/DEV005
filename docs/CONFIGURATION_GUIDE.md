# Configuration Guide

This guide explains how to create and manage show/hide rule configurations for your Dynamics 365 and Power Pages forms.

## Table of Contents

1. [File Structure](#file-structure)
2. [Form Configuration Schema](#form-configuration-schema)
3. [Rule Structure](#rule-structure)
4. [Conditions](#conditions)
5. [Actions](#actions)
6. [Best Practices](#best-practices)
7. [Common Patterns](#common-patterns)

---

## File Structure

Each form should have its own JSON configuration file in `src/config/forms/`:

```
src/config/forms/
├── account.json          # Account entity main form
├── contact.json          # Contact entity main form
├── lead.json             # Lead entity main form
├── cr_application.json   # Custom application form
└── ...
```

Shared rules that can be reused across forms go in `src/config/shared-rules.json`.

---

## Form Configuration Schema

```json
{
  "formId": "account",
  "entityName": "account",
  "description": "Main Account form visibility rules",
  "version": "1.0.0",
  "metadata": {
    "isMultiStep": false,
    "author": "Your Name",
    "lastModified": "2024-01-15"
  },
  "rules": [
    // Rule definitions here
  ]
}
```

### Required Properties

| Property | Type | Description |
|----------|------|-------------|
| `formId` | string | Unique identifier for the form. Used to register and retrieve the configuration. |
| `rules` | array | Array of rule definitions |

### Optional Properties

| Property | Type | Description |
|----------|------|-------------|
| `entityName` | string | Dataverse entity logical name |
| `description` | string | Human-readable description |
| `version` | string | Semantic version for tracking changes |
| `metadata` | object | Additional metadata (author, dates, etc.) |

---

## Rule Structure

Each rule defines a condition-action pair:

```json
{
  "id": "rule_unique_id",
  "description": "What this rule does",
  "trigger": {
    "field": "triggerfieldname",
    "events": ["onload", "onchange"]
  },
  "condition": {
    // Condition definition
  },
  "actions": [
    // Actions when condition is true
  ],
  "elseActions": [
    // Actions when condition is false (optional)
  ]
}
```

### Rule Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | Yes | Unique identifier for the rule |
| `description` | string | No | Human-readable description |
| `trigger` | object | No | Specifies when the rule should be evaluated |
| `condition` | object | Yes | The condition to evaluate |
| `actions` | array | Yes | Actions to execute when condition is true |
| `elseActions` | array | No | Actions to execute when condition is false |
| `ref` | string | No | Reference to a shared rule (inherits from it) |

### Trigger Configuration

```json
{
  "trigger": {
    "field": "fieldname",           // Single field
    "field": ["field1", "field2"],  // Multiple fields
    "field": "*",                    // Any field change
    "events": ["onload", "onchange", "onsave"]
  }
}
```

If no trigger is specified, the rule evaluates on all events for fields in its condition.

---

## Conditions

### Simple Conditions

```json
{
  "field": "fieldname",
  "operator": "equals",
  "value": 1
}
```

### Supported Operators

| Operator | Description | Value Type | Example |
|----------|-------------|------------|---------|
| `equals` | Exact match | any | `{ "operator": "equals", "value": 1 }` |
| `notEquals` | Not equal | any | `{ "operator": "notEquals", "value": null }` |
| `contains` | String contains | string | `{ "operator": "contains", "value": "test" }` |
| `notContains` | String doesn't contain | string | `{ "operator": "notContains", "value": "draft" }` |
| `startsWith` | String starts with | string | `{ "operator": "startsWith", "value": "INV" }` |
| `endsWith` | String ends with | string | `{ "operator": "endsWith", "value": ".pdf" }` |
| `in` | Value in array | array | `{ "operator": "in", "value": [1, 2, 3] }` |
| `notIn` | Value not in array | array | `{ "operator": "notIn", "value": [4, 5] }` |
| `greaterThan` | Greater than | number | `{ "operator": "greaterThan", "value": 100 }` |
| `greaterThanOrEqual` | Greater than or equal | number | `{ "operator": "greaterThanOrEqual", "value": 0 }` |
| `lessThan` | Less than | number | `{ "operator": "lessThan", "value": 50 }` |
| `lessThanOrEqual` | Less than or equal | number | `{ "operator": "lessThanOrEqual", "value": 100 }` |
| `isEmpty` | Null/empty check | none | `{ "operator": "isEmpty" }` |
| `isNotEmpty` | Has value | none | `{ "operator": "isNotEmpty" }` |
| `isTrue` | Boolean true | none | `{ "operator": "isTrue" }` |
| `isFalse` | Boolean false | none | `{ "operator": "isFalse" }` |
| `matchesRegex` | Regex match | string | `{ "operator": "matchesRegex", "value": "^[A-Z]{3}" }` |
| `dateBefore` | Date before | date | `{ "operator": "dateBefore", "value": "2024-01-01" }` |
| `dateAfter` | Date after | date | `{ "operator": "dateAfter", "value": "2023-01-01" }` |
| `dateBetween` | Date range | [date, date] | `{ "operator": "dateBetween", "value": ["2023-01-01", "2024-01-01"] }` |

### Complex Conditions (AND/OR/NOT)

**AND Condition:**
```json
{
  "type": "and",
  "conditions": [
    { "field": "accounttype", "operator": "equals", "value": 1 },
    { "field": "revenue", "operator": "greaterThan", "value": 100000 }
  ]
}
```

**OR Condition:**
```json
{
  "type": "or",
  "conditions": [
    { "field": "status", "operator": "equals", "value": 1 },
    { "field": "priority", "operator": "equals", "value": "high" }
  ]
}
```

**NOT Condition:**
```json
{
  "type": "not",
  "condition": {
    "field": "donotemail",
    "operator": "isTrue"
  }
}
```

**Nested Conditions:**
```json
{
  "type": "and",
  "conditions": [
    { "field": "accounttype", "operator": "equals", "value": 1 },
    {
      "type": "or",
      "conditions": [
        { "field": "revenue", "operator": "greaterThan", "value": 1000000 },
        { "field": "tier", "operator": "equals", "value": "enterprise" }
      ]
    }
  ]
}
```

---

## Actions

### Supported Action Types

| Action Type | Description | Required Parameters |
|-------------|-------------|---------------------|
| `setFieldVisible` | Show/hide a field | `target`, `visible` |
| `setSectionVisible` | Show/hide a section | `target`, `visible` |
| `setTabVisible` | Show/hide a tab | `target`, `visible` |
| `setFieldRequired` | Set requirement level | `target`, `required` |
| `setFieldDisabled` | Enable/disable a field | `target`, `disabled` |
| `setFieldValue` | Set field value | `target`, `value` |
| `setFieldLabel` | Change field label | `target`, `label` |
| `showNotification` | Show form notification | `message`, `level`, `notificationId` |
| `hideNotification` | Hide notification | `notificationId` |

### Action Examples

**Show/Hide Field:**
```json
{
  "type": "setFieldVisible",
  "target": "creditlimit",
  "visible": true
}
```

**Show/Hide Section:**
```json
{
  "type": "setSectionVisible",
  "target": "section_billing",
  "visible": true
}
```

**Show/Hide Tab:**
```json
{
  "type": "setTabVisible",
  "target": "tab_financials",
  "visible": true
}
```

**Set Required:**
```json
{
  "type": "setFieldRequired",
  "target": "primarycontactid",
  "required": true
}
```
Or with requirement level:
```json
{
  "type": "setFieldRequired",
  "target": "description",
  "required": "recommended"
}
```

**Set Disabled:**
```json
{
  "type": "setFieldDisabled",
  "target": "accountnumber",
  "disabled": true
}
```

**Set Value:**
```json
{
  "type": "setFieldValue",
  "target": "statuscode",
  "value": 1,
  "fireOnChange": true
}
```

**Show Notification:**
```json
{
  "type": "showNotification",
  "message": "This account requires special approval.",
  "level": "WARNING",
  "notificationId": "special_approval_warning"
}
```

---

## Best Practices

### 1. Use Descriptive IDs

```json
// Good
"id": "rule_show_credit_for_customers"

// Bad
"id": "rule1"
```

### 2. Always Add Descriptions

```json
{
  "id": "rule_employment_details",
  "description": "Show employment section when contact has a job title"
}
```

### 3. Use elseActions for Opposite State

Instead of creating two separate rules:

```json
{
  "id": "rule_customer_type",
  "condition": { "field": "type", "operator": "equals", "value": "customer" },
  "actions": [
    { "type": "setFieldVisible", "target": "creditlimit", "visible": true }
  ],
  "elseActions": [
    { "type": "setFieldVisible", "target": "creditlimit", "visible": false }
  ]
}
```

### 4. Group Related Actions

Keep related visibility changes together in one rule:

```json
{
  "id": "rule_billing_section",
  "actions": [
    { "type": "setSectionVisible", "target": "section_billing", "visible": true },
    { "type": "setFieldVisible", "target": "paymentterms", "visible": true },
    { "type": "setFieldVisible", "target": "creditlimit", "visible": true },
    { "type": "setFieldRequired", "target": "paymentterms", "required": true }
  ]
}
```

### 5. Use Shared Rules for Common Patterns

```json
// In shared-rules.json
{
  "common_address_expansion": {
    "description": "Show address lines 2-3 when line 1 is filled",
    "condition": { "field": "{{prefix}}_line1", "operator": "isNotEmpty" },
    "actions": [
      { "type": "setFieldVisible", "target": "{{prefix}}_line2", "visible": true },
      { "type": "setFieldVisible", "target": "{{prefix}}_line3", "visible": true }
    ]
  }
}
```

---

## Common Patterns

### Show Section Based on Option Set Value

```json
{
  "id": "rule_customer_section",
  "trigger": { "field": "customertypecode", "events": ["onload", "onchange"] },
  "condition": { "field": "customertypecode", "operator": "equals", "value": 3 },
  "actions": [
    { "type": "setSectionVisible", "target": "section_customer_details", "visible": true }
  ]
}
```

### Hide Fields When Empty Parent

```json
{
  "id": "rule_hide_children",
  "trigger": { "field": "parentaccountid", "events": ["onload", "onchange"] },
  "condition": { "field": "parentaccountid", "operator": "isEmpty" },
  "actions": [
    { "type": "setFieldVisible", "target": "parentaccountname", "visible": false },
    { "type": "setFieldVisible", "target": "parentaccountphone", "visible": false }
  ]
}
```

### Conditional Required Fields

```json
{
  "id": "rule_require_email",
  "trigger": { "field": "preferredcontactmethodcode", "events": ["onload", "onchange"] },
  "condition": { "field": "preferredcontactmethodcode", "operator": "equals", "value": 1 },
  "actions": [
    { "type": "setFieldRequired", "target": "emailaddress1", "required": true }
  ],
  "elseActions": [
    { "type": "setFieldRequired", "target": "emailaddress1", "required": false }
  ]
}
```

### Multi-Value Dependencies

```json
{
  "id": "rule_premium_customer",
  "condition": {
    "type": "or",
    "conditions": [
      { "field": "revenue", "operator": "greaterThan", "value": 1000000 },
      { "field": "customertier", "operator": "equals", "value": 1 },
      { "field": "isstrategicaccount", "operator": "isTrue" }
    ]
  },
  "actions": [
    { "type": "setTabVisible", "target": "tab_premium_services", "visible": true }
  ]
}
```

### Cascading Visibility

```json
// Rule 1: Show category section
{
  "id": "rule_show_category",
  "condition": { "field": "producttype", "operator": "isNotEmpty" },
  "actions": [
    { "type": "setSectionVisible", "target": "section_category", "visible": true }
  ]
}

// Rule 2: Show subcategory when category selected
{
  "id": "rule_show_subcategory",
  "condition": { "field": "category", "operator": "isNotEmpty" },
  "actions": [
    { "type": "setFieldVisible", "target": "subcategory", "visible": true }
  ]
}
```

---

## Validation

Always validate your configurations before deployment:

```bash
npm run validate
```

This checks for:
- Valid JSON syntax
- Required properties
- Valid operator names
- Valid action types
- Duplicate rule IDs
- Missing action targets

