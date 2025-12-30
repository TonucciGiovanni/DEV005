/**
 * AIPRF Mandatory Licensed Function Subgrid Form Handler
 * Form: Authorised Individual Principal Rep - Mandatory Licensed Function Subgrid
 * Entity: dfsa_mlf_mandatorylicensedfunction
 * 
 * Show/Hide Logic:
 * 1. When dfsa_aiprf_mlf_regulator = "Other" → show dfsa_aiprf_mlf_pleaseprovidedetails
 * 
 * Deployment:
 * 1. Upload as Web Resource (JavaScript)
 * 2. Add to Quick Create Form and Main Form for dfsa_mlf_mandatorylicensedfunction entity
 * 3. Configure onLoad event: AIPRFMandatoryLFFormHandler.onLoad
 * 4. Configure onChange for dfsa_aiprf_mlf_regulator: AIPRFMandatoryLFFormHandler.onRegulatorChange
 */

var AIPRFMandatoryLFFormHandler = (function () {
    "use strict";

    // ============================================
    // CONSTANTS
    // ============================================
    var FIELDS = {
        REGULATOR: "dfsa_aiprf_mlf_regulator",
        PLEASE_PROVIDE_DETAILS: "dfsa_aiprf_mlf_pleaseprovidedetails"
    };

    // Option set value for "Other"
    var REGULATOR_OTHER = 356960087;

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    function log(message, data) {
        if (typeof console !== "undefined" && console.log) {
            if (data !== undefined) {
                console.log("[AIPRFMandatoryLFFormHandler] " + message, data);
            } else {
                console.log("[AIPRFMandatoryLFFormHandler] " + message);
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

    // ============================================
    // VISIBILITY HANDLERS
    // ============================================

    function handleRegulatorChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatorVisibility(formContext);
    }

    function evaluateRegulatorVisibility(formContext) {
        var regulatorValue = getFieldValue(formContext, FIELDS.REGULATOR);
        
        log("Regulator value:", regulatorValue);
        
        // Show "Please provide details" when "Other" is selected
        var isOther = (regulatorValue == REGULATOR_OTHER);
        
        setFieldVisible(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, isOther);
        setFieldRequired(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, isOther);
        
        if (isOther) {
            log("Showing 'Please provide details' field");
        } else {
            log("Hiding 'Please provide details' field");
        }
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields on load...");
        setFieldVisible(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, false);
        setFieldRequired(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering event handlers...");
        
        var regulatorAttr = formContext.getAttribute(FIELDS.REGULATOR);
        if (regulatorAttr) {
            regulatorAttr.addOnChange(handleRegulatorChange);
            log("Registered onChange for: " + FIELDS.REGULATOR);
        }
    }

    function evaluateAllVisibility(formContext) {
        log("Evaluating all visibility rules...");
        evaluateRegulatorVisibility(formContext);
    }

    function onLoad(executionContext) {
        log("========================================");
        log("AIPRF Mandatory Licensed Function Form Handler - onLoad");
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
        onRegulatorChange: handleRegulatorChange
    };
})();
