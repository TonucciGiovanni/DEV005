/**
 * OPR In Principal Conditions Subgrid Form Handler
 * Entity: dfsa_inprincipalconditions
 * Used in: OPR Form - Step 1.1 Conditions
 * 
 * This script handles show/hide logic for the In Principal Conditions
 * subgrid entity form.
 * 
 * Show/Hide Rules:
 * - When dfsa_ipc_inprincipalconditionsmatrix = specific option (612320011) → show dfsa_ipc_pleasestatetheinprincipalcondition
 * - Otherwise → hide the field
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/OPRInPrincipalConditionsFormHandler.js
 * 2. Add to the entity Quick Create form AND Main form
 * 3. Register onLoad: OPRInPrincipalConditionsFormHandler.onLoad
 */

var OPRInPrincipalConditionsFormHandler = window.OPRInPrincipalConditionsFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Field Logical Names
    var FIELDS = {
        CONDITIONS_MATRIX: "dfsa_ipc_inprincipalconditionsmatrix",        // Dropdown - Conditions Matrix selection
        STATE_CONDITION: "dfsa_ipc_pleasestatetheinprincipalcondition"    // Text - State the condition (conditional)
    };

    // Option Set Values
    var OPTIONS = {
        SHOW_CONDITION_FIELD: 612320011  // Option value that triggers showing the state condition field
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (DEBUG && console && console.log) {
            console.log("[OPRInPrincipalConditionsFormHandler] " + message);
        }
    }

    /**
     * Gets the value of an option set field
     */
    function getOptionSetValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        return null;
    }

    /**
     * Sets visibility of a field (all controls)
     */
    function setFieldVisible(formContext, fieldName, isVisible) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.controls.forEach(function (control) {
                control.setVisible(isVisible);
                log("Set '" + control.getName() + "' visible: " + isVisible);
            });
        } else {
            log("Warning: Field '" + fieldName + "' not found on form");
        }
    }

    /**
     * Sets required level of a field
     */
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
            log("Set '" + fieldName + "' required: " + isRequired);
        }
    }

    // ============================================
    // SHOW/HIDE LOGIC
    // ============================================

    /**
     * Handles the conditions matrix dropdown change
     * Rule: When specific option is selected, show the state condition field
     */
    function handleConditionsMatrixChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateConditionsMatrixVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on conditions matrix selection
     */
    function evaluateConditionsMatrixVisibility(formContext) {
        var matrixValue = getOptionSetValue(formContext, FIELDS.CONDITIONS_MATRIX);
        var shouldShow = (matrixValue === OPTIONS.SHOW_CONDITION_FIELD);

        log("Conditions Matrix value: " + matrixValue + ", shouldShow: " + shouldShow);

        // Show/hide the state condition field
        setFieldVisible(formContext, FIELDS.STATE_CONDITION, shouldShow);

        // Make required when visible
        setFieldRequired(formContext, FIELDS.STATE_CONDITION, shouldShow);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        setFieldVisible(formContext, FIELDS.STATE_CONDITION, false);
        log("All conditional fields hidden.");
    }

    /**
     * Sets initial visibility state for all conditional fields
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility...");

        // Hide conditional fields first
        hideAllConditionalFields(formContext);

        // Then evaluate current values
        evaluateConditionsMatrixVisibility(formContext);

        log("Initial visibility set.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var matrixAttr = formContext.getAttribute(FIELDS.CONDITIONS_MATRIX);
        if (matrixAttr) {
            matrixAttr.addOnChange(handleConditionsMatrixChange);
            log("Registered onChange for: " + FIELDS.CONDITIONS_MATRIX);
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== OPRInPrincipalConditionsFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Set initial visibility based on current values
        setInitialVisibility(formContext);

        log("=== OPRInPrincipalConditionsFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    OPRInPrincipalConditionsFormHandler.onLoad = onLoad;
    OPRInPrincipalConditionsFormHandler.handleConditionsMatrixChange = handleConditionsMatrixChange;

})();

