/**
 * FS G SM 3 Subgrid Form Handler (Step 3.5 Governance)
 * CRM Web Resource for FS_G_SM_3 subgrid
 * 
 * This script handles show/hide logic for Senior Management fields.
 */

var FSGSM3FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        DOES_AI_HOLD: "dfsa_doestheproposedauthorisedindividualholdorh",
        PROPOSED_LICENSED_FUNCTION: "dfsa_proposedlicensedfunctionaselectionmustbema",
        
        // Conditional fields (Rule 1)
        TBD_TEST: "dfsa_tbd_test",
        PROPOSED_AI_NAME: "dfsa_proposedauthorisedindividualsname",
        
        // Conditional fields (Rule 2)
        MANDATORY_FUNCTIONS_1: "dfsa_proposedmandatorylicensedfunctions1select",
        MANDATORY_FUNCTIONS_12: "dfsa_proposedmandatorylicensedfunctions12"
    };

    // Option Set Values
    var VALUES = {
        // Licensed Function value that hides mandatory functions
        HIDE_MANDATORY: 4
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[FSGSM3FormHandler] " + message);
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

    function isYes(value) {
        return value === true || value === 1 || value === "1";
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Rule 1: Does AI Hold → Toggle TBD Test vs Proposed AI Name
     * If Yes → Show TBD Test, Hide Proposed AI Name
     * If No → Show Proposed AI Name, Hide TBD Test
     */
    function handleDoesAIHold(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.DOES_AI_HOLD);
        
        log("Does AI Hold changed: " + value);
        
        if (isYes(value)) {
            setFieldVisible(formContext, FIELDS.TBD_TEST, true);
            setFieldVisible(formContext, FIELDS.PROPOSED_AI_NAME, false);
        } else if (value === false || value === 0 || value === "0") {
            setFieldVisible(formContext, FIELDS.TBD_TEST, false);
            setFieldVisible(formContext, FIELDS.PROPOSED_AI_NAME, true);
        } else {
            // No selection - hide both
            setFieldVisible(formContext, FIELDS.TBD_TEST, false);
            setFieldVisible(formContext, FIELDS.PROPOSED_AI_NAME, false);
        }
    }

    /**
     * Rule 2: Proposed Licensed Function → Toggle Mandatory Functions
     * If = 4 → Hide mandatory function fields
     * Otherwise → Show mandatory function fields
     */
    function handleProposedLicensedFunction(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.PROPOSED_LICENSED_FUNCTION);
        
        log("Proposed Licensed Function changed: " + value);
        
        var hideMandatory = (value === VALUES.HIDE_MANDATORY);
        
        setFieldVisible(formContext, FIELDS.MANDATORY_FUNCTIONS_1, !hideMandatory);
        setFieldVisible(formContext, FIELDS.MANDATORY_FUNCTIONS_12, !hideMandatory);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.TBD_TEST, false);
        setFieldVisible(formContext, FIELDS.PROPOSED_AI_NAME, false);
        // Don't hide mandatory functions by default - they show unless value is 4
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr1 = formContext.getAttribute(FIELDS.DOES_AI_HOLD);
        if (attr1) {
            attr1.addOnChange(handleDoesAIHold);
            log("Registered handler for: " + FIELDS.DOES_AI_HOLD);
        } else {
            log("WARNING: Field not found: " + FIELDS.DOES_AI_HOLD);
        }

        var attr2 = formContext.getAttribute(FIELDS.PROPOSED_LICENSED_FUNCTION);
        if (attr2) {
            attr2.addOnChange(handleProposedLicensedFunction);
            log("Registered handler for: " + FIELDS.PROPOSED_LICENSED_FUNCTION);
        } else {
            log("WARNING: Field not found: " + FIELDS.PROPOSED_LICENSED_FUNCTION);
        }
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleDoesAIHold(executionContext);
        handleProposedLicensedFunction(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - FS G SM 3 (3.5)");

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
        handleDoesAIHold: handleDoesAIHold,
        handleProposedLicensedFunction: handleProposedLicensedFunction
    };

})();

