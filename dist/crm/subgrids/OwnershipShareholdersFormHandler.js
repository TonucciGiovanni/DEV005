/**
 * Ownership Info Shareholders Subgrid Form Handler
 * CRM Web Resource for GR_OwnershipInfoShareholders (Step 1.2 Subgrid)
 * 
 * This script handles show/hide logic for the Shareholders quick create/edit form.
 */

var OwnershipShareholdersFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger field
        TYPE_OF_SHAREHOLDER: "dfsa_typesofshareholderd",
        
        // Conditional fields (shown when Individual is selected)
        AUTHORISED_INDIVIDUAL: "cr5f7_authorisedindividual",
        CORPORATE_INDIVIDUAL: "cr5f7_corporateindividual"
    };

    // Option Set Values
    var TYPE_VALUES = {
        CORPORATE: 356960000,
        INDIVIDUAL: 356960001
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[OwnershipShareholdersFormHandler] " + message);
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
     * Type of Shareholder → Show/Hide Individual lookup fields
     * When "Individual" (356960001) is selected → Show both lookup fields
     * Otherwise → Hide both fields
     */
    function handleShareholderType(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.TYPE_OF_SHAREHOLDER);
        
        log("Type of Shareholder changed: " + value);
        
        // Show fields only when "Individual" is selected
        var showFields = (value === TYPE_VALUES.INDIVIDUAL);
        
        setFieldVisible(formContext, FIELDS.AUTHORISED_INDIVIDUAL, showFields);
        setFieldVisible(formContext, FIELDS.CORPORATE_INDIVIDUAL, showFields);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.AUTHORISED_INDIVIDUAL, false);
        setFieldVisible(formContext, FIELDS.CORPORATE_INDIVIDUAL, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var attr = formContext.getAttribute(FIELDS.TYPE_OF_SHAREHOLDER);
        if (attr) {
            attr.addOnChange(handleShareholderType);
            log("Registered handler for: " + FIELDS.TYPE_OF_SHAREHOLDER);
        } else {
            log("WARNING: Field not found: " + FIELDS.TYPE_OF_SHAREHOLDER);
        }
    }

    /**
     * Evaluate visibility based on current values
     */
    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleShareholderType(executionContext);
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Ownership Shareholders Subgrid");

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
        handleShareholderType: handleShareholderType
    };

})();

