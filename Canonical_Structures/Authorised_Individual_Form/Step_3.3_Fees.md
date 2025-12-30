# Step 3.3: Fees - Canonical Structure

## Form Overview
- **Form Step**: 3.3 Fees
- **Entity**: `dfsa_authorised_individual`
- **Purpose**: Display fee information and confirm understanding of payment process.

---

## Sections

### Section 1: Title General Information
- **Section Name**: `title_general_information`
- **Visible**: `false`
- **Purpose**: Contains hidden system fields (Name, Owner)

### Section 2: Fees (Application Fee Information and Payment Process)
- **Section Name**: `Fees`
- **Section ID**: `{1dc60314-c133-4180-989e-7097e3982499}`
- **Label**: `Application Fee Information and Payment Process`
- **Visible**: `true`

#### Fields:

| Field Logical Name | Display Name | Type | Required |
|---|---|---|---|
| `dfsa_iconfirmthatihavereadandunderstoodtheabov` | I have read and understood the instructions provided | Choice | Yes |

---

## Show/Hide Logic Rules

**No show/hide rules for this step.**

This step displays static fee information and a confirmation checkbox. The fee amount ($500 for Authorised Individual applications) is displayed as instructional text on the form.

---

## Portal JavaScript Reference

The portal JavaScript for this step primarily handles:
1. Stage progress indicator display
2. Next button visibility based on user type
3. PDF generation and email functionality (Plan A integration)

```javascript
// Stage Progress Indicator
$(document).ready(function() {
    $("table[data-name='title_general_information']").before(
        "<div id='pathStep'><ol start='0' class='stages'>" +
        "<li class='stage'><span>Introduction</span><br></li>" +
        "<li class='stage'><span>General Information</span><br></li>" +
        "<li class='stage'><span>Specific Information</span><br></li>" +
        "<li class='stage active'><span>Common Information</span></li>" +
        "</ol></div>"
    );
});

// Next Button Visibility Control (based on user type)
$(document).ready(function () {
    var button = $('#NextButton');
    var baseUrl = window.location.origin + '/_api/contacts({{user.id}})';
    
    button.hide();
    
    $.getJSON(baseUrl)
        .done(function (response) {
            if (response.dfsa_usertype && response.dfsa_usertype === 356960000) {
                return; // Keep button hidden for certain user types
            }
            button.show();
        })
        .fail(function (error) {
            console.error('Error fetching user type:', error);
        });
});
```

---

## Fee Information (Display Text)

The form displays the following fee information:

> Once the DFSA has received a completed application for an Authorised Individual of an Authorised Form, an invoice for the required fees ($500) will be sent to the individual main contact. Please see the Fee module for further information and those whom the DFSA can accept payments from. Applications will not be processed until the relevant fee is paid in full. Please do not make any payments to the DFSA prior to receiving an invoice. Please click the 'Next' button below to continue.

**Note**: Alternative text may be displayed for applications with no fees:
> No fees are associated with this application. Please click the 'Next' button below to continue.

---

## Summary

### Show/Hide Rules Count: 0

### Subgrids Count: 0

### File Upload Fields: 0

### Key Characteristics:
- **Informational step**: Primarily displays fee information
- **Single confirmation field**: Checkbox to confirm understanding
- **No conditional logic**: All fields always visible
- **Portal-specific features**: PDF email integration (not applicable to CRM)
- Part of "Common Information" phase (Step 3)

---

## Notes

1. **No CRM Show/Hide Logic Required**: This step has no conditional visibility rules. All content is always displayed.

2. **Portal-Specific Features**: The portal JavaScript includes:
   - "Email PDF" button with custom styling
   - PDF generation and email functionality via external API
   - Success/error message handling
   
   These features are specific to the Power Pages portal and do not apply to the CRM model-driven form.

3. **User Type Check**: The portal hides the Next button for certain user types (value `356960000`). This is portal-specific behavior.

4. **Fee Amount**: The standard fee for Authorised Individual applications is $500.

5. **Form Completion**: This is typically the final step before submission, confirming the applicant understands the fee requirements.

