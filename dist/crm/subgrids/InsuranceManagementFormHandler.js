/**
 * Insurance Management Subgrid Form Handler (Step 2.5)
 * CRM Web Resource for 2.5 II_InsuranceManagement
 * Entity: dfsa_ii_insuarancemanagement
 * 
 * This script handles show/hide logic for formally approved fields.
 * NOTE: Uses dfsa_ticktoconfirmtheyareformallyapproved1 (with "1" suffix)
 */

var InsuranceManagementFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field (NOTE: has "1" suffix - different from other subgrids)
        FORMALLY_APPROVED: "dfsa_ticktoconfirmtheyareformallyapproved1",
        
        // Conditional fields
        APPROVED_BY_NAMES: "dfsa_approvedbynamesandtitles",
        DATE_APPROVED: "dfsa_dateapproved"
    };

    // Option Set Values
    var APPROVAL_VALUES = {
        YES: 356960000
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[InsuranceManagementFormHandler] " + message);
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
     * Formally Approved → Show/Hide approval details
     * When Yes (356960000) → Show approved by names and date approved
     */
    function handleFormallyApproved(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FORMALLY_APPROVED);
        
        log("Formally Approved changed: " + value);
        
        var isApproved = (value === APPROVAL_VALUES.YES);
        
        setFieldVisible(formContext, FIELDS.APPROVED_BY_NAMES, isApproved);
        setFieldVisible(formContext, FIELDS.DATE_APPROVED, isApproved);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.APPROVED_BY_NAMES, false);
        setFieldVisible(formContext, FIELDS.DATE_APPROVED, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.FORMALLY_APPROVED);
        if (attr) {
            attr.addOnChange(handleFormallyApproved);
            log("Registered handler for: " + FIELDS.FORMALLY_APPROVED);
        } else {
            log("WARNING: Field not found: " + FIELDS.FORMALLY_APPROVED);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleFormallyApproved(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - Insurance Management (2.5)");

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
        handleFormallyApproved: handleFormallyApproved
    };

})();

