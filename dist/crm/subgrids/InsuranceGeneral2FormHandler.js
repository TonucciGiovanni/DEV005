/**
 * Insurance General2 Subgrid Form Handler (Step 2.9)
 * CRM Web Resource for 2.11 Insurance_General2 subgrid
 * 
 * This script handles show/hide logic for date of appointment field.
 */

var InsuranceGeneral2FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        STATUS: "dfsa_status",
        
        // Conditional field
        DATE_OF_APPOINTMENT: "dfsa_dateofappointment"
    };

    // Option Set Values
    var STATUS_VALUES = {
        // Show date field when this value is selected
        SHOW_DATE: 356960000
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[InsuranceGeneral2FormHandler] " + message);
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
     * Status → Show/Hide Date of Appointment
     * When Status = 356960000 → Show Date of Appointment
     */
    function handleStatus(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.STATUS);
        
        log("Status changed: " + value);
        
        var showDate = (value === STATUS_VALUES.SHOW_DATE);
        
        setFieldVisible(formContext, FIELDS.DATE_OF_APPOINTMENT, showDate);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.DATE_OF_APPOINTMENT, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.STATUS);
        if (attr) {
            attr.addOnChange(handleStatus);
            log("Registered handler for: " + FIELDS.STATUS);
        } else {
            log("WARNING: Field not found: " + FIELDS.STATUS);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleStatus(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - Insurance General2 (2.9)");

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
        handleStatus: handleStatus
    };

})();
