/**
 * ROAF Non-Designated Fund Form Handler
 * CRM Web Resource for show/hide logic on the Non-Designated Fund subgrid form
 * 
 * Entity: Non-Designated Fund (related to Representative Office Authorisation Form)
 * 
 * Show/Hide Rules:
 * 1. dfsa_roaf_ndf_isthefundapropertyfund = Yes (1) → Show:
 *    - dfsa_roaf_ndf_pleaseticktocertifythatfundis
 *    - dfsa_roaf_m_ndf_pleaseselecttocertifythatfund
 * 
 * Attach this handler to both Quick Create and Main forms:
 * - Form OnLoad: ROAFNonDesignatedFundFormHandler.onLoad
 */

var ROAFNonDesignatedFundFormHandler = window.ROAFNonDesignatedFundFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true;

    var FIELDS = {
        // Trigger field
        IS_PROPERTY_FUND: "dfsa_roaf_ndf_isthefundapropertyfund",

        // Conditional fields (shown when IS_PROPERTY_FUND = Yes)
        CERTIFY_FUND_IS: "dfsa_roaf_ndf_pleaseticktocertifythatfundis",
        SELECT_CERTIFY_FUND: "dfsa_roaf_m_ndf_pleaseselecttocertifythatfund"
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[ROAF-NDF] " + message, data);
            } else {
                console.log("[ROAF-NDF] " + message);
            }
        }
    }

    /**
     * Gets field value from formContext
     */
    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        log("Warning: Field not found - " + fieldName);
        return null;
    }

    /**
     * Sets field visibility
     */
    function setFieldVisible(formContext, fieldName, isVisible) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute && attribute.controls) {
            attribute.controls.forEach(function (control) {
                control.setVisible(isVisible);
            });
            log("Set " + fieldName + " visible: " + isVisible);
        } else {
            log("Warning: Cannot set visibility for " + fieldName);
        }
    }

    /**
     * Sets field required level
     */
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
        }
    }

    // ============================================
    // VISIBILITY LOGIC
    // ============================================

    /**
     * Handles visibility based on "Is the fund a property fund?" question
     */
    function handlePropertyFundChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.IS_PROPERTY_FUND);

        log("Is Property Fund value: " + value + " (type: " + typeof value + ")");

        // Check for all possible "Yes" values: true, 1, or option set value
        var isPropertyFund = (value === true || value == 1 || value == 356960001);

        log("isPropertyFund: " + isPropertyFund);

        // Show/hide conditional fields
        setFieldVisible(formContext, FIELDS.CERTIFY_FUND_IS, isPropertyFund);
        setFieldRequired(formContext, FIELDS.CERTIFY_FUND_IS, isPropertyFund);

        setFieldVisible(formContext, FIELDS.SELECT_CERTIFY_FUND, isPropertyFund);
        setFieldRequired(formContext, FIELDS.SELECT_CERTIFY_FUND, isPropertyFund);
    }

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        setFieldVisible(formContext, FIELDS.CERTIFY_FUND_IS, false);
        setFieldVisible(formContext, FIELDS.SELECT_CERTIFY_FUND, false);

        log("All conditional fields hidden.");
    }

    /**
     * Evaluates all visibility rules based on current field values
     */
    function evaluateAllVisibility(formContext) {
        log("Evaluating visibility rules...");

        var executionContext = { getFormContext: function () { return formContext; } };
        handlePropertyFundChange(executionContext);

        log("Visibility evaluation complete.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var attribute = formContext.getAttribute(FIELDS.IS_PROPERTY_FUND);
        if (attribute) {
            attribute.addOnChange(handlePropertyFundChange);
            log("Registered onChange for: " + FIELDS.IS_PROPERTY_FUND);
        } else {
            log("Warning: Could not register onChange for: " + FIELDS.IS_PROPERTY_FUND + " (field not found)");
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     */
    function onLoad(executionContext) {
        log("=== ROAFNonDesignatedFundFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Register event handlers
        registerEventHandlers(formContext);

        // Evaluate visibility based on current values
        evaluateAllVisibility(formContext);

        log("=== ROAFNonDesignatedFundFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    ROAFNonDesignatedFundFormHandler.onLoad = onLoad;
    ROAFNonDesignatedFundFormHandler.handlePropertyFundChange = handlePropertyFundChange;

})();

