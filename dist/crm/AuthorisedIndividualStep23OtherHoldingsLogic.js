/**
 * CRM Web Resource: Authorised Individual - Step 2.3 Other Holdings Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 2.3 Other Holdings
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Authorised Individual form
 * 3. Configure Form OnLoad event: OtherHoldingsHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var OtherHoldingsHandler = window.OtherHoldingsHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;  // Yes option value for Two Options field
    var NO_VALUE = 0;   // No option value for Two Options field

    // ============================================================
    // FIELD NAMES
    // ============================================================
    
    var FIELDS = {
        // Trigger Field (Q117)
        CANDIDATE_HOLDS_POSITIONS: "dfsa_doesthecandidatecurrentlyholdorhasthecand",
        
        // Dependent Fields - Subgrid and related info
        OTHER_HOLDINGS_SUBGRID: "Other_Holdings_Matrix"
        // Note: The subgrid visibility is controlled together with subsequent rows
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[OtherHoldings] " + message, data);
            } else {
                console.log("[OtherHoldings] " + message);
            }
        }
    }
    
    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        log("Field not found: " + fieldName);
        return null;
    }
    
    function setControlVisible(formContext, controlName, isVisible) {
        var control = formContext.getControl(controlName);
        if (control) {
            control.setVisible(isVisible);
            log("Set " + controlName + " visible: " + isVisible);
        } else {
            log("Control not found: " + controlName);
        }
    }

    // ============================================================
    // SHOW/HIDE LOGIC HANDLERS
    // ============================================================

    /**
     * Q117 - Does the candidate currently hold positions?
     * Trigger: dfsa_doesthecandidatecurrentlyholdorhasthecand
     * 
     * Logic:
     * - If Yes (1): Show the subgrid and related table fields
     * - If No (0) or null: Hide the subgrid and related fields
     */
    function handleCandidateHoldsPositionsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.CANDIDATE_HOLDS_POSITIONS);
        
        log("Candidate holds positions changed to:", value);
        
        var isYes = (value === YES_VALUE || value === true);
        
        // Show/hide the subgrid
        setControlVisible(formContext, FIELDS.OTHER_HOLDINGS_SUBGRID, isYes);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 2.3...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide subgrid initially
        setControlVisible(formContext, FIELDS.OTHER_HOLDINGS_SUBGRID, false);
        
        // Evaluate current values
        handleCandidateHoldsPositionsChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 2.3...");
        
        var attribute = formContext.getAttribute(FIELDS.CANDIDATE_HOLDS_POSITIONS);
        if (attribute) {
            attribute.addOnChange(handleCandidateHoldsPositionsChange);
            log("Registered handler for: " + FIELDS.CANDIDATE_HOLDS_POSITIONS);
        } else {
            log("WARNING: Field not found: " + FIELDS.CANDIDATE_HOLDS_POSITIONS);
        }
        
        log("Event handlers registered.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    /**
     * Form OnLoad Handler
     */
    OtherHoldingsHandler.onLoad = function(executionContext) {
        log("=== Step 2.3 Other Holdings Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing
    OtherHoldingsHandler.handleCandidateHoldsPositionsChange = handleCandidateHoldsPositionsChange;

})();

