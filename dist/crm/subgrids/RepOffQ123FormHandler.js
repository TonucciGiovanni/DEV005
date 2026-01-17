/**
 * Representative Office Q123 Subgrid Form Handler (Step 2.2)
 * CRM Web Resource for FS_Financial_Services_RepOffQ123
 * 
 * This script handles show/hide logic for the Designated/Non-Designated Funds sections.
 */

var RepOffQ123FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        DESIGNATION: "dfsa_designationpleaseselect"
    };

    // Option Set Values (from frontend logic)
    var DESIGNATION_VALUES = {
        DESIGNATED_FUNDS: 356960000,
        NON_DESIGNATED_FUNDS: 356960001
    };

    // Section names (may need adjustment based on CRM form)
    var SECTIONS = {
        DESIGNATED_FUNDS: "Designated_Funds",           // Adjust to actual CRM section name
        NON_DESIGNATED_FUNDS: "Non_Designated_Funds"    // Adjust to actual CRM section name
    };

    // Tab name (may need adjustment based on CRM form)
    var TAB_NAME = "General"; // Adjust to actual tab name containing these sections

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[RepOffQ123FormHandler] " + message);
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        return attr ? attr.getValue() : null;
    }

    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                log("Set section " + sectionName + " visible: " + isVisible);
            } else {
                log("WARNING: Section not found: " + sectionName);
            }
        } else {
            log("WARNING: Tab not found: " + tabName);
        }
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Designation → Show/Hide Fund Sections
     * When "Designated Funds" is selected → Show Designated section, Hide Non-Designated
     * When "Non-Designated Funds" is selected → Hide Designated section, Show Non-Designated
     */
    function handleDesignation(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.DESIGNATION);
        
        log("Designation changed: " + value);
        
        var isDesignated = (value === DESIGNATION_VALUES.DESIGNATED_FUNDS);
        var isNonDesignated = (value === DESIGNATION_VALUES.NON_DESIGNATED_FUNDS);
        
        setSectionVisible(formContext, TAB_NAME, SECTIONS.DESIGNATED_FUNDS, isDesignated);
        setSectionVisible(formContext, TAB_NAME, SECTIONS.NON_DESIGNATED_FUNDS, isNonDesignated);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional sections initially
     */
    function hideAllConditionalSections(formContext) {
        log("Hiding all conditional sections initially...");
        
        setSectionVisible(formContext, TAB_NAME, SECTIONS.DESIGNATED_FUNDS, false);
        setSectionVisible(formContext, TAB_NAME, SECTIONS.NON_DESIGNATED_FUNDS, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.DESIGNATION);
        if (attr) {
            attr.addOnChange(handleDesignation);
            log("Registered handler for: " + FIELDS.DESIGNATION);
        } else {
            log("WARNING: Field not found: " + FIELDS.DESIGNATION);
        }
    }

    /**
     * Evaluate visibility based on current values
     */
    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleDesignation(executionContext);
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - RepOffQ123 Subgrid (2.2)");

        var formContext = executionContext.getFormContext();

        // Hide all conditional sections first
        hideAllConditionalSections(formContext);

        // Register event handlers
        registerEventHandlers(formContext);

        // Evaluate current state
        evaluateVisibility(executionContext);

        log("Form OnLoad completed.");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        onLoad: onLoad,
        handleDesignation: handleDesignation
    };

})();

