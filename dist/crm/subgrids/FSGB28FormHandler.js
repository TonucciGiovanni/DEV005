/**
 * FS G GB2-8 Subgrid Form Handler (Step 3.5 Governance)
 * CRM Web Resource for FS_G_GB2-8 subgrid
 * 
 * This script handles show/hide logic for "Other" committees details field.
 */

var FSGB28FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        APPLICANT_FIRM_COMMITTEES: "dfsa_applicantfirmcommittees",
        
        // Conditional field
        PLEASE_DETAIL_OTHER: "dfsa_pleasedetailanyothercommitteestheirfrequen"
    };

    // Option Set Values
    var COMMITTEE_VALUES = {
        // Other option
        OTHER: 356960006
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[FSGB28FormHandler] " + message);
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        return attr ? attr.getValue() : null;
    }

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.controls.forEach(function(control) {
                control.setVisible(isVisible);
            });
            log("Set " + fieldName + " visible: " + isVisible);
        } else {
            log("WARNING: Field not found: " + fieldName);
        }
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Committees → Show/Hide "Please detail other" field
     * When Committees = Other (356960006) → Show details field
     */
    function handleCommittees(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.APPLICANT_FIRM_COMMITTEES);
        
        log("Applicant Firm Committees changed: " + value);
        
        var isOther = (value === COMMITTEE_VALUES.OTHER);
        
        setFieldVisible(formContext, FIELDS.PLEASE_DETAIL_OTHER, isOther);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.PLEASE_DETAIL_OTHER, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.APPLICANT_FIRM_COMMITTEES);
        if (attr) {
            attr.addOnChange(handleCommittees);
            log("Registered handler for: " + FIELDS.APPLICANT_FIRM_COMMITTEES);
        } else {
            log("WARNING: Field not found: " + FIELDS.APPLICANT_FIRM_COMMITTEES);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleCommittees(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - FS G GB2-8 (3.5)");

        var formContext = executionContext.getFormContext();

        hideAllConditionalFields(formContext);
        registerEventHandlers(formContext);
        evaluateVisibility(executionContext);

        log("Form OnLoad completed.");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        onLoad: onLoad,
        handleCommittees: handleCommittees
    };

})();

