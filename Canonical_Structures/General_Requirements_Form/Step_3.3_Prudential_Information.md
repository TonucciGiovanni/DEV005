# Step 3.3 Prudential Information - Canonical Structure

## Overview
- **Step Number:** 3.3
- **Step Name:** Prudential Information
- **Entity:** `cr5f7_prudentialinformation` (linked to main form)
- **Purpose:** Capture prudential financial information based on assigned prudential category
- **Complexity:** Very High - 18 prudential category sections with cross-step logic

---

## Sections

### Section 1: General
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Financial year end | `dfsa_new_financialyearend` | Date | Always Visible |
| Will applicant use IFRS? | `cr5f7_willtheapplicantusetheinternationalfinancial` | Radio (Yes/No) | Always Visible |
| Describe stress testing | `cr5f7_pi_pleasedescribethestresstestinghasbeencar` | Textarea | Always Visible (Note shown conditionally) |

### Section 2: Prudential Category 1 – DIFC entity (Conditional)
- Subgrid: `Subgrid_PIB1D1` (entity `cr5f7_pib1d1`)
- File uploads: Credit risk, Market risk, Liquidity risk, Operational risk policies
- ISAE 3400 report, Quarterly cash flow forecast, Domestic Cat 1 template

### Section 3: Prudential Category 1 – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_1` (entity `cr5f7_pib1b1`)
- File uploads: Same set as DIFC entity
- Branch Cat 1 template

### Section 4: Prudential Category 2 – DIFC entity (Conditional)
- Subgrid: `Subgrid_new_2` (entity `cr5f7_roaf_prudential_info_pib2d1`)
- File uploads: Risk policies, ISAE 3400, cash flow, Domestic Cat 2 template

### Section 5: Prudential Category 2 – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_3` (entity `cr5f7_roaf_prudential_info_p1b2b1`)
- Branch Cat 2 template

### Section 6: Prudential Category 3A – DIFC Entity (Conditional)
- Subgrid: `Subgrid_new_4` (entity `cr5f7_roaf_prudential_info_pib3ad1`)
- Domestic Cat 3A template

### Section 7: Prudential Category 3A – Non-DIFC Entity (Conditional)
- Subgrid: `Subgrid_new_5` (entity `cr5f7_roaf_prudential_info_p1b3ab1`)
- Branch Cat 3A template

### Section 8: Prudential Category 3B – DIFC entity (Conditional)
- Insurer fields, indemnity levels, excess
- Cyber-security coverage question
- Subgrids: Profit/Loss (`Subgrid_new_6`), EBCM (`Subgrid_new_7`), Capital Resources (`Subgrid_new_8`)
- Contingency plans, PI insurance upload

### Section 9: Prudential Category 3B – Non-DIFC entity (Conditional)
- Similar to 3B DIFC with Subgrid `Subgrid_new_9`

### Section 10: Prudential Category 3C – DIFC entity (Conditional)
- Subgrids: `Subgrid_PIB3CD3`, `Subgrid_new_10`, `Subgrid_CRC`
- Contingency plans field

### Section 11: Prudential Category 3C – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_PIB3CB3`

### Section 12: Prudential Category 3D – DIFC entity (Conditional)
- Subgrids: `Subgrid_new_11`, `Subgrid_new_12`, `Subgrid_PIB3DB33`

### Section 13: Prudential Category 3D – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_13`

### Section 14: Prudential Category 4 – DIFC entity (Conditional)
- Subgrids: `Subgrid_new_15` (P&L), `Subgrid_new_14` (EBCM), `Subgrid_new_16` (Capital)
- Contingency plans, Operational risk confirmation

### Section 15: Prudential Category 4 – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_18`

### Section 16: Prudential Category 5 – DIFC entity (Conditional)
- Subgrid: `Subgrid_new_19`
- Full policy uploads

### Section 17: Prudential Category 5 – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_20`

### Section 18: Insurance – DIFC entity (Conditional)
- Subgrid: `Subgrid_new_21`
- Underwriting and reserving risk policies

### Section 19: Insurance – Non-DIFC entity (Conditional)
- Subgrid: `Subgrid_new_22`

---

## Cross-Step Logic (from Step 1.1 & 1.3)

All sections are hidden by default. Only ONE section is shown based on complex cross-step logic using:

### Source Fields from Main Form
| Key | Logical Name | Purpose |
|-----|--------------|---------|
| SDLSAI | `cr5f7_pleaseselectthelegalstatusoftheapplicant` | DIFC vs Non-DIFC entity |
| FS_P_S1 | `dfsa_3_financialservicesbusinesssectors` | Sector |
| FSA1-FSA20 | Various FSA fields | Financial Services Activities |
| FS_P_RS1-RS3 | Restriction fields | Restriction selections |
| Endorsement1A/2A | Endorsement fields | License endorsement |

### Prudential Category Logic Summary

| Category | Condition Summary |
|----------|-------------------|
| **Cat 1 DIFC** | Sector=356960000 AND (FSA1=356960000 OR FSA11C1=356960000 with exclusions) AND SDLSAI=612320000 |
| **Cat 1 Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 2 DIFC** | Sector=356960000 AND (FSA7 OR FSA16=356960000) AND SDLSAI=612320000 |
| **Cat 2 Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 3A DIFC** | Sector=356960000 AND FSA6 AND SDLSAI=612320000 |
| **Cat 3A Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 3B DIFC** | Complex: FSA17 with restrictions OR FSA20 OR EMPS conditions AND SDLSAI=612320000 |
| **Cat 3B Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 3C DIFC** | FSA10 OR FSA12 OR FSA11C1 with restrictions OR FSA17 OR FSA19 OR MSB conditions AND SDLSAI=612320000 |
| **Cat 3C Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 3D DIFC** | Sector=356960004 AND MSB providing money services AND SDLSAI=612320000 |
| **Cat 3D Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 4 DIFC** | FSA5 OR FSA2 OR FSA4 OR FSA8 OR FSA9 OR FSA18 OR FSA19 with restrictions OR FSA3 OR FSA14 OR Sector 356960006 OR MSB/EMPS conditions AND SDLSAI=612320000 |
| **Cat 4 Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Cat 5 DIFC** | Sector=356960000 AND FSA11C1 AND Endorsement selected AND SDLSAI=612320000 |
| **Cat 5 Non-DIFC** | Same as above but SDLSAI=612320001 |
| **Insurance DIFC** | Sector=356960001 OR 356960002 AND SDLSAI=612320000 |
| **Insurance Non-DIFC** | Same as above but SDLSAI=612320001 |

### Priority Logic
The categories are evaluated in order with `!firstShown` check - only the first matching category is displayed.

---

## In-Step Logic

### Rule 1: IFRS Note Display
**Trigger:** `cr5f7_willtheapplicantusetheinternationalfinancial`

| Trigger Value | Target | Action |
|---------------|--------|--------|
| No (`_0`) | Note within stress testing row | Show |
| Yes (`_1`) | Note | Hide |

---

## Subgrids Summary

| Category | Subgrid IDs | Purpose |
|----------|-------------|---------|
| Cat 1 DIFC | `Subgrid_PIB1D1` | Financial table |
| Cat 1 Non-DIFC | `Subgrid_new_1` | Financial table |
| Cat 2 DIFC | `Subgrid_new_2` | Financial table |
| Cat 2 Non-DIFC | `Subgrid_new_3` | Financial table |
| Cat 3A DIFC | `Subgrid_new_4` | Financial table |
| Cat 3A Non-DIFC | `Subgrid_new_5` | Financial table |
| Cat 3B DIFC | `Subgrid_new_6`, `Subgrid_new_7`, `Subgrid_new_8` | P&L, EBCM, Capital |
| Cat 3B Non-DIFC | `Subgrid_new_9` | Financial table |
| Cat 3C DIFC | `Subgrid_PIB3CD3`, `Subgrid_new_10`, `Subgrid_CRC` | P&L, EBCM, Capital |
| Cat 3C Non-DIFC | `Subgrid_PIB3CB3` | Financial table |
| Cat 3D DIFC | `Subgrid_new_11`, `Subgrid_new_12`, `Subgrid_PIB3DB33` | P&L, EBCM, Capital |
| Cat 3D Non-DIFC | `Subgrid_new_13` | Financial table |
| Cat 4 DIFC | `Subgrid_new_15`, `Subgrid_new_14`, `Subgrid_new_16` | P&L, EBCM, Capital |
| Cat 4 Non-DIFC | `Subgrid_new_18` | Financial table |
| Cat 5 DIFC | `Subgrid_new_19` | Financial table |
| Cat 5 Non-DIFC | `Subgrid_new_20` | Financial table |
| Insurance DIFC | `Subgrid_new_21` | Financial table |
| Insurance Non-DIFC | `Subgrid_new_22` | Financial table |

**Total: 22+ subgrids**

---

## Data Write-Back
When a prudential category is shown, the logic calls `prudentialPostRequest()` to write the selected category name back to the main form field `dfsa_prudentialcategoryvalue`.

---

## Notes
1. **Most complex step** - 18+ conditional sections based on cross-step data
2. **Mutually exclusive sections** - Only one prudential category shown
3. **Automatic category assignment** - Writes selected category back to main form
4. **Heavy subgrid usage** - 22+ subgrids for financial tables
5. Each category has DIFC/Non-DIFC variants
6. Insurance categories are separate from numbered prudential categories
7. File upload fields for risk policies are category-specific

