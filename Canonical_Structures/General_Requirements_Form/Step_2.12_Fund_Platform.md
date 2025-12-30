# Step 2.12 Fund Platform - Canonical Structure

## Overview
- **Step Number:** 2.12
- **Step Name:** Fund Platform
- **Entity:** `cr5f7_FundPlatform` (separate entity linked to main form)
- **Purpose:** Capture fund platform operations for Fund Managers using Investment Coordinating Companies (ICC)

---

## Sections & Fields

### Section 1: Fund Platform Intent
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Does Fund Manager intend to establish? | `dfsa_fp_doesthefundmanagerintendtoestablish` | Radio (Yes/No) | Always Visible |
| Please acknowledge following statement | `dfsa_fp_pleaseacknowledgethefollowingstatement` | Radio (Picklist) | Always Visible |

### Section 2: Fund Details (Conditional - All fields below)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| What regulatory category of Fund? | `dfsa_fp_whatregulatorycategoryoffundisthefundma` | Multi-select Checkbox | **Conditional** |
| What specialist type of Fund? | `dfsa_fp_whatspecialisttypeoffundisthefund` | Multi-select Checkbox | **Conditional** |
| Please explain (Other specialist type) | `dfsa_fp_peaseexplain` | Textarea | **Conditional** |

### Section 3: Range of Services
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| What range of services is Fund Manager? | `dfsa_fp_whatrangeofservicesisthefundmanager2` | Multi-select Checkbox | **Conditional** |
| Please provide further details (Depositary Services) | `dfsa_fp_pleaseprovidefurtherdetailsonthe` | Textarea | **Conditional** |
| Please provide further details (Issuing) | `dfsa_fp_pleaseprovidefurtherdetailsontheissuing` | Textarea | **Conditional** |
| Please provide further details (Subscription) | `dfsa_fp_pleaseprovidefurtherdetailsinrelationtos` | Textarea | **Conditional** |
| Please provide further details (Service) | `dfsa_fp_pleaseprovidefurtherdetailsontheservice` | Textarea | **Conditional** |
| Please provide further details (FR) | `dfsa_fp_pleaseprovidefurtherdetailsontheservicefr` | Textarea | **Conditional** |
| Please provide further details (CC) | `dfsa_fp_pleaseprovidefurtherdetailsontheservicecc` | Textarea | **Conditional** |
| Please provide further details (Other) | `dfsa_fp_pleaseprovidefurtherdetails` | Textarea | **Conditional** |

### Section 4: Fund Manager Obligations (Conditional)
| Field Label | Logical Name | Type | Visibility |
|-------------|--------------|------|------------|
| Fund Manager using Fund Platform must ensure | `dfsa_fp_afundmanagerusingafundplatformmustensur` | Checkbox | **Conditional** |
| Ensure ICC maintains procedures and up | `dfsa_fp_ensurethattheiccmaintainsproceduresandup` | Radio (Picklist) | **Conditional** |
| Please explain in detail (Fund Manager) | `dfsa_fp_pleaseexplainindetailhowthefundmanager` | Textarea | **Conditional** |
| Ensure ICC maintains procedures and (2) | `dfsa_fp_ensurethattheiccmaintainsproceduresand_2` | Radio (Picklist) | **Conditional** |
| Please explain in detail (FM) | `dfsa_fp_pleaseexplainindetailhowthefm` | Textarea | **Conditional** |
| Be able to demonstrate example | `dfsa_beabletodemonstrateforexamplethroughitsw` | Checkbox | **Conditional** |
| Maintain adequate infrastructure to provide | `dfsa_fp_maintainadequateinfrastructuretoprovid` | Checkbox | **Conditional** |
| Not carry on activity in relation to Fund | `dfsa_fp_notcarryonanyactivityinrelationtoafund` | Checkbox | **Conditional** |
| Not provide any service to Fund that is not | `dfsa_notprovideanyservicetoafundthatisnotani` | Checkbox | **Conditional** |
| Please use upload option below | `dfsa_fp_pleaseusetheuploadoptionbelowifyouwould` | File Upload | **Conditional** |

---

## Show/Hide Logic Rules

### Rule 1: Master Control (Intent + Acknowledgement)
**Trigger:** `dfsa_fp_doesthefundmanagerintendtoestablish` = Yes (`1`) AND `dfsa_fp_pleaseacknowledgethefollowingstatement` = `356960000`

| Condition | Target Fields | Action |
|-----------|---------------|--------|
| Both conditions met | All remaining fields in sections 2-4 | Show |
| Either condition not met | All remaining fields | Hide |

### Rule 2: Specialist Type - Other
**Trigger:** `dfsa_fp_whatspecialisttypeoffundisthefund` checkbox value `356960009`

| Checkbox Selected | Target Fields | Action |
|-------------------|---------------|--------|
| `356960009` (Other) | `dfsa_fp_peaseexplain` | Show |
| Not checked | Above field | Hide |

### Rule 3: Range of Services Detail Fields (7 individual rules)
**Trigger:** `dfsa_fp_whatrangeofservicesisthefundmanager2`

| Selected Value | Target Field | Action |
|----------------|--------------|--------|
| `356960000` (Q9.A1) | `dfsa_fp_pleaseprovidefurtherdetailsonthe` | Show |
| `356960001` (Q9.A2) | `dfsa_fp_pleaseprovidefurtherdetailsontheissuing` | Show |
| `356960002` (Q9.A3) | `dfsa_fp_pleaseprovidefurtherdetailsinrelationtos` | Show |
| `356960003` (Q9.A4) | `dfsa_fp_pleaseprovidefurtherdetailsontheservice` | Show |
| `356960004` (Q9.A5) | `dfsa_fp_pleaseprovidefurtherdetailsontheservicefr` | Show |
| `356960005` (Q9.A6) | `dfsa_fp_pleaseprovidefurtherdetailsontheservicecc` | Show |
| `356960006` (Q9.A7) | `dfsa_fp_pleaseprovidefurtherdetails` | Show |
| Not selected | Corresponding field | Hide |

### Rule 4: ICC Procedures - Q18.A1
**Trigger:** `dfsa_fp_ensurethattheiccmaintainsproceduresandup`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960000` (specific value) | `dfsa_fp_pleaseexplainindetailhowthefundmanager` | Show |
| Other values | Above field | Hide |

### Rule 5: ICC Procedures - Q18.A2
**Trigger:** `dfsa_fp_ensurethattheiccmaintainsproceduresand_2`

| Trigger Value | Target Fields | Action |
|---------------|---------------|--------|
| `356960000` (specific value) | `dfsa_fp_pleaseexplainindetailhowthefm` | Show |
| Other values | Above field | Hide |

---

## Visibility Logic Summary

```
IF (intendYes AND acknowledgement = 356960000) THEN
    Show all fields in sections 2-4
    
    IF (specialist type contains 356960009) THEN
        Show please explain (Other)
    
    FOR EACH service selected in Q9:
        Show corresponding Q10-Q16 detail field
    
    IF (Q18.A1 = 356960000) THEN
        Show Q19 explanation
    
    IF (Q18.A2 = 356960000) THEN
        Show Q20 explanation
ELSE
    Hide all fields in sections 2-4
```

---

## Field ID to Question Mapping

| Field | Question |
|-------|----------|
| `dfsa_fp_doesthefundmanagerintendtoestablish` | Q5 |
| `dfsa_fp_pleaseacknowledgethefollowingstatement` | Q6 |
| `dfsa_fp_whatregulatorycategoryoffundisthefundma` | Q7 |
| `dfsa_fp_whatspecialisttypeoffundisthefund` | Q8 |
| `dfsa_fp_peaseexplain` | Q8 Other |
| `dfsa_fp_whatrangeofservicesisthefundmanager2` | Q9 |
| `dfsa_fp_pleaseprovidefurtherdetailsonthe` | Q10 |
| `dfsa_fp_pleaseprovidefurtherdetailsontheissuing` | Q11 |
| `dfsa_fp_pleaseprovidefurtherdetailsinrelationtos` | Q12 |
| `dfsa_fp_pleaseprovidefurtherdetailsontheservice` | Q13 |
| `dfsa_fp_pleaseprovidefurtherdetailsontheservicefr` | Q14 |
| `dfsa_fp_pleaseprovidefurtherdetailsontheservicecc` | Q15 |
| `dfsa_fp_pleaseprovidefurtherdetails` | Q16 |
| `dfsa_fp_afundmanagerusingafundplatformmustensur` | Q17 |
| `dfsa_fp_ensurethattheiccmaintainsproceduresandup` | Q18.A1 |
| `dfsa_fp_ensurethattheiccmaintainsproceduresand_2` | Q18.A2 |
| `dfsa_fp_pleaseexplainindetailhowthefundmanager` | Q19 |
| `dfsa_fp_pleaseexplainindetailhowthefm` | Q20 |
| `dfsa_beabletodemonstrateforexamplethroughitsw` | Q21 |
| `dfsa_fp_maintainadequateinfrastructuretoprovid` | Q22 |
| `dfsa_fp_notcarryonanyactivityinrelationtoafund` | Q23 |
| `dfsa_notprovideanyservicetoafundthatisnotani` | Q24 |
| `dfsa_fp_pleaseusetheuploadoptionbelowifyouwould` | Q25 |

---

## Notes
1. **Gated by 2 conditions** - Intent (Yes) AND Acknowledgement (specific value) must both be true
2. Once gated, 7 individual fields are controlled by Q9 multi-select checkbox
3. Q8 "Other" has its own show/hide rule
4. Q18 has two sub-questions (A1, A2) each with their own explanation field
5. Clean hierarchical logic: Master gate → Section visibility → Individual field rules
6. No cross-step logic - this step is self-contained
7. All fields in the form configuration are defined inline (not pulled from XML subforms)

