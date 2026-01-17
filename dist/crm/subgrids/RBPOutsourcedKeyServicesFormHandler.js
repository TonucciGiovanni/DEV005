/**
 * RBP Outsourced Key Services Subgrid Form Handler (Step 3.1)
 * CRM Web Resource for RBP_O_Outsourced_key_services_table subgrid
 * 
 * This script handles show/hide logic for "Other" service details field.
 */

var RBPOutsourcedKeyServicesFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        SERVICE: "dfsa_service",
        
        // Conditional field
        PLEASE_NOTE_BELOW: "dfsa_pleasenotebelow"
    };

    // Option Set Values
    var SERVICE_VALUES = {
        // Other option
        OTHER: 356960004
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[RBPOutsourcedKeyServicesFormHandler] " + message);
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
     * Service → Show/Hide "Please note below" field
     * When Service = Other (356960004) → Show details field
     */
    function handleService(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.SERVICE);
        
        log("Service changed: " + value);
        
        var isOther = (value === SERVICE_VALUES.OTHER);
        
        setFieldVisible(formContext, FIELDS.PLEASE_NOTE_BELOW, isOther);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.PLEASE_NOTE_BELOW, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.SERVICE);
        if (attr) {
            attr.addOnChange(handleService);
            log("Registered handler for: " + FIELDS.SERVICE);
        } else {
            log("WARNING: Field not found: " + FIELDS.SERVICE);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleService(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - RBP Outsourced Key Services (3.1)");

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
        handleService: handleService
    };

})();

