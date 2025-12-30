/**
 * CRM Web Resource: Authorised Individual - Step 2.4 Outsourcing Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 2.4 Outsourcing
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Authorised Individual form
 * 3. Configure Form OnLoad event: OutsourcingHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var OutsourcingHandler = window.OutsourcingHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;  // Yes option value for Two Options field
    var NO_VALUE = 0;   // No option value for Two Options field
    
    // Option value for "Other" in name of external outsourced service provider
    var OTHER_PROVIDER_VALUE = 612320037;

    // ============================================================
    // FIELD NAMES
    // ============================================================
    
    var FIELDS = {
        // Trigger Field (Q111/Q112)
        IS_OUTSOURCED_INDIVIDUAL: "cr5f7_isthecandidateapplyingasanoutsourcedindivid",
        
        // Trigger Field (Q113)
        NAME_OF_EXTERNAL_PROVIDER: "cr5f7_nameofexternaloutsourcedserviceprovider",
        
        // Dependent Fields
        PLEASE_SPECIFY: "cr5f7_pleasespecify",  // Shows when external provider is "Other"
        OUTSOURCED_POSITIONS_SUBGRID: "Subgrid_Outsourced_positions",
        EXPLANATION_FIELD: "dfsa_4_pleaseprovideanexplanationtodemonstrate"
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[Outsourcing] " + message, data);
            } else {
                console.log("[Outsourcing] " + message);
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
     * Q112 - Is the candidate applying as an outsourced individual?
     * Trigger: cr5f7_isthecandidateapplyingasanoutsourcedindivid
     * 
     * Logic:
     * - If Yes (1): Show external provider field and subgrid
     * - If No (0) or null: Hide all dependent fields
     */
    function handleIsOutsourcedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.IS_OUTSOURCED_INDIVIDUAL);
        
        log("Is outsourced individual changed to:", value);
        
        var isYes = (value === YES_VALUE || value === true);
        
        // Show/hide name of external provider
        setControlVisible(formContext, FIELDS.NAME_OF_EXTERNAL_PROVIDER, isYes);
        
        // Show/hide the subgrid
        setControlVisible(formContext, FIELDS.OUTSOURCED_POSITIONS_SUBGRID, isYes);
        
        // Show/hide explanation field (Q115)
        setControlVisible(formContext, FIELDS.EXPLANATION_FIELD, isYes);
        
        // If not outsourced, also hide "Please Specify"
        if (!isYes) {
            setControlVisible(formContext, FIELDS.PLEASE_SPECIFY, false);
        } else {
            // Re-evaluate external provider selection
            handleExternalProviderChange(executionContext);
        }
    }

    /**
     * Q113 - Name of external outsourced service provider
     * Trigger: cr5f7_nameofexternaloutsourcedserviceprovider
     * 
     * Logic:
     * - If "Other" (612320037): Show "Please Specify" field
     * - Otherwise: Hide the field
     */
    function handleExternalProviderChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.NAME_OF_EXTERNAL_PROVIDER);
        
        log("External provider changed to:", value);
        
        // Handle lookup value - it returns an array with objects
        var isOther = false;
        if (value && Array.isArray(value) && value.length > 0) {
            // For lookup fields, check the id
            isOther = (value[0].id === OTHER_PROVIDER_VALUE.toString() || 
                       value[0].id === "{" + OTHER_PROVIDER_VALUE + "}");
        } else if (typeof value === 'number') {
            // For picklist fields
            isOther = (value === OTHER_PROVIDER_VALUE);
        } else if (typeof value === 'string') {
            isOther = (value === OTHER_PROVIDER_VALUE.toString());
        }
        
        setControlVisible(formContext, FIELDS.PLEASE_SPECIFY, isOther);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 2.4...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide all dependent fields initially
        setControlVisible(formContext, FIELDS.NAME_OF_EXTERNAL_PROVIDER, false);
        setControlVisible(formContext, FIELDS.PLEASE_SPECIFY, false);
        setControlVisible(formContext, FIELDS.OUTSOURCED_POSITIONS_SUBGRID, false);
        setControlVisible(formContext, FIELDS.EXPLANATION_FIELD, false);
        
        // Evaluate current values
        handleIsOutsourcedChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 2.4...");
        
        var handlers = [
            { field: FIELDS.IS_OUTSOURCED_INDIVIDUAL, handler: handleIsOutsourcedChange },
            { field: FIELDS.NAME_OF_EXTERNAL_PROVIDER, handler: handleExternalProviderChange }
        ];
        
        handlers.forEach(function(config) {
            var attribute = formContext.getAttribute(config.field);
            if (attribute) {
                attribute.addOnChange(config.handler);
                log("Registered handler for: " + config.field);
            } else {
                log("WARNING: Field not found: " + config.field);
            }
        });
        
        log("Event handlers registered.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    /**
     * Form OnLoad Handler
     */
    OutsourcingHandler.onLoad = function(executionContext) {
        log("=== Step 2.4 Outsourcing Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing
    OutsourcingHandler.handleIsOutsourcedChange = handleIsOutsourcedChange;
    OutsourcingHandler.handleExternalProviderChange = handleExternalProviderChange;

})();

