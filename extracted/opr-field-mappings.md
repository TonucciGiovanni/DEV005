# Field Mappings: Operational Readiness Form_New

Generated: 2025-12-07T10:39:45.071Z

## Overview

- Total Steps: 8
- Steps with JavaScript: 0

## Detected Dataverse Fields

| Field Logical Name | Steps Using |
|--------------------|-------------|

## Show/Hide Operations

No show/hide operations detected.

## Value Mappings (Option Sets)

No value mappings detected.

## Step-by-Step Analysis

### Redirect no Confirm

*No custom JavaScript in this step.*

### Conditional Page 1

*No custom JavaScript in this step.*

### 0.2 DIFC Disclosure

*No custom JavaScript in this step.*

### Redirect page

*No custom JavaScript in this step.*

### 1.1 Conditions

*No custom JavaScript in this step.*

### 0.1 Application Guidelines

*No custom JavaScript in this step.*

### 1.2 Declarations

*No custom JavaScript in this step.*

### 0.3 Applicant Details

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
