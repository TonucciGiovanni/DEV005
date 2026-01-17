/**
 * Fund Marketing Subgrid Form Handler (Step 2.4)
 * CRM Web Resource for Advising & Arranging - Fund Marketing Subgrid
 * 
 * This script handles show/hide logic for fund designation sections and property fund certification.
 */

var FundMarketingSubgridFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        FUND_DESIGNATION: "dfsa_aa_fund_designation",
        DESIGNATED_PROPERTY_FUND: "dfsa_aa_designated_propertyfund",
        
        // Conditional field
        CERTIFY_CLOSED_ENDED: "dfsa_aa_designated_certifyclosedended"
    };

    // Option Set Values (from frontend logic)
    var DESIGNATION_VALUES = {
        DESIGNATED_FUND: 356960000,
        OTHER_FOREIGN_FUND: 356960001
    };

    // Section names (may need adjustment based on CRM form)
    var SECTIONS = {
        DESIGNATED_FUNDS: "Designated_Funds",
        OTHER_FOREIGN_FUND: "Other_Foreign_Fund"
    };

    // Tab name (may need adjustment based on CRM form)
    var TAB_NAME = "General";

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[FundMarketingSubgridFormHandler] " + message);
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

    function isYes(value) {
        return (value === true || value === 1 || value == true);
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Fund Designation → Show/Hide Fund Type Sections
     * Designated Fund (356960000) → Show Designated Funds, Hide Other Foreign Fund
     * Other Foreign Fund (356960001) → Hide Designated Funds, Show Other Foreign Fund
     */
    function handleFundDesignation(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FUND_DESIGNATION);
        
        log("Fund Designation changed: " + value);
        
        var isDesignated = (value === DESIGNATION_VALUES.DESIGNATED_FUND);
        var isOtherForeign = (value === DESIGNATION_VALUES.OTHER_FOREIGN_FUND);
        
        setSectionVisible(formContext, TAB_NAME, SECTIONS.DESIGNATED_FUNDS, isDesignated);
        setSectionVisible(formContext, TAB_NAME, SECTIONS.OTHER_FOREIGN_FUND, isOtherForeign);
    }

    /**
     * Designated Property Fund → Show/Hide Certification Field
     * When Yes → Show certify closed ended field
     */
    function handleDesignatedPropertyFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.DESIGNATED_PROPERTY_FUND);
        
        log("Designated Property Fund changed: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, FIELDS.CERTIFY_CLOSED_ENDED, show);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields/sections initially
     */
    function hideAllConditional(formContext) {
        log("Hiding all conditional fields/sections initially...");
        
        // Sections
        setSectionVisible(formContext, TAB_NAME, SECTIONS.DESIGNATED_FUNDS, false);
        setSectionVisible(formContext, TAB_NAME, SECTIONS.OTHER_FOREIGN_FUND, false);
        
        // Fields
        setFieldVisible(formContext, FIELDS.CERTIFY_CLOSED_ENDED, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var handlers = [
            { field: FIELDS.FUND_DESIGNATION, handler: handleFundDesignation },
            { field: FIELDS.DESIGNATED_PROPERTY_FUND, handler: handleDesignatedPropertyFund }
        ];

        handlers.forEach(function(h) {
            var attr = formContext.getAttribute(h.field);
            if (attr) {
                attr.addOnChange(h.handler);
                log("Registered handler for: " + h.field);
            } else {
                log("WARNING: Field not found: " + h.field);
            }
        });
    }

    /**
     * Evaluate visibility based on current values
     */
    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleFundDesignation(executionContext);
        handleDesignatedPropertyFund(executionContext);
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Fund Marketing Subgrid (2.4)");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields/sections first
        hideAllConditional(formContext);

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
        handleFundDesignation: handleFundDesignation,
        handleDesignatedPropertyFund: handleDesignatedPropertyFund
    };

})();

