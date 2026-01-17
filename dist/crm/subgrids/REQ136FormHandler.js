/**
 * RE Q136 Subgrid Form Handler (Step 2.10 Retail Endorsement)
 * CRM Web Resource for 2.13 RE_Q136 subgrid
 * 
 * This script handles show/hide logic for product provider explanation field.
 */

var REQ136FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        NO_PROVIDERS: "dfsa_noproviders",
        
        // Conditional field
        EXPLANATION: "dfsa_re_q136_asmorethanasingleproductproviderhas"
    };

    // Option Set Values
    var PROVIDER_VALUES = {
        // Hide explanation when this value (single provider) is selected
        SINGLE_PROVIDER: 356960000
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[REQ136FormHandler] " + message);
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
     * Number of Providers → Show/Hide Explanation
     * When value is NOT empty AND NOT single provider (356960000) → Show Explanation
     * Otherwise → Hide Explanation
     */
    function handleNoProviders(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.NO_PROVIDERS);
        
        log("No. of Providers changed: " + value);
        
        // Show explanation when:
        // - value is not null/empty AND
        // - value is NOT the single provider option (356960000)
        var showExplanation = (value !== null && value !== PROVIDER_VALUES.SINGLE_PROVIDER);
        
        setFieldVisible(formContext, FIELDS.EXPLANATION, showExplanation);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.EXPLANATION, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.NO_PROVIDERS);
        if (attr) {
            attr.addOnChange(handleNoProviders);
            log("Registered handler for: " + FIELDS.NO_PROVIDERS);
        } else {
            log("WARNING: Field not found: " + FIELDS.NO_PROVIDERS);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleNoProviders(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - RE Q136 (2.10)");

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
        handleNoProviders: handleNoProviders
    };

})();

