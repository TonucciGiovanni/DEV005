/**
 * AFW Waiver Subgrid Form Handler
 * Entity: (Waiver requirements subgrid entity)
 * Used in: Application for Waiver Form - Step 1.1 Requirement
 * 
 * This script handles show/hide logic for the Waiver requirements
 * subgrid entity form.
 * 
 * Show/Hide Rules:
 * 1. dfsa_requirement (Picklist/Radio):
 *    - OnLoad/Default: Hide all 3 fields (dfsa_rulecomplianceexplanation, dfsa_rulemodificationdraft, dfsa_rulemodificationcomplianceexplanation)
 *    - "Waived completely" (0): Show dfsa_rulecomplianceexplanation only
 *    - "Modified" (1): Show dfsa_rulemodificationdraft AND dfsa_rulemodificationcomplianceexplanation
 * 
 * 2. dfsa_precedentrelief (Boolean/Radio):
 *    - Yes (true): Show dfsa_waivermodificationprecedentdetails
 *    - No (false): Hide dfsa_waivermodificationprecedentdetails
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/AFWWaiverSubgridFormHandler.js
 * 2. Add to the entity Quick Create form AND Main form
 * 3. Register onLoad: AFWWaiverSubgridFormHandler.onLoad
 */

var AFWWaiverSubgridFormHandler = window.AFWWaiverSubgridFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Field Logical Names
    var FIELDS = {
        // Trigger Fields
        REQUIREMENT: "dfsa_requirement",                                    // Picklist - Requirement type
        PRECEDENT_RELIEF: "dfsa_precedentrelief",                          // Boolean - Precedent relief

        // Conditional Fields - Requirement
        RULE_COMPLIANCE_EXPLANATION: "dfsa_rulecomplianceexplanation",     // Text - Shown only for "Waived completely"
        RULE_MODIFICATION_DRAFT: "dfsa_rulemodificationdraft",             // Text - Shown only for "Modified"
        RULE_MODIFICATION_COMPLIANCE: "dfsa_rulemodificationcomplianceexplanation", // Text - Shown only for "Modified"

        // Conditional Fields - Precedent Relief
        PRECEDENT_DETAILS: "dfsa_waivermodificationprecedentdetails"       // Text - Precedent details
    };

    // Option Set Values for Requirement
    // NOTE: These values need to match the actual CRM option set values
    // Run this in browser console to find actual values:
    // Xrm.Page.getAttribute("dfsa_requirement").getOptions().forEach(function(opt) { console.log(opt.text + " = " + opt.value); });
    var REQUIREMENT_OPTIONS = {
        WAIVED_COMPLETELY: 356960000,  // "Waived completely" - UPDATE if different in CRM
        MODIFIED: 356960001            // "Modified" - UPDATE if different in CRM
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (DEBUG && console && console.log) {
            console.log("[AFWWaiverSubgridFormHandler] " + message);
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
    // SHOW/HIDE LOGIC - REQUIREMENT
    // ============================================

    /**
     * Handles the requirement option change
     */
    function handleRequirementChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRequirementVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on requirement selection
     */
    function evaluateRequirementVisibility(formContext) {
        var requirementValue = getOptionSetValue(formContext, FIELDS.REQUIREMENT);

        log("Requirement value: " + requirementValue + " (type: " + typeof requirementValue + ")");
        log("WAIVED_COMPLETELY constant: " + REQUIREMENT_OPTIONS.WAIVED_COMPLETELY);
        log("MODIFIED constant: " + REQUIREMENT_OPTIONS.MODIFIED);

        // Hide all conditional fields first
        setFieldVisible(formContext, FIELDS.RULE_COMPLIANCE_EXPLANATION, false);
        setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_DRAFT, false);
        setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_COMPLIANCE, false);

        // Clear required levels
        setFieldRequired(formContext, FIELDS.RULE_COMPLIANCE_EXPLANATION, false);
        setFieldRequired(formContext, FIELDS.RULE_MODIFICATION_DRAFT, false);
        setFieldRequired(formContext, FIELDS.RULE_MODIFICATION_COMPLIANCE, false);

        // Use == for type-coerced comparison (handles string vs number)
        if (requirementValue == REQUIREMENT_OPTIONS.WAIVED_COMPLETELY) {
            // "Waived completely" selected - show only rule compliance explanation
            log("MATCH: Waived completely - showing dfsa_rulecomplianceexplanation");
            setFieldVisible(formContext, FIELDS.RULE_COMPLIANCE_EXPLANATION, true);
            setFieldRequired(formContext, FIELDS.RULE_COMPLIANCE_EXPLANATION, true);
        } else if (requirementValue == REQUIREMENT_OPTIONS.MODIFIED) {
            // "Modified" selected - show modification draft AND modification compliance explanation
            log("MATCH: Modified - showing dfsa_rulemodificationdraft + dfsa_rulemodificationcomplianceexplanation");
            setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_DRAFT, true);
            setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_COMPLIANCE, true);
            setFieldRequired(formContext, FIELDS.RULE_MODIFICATION_COMPLIANCE, true);
        } else {
            log("No requirement selected (value: " + requirementValue + ") - all conditional fields hidden");
        }
    }

    // ============================================
    // SHOW/HIDE LOGIC - PRECEDENT RELIEF
    // ============================================

    /**
     * Handles the precedent relief change
     */
    function handlePrecedentReliefChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluatePrecedentReliefVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on precedent relief selection
     */
    function evaluatePrecedentReliefVisibility(formContext) {
        var precedentReliefValue = getBooleanValue(formContext, FIELDS.PRECEDENT_RELIEF);

        log("Precedent Relief value: " + precedentReliefValue);

        // In Power Pages, #dfsa_precedentrelief_1 is "Yes" (value=1), #dfsa_precedentrelief_0 is "No" (value=0)
        // In CRM Boolean, true = Yes, false = No
        var showPrecedentDetails = (precedentReliefValue === true);

        setFieldVisible(formContext, FIELDS.PRECEDENT_DETAILS, showPrecedentDetails);
        setFieldRequired(formContext, FIELDS.PRECEDENT_DETAILS, showPrecedentDetails);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Requirement conditional fields (all 3 hidden on load)
        setFieldVisible(formContext, FIELDS.RULE_COMPLIANCE_EXPLANATION, false);
        setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_DRAFT, false);
        setFieldVisible(formContext, FIELDS.RULE_MODIFICATION_COMPLIANCE, false);

        // Precedent relief conditional field
        setFieldVisible(formContext, FIELDS.PRECEDENT_DETAILS, false);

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
        evaluateRequirementVisibility(formContext);
        evaluatePrecedentReliefVisibility(formContext);

        log("Initial visibility set.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        // Requirement change
        var requirementAttr = formContext.getAttribute(FIELDS.REQUIREMENT);
        if (requirementAttr) {
            requirementAttr.addOnChange(handleRequirementChange);
            log("Registered onChange for: " + FIELDS.REQUIREMENT);
        }

        // Precedent Relief change
        var precedentAttr = formContext.getAttribute(FIELDS.PRECEDENT_RELIEF);
        if (precedentAttr) {
            precedentAttr.addOnChange(handlePrecedentReliefChange);
            log("Registered onChange for: " + FIELDS.PRECEDENT_RELIEF);
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== AFWWaiverSubgridFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Set initial visibility based on current values
        setInitialVisibility(formContext);

        log("=== AFWWaiverSubgridFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    AFWWaiverSubgridFormHandler.onLoad = onLoad;
    AFWWaiverSubgridFormHandler.handleRequirementChange = handleRequirementChange;
    AFWWaiverSubgridFormHandler.handlePrecedentReliefChange = handlePrecedentReliefChange;

})();

