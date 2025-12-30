/**
 * AI License Details Subgrid Form Handler
 * Entity: dfsa_roaf_authorised_individual_aiciq28
 * Used in: Step 1.1 Application Information
 * 
 * This script handles show/hide logic for the License/Registration Details
 * subgrid entity form (Q28).
 * 
 * Show/Hide Rules:
 * - When dfsa_regulator = "Other" (356960087) → show dfsa_regulatorrownumberinq28pleaseprovidedet
 * - Otherwise → hide the field
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/AILicenseDetailsFormHandler.js
 * 2. Add to the entity quick create form and/or main form
 * 3. Register onLoad: AILicenseDetailsFormHandler.onLoad
 */

var AILicenseDetailsFormHandler = window.AILicenseDetailsFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Field Logical Names
    var FIELDS = {
        REGULATOR: "dfsa_regulator",                                    // Dropdown - Regulator selection
        REGULATOR_DETAILS: "dfsa_regulatorrownumberinq28pleaseprovidedet"  // Text - Details when "Other" selected
    };

    // Option Set Values
    var OPTIONS = {
        REGULATOR_OTHER: 356960087  // "Other" option value
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (DEBUG && console && console.log) {
            console.log("[AILicenseDetailsFormHandler] " + message);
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
     * Handles the regulator dropdown change
     * Rule: When "Other" is selected, show the details field
     */
    function handleRegulatorChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatorVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on regulator selection
     */
    function evaluateRegulatorVisibility(formContext) {
        var regulatorValue = getOptionSetValue(formContext, FIELDS.REGULATOR);
        var isOther = (regulatorValue === OPTIONS.REGULATOR_OTHER);

        log("Regulator value: " + regulatorValue + ", isOther: " + isOther);

        // Show/hide the details field
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, isOther);

        // Make required when visible
        setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, isOther);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Sets initial visibility state for all conditional fields
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility...");

        // Hide conditional fields first
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);

        // Then evaluate current values
        evaluateRegulatorVisibility(formContext);

        log("Initial visibility set.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var regulatorAttr = formContext.getAttribute(FIELDS.REGULATOR);
        if (regulatorAttr) {
            regulatorAttr.addOnChange(handleRegulatorChange);
            log("Registered onChange for: " + FIELDS.REGULATOR);
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== AILicenseDetailsFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Set initial visibility based on current values
        setInitialVisibility(formContext);

        log("=== AILicenseDetailsFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    AILicenseDetailsFormHandler.onLoad = onLoad;
    AILicenseDetailsFormHandler.handleRegulatorChange = handleRegulatorChange;

})();

