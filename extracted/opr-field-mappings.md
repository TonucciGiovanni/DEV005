# Field Mappings: Operational Readiness Form_New

Generated: 2025-12-18T12:23:48.794Z

## Overview

- Total Steps: 8
- Steps with JavaScript: 5

## Detected Dataverse Fields

| Field Logical Name | Steps Using |
|--------------------|-------------|
| `a29061` | 1.2 Declarations |
| `bf2e1a` | 1.2 Declarations |
| `cr5f7_sig_alternativelyisanuploadedfilecontaini` | 1.2 Declarations |
| `fff` | 1.2 Declarations |
| `nextbutton` | 1.2 Declarations |

## Show/Hide Operations

No show/hide operations detected.

## Value Mappings (Option Sets)

No value mappings detected.

## Step-by-Step Analysis

### 0.1 Application Guidelines

- Code length: 1560 characters
- Fields detected: 0
- Show/hide operations: 0
- Event handlers: 0

### 0.2 DIFC Disclosure

- Code length: 322 characters
- Fields detected: 0
- Show/hide operations: 0
- Event handlers: 0

### 0.3 Applicant Details

- Code length: 322 characters
- Fields detected: 0
- Show/hide operations: 0
- Event handlers: 0

### 1.1 Conditions

- Code length: 1751 characters
- Fields detected: 0
- Show/hide operations: 0
- Event handlers: 0

### 1.2 Declarations

- Code length: 2629 characters
- Fields detected: 5
- Show/hide operations: 0
- Event handlers: 1

**Event Handlers:**
- `#cr5f7_sig_alternativelyisanuploadedfilecontaini` → change (jQuery .on("change"))

**Fields:**
- `cr5f7_sig_alternativelyisanuploadedfilecontaini`
- `nextbutton`
- `a29061`
- `fff`
- `bf2e1a`

### Conditional Page 1

*No custom JavaScript in this step.*

### Redirect no Confirm

*No custom JavaScript in this step.*

### Redirect page

*No custom JavaScript in this step.*

## CRM Translation Reference

Use this mapping to convert Portal patterns to CRM formContext API:

| Portal Pattern | CRM Equivalent |
|----------------|----------------|
| `$("#field").show()` | `formContext.getControl("field").setVisible(true)` |
| `$("#field").hide()` | `formContext.getControl("field").setVisible(false)` |
| `$("#field").val()` | `formContext.getAttribute("field").getValue()` |
| `$("#field").change(fn)` | `formContext.getAttribute("field").addOnChange(fn)` |
| `$("tr:has(#field)").hide()` | `formContext.getControl("field").setVisible(false)` |
| Section visibility | `formContext.ui.tabs.get("tab").sections.get("section").setVisible(bool)` |
