/**
 * Prospective Funds Subgrid Form Handler (Step 2.1)
 * CRM Web Resource for GR_ProspectiveFunds_Q160
 * 
 * This script handles show/hide logic for the Prospective Funds quick create/edit form.
 */

var ProspectiveFundsFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        FUND_TYPE: "cr5f7_fundtype",
        TYPES_OF_FUNDS: "cr5f7_pleaseselectthetypesoffundsthatyouwillman",
        
        // Conditional field
        ACKNOWLEDGEMENT: "dfsa_pf_theapplicantacknowledgesthatundersuchlice"
    };

    // Option Set Values (from frontend logic)
    var FUND_TYPE_VALUES = {
        QIF: 612320001,
        EXEMPT_FUND: 612320002
    };

    var TYPES_OF_FUNDS_VALUES = {
        PUBLIC: 612320002
    };

    // Subgrid name (to be confirmed - may need adjustment)
    var NESTED_SUBGRID = "subgrid_prospective_funds"; // Placeholder - update if different

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[ProspectiveFundsFormHandler] " + message);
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

    function setSubgridVisible(formContext, subgridName, isVisible) {
        var subgridControl = formContext.getControl(subgridName);
        if (subgridControl) {
            subgridControl.setVisible(isVisible);
            log("Set subgrid " + subgridName + " visible: " + isVisible);
        } else {
            log("WARNING: Subgrid not found: " + subgridName);
        }
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Fund Type → Show/Hide Acknowledgement Field
     * When QIF (612320001) or Exempt Fund (612320002) is selected → Show acknowledgement
     * Otherwise → Hide
     */
    function handleFundType(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FUND_TYPE);
        
        log("Fund Type changed: " + value);
        
        // Show acknowledgement for QIF or Exempt Fund
        var showAcknowledgement = (value === FUND_TYPE_VALUES.QIF || value === FUND_TYPE_VALUES.EXEMPT_FUND);
        
        setFieldVisible(formContext, FIELDS.ACKNOWLEDGEMENT, showAcknowledgement);
    }

    /**
     * Types of Funds → Show/Hide Nested Subgrid
     * When "Public" (612320002) is selected → Show subgrid
     * Otherwise → Hide
     */
    function handleTypesOfFunds(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.TYPES_OF_FUNDS);
        
        log("Types of Funds changed: " + value);
        
        // Show subgrid when "Public" is selected
        var showSubgrid = (value === TYPES_OF_FUNDS_VALUES.PUBLIC);
        
        setSubgridVisible(formContext, NESTED_SUBGRID, showSubgrid);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.ACKNOWLEDGEMENT, false);
        setSubgridVisible(formContext, NESTED_SUBGRID, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var handlers = [
            { field: FIELDS.FUND_TYPE, handler: handleFundType },
            { field: FIELDS.TYPES_OF_FUNDS, handler: handleTypesOfFunds }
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
        handleFundType(executionContext);
        handleTypesOfFunds(executionContext);
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Prospective Funds Subgrid (2.1)");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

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
        handleFundType: handleFundType,
        handleTypesOfFunds: handleTypesOfFunds
    };

})();

