/**
 * AIPRF Career History Subgrid Form Handler
 * Form: Authorised Individual Principal Rep - Career History Subgrid
 * Entity: dfsa_ch_careerhistory (or similar)
 * 
 * Show/Hide Logic:
 * 1. When dfsa_activity = "Other" (356960008) → show dfsa_pleaseexplainactivity
 * 2. When dfsa_activity = "Self Employed" (356960001) → show employer detail fields
 * 3. When dfsa_reasonforleaving = "Other" (356960004) → show dfsa_pleaseexplainreasonforleaving
 * 4. When dfsa_iswasnameofestablishmentregulated = "Yes" (1) → show dfsa_pleaseselect
 * 5. When dfsa_pleaseselect = "Other" (356960087) → show dfsa_pleaseprovidedetailsoftheregulator
 * 
 * Deployment:
 * 1. Upload as Web Resource (JavaScript)
 * 2. Add to Quick Create Form and Main Form for the Career History entity
 * 3. Configure onLoad event: AIPRFCareerHistoryFormHandler.onLoad
 * 4. Configure onChange events for trigger fields
 */

var AIPRFCareerHistoryFormHandler = (function () {
    "use strict";

    // ============================================
    // CONSTANTS
    // ============================================
    var FIELDS = {
        // Trigger fields
        ACTIVITY: "dfsa_activity",
        REASON_FOR_LEAVING: "dfsa_reasonforleaving",
        IS_REGULATED: "dfsa_iswasnameofestablishmentregulated",
        PLEASE_SELECT: "dfsa_pleaseselect",
        
        // Conditional fields - Activity
        EXPLAIN_ACTIVITY: "dfsa_pleaseexplainactivity",
        
        // Conditional fields - Self Employed (employer details)
        ACTIVITIES_BY_EMPLOYER: "dfsa_activitiesundertakenbyemployer",
        BUILDING_NAME_NUMBER: "dfsa_buildingnamenumber",
        STREET_NAME: "dfsa_streetname",
        DISTRICT: "dfsa_district",
        CITY: "dfsa_city",
        POSTCODE: "dfsa_postcodepobox",
        TELEPHONE: "dfsa_telephonenumber",
        CONTACT_PERSON: "dfsa_contactpersonwithinemployer",
        POSITION_TITLE: "dfsa_positiontitleofcontactperson",
        CONTACT_TELEPHONE: "dfsa_contacttelephonenumber",
        CONTACT_EMAIL: "dfsa_contactemailaddress",
        ACTIVITIES_DETAILS: "dfsa_pleaseprovidedetailsofyouractivitieswithn",
        
        // Conditional fields - Reason for Leaving
        EXPLAIN_REASON: "dfsa_pleaseexplainreasonforleaving",
        
        // Conditional fields - Regulator
        REGULATOR_DETAILS: "dfsa_pleaseprovidedetailsoftheregulator"
    };

    // Option set values
    var ACTIVITY_OPTIONS = {
        OTHER: 356960008,
        SELF_EMPLOYED: 356960001
    };

    var REASON_OPTIONS = {
        OTHER: 356960004
    };

    var REGULATED_OPTIONS = {
        YES: 1
    };

    var PLEASE_SELECT_OPTIONS = {
        OTHER: 356960087
    };

    // Employer detail fields (shown when Self Employed is selected)
    var EMPLOYER_DETAIL_FIELDS = [
        FIELDS.ACTIVITIES_BY_EMPLOYER,
        FIELDS.BUILDING_NAME_NUMBER,
        FIELDS.STREET_NAME,
        FIELDS.DISTRICT,
        FIELDS.CITY,
        FIELDS.POSTCODE,
        FIELDS.TELEPHONE,
        FIELDS.CONTACT_PERSON,
        FIELDS.POSITION_TITLE,
        FIELDS.CONTACT_TELEPHONE,
        FIELDS.CONTACT_EMAIL,
        FIELDS.IS_REGULATED,
        FIELDS.ACTIVITIES_DETAILS
    ];

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    function log(message, data) {
        if (typeof console !== "undefined" && console.log) {
            if (data !== undefined) {
                console.log("[AIPRFCareerHistoryFormHandler] " + message, data);
            } else {
                console.log("[AIPRFCareerHistoryFormHandler] " + message);
            }
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        return null;
    }

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            var controls = attribute.controls;
            if (controls) {
                controls.forEach(function (control) {
                    control.setVisible(isVisible);
                });
            }
        }
        log("Set visibility for " + fieldName + ": " + isVisible);
    }

    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            if (isRequired) {
                attribute.setRequiredLevel("required");
            } else {
                attribute.setRequiredLevel("none");
            }
        }
    }

    function setMultipleFieldsVisible(formContext, fieldNames, isVisible) {
        fieldNames.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
    }

    // ============================================
    // VISIBILITY HANDLERS
    // ============================================

    function handleActivityChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateActivityVisibility(formContext);
    }

    function handleReasonForLeavingChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateReasonVisibility(formContext);
    }

    function handleRegulatedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatedVisibility(formContext);
    }

    function handlePleaseSelectChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluatePleaseSelectVisibility(formContext);
    }

    function evaluateActivityVisibility(formContext) {
        var activityValue = getFieldValue(formContext, FIELDS.ACTIVITY);
        
        log("Activity value:", activityValue);
        
        // Hide all activity-dependent fields first
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, false);
        setFieldRequired(formContext, FIELDS.EXPLAIN_ACTIVITY, false);
        setMultipleFieldsVisible(formContext, EMPLOYER_DETAIL_FIELDS, false);
        
        if (activityValue == ACTIVITY_OPTIONS.OTHER) {
            // Show explanation field for "Other"
            log("Activity = Other - showing explanation field");
            setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, true);
            setFieldRequired(formContext, FIELDS.EXPLAIN_ACTIVITY, true);
        } else if (activityValue == ACTIVITY_OPTIONS.SELF_EMPLOYED) {
            // Show employer detail fields for "Self Employed"
            log("Activity = Self Employed - showing employer detail fields");
            setMultipleFieldsVisible(formContext, EMPLOYER_DETAIL_FIELDS, true);
            
            // Re-evaluate regulated visibility since those fields are now shown
            evaluateRegulatedVisibility(formContext);
        } else {
            log("Activity = other selection - hiding conditional fields");
        }
    }

    function evaluateReasonVisibility(formContext) {
        var reasonValue = getFieldValue(formContext, FIELDS.REASON_FOR_LEAVING);
        
        log("Reason for leaving value:", reasonValue);
        
        var isOther = (reasonValue == REASON_OPTIONS.OTHER);
        
        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, isOther);
        setFieldRequired(formContext, FIELDS.EXPLAIN_REASON, isOther);
        
        if (isOther) {
            log("Reason = Other - showing explanation field");
        } else {
            log("Reason != Other - hiding explanation field");
        }
    }

    function evaluateRegulatedVisibility(formContext) {
        var regulatedValue = getFieldValue(formContext, FIELDS.IS_REGULATED);
        
        log("Is Regulated value:", regulatedValue);
        
        var isYes = (regulatedValue == REGULATED_OPTIONS.YES || regulatedValue === true);
        
        setFieldVisible(formContext, FIELDS.PLEASE_SELECT, isYes);
        setFieldRequired(formContext, FIELDS.PLEASE_SELECT, isYes);
        
        if (!isYes) {
            // Also hide the regulator details if not regulated
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
            setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, false);
        } else {
            log("Is Regulated = Yes - showing Please Select dropdown");
            // Re-evaluate please select visibility
            evaluatePleaseSelectVisibility(formContext);
        }
    }

    function evaluatePleaseSelectVisibility(formContext) {
        var pleaseSelectValue = getFieldValue(formContext, FIELDS.PLEASE_SELECT);
        
        log("Please Select value:", pleaseSelectValue);
        
        var isOther = (pleaseSelectValue == PLEASE_SELECT_OPTIONS.OTHER);
        
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, isOther);
        setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, isOther);
        
        if (isOther) {
            log("Please Select = Other - showing regulator details field");
        } else {
            log("Please Select != Other - hiding regulator details field");
        }
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields on load...");
        
        // Activity-dependent fields
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, false);
        setFieldRequired(formContext, FIELDS.EXPLAIN_ACTIVITY, false);
        setMultipleFieldsVisible(formContext, EMPLOYER_DETAIL_FIELDS, false);
        
        // Reason for leaving
        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, false);
        setFieldRequired(formContext, FIELDS.EXPLAIN_REASON, false);
        
        // Regulated-dependent fields
        setFieldVisible(formContext, FIELDS.PLEASE_SELECT, false);
        setFieldRequired(formContext, FIELDS.PLEASE_SELECT, false);
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering event handlers...");
        
        var activityAttr = formContext.getAttribute(FIELDS.ACTIVITY);
        if (activityAttr) {
            activityAttr.addOnChange(handleActivityChange);
            log("Registered onChange for: " + FIELDS.ACTIVITY);
        }
        
        var reasonAttr = formContext.getAttribute(FIELDS.REASON_FOR_LEAVING);
        if (reasonAttr) {
            reasonAttr.addOnChange(handleReasonForLeavingChange);
            log("Registered onChange for: " + FIELDS.REASON_FOR_LEAVING);
        }
        
        var regulatedAttr = formContext.getAttribute(FIELDS.IS_REGULATED);
        if (regulatedAttr) {
            regulatedAttr.addOnChange(handleRegulatedChange);
            log("Registered onChange for: " + FIELDS.IS_REGULATED);
        }
        
        var pleaseSelectAttr = formContext.getAttribute(FIELDS.PLEASE_SELECT);
        if (pleaseSelectAttr) {
            pleaseSelectAttr.addOnChange(handlePleaseSelectChange);
            log("Registered onChange for: " + FIELDS.PLEASE_SELECT);
        }
    }

    function evaluateAllVisibility(formContext) {
        log("Evaluating all visibility rules...");
        evaluateActivityVisibility(formContext);
        evaluateReasonVisibility(formContext);
        // Regulated and PleaseSelect are evaluated within Activity if needed
    }

    function onLoad(executionContext) {
        log("========================================");
        log("AIPRF Career History Form Handler - onLoad");
        log("========================================");
        
        var formContext = executionContext.getFormContext();
        
        // Hide all conditional fields first
        hideAllConditionalFields(formContext);
        
        // Register event handlers
        registerEventHandlers(formContext);
        
        // Evaluate initial visibility
        evaluateAllVisibility(formContext);
        
        log("Form initialization complete");
    }

    // ============================================
    // PUBLIC API
    // ============================================
    return {
        onLoad: onLoad,
        onActivityChange: handleActivityChange,
        onReasonForLeavingChange: handleReasonForLeavingChange,
        onRegulatedChange: handleRegulatedChange,
        onPleaseSelectChange: handlePleaseSelectChange
    };
})();

