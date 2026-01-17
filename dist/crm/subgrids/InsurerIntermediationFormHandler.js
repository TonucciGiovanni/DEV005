/**
 * Insurer Intermediation Form Handler (Step 2.5)
 * CRM Web Resource for 2.5 II_Insurer_Intermediation
 * Entity: dfsa_25ii_insurer_intermediation
 * 
 * This script handles show/hide logic for underwriting and formal approval fields.
 */

var InsurerIntermediationFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        AUTHORISED_TO_UNDERWRITE: "dfsa_authorisedtounderwrite",
        FORMALLY_APPROVED: "dfsa_ticktoconfirmtheyareformallyapproved",
        
        // Conditional fields - Underwriting
        UNDERWRITING_DETAIL: "dfsa_pleaseprovidemoredetailupontheunderwritinga",
        UNDERWRITING_INFO: "dfsa_pleaseprovidemoreinformationuponhowunderwri",
        
        // Conditional fields - Approval
        APPROVED_BY_NAMES: "dfsa_approvedbynamesandtitles",
        DATE_APPROVED: "dfsa_dateapproved"
    };

    // Option Set Values (from frontend logic)
    var APPROVAL_VALUES = {
        YES: 356960000
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[InsurerIntermediationFormHandler] " + message);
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
        return (value === true || value === 1 || value == true);
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Authorized to Underwrite → Toggle between two detail fields
     * When Yes → Show underwriting detail, Hide underwriting info
     * When No → Hide underwriting detail, Show underwriting info
     */
    function handleAuthorisedToUnderwrite(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.AUTHORISED_TO_UNDERWRITE);
        
        log("Authorised to Underwrite changed: " + value);
        
        var isAuthorised = isYes(value);
        
        setFieldVisible(formContext, FIELDS.UNDERWRITING_DETAIL, isAuthorised);
        setFieldVisible(formContext, FIELDS.UNDERWRITING_INFO, !isAuthorised);
    }

    /**
     * Formally Approved → Show/Hide approval details
     * When Yes (356960000) → Show approved by names and date approved
     * Otherwise → Hide both
     */
    function handleFormallyApproved(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FORMALLY_APPROVED);
        
        log("Formally Approved changed: " + value);
        
        var isApproved = (value === APPROVAL_VALUES.YES);
        
        setFieldVisible(formContext, FIELDS.APPROVED_BY_NAMES, isApproved);
        setFieldVisible(formContext, FIELDS.DATE_APPROVED, isApproved);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        // Underwriting fields
        setFieldVisible(formContext, FIELDS.UNDERWRITING_DETAIL, false);
        setFieldVisible(formContext, FIELDS.UNDERWRITING_INFO, false);
        
        // Approval fields
        setFieldVisible(formContext, FIELDS.APPROVED_BY_NAMES, false);
        setFieldVisible(formContext, FIELDS.DATE_APPROVED, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var handlers = [
            { field: FIELDS.AUTHORISED_TO_UNDERWRITE, handler: handleAuthorisedToUnderwrite },
            { field: FIELDS.FORMALLY_APPROVED, handler: handleFormallyApproved }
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
        handleAuthorisedToUnderwrite(executionContext);
        handleFormallyApproved(executionContext);
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Insurer Intermediation (2.5)");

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
        handleAuthorisedToUnderwrite: handleAuthorisedToUnderwrite,
        handleFormallyApproved: handleFormallyApproved
    };

})();

