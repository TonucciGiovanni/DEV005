/**
 * AI Other Holdings Subgrid Form Handler
 * Entity: dfsa_roaf_authorised_individual_opohq117
 * Used in: Step 2.3 Other Holdings
 * 
 * This script handles show/hide logic for the Other Holdings Matrix
 * subgrid entity form (Q117).
 * 
 * Show/Hide Rules:
 * 1. dfsa_regulated = "Yes" (true) → show dfsa_regulator dropdown
 * 2. dfsa_anypotentialconflictofinterest = "Yes" (true) → show dfsa_potentialconflictclarification field
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/AIOtherHoldingsFormHandler.js
 * 2. Add to the entity quick create form and/or main form
 * 3. Register onLoad: AIOtherHoldingsFormHandler.onLoad
 */

var AIOtherHoldingsFormHandler = window.AIOtherHoldingsFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Field Logical Names
    var FIELDS = {
        // Trigger Fields
        IS_REGULATED: "dfsa_regulated",                                 // Two Options - Is Regulated
        HAS_CONFLICT: "dfsa_anypotentialconflictofinterest",           // Two Options - Any potential conflict

        // Conditional Fields
        REGULATOR: "dfsa_regulator",                                    // Dropdown - Regulator (shown when regulated = Yes)
        CONFLICT_CLARIFICATION: "dfsa_potentialconflictclarification"   // Text - Conflict clarification
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (DEBUG && console && console.log) {
            console.log("[AIOtherHoldingsFormHandler] " + message);
        }
    }

    /**
     * Gets the value of a boolean (two options) field
     */
    function getBooleanValue(formContext, fieldName) {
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
            });
            log("Set '" + fieldName + "' visible: " + isVisible);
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
        }
    }

    // ============================================
    // SHOW/HIDE LOGIC - REGULATED
    // ============================================

    /**
     * Handles the regulated field change
     */
    function handleRegulatedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatedVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on regulated status
     */
    function evaluateRegulatedVisibility(formContext) {
        var isRegulated = getBooleanValue(formContext, FIELDS.IS_REGULATED);

        log("Is Regulated value: " + isRegulated);

        // Show regulator dropdown when Yes is selected
        setFieldVisible(formContext, FIELDS.REGULATOR, isRegulated === true);
        setFieldRequired(formContext, FIELDS.REGULATOR, isRegulated === true);
    }

    // ============================================
    // SHOW/HIDE LOGIC - CONFLICT OF INTEREST
    // ============================================

    /**
     * Handles the conflict of interest field change
     */
    function handleConflictChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateConflictVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on conflict of interest status
     */
    function evaluateConflictVisibility(formContext) {
        var hasConflict = getBooleanValue(formContext, FIELDS.HAS_CONFLICT);

        log("Has Conflict value: " + hasConflict);

        // Show conflict clarification field when Yes is selected
        setFieldVisible(formContext, FIELDS.CONFLICT_CLARIFICATION, hasConflict === true);
        setFieldRequired(formContext, FIELDS.CONFLICT_CLARIFICATION, hasConflict === true);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        setFieldVisible(formContext, FIELDS.REGULATOR, false);
        setFieldVisible(formContext, FIELDS.CONFLICT_CLARIFICATION, false);

        log("All conditional fields hidden.");
    }

    /**
     * Sets initial visibility state for all conditional fields
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility...");

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Then evaluate current values
        evaluateRegulatedVisibility(formContext);
        evaluateConflictVisibility(formContext);

        log("Initial visibility set.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        // Is Regulated change
        var regulatedAttr = formContext.getAttribute(FIELDS.IS_REGULATED);
        if (regulatedAttr) {
            regulatedAttr.addOnChange(handleRegulatedChange);
            log("Registered onChange for: " + FIELDS.IS_REGULATED);
        }

        // Has Conflict change
        var conflictAttr = formContext.getAttribute(FIELDS.HAS_CONFLICT);
        if (conflictAttr) {
            conflictAttr.addOnChange(handleConflictChange);
            log("Registered onChange for: " + FIELDS.HAS_CONFLICT);
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== AIOtherHoldingsFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Set initial visibility based on current values
        setInitialVisibility(formContext);

        log("=== AIOtherHoldingsFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    AIOtherHoldingsFormHandler.onLoad = onLoad;
    AIOtherHoldingsFormHandler.handleRegulatedChange = handleRegulatedChange;
    AIOtherHoldingsFormHandler.handleConflictChange = handleConflictChange;

})();

