/**
 * CRM Web Resource: Authorised Individual - Career History Subgrid Logic
 * Form: Career History (Quick Create / Main Form)
 * Entity: dfsa_roaf_authorised_individual_chccq30
 * Step: 2.1 Career History
 * 
 * Generated from: Authorised_Individual_Step_2.1_Canonical_Structure.md
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Career History entity form (Quick Create or Main)
 * 3. Configure Form OnLoad event: CareerHistoryHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var CareerHistoryHandler = window.CareerHistoryHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION - Picklist Option Values
    // ============================================================
    
    var ACTIVITY_OPTIONS = {
        EMPLOYED: 356960000,
        SELF_EMPLOYED: 356960001,
        CONTRACTOR: 356960002,
        UNEMPLOYED: 356960003,
        CAREER_BREAK: 356960004,
        EDUCATION: 356960005,
        MATERNITY: 356960006,
        MEDICAL: 356960007,
        OTHER: 356960008
    };
    
    var REASON_FOR_LEAVING_OPTIONS = {
        REMAIN_EMPLOYED: 356960000,
        REASSIGNED: 356960001,
        REDUNDANCY: 356960002,
        ASKED_TO_RESIGN: 356960003,
        OTHER: 356960004
    };
    
    var PLEASE_SELECT_OPTIONS = {
        // Only documenting the key value we need
        OTHER: 356960087
    };

    // ============================================================
    // FIELD NAMES - Logical Names from Canonical Structure
    // ============================================================
    
    var FIELDS = {
        // Trigger Fields (Condition Flags)
        ACTIVITY: "dfsa_activity",
        REASON_FOR_LEAVING: "dfsa_reasonforleaving",
        IS_REGULATED: "dfsa_iswasregulated",
        PLEASE_SELECT: "dfsa_pleaseselect",
        
        // Conditional Fields - Activity Dependent
        NAME_OF_ESTABLISHMENT: "dfsa_nameofestablishment",
        POSITION_TITLE: "dfsa_positiontitle",
        ACTIVITIES_UNDERTAKEN: "dfsa_activitiesundertakenbyemployer",
        ADDRESS: "dfsa_buildingnamenumber",
        STREET_NAME: "dfsa_streetname",
        DISTRICT: "dfsa_district",
        CITY: "dfsa_city",
        POSTCODE: "dfsa_postcodepobox",
        TELEPHONE: "dfsa_telephonenumber",
        CONTACT_PERSON: "dfsa_contactpersonwithinemployer",
        CONTACT_POSITION: "dfsa_positiontitleofcontactperson",
        CONTACT_TELEPHONE: "dfsa_contacttelephonenumber",
        CONTACT_EMAIL: "dfsa_contactemailaddress",
        DETAILS_OF_ACTIVITIES: "dfsa_pleaseprovidedetailsofyouractivitieswithn",
        
        // Conditional Fields - Activity "Other" Dependent
        EXPLAIN_ACTIVITY: "dfsa_pleaseexplainactivity",
        
        // Conditional Fields - Reason for Leaving "Other" Dependent
        EXPLAIN_REASON: "dfsa_pleaseexplainreasonforleaving",
        
        // Conditional Fields - Is Regulated Dependent
        REGULATOR_SELECT: "dfsa_pleaseselect",
        
        // Conditional Fields - Regulator "Other" Dependent
        REGULATOR_DETAILS: "dfsa_pleaseprovidedetailsoftheregulator"
    };

    // Fields that show when ANY activity is selected
    var ACTIVITY_DEPENDENT_FIELDS = [
        FIELDS.NAME_OF_ESTABLISHMENT,
        FIELDS.POSITION_TITLE,
        FIELDS.ACTIVITIES_UNDERTAKEN,
        FIELDS.ADDRESS,
        FIELDS.STREET_NAME,
        FIELDS.DISTRICT,
        FIELDS.CITY,
        FIELDS.POSTCODE,
        FIELDS.TELEPHONE,
        FIELDS.CONTACT_PERSON,
        FIELDS.CONTACT_POSITION,
        FIELDS.CONTACT_TELEPHONE,
        FIELDS.CONTACT_EMAIL,
        FIELDS.IS_REGULATED,
        FIELDS.DETAILS_OF_ACTIVITIES
    ];

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[CareerHistory] " + message, data);
            } else {
                console.log("[CareerHistory] " + message);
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
    
    function setFieldVisible(formContext, fieldName, isVisible) {
        var control = formContext.getControl(fieldName);
        if (control) {
            control.setVisible(isVisible);
            log("Set " + fieldName + " visible: " + isVisible);
        } else {
            log("Control not found: " + fieldName);
        }
    }
    
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
            log("Set " + fieldName + " required: " + isRequired);
        }
    }
    
    function setFieldsVisible(formContext, fieldNames, isVisible) {
        fieldNames.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
    }

    // ============================================================
    // SHOW/HIDE LOGIC HANDLERS
    // ============================================================

    /**
     * Activity Field Change Handler
     * Trigger: dfsa_activity
     * 
     * Logic:
     * - If any activity selected (356960000-356960008): Show establishment, position, address, contact, regulated fields
     * - If "Other" (356960008): Also show "Please Explain Activity"
     * - If no selection: Hide all dependent fields
     */
    function handleActivityChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var activityValue = getFieldValue(formContext, FIELDS.ACTIVITY);
        
        log("Activity changed to:", activityValue);
        
        var hasActivitySelected = (activityValue !== null);
        var isOther = (activityValue === ACTIVITY_OPTIONS.OTHER);
        
        // Show/hide all activity-dependent fields
        setFieldsVisible(formContext, ACTIVITY_DEPENDENT_FIELDS, hasActivitySelected);
        
        // Show/hide "Please Explain Activity" - only when "Other" is selected
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, isOther);
        
        // Set required level for key fields when activity is selected
        setFieldRequired(formContext, FIELDS.NAME_OF_ESTABLISHMENT, hasActivitySelected);
        setFieldRequired(formContext, FIELDS.POSITION_TITLE, hasActivitySelected);
        
        // If activity is hidden, cascade hide the regulated fields
        if (!hasActivitySelected) {
            setFieldVisible(formContext, FIELDS.REGULATOR_SELECT, false);
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        } else {
            // Re-evaluate Is Regulated logic
            handleIsRegulatedChange(executionContext);
        }
    }

    /**
     * Reason for Leaving Field Change Handler
     * Trigger: dfsa_reasonforleaving
     * 
     * Logic:
     * - If "Other" (356960004): Show "Please Explain Reason for Leaving"
     * - Otherwise: Hide the field
     */
    function handleReasonForLeavingChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var reasonValue = getFieldValue(formContext, FIELDS.REASON_FOR_LEAVING);
        
        log("Reason for leaving changed to:", reasonValue);
        
        var isOther = (reasonValue === REASON_FOR_LEAVING_OPTIONS.OTHER);
        
        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, isOther);
    }

    /**
     * Is Regulated Field Change Handler
     * Trigger: dfsa_iswasregulated
     * 
     * Logic:
     * - If Yes (true/1): Show "Please Select" dropdown
     * - If No (false/0): Hide "Please Select" and "Please provide details of the regulator"
     */
    function handleIsRegulatedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var isRegulated = getFieldValue(formContext, FIELDS.IS_REGULATED);
        
        log("Is Regulated changed to:", isRegulated);
        
        // Handle both boolean (true/false) and integer (1/0) values
        var isYes = (isRegulated === true || isRegulated === 1);
        
        setFieldVisible(formContext, FIELDS.REGULATOR_SELECT, isYes);
        
        // If not regulated, also hide the regulator details
        if (!isYes) {
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        } else {
            // Re-evaluate Please Select logic
            handlePleaseSelectChange(executionContext);
        }
    }

    /**
     * Please Select (Regulator) Field Change Handler
     * Trigger: dfsa_pleaseselect
     * 
     * Logic:
     * - If "Other" (356960087): Show "Please provide details of the regulator"
     * - Otherwise: Hide the field
     */
    function handlePleaseSelectChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var selectedRegulator = getFieldValue(formContext, FIELDS.PLEASE_SELECT);
        
        log("Please Select (Regulator) changed to:", selectedRegulator);
        
        var isOther = (selectedRegulator === PLEASE_SELECT_OPTIONS.OTHER);
        
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, isOther);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility...");
        
        // Create a mock execution context for reuse
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide all conditional fields initially
        setFieldsVisible(formContext, ACTIVITY_DEPENDENT_FIELDS, false);
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, false);
        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, false);
        setFieldVisible(formContext, FIELDS.REGULATOR_SELECT, false);
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        
        // Evaluate current values and show appropriate fields
        handleActivityChange(mockContext);
        handleReasonForLeavingChange(mockContext);
        // Note: Is Regulated and Please Select are cascaded from Activity handler
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers for all trigger fields
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");
        
        var handlers = [
            { field: FIELDS.ACTIVITY, handler: handleActivityChange },
            { field: FIELDS.REASON_FOR_LEAVING, handler: handleReasonForLeavingChange },
            { field: FIELDS.IS_REGULATED, handler: handleIsRegulatedChange },
            { field: FIELDS.PLEASE_SELECT, handler: handlePleaseSelectChange }
        ];
        
        handlers.forEach(function(config) {
            var attribute = formContext.getAttribute(config.field);
            if (attribute) {
                attribute.addOnChange(config.handler);
                log("Registered handler for: " + config.field);
            } else {
                log("WARNING: Could not register handler - field not found: " + config.field);
            }
        });
        
        log("Event handlers registered.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    /**
     * Form OnLoad Handler
     * Call this from Form Properties -> Event Handlers -> OnLoad
     * Function: CareerHistoryHandler.onLoad
     * Pass execution context: Yes (checked)
     */
    CareerHistoryHandler.onLoad = function(executionContext) {
        log("=== Career History Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        // Register onChange event handlers
        registerEventHandlers(formContext);
        
        // Set initial visibility based on current values
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose individual handlers for testing/debugging
    CareerHistoryHandler.handleActivityChange = handleActivityChange;
    CareerHistoryHandler.handleReasonForLeavingChange = handleReasonForLeavingChange;
    CareerHistoryHandler.handleIsRegulatedChange = handleIsRegulatedChange;
    CareerHistoryHandler.handlePleaseSelectChange = handlePleaseSelectChange;

})();

