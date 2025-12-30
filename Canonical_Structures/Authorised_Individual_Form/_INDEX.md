# Authorised Individual Form - Canonical Structure Index

## Form Overview
| Property | Value |
|----------|-------|
| **Entity Logical Name** | `dfsa_authorised_individual` |
| **Entity Display Name** | Authorised Individual |
| **Form Type** | Multi-Step Power Pages Form / CRM Main Form |
| **Total Steps** | 10 |

---

## Steps Summary

### Introduction Phase (Steps 0.x)

| Step | Name | Description | Show/Hide Rules |
|------|------|-------------|-----------------|
| 0.1 | [Application Guidelines](Step_0.1_Application_Guidelines.md) | Instructions and guidelines for completing the application | 0 |
| 0.2 | [DIFC Disclosure](Step_0.2_DIFC_Disclosure.md) | DIFC regulatory disclosure information | 0 |
| 0.3 | [Application Requestor](Step_0.3_Application_Requestor.md) | Requestor/applicant identification | 1 |

### General Information Phase (Steps 1.x)

| Step | Name | Description | Show/Hide Rules |
|------|------|-------------|-----------------|
| 1.1 | [Application Information](Step_1.1_Application_Information.md) | Candidate identity, address, contact, position details | 10+ |

### Specific Information Phase (Steps 2.x)

| Step | Name | Description | Show/Hide Rules |
|------|------|-------------|-----------------|
| 2.1 | [Career History](Step_2.1_Career_History.md) | 10-year career history with employer details | 4 |
| 2.2 | [Applicant Qualifications](Step_2.2_Applicant_Qualifications.md) | Education, professional qualifications, memberships | 6 |
| 2.3 | [Other Holdings](Step_2.3_Other_Holdings.md) | Controller/Director/Partner positions | 1 |
| 2.4 | [Outsourcing](Step_2.4_Outsourcing.md) | Outsourced individual arrangements | 3 |

### Common Information Phase (Steps 3.x)

| Step | Name | Description | Show/Hide Rules |
|------|------|-------------|-----------------|
| 3.1 | [Fit and Proper](Step_3.1_Fit_and_Proper.md) | Regulatory and legal disclosures | 19 |
| 3.2 | [Declaration](Step_3.2_Declaration.md) | Candidate and firm declarations with signatures | 4 |
| 3.3 | [Fees](Step_3.3_Fees.md) | Fee information and payment process confirmation | 0 |

---

## Show/Hide Logic Summary

### Total Rules Across All Steps: ~48

### Rules by Category:
| Category | Count | Description |
|----------|-------|-------------|
| Yes/No → Explanation | 19 | Fit and Proper disclosures |
| Yes/No → Subgrid | 6 | Career history, qualifications, other holdings |
| Yes/No → Fields | 8 | DIFC experience, signature options |
| Picklist → Fields | 5 | Authority basis, provider selection |
| Cross-Step | 1 | Representative office acknowledgments |
| Mutually Exclusive | 4 | DIFC experience, similar role, signatures |

---

## Related Entities (Subgrids)

| Entity Logical Name | Display Name | Used In Step |
|---------------------|--------------|--------------|
| `dfsa_roaf_authorised_individual_chccq30` | Career History Records | 2.1 |
| `dfsa_authorised_individual_aiciq` | Higher Education Records | 2.2 |
| `dfsa_authorised_individual_aiciq96` | Professional Qualification Records | 2.2 |
| `dfsa_authorised_individual_aiciq99` | Other Qualification Records | 2.2 |
| `dfsa_authorised_individual_aiciq102` | Professional Membership Records | 2.2 |
| `dfsa_roaf_authorised_individual_opohq117` | Other Holdings Matrix | 2.3 |
| `dfsa_ai_outsourcing_q114` | Outsourced Positions | 2.4 |
| `dfsa_roaf_authorised_individual_aiciq12` | Passport/Identity Records | 1.1 |
| `dfsa_roaf_authorised_individual_aiciq13` | Citizenship Records | 1.1 |
| `dfsa_roaf_authorised_individual_aiciq28` | Licence/Registration Records | 1.1 |

---

## CRM Web Resource Files

| File Name | Step(s) | Purpose |
|-----------|---------|---------|
| `AuthorisedIndividualCareerHistoryLogic.js` | 2.1 | Career history subgrid entity form logic |
| `AuthorisedIndividualStep21Logic.js` | 2.1 | Main form career history section logic |
| `AuthorisedIndividualStep23OtherHoldingsLogic.js` | 2.3 | Other holdings visibility logic |
| `AuthorisedIndividualStep24OutsourcingLogic.js` | 2.4 | Outsourcing visibility logic |
| `AuthorisedIndividualStep31FitAndProperLogic.js` | 3.1 | Fit and proper disclosure logic |
| `AuthorisedIndividualStep32DeclarationLogic.js` | 3.2 | Declaration and signature logic |
| `AuthorisedIndividualStep33FeesLogic.js` | 3.3 | Fees step (minimal logic) |

---

## Key Field Patterns

### Two Options (Yes/No) Fields
- Default to "No" (value = 0)
- "Yes" (value = 1) typically triggers showing conditional fields
- Used extensively in Fit and Proper section

### Signature Fields
- Use `MscrmControls.Signature.SignatureControl` custom control
- Mutually exclusive with file upload option
- Required when corresponding upload preference is "No"

### File Upload Fields
- Multiple across form for supporting documents
- Conditionally visible based on related questions
- Used for certificates, CVs, job descriptions, signatures

---

## Notes

1. **Step Numbering**: Steps use hierarchical numbering (0.x, 1.x, 2.x, 3.x) representing phases of the application process.

2. **Cross-Step References**: Some visibility logic (e.g., representative office acknowledgments) depends on values from earlier steps.

3. **Field Prefixes**: Fields use different prefixes:
   - `dfsa_` - Standard DFSA solution prefix
   - `cr5f7_` - Custom solution prefix (used in some newer fields)

4. **Portal vs CRM**: Portal JavaScript includes UI-specific features (progress indicators, PDF generation) not applicable to CRM model-driven forms.

5. **Validation**: Many conditional fields become required when their trigger condition is met.

