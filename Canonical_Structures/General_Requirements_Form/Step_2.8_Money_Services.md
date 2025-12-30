# Step 2.8 Money Services - Canonical Structure

## Overview
- **Step Number:** 2.8
- **Step Name:** Money Services
- **Entity:** `cr5f7_MoneyServices` (separate entity linked to main form)
- **Purpose:** Capture money services business activities

---

## Sections & Fields

### Section 1: General
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Providing/operating a Payment Account | `dfsa_ms_providing_or_operating_a_payment_account` | Checkbox | **Cross-step** |
| Providing Money Transmission | `dfsa_ms_providing_money_transmission` | Checkbox | **Cross-step** |
| Providing Account Information Service | `dfsa_ms_providing_an_account_information_service` | Checkbox | **Cross-step** |
| Providing Payment Initiation Service | `dfsa_ms_providing_a_payment_initiation_service` | Checkbox | **Cross-step** |
| Issuing Stored Value | `dfsa_ms_issuing_stored_value` | Checkbox | **Cross-step** |
| Together with selections made, additional services? | `cr5f7_moneyservices_togetherwiththeselectionsmade` | Radio (Yes/No) | Always Visible |
| Please outline additional financial services | `cr5f7_moneyservices_pleaseoutlinetheadditionalfinan` | Textarea | **Conditional** |

### Section 2: Business Operations
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant offer capability to deal trans? | `dfsa_willtheapplicantofferthecapabilitytodealtr` | Radio (Yes/No) | Always Visible |
| UAE cent account must be opened | `dfsa_ms_auaecentaccentmustbeopenedforthepurpos` | Checkbox | **Conditional** |
| Client account will be held in name of | `dfsa_ms_theclientaccountwillbeheldinthenameof` | Checkbox | **Conditional** |
| Will applicant offer capability (currencies)? | `cr5f7_moneyservices_willtheapplicantofferthecapabil` | Radio (Yes/No) | Always Visible |
| Please outline the currencies | `cr5f7_moneyservices_pleaseoutlinethecurrencies` | Textarea | **Conditional** |
| What jurisdictions for client accounts? | `cr5f7_moneyservices_whatjurisdictionswouldtherelevan` | Textarea | **Conditional** |

### Section 3: Providing or Operating Payment Account (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Please select maximum expected duration | `cr5f7_moneyservices_pleaseselectthemaximumexpectedd` | Radio (Picklist) | **Cross-step** |
| Please explain rationale for holding period | `cr5f7_moneyservices_pleaseexplaintherationalewhyfun` | Textarea | **Conditional** |

---

## Show/Hide Logic Rules

### Rule 1: Additional Financial Services
**Trigger:** `cr5f7_moneyservices_togetherwiththeselectionsmade`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_moneyservices_pleaseoutlinetheadditionalfinan` | Show |
| No (`0`) | Above field | Hide |

### Rule 2: Deal in Transactions
**Trigger:** `dfsa_willtheapplicantofferthecapabilitytodealtr`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `dfsa_ms_auaecentaccentmustbeopenedforthepurpos`, `dfsa_ms_theclientaccountwillbeheldinthenameof` | Show |
| No (`0`) | Above fields | Hide |

### Rule 3: Currency Capability
**Trigger:** `cr5f7_moneyservices_willtheapplicantofferthecapabil`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| Yes (`1`) | `cr5f7_moneyservices_pleaseoutlinethecurrencies`, `cr5f7_moneyservices_whatjurisdictionswouldtherelevan` | Show |
| No (`0`) | Above fields | Hide |

### Rule 4: Maximum Expected Duration (Payment Account)
**Trigger:** `cr5f7_moneyservices_pleaseselectthemaximumexpectedd`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `612320000`, `612320001`, `612320002` (1 day, 1 week, 1 month) | `cr5f7_moneyservices_pleaseexplaintherationalewhyfun` | Show |
| Other values | Above field | Hide |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### General Column Visibility (5 columns controlled individually)

**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_msb_providingmoneyservices`, `dfsa_3_msb_arrangingoradvisingonmoneyservices`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960004` (MSB) AND MSB.A2 contains `356960000` | Row `dfsa_ms_providing_or_operating_a_payment_account` | Show |
| Sector = `356960004` AND MSB.A2 contains `356960001` | Row `dfsa_ms_providing_money_transmission` | Show |
| Sector = `356960004` AND MSB.A2 contains `356960004` | Row `dfsa_ms_issuing_stored_value` | Show |
| Sector = `356960004` AND MSB.A1 contains `356960002` | Row `dfsa_ms_providing_an_account_information_service` | Show |
| Sector = `356960004` AND MSB.A1 contains `356960003` | Row `dfsa_ms_providing_a_payment_initiation_service` | Show |

### Payment Account Fieldset Visibility
| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960004` AND MSB.A2 contains `356960000` | Fieldset "Providing or operating Payment Account" | Show |
| Otherwise | Above | Hide |

---

## Notes
1. This step is specific to **Money Services Business sector** (`356960004`)
2. Five checkboxes in General section are individually controlled by cross-step logic
3. The Payment Account fieldset only shows if specific MSB permission is selected
4. Relatively simple show/hide rules (4 rules)
5. Duration selection has 3 values that trigger the explanation field

