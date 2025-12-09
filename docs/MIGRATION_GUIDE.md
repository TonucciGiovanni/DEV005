# Migration Guide

This guide helps you migrate existing Power Pages jQuery-based show/hide logic to the new configuration-driven approach.

## Table of Contents

1. [Overview](#overview)
2. [Migration Steps](#migration-steps)
3. [Pattern Mapping](#pattern-mapping)
4. [Using the Migration Helper Tool](#using-the-migration-helper-tool)
5. [Manual Migration](#manual-migration)
6. [Testing Migration](#testing-migration)
7. [Common Conversions](#common-conversions)

---

## Overview

### Why Migrate?

| Aspect | Old jQuery Approach | New Configuration Approach |
|--------|---------------------|----------------------------|
| Maintenance | Edit JavaScript code | Edit JSON configuration |
| Reusability | Copy-paste code | Share rules via references |
| Platform Support | Portal only | Both CRM and Portal |
| Testing | Manual testing only | Validate before deploy |
| Visibility | Logic buried in code | Clear documentation |
| Scalability | Difficult to manage | Built for scale |

### Migration Scope

The migration focuses on converting:
- `.show()` / `.hide()` calls → `setFieldVisible` actions
- `.toggle()` calls → conditional visibility rules
- `.css('display', ...)` calls → visibility actions
- Event handlers (`.change()`, `.on('change')`) → trigger configurations
- Condition checks → condition objects

---

## Migration Steps

### Step 1: Inventory Existing Code

1. Locate all JavaScript files with show/hide logic
2. List all forms affected
3. Document which fields/sections are conditionally shown

### Step 2: Run Migration Helper

```bash
node tools/migration-helper.js ./path/to/your/old-code.js
```

This generates:
- A starting configuration JSON file
- An analysis report with original code context

### Step 3: Refine Generated Configuration

The auto-generated configuration needs manual refinement:

1. Set correct entity name
2. Map field names to Dataverse logical names
3. Convert detected conditions to proper operators
4. Verify action targets
5. Remove migration notes

### Step 4: Validate Configuration

```bash
npm run validate
```

### Step 5: Test in Development

1. Deploy to development environment
2. Test all scenarios
3. Compare behavior with original code

### Step 6: Deploy

Follow the deployment guide for full rollout.

---

## Pattern Mapping

### Show/Hide by Value Check

**Original jQuery:**
```javascript
$('#fieldname').change(function() {
    if ($(this).val() == '1') {
        $('#otherfieldname').show();
    } else {
        $('#otherfieldname').hide();
    }
});
```

**New Configuration:**
```json
{
  "id": "rule_show_otherfield",
  "trigger": {
    "field": "fieldname",
    "events": ["onload", "onchange"]
  },
  "condition": {
    "field": "fieldname",
    "operator": "equals",
    "value": 1
  },
  "actions": [
    { "type": "setFieldVisible", "target": "otherfieldname", "visible": true }
  ],
  "elseActions": [
    { "type": "setFieldVisible", "target": "otherfieldname", "visible": false }
  ]
}
```

### Show When Not Empty

**Original jQuery:**
```javascript
$('#primaryfield').change(function() {
    if ($(this).val() != '') {
        $('#dependentfield').show();
    }
});
```

**New Configuration:**
```json
{
  "id": "rule_show_when_primary_filled",
  "trigger": { "field": "primaryfield" },
  "condition": {
    "field": "primaryfield",
    "operator": "isNotEmpty"
  },
  "actions": [
    { "type": "setFieldVisible", "target": "dependentfield", "visible": true }
  ]
}
```

### Multiple Value Check (OR)

**Original jQuery:**
```javascript
$('#typefield').change(function() {
    var val = $(this).val();
    if (val == '1' || val == '2' || val == '3') {
        $('#specialsection').show();
    }
});
```

**New Configuration:**
```json
{
  "id": "rule_show_for_multiple_types",
  "trigger": { "field": "typefield" },
  "condition": {
    "field": "typefield",
    "operator": "in",
    "value": [1, 2, 3]
  },
  "actions": [
    { "type": "setSectionVisible", "target": "specialsection", "visible": true }
  ]
}
```

### Multiple Field Dependencies (AND)

**Original jQuery:**
```javascript
function checkVisibility() {
    if ($('#field1').val() == 'active' && $('#field2').val() > 1000) {
        $('#premiumsection').show();
    }
}
$('#field1, #field2').change(checkVisibility);
```

**New Configuration:**
```json
{
  "id": "rule_show_premium_section",
  "trigger": {
    "field": ["field1", "field2"],
    "events": ["onload", "onchange"]
  },
  "condition": {
    "type": "and",
    "conditions": [
      { "field": "field1", "operator": "equals", "value": "active" },
      { "field": "field2", "operator": "greaterThan", "value": 1000 }
    ]
  },
  "actions": [
    { "type": "setSectionVisible", "target": "premiumsection", "visible": true }
  ]
}
```

### Toggle Required Fields

**Original jQuery:**
```javascript
$('#category').change(function() {
    if ($(this).val() == 'urgent') {
        $('#deadline').attr('required', true);
        $('#deadline').closest('.form-group').find('label').addClass('required');
    } else {
        $('#deadline').attr('required', false);
        $('#deadline').closest('.form-group').find('label').removeClass('required');
    }
});
```

**New Configuration:**
```json
{
  "id": "rule_require_deadline_for_urgent",
  "trigger": { "field": "category" },
  "condition": {
    "field": "category",
    "operator": "equals",
    "value": "urgent"
  },
  "actions": [
    { "type": "setFieldRequired", "target": "deadline", "required": true }
  ],
  "elseActions": [
    { "type": "setFieldRequired", "target": "deadline", "required": false }
  ]
}
```

### Cascading Show/Hide

**Original jQuery:**
```javascript
$('#level1').change(function() {
    if ($(this).val() != '') {
        $('#level2').show();
    } else {
        $('#level2').hide();
        $('#level3').hide();
    }
});

$('#level2').change(function() {
    if ($(this).val() != '') {
        $('#level3').show();
    } else {
        $('#level3').hide();
    }
});
```

**New Configuration:**
```json
[
  {
    "id": "rule_cascade_level2",
    "trigger": { "field": "level1" },
    "condition": { "field": "level1", "operator": "isNotEmpty" },
    "actions": [
      { "type": "setFieldVisible", "target": "level2", "visible": true }
    ],
    "elseActions": [
      { "type": "setFieldVisible", "target": "level2", "visible": false },
      { "type": "setFieldVisible", "target": "level3", "visible": false }
    ]
  },
  {
    "id": "rule_cascade_level3",
    "trigger": { "field": "level2" },
    "condition": { "field": "level2", "operator": "isNotEmpty" },
    "actions": [
      { "type": "setFieldVisible", "target": "level3", "visible": true }
    ],
    "elseActions": [
      { "type": "setFieldVisible", "target": "level3", "visible": false }
    ]
  }
]
```

---

## Using the Migration Helper Tool

### Basic Usage

```bash
node tools/migration-helper.js ./legacy/myform.js
```

### Output

The tool creates two files:

1. **`migrated_myform.json`** - Starting configuration
2. **`migrated_myform_analysis.md`** - Detailed analysis

### Configuration Output Example

```json
{
  "formId": "myform",
  "entityName": "REPLACE_WITH_ENTITY_NAME",
  "_migrationNotes": [
    "This configuration was auto-generated and needs manual review",
    "Verify all field names match your actual schema"
  ],
  "rules": [
    {
      "id": "rule_migrated_1",
      "description": "[MIGRATED] Show fields when fieldA condition met",
      "_originalContext": "if($('#fieldA').val() == '1'){$('#fieldB').show();}",
      "trigger": { "field": "fieldA" },
      "condition": {
        "field": "fieldA",
        "operator": "REPLACE_OPERATOR",
        "value": "REPLACE_VALUE"
      },
      "actions": [
        { "type": "setFieldVisible", "target": "fieldB", "visible": true }
      ]
    }
  ]
}
```

### Manual Steps After Migration

1. **Replace placeholders**:
   - `REPLACE_WITH_ENTITY_NAME` → actual entity name
   - `REPLACE_OPERATOR` → correct operator (equals, isNotEmpty, etc.)
   - `REPLACE_VALUE` → actual comparison value

2. **Verify field names**:
   - Portal uses various naming conventions
   - CRM uses logical names (lowercase, underscores)

3. **Review `_originalContext`**:
   - Understand what the original code did
   - Ensure the converted rule matches intent
   - Delete after verification

4. **Add missing rules**:
   - Complex logic may not be fully detected
   - Add elseActions if needed
   - Add rules the tool might have missed

5. **Remove migration artifacts**:
   - Delete `_migrationNotes`
   - Delete `_originalContext` from each rule

---

## Manual Migration

For complex code that the tool can't handle:

### Step 1: Document the Logic

Create a table of all visibility rules:

| Trigger Field | Condition | Target | Action |
|---------------|-----------|--------|--------|
| accounttype | = 'Customer' | creditlimit | Show |
| accounttype | ≠ 'Customer' | creditlimit | Hide |
| revenue | > 100000 | premiertab | Show |

### Step 2: Map to Operators

| Original Code | Operator | Value Format |
|---------------|----------|--------------|
| `== 'value'` | `equals` | `"value"` or `value` |
| `!= 'value'` | `notEquals` | `"value"` or `value` |
| `> number` | `greaterThan` | `number` |
| `< number` | `lessThan` | `number` |
| `!= ''` | `isNotEmpty` | (none) |
| `== ''` | `isEmpty` | (none) |
| `== true` | `isTrue` | (none) |
| `indexOf() > -1` | `contains` | `"substring"` |

### Step 3: Create Configuration

Use the patterns from the Pattern Mapping section above.

---

## Testing Migration

### 1. Side-by-Side Testing

Keep the old code available and test both:

```html
<!-- Test Mode: Load both old and new -->
<script src="old-form-logic.js"></script>
<script src="FormShowHideLogic.js"></script>

<script>
// Disable old code
window.oldFormLogic = false;

// Or disable new code to compare
// PortalFormHandler.setDebugMode(true);
</script>
```

### 2. Create Test Cases

Document test cases:

| Scenario | Input | Expected Result |
|----------|-------|-----------------|
| Account type = Customer | Select "Customer" | Credit limit visible |
| Account type = Vendor | Select "Vendor" | Credit limit hidden |
| Revenue > 100k | Enter 150000 | Premier tab visible |

### 3. Regression Testing

Test all scenarios from old code:
- Happy path (expected values)
- Edge cases (empty, null, extreme values)
- Invalid inputs
- Page load (initial state)
- Field changes (dynamic updates)

### 4. Performance Comparison

Ensure new approach performs at least as well:
- Time to initial render
- Time for visibility updates
- Memory usage

---

## Common Conversions

### jQuery Selectors to Field Names

| jQuery Selector | Configuration Field |
|-----------------|---------------------|
| `$('#fieldname')` | `fieldname` |
| `$('#fieldname_name')` | `fieldname` (lookup display) |
| `$('[name="fieldname"]')` | `fieldname` |
| `$('.field-fieldname')` | `fieldname` |

### CSS Display to Visibility

| CSS Operation | Configuration Action |
|---------------|----------------------|
| `.show()` | `{ "type": "setFieldVisible", "visible": true }` |
| `.hide()` | `{ "type": "setFieldVisible", "visible": false }` |
| `.toggle(condition)` | Use condition with elseActions |
| `.css('display', 'none')` | `{ "type": "setFieldVisible", "visible": false }` |
| `.css('display', 'block')` | `{ "type": "setFieldVisible", "visible": true }` |

### jQuery Validation to Required

| jQuery Validation | Configuration Action |
|-------------------|----------------------|
| `.attr('required', true)` | `{ "type": "setFieldRequired", "required": true }` |
| `.prop('required', true)` | `{ "type": "setFieldRequired", "required": true }` |
| `.rules('add', {required: true})` | `{ "type": "setFieldRequired", "required": true }` |

### Event Handlers to Triggers

| jQuery Event | Configuration Trigger |
|--------------|----------------------|
| `.change(fn)` | `"events": ["onchange"]` |
| `.on('change', fn)` | `"events": ["onchange"]` |
| `$(document).ready(fn)` | `"events": ["onload"]` |
| `.blur(fn)` | `"events": ["onchange"]` (closest equivalent) |

