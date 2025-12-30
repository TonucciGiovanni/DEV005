# Step 2.7 Sales & Trading - Canonical Structure

## Overview
- **Step Number:** 2.7
- **Step Name:** Sales & Trading
- **Entity:** `cr5f7_SalesTrading` (separate entity linked to main form)
- **Purpose:** Capture sales and trading activities including dealing as agent/principal

---

## Sections & Fields

### Section 1: Business Activities
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Investments - Agent | `dfsa_st_invesments_agent` | Multi-select Checkbox | **Cross-step** |
| Investments - Principal | `dfsa_st_invesments_prexchangetradedsecuritiesexcha` | Multi-select Checkbox | **Cross-step** |

### Section 2: Exchange Traded Securities (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Securities - Agent | `dfsa_st_securities_agent` | Text | **Conditional** |
| Securities - Agent % Volume | `dfsa_st_securities_agent_percentvolume` | Decimal | **Conditional** |
| Securities - Agent Expected Value USD | `dfsa_st_securities_agent_expectedvalueusd` | Currency | **Conditional** |
| Securities - Principal | `dfsa_st_securities_principal` | Text | **Conditional** |
| Securities - Principal % Volume | `dfsa_st_securities_principal_percentvolume` | Decimal | **Conditional** |
| Securities - Principal Expected Value USD | `dfsa_st_securities_principal_expectedvalueusd` | Currency | **Conditional** |
| Trading Exchanges | `dfsa_st_securities_tradingexchanges` | Text | **Conditional** |

### Section 3: Exchange Traded Derivatives (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Derivatives - Agent % Volume | `dfsa_st_derivatives_agent_percentvolume` | Decimal | **Conditional** |
| Derivatives - Agent Expected Value USD | `dfsa_st_derivatives_agent_expectedvalueusd` | Currency | **Conditional** |
| Derivatives - Principal % Volume | `dfsa_st_derivatives_principal_percentvolume` | Decimal | **Conditional** |
| Derivatives - Principal Expected Value | `dfsa_st_derivatives_expected_value_principal` | Currency | **Conditional** |
| Which exchanges will trading take place | `dfsa_b2whichexchangeswilltradingtakeplace` | Textarea | **Conditional** |

### Section 4: Over the Counter Instruments (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| OTC - Agent | `dfsa_st_otc_agent` | Text | **Conditional** |
| OTC - Agent % Volume | `dfsa_st_otc_agent_percentvolume` | Decimal | **Conditional** |
| OTC - Agent Expected Value USD | `dfsa_st_otc_agent_expectedvalueusd` | Currency | **Conditional** |
| OTC - Principal | `dfsa_st_otc_principal` | Text | **Conditional** |
| OTC - Principal % Volume | `dfsa_st_otc_principal_percentvolume` | Decimal | **Conditional** |
| OTC - Principal Expected Value USD | `dfsa_st_otc_principal_expectedvalueusd` | Currency | **Conditional** |
| Which exchanges | `cr5f7_salestrading_whichexchangeswilltradingtakepla` | Textarea | **Conditional** |

### Section 5: Restricted Speculative Investments (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| RSI - Agent | `dfsa_st_restricted_agent` | Text | **Conditional** |
| RSI - Agent % Volume | `dfsa_st_restricted_agent_percentvolume` | Decimal | **Conditional** |
| RSI - Agent Expected Value USD | `dfsa_st_restricted_agent_expectedvalueusd` | Currency | **Conditional** |
| RSI - Principal | `dfsa_st_restricted_principal` | Text | **Conditional** |
| RSI - Principal % Volume | `dfsa_st_restricted_principal_percentvolume` | Decimal | **Conditional** |
| RSI - Principal Expected Value USD | `dfsa_st_restricted_principal_expectedvalueusd` | Currency | **Conditional** |
| Please provide overview of experience | `dfsa_salestrading_pleaseprovideanoverviewoftheex` | Textarea | **Conditional** |
| Please comment on COB Rule | `cr5f7_salestrading_pleasecommentbelowuponhowcobrul` | Textarea | **Conditional** |
| File upload | `cr5f7_salestrading_fileupload55` | File Upload | **Conditional** |

### Section 6: Collective Investment Funds (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Collective - Agent | `dfsa_st_collective_agent` | Text | **Conditional** |
| Collective - Agent % Volume | `dfsa_st_collective_agent_percentvolume` | Decimal | **Conditional** |
| Collective - Agent Expected Value USD | `dfsa_st_collective_agent_expectedvalueusd` | Currency | **Conditional** |
| Collective - Principal | `dfsa_st_collective_principal` | Text | **Conditional** |
| Collective - Principal % Volume | `dfsa_st_collective_principal_percentvolume` | Decimal | **Conditional** |
| Collective - Principal Expected Value USD | `dfsa_st_collective_principal_expectedvalueusd` | Currency | **Conditional** |
| Please provide overview | `cr5f7_salestrading_pleaseprovideanoverviewoftheexp` | Textarea | **Conditional** |

### Section 7: Other (Conditional Fieldset)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Other - Agent | `dfsa_st_other_agent` | Text | **Conditional** |
| Other - Agent % Volume | `dfsa_st_other_agent_percentvolume` | Decimal | **Conditional** |
| Other - Agent Expected Value USD | `dfsa_st_other_agent_expectedvalueusd` | Currency | **Conditional** |
| Other - Principal | `dfsa_st_other_principal` | Text | **Conditional** |
| Please provide overview | `cr5f7_salestrading_pleaseprovideanoverview` | Textarea | **Conditional** |

### Section 8: Trade Monitoring
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Who will be responsible for trade monitoring | `dfsa_2whowillberesponsiblefortrademonitoring` | Text | Always Visible |
| Position | `cr5f7_salestrading_position` | Text | Always Visible |
| Name 2 | `dfsa_name2` | Text | Always Visible |
| Position 2 | `dfsa_position2` | Text | Always Visible |

### Section 9: Research & Order Aggregation
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does firm intend to prepare and publish investment research? | `dfsa_doesthefirmintendtoprepareandpubishinves` | Radio (Yes/No) | Always Visible |
| Please tick to confirm policies | `dfsa_st_pleaseticktoconfirmthattheapplicantspol` | Checkbox | **Conditional** |
| Does firm intend to aggregate orders? | `dfsa_33doesthefirmintendtoaggregateorders` | Radio (Yes/No) | Always Visible |
| Please tick to confirm | `dfsa_st_pleaseticktoconfirmthattheapplicantsp2` | Checkbox | **Conditional** |

### Section 10: Margin Finance
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will you be providing margin finance? | `dfsa_1willyoubeprovidingmarginfinance` | Radio (Yes/No) | Always Visible |
| Please tick to confirm margin policies | `dfsa_st_pleaseticktoconfirmthattheapplicantsmar` | Checkbox | **Conditional** |
| Types of collateral | `dfsa_st_typesofcollateral` | Multi-select | **Conditional** |
| Confirm criteria for granting margin finance | `dfsa_st_confirmcriteriaforgrantingmarginfinancear` | Checkbox | **Conditional** |
| Confirm rate of interest addressed | `dfsa_st_confirmrateofinterestisaddressedinmargin` | Checkbox | **Conditional** |
| Procedures for computing margin shortfalls | `dfsa_st_proceduresforcomputingmarginshortfallsmak` | Textarea | **Conditional** |
| Personnel responsible for computing | `dfsa_st_personnelresponsibleforcomputingmarginshor` | Text | **Conditional** |
| Date of last review and frequency | `dfsa_dateoflastreviewandfrequencyofreviews` | Text | **Conditional** |

### Section 11: Underwriting
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Is it intended that any underwriting activities | `dfsa_510isitintendedthatanyunderwritingactivi` | Radio (Yes/No) | Always Visible |
| Please provide description of these activities | `dfsa_pleaseprovideadescriptionoftheseactivitiesa` | Textarea | **Conditional** |

### Section 12: Systems
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant use established systems/vendors? | `dfsa_st_willtheapplicantuseestablishedsystemsorv` | Radio (Yes/No) | Always Visible |
| Please provide an explanation (Q19) | `dfsa_st_pleaseprovideanexplanation_q19` | Textarea | **Conditional** |
| Will applicant have systems and controls? | `dfsa_st_willtheapplicanthavesystemsandcontrolsto` | Radio (Yes/No) | Always Visible |
| Please provide an explanation (Q31) | `dfsa_st_pleaseprovideanexplanation_q31` | Textarea | **Conditional** |
| What frequency are trading book positions valued? | `dfsa_st_whatfrequencyaretradingbookpositionsvalue` | Radio (Picklist) | Always Visible |
| Please explain why this frequency is appropriate | `dfsa_st_pleaseexplainwhythisfrequencyisappropriat` | Textarea | **Conditional** |
| Please provide an explanation (Q2) | `dfsa_st_pleaseprovideanexplanation_q2` | Textarea | **Conditional** |
| Are valuation methodologies subject to oversight? | `dfsa_st_arethevaluationmethodologiessubjecttoover` | Radio (Picklist) | Always Visible |
| Please provide an explanation (Q5) | `dfsa_st_pleaseprovideanexplanation_q5` | Textarea | **Conditional** |
| Will applicant have appropriate controls? | `dfsa_st_willtheapplicanthaveappropriatecontrols2` | Radio (Picklist) | Always Visible |
| Please provide explanation if answered (Q7) | `dfsa_st_pleaseprovideanexplanationifanswered_q7` | Textarea | **Conditional** |
| Will applicant have controls in place to ensure? | `dfsa_st_willtheapplicanthavecontrolsinplacetoen` | Radio (Picklist) | Always Visible |
| Please provide explanation (Q21) | `dfsa_st_pleaseprovideanexplanation_q21` | Textarea | **Conditional** |

### Section 13: Trade Monitoring (Additional)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Will applicant have processes in place? | `dfsa_st_willtheapplicanthaveprocessesinplacetoe` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q15) | `dfsa_st_pleaseprovideanexplanation_q15` | Textarea | **Conditional** |
| Will applicant have documented order exec? | `dfsa_st_willtheapplicanthaveadocumentedorderexec` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q27) | `dfsa_st_pleaseprovideanexplanation_q27` | Textarea | **Conditional** |
| Will applicant have documented process for error? | `dfsa_st_willtheapplicanthaveadocumentedprocessfo` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Qq) | `dfsa_st_pleaseprovideanexplanation_qq` | Textarea | **Conditional** |
| Will applicant review and escalate error trade? | `dfsa_st_willtheapplicantreviewandescalateerrortr` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q17) | `dfsa_st_pleaseprovideanexplanation_q17` | Textarea | **Conditional** |
| Will applicant monitor settlement status? | `dfsa_st_willtheapplicantmonitorsettlementstatusan` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q11) | `dfsa_st_pleaseprovideanexplanation_q11` | Textarea | **Conditional** |
| Will applicant have procedures to escalate? | `dfsa_st_willtheapplicanthaveprocedurestoescalate` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q13) | `dfsa_st_pleaseprovideanexplanation_q13` | Textarea | **Conditional** |
| Will applicant have controls to identify? | `dfsa_st_willtheapplicanthavecontrolstoidentifyan` | Radio (Yes/No) | Always Visible |
| Please provide explanation (Q29) | `dfsa_st_pleaseprovideanexplanation_q29` | Textarea | **Conditional** |

---

## Show/Hide Logic Rules

### Investment Type Selection Rules (6 fieldsets controlled by 2 multi-selects)

**Trigger:** Both `dfsa_st_invesments_agent` AND `dfsa_st_invesments_prexchangetradedsecuritiesexcha`

| Selected Value | Fieldset | Action |
|----------------|----------|--------|
| `356960000` in either | Exchange traded securities | Show |
| `356960001` in either | Exchange traded derivatives | Show |
| `356960002` in either | Over the Counter instruments | Show |
| `356960003` in either | Restricted Speculative Investments | Show |
| `356960004` in either | Collective Investment Funds | Show |
| `356960005` in either | Other | Show |

*Note: Agent selection shows Agent-specific fields, Principal selection shows Principal-specific fields*

### Rule 2-7: Research, Aggregation, Margin Finance, Underwriting
Standard Yes→Show pattern for each question's corresponding detail fields.

### Rule 8-14: Systems Questions (No→Show pattern)
For questions about systems/controls, selecting "No" (`0`) shows the explanation field.

### Rule 15-21: Trade Monitoring Questions (No→Show pattern)
For each Yes/No question, selecting "No" shows the corresponding explanation field.

### Rule 22: Trading Frequency
| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960001`, `356960002`, `356960003` (Weekly/Monthly/Quarterly) | `dfsa_st_pleaseexplainwhythisfrequencyisappropriat` | Show |
| `356960004`, `356960005` (Not applicable/Other) | `dfsa_st_pleaseprovideanexplanation_q2` | Show |

### Rule 23-25: Valuation & Controls
| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960001` (No) | Corresponding explanation | Show |

---

## Cross-Step Logic (from Step 1.3 Permissions)

### Agent Column Visibility
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_dealingininvestmentsasagent`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA6 contains valid values | Row with `dfsa_st_invesments_agent` | Show |

### Principal Column Visibility
**Source Fields:** `dfsa_3_financialservicesbusinesssectors`, `dfsa_3_banking_dealingininvestmentsasprincipal`

| Condition | Target | Action |
|-----------|--------|--------|
| Sector = `356960000` AND FSA7 contains valid values | Row with `dfsa_st_invesments_prexchangetradedsecuritiesexcha` | Show |

---

## Subgrids

### Subgrid: Business Activities
| Property | Value |
|----------|-------|
| Subgrid ID | `GR_sales_trading_BusinessActivities` |
| Entity | TBD |

---

## Notes
1. **Most complex fieldset visibility logic** - 6 fieldsets controlled by combination of Agent/Principal selections
2. **20+ show/hide rules** in trade monitoring section alone
3. Cross-step logic determines if Agent/Principal columns even appear
4. Many "No→Show" patterns (inverted from typical Yes→Show)
5. Trading frequency has multi-value conditional show

