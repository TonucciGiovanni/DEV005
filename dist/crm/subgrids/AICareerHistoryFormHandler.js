/**
 * AI Career History Subgrid Form Handler
 * Entity: dfsa_roaf_authorised_individual_chccq30
 * Used in: Step 2.1 Career History
 * 
 * This script handles show/hide logic for the Career History
 * subgrid entity form (Q30).
 * 
 * Show/Hide Rules:
 * 1. Activity = "Other" (356960008) → show dfsa_pleaseexplainactivity
 * 2. Activity = "Self Employed" (356960001) → show employer-related fields
 * 3. Reason for Leaving = "Other" (356960004) → show dfsa_pleaseexplainreasonforleaving
 * 4. Is/Was Regulated = "Yes" (true) → show dfsa_pleaseselect dropdown
 * 5. Please Select Regulator = "Other" (356960087) → show dfsa_pleaseprovidedetailsoftheregulator
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/AICareerHistoryFormHandler.js
 * 2. Add to the entity quick create form and/or main form
 * 3. Register onLoad: AICareerHistoryFormHandler.onLoad
 */

var AICareerHistoryFormHandler = window.AICareerHistoryFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Field Logical Names
    var FIELDS = {
        // Trigger Fields
        ACTIVITY: "dfsa_activity",                              // Dropdown - Activity type
        REASON_FOR_LEAVING: "dfsa_reasonforleaving",            // Dropdown - Reason for leaving
        IS_WAS_REGULATED: "dfsa_iswasregulated",                // Two Options - Is/Was Regulated
        PLEASE_SELECT_REGULATOR: "dfsa_pleaseselect",           // Dropdown - Regulator selection

        // Conditional Fields - Activity
        EXPLAIN_ACTIVITY: "dfsa_pleaseexplainactivity",         // Text - Explain activity when "Other"

        // Conditional Fields - Self Employed
        ACTIVITIES_UNDERTAKEN: "dfsa_activitiesundertakenbyemployer",  // Text - Activities
        BUILDING_NAME: "dfsa_buildingnamenumber",               // Text - Building name/number
        STREET_NAME: "dfsa_streetname",                         // Text - Street name
        DISTRICT: "dfsa_district",                              // Text - District
        CITY: "dfsa_city",                                      // Text - City
        POSTCODE: "dfsa_postcodepobox",                         // Text - Postcode
        TELEPHONE: "dfsa_telephonenumber",                      // Text - Telephone
        CONTACT_PERSON: "dfsa_contactpersonwithinemployer",     // Text - Contact person
        CONTACT_TITLE: "dfsa_positiontitleofcontactperson",     // Text - Contact title
        CONTACT_TELEPHONE: "dfsa_contacttelephonenumber",       // Text - Contact telephone
        CONTACT_EMAIL: "dfsa_contactemailaddress",              // Text - Contact email
        ACTIVITIES_DETAILS: "dfsa_pleaseprovidedetailsofyouractivitieswithn", // Text - Activities details

        // Conditional Fields - Reason for Leaving
        EXPLAIN_REASON: "dfsa_pleaseexplainreasonforleaving",   // Text - Explain reason when "Other"

        // Conditional Fields - Regulated
        REGULATOR_DETAILS: "dfsa_pleaseprovidedetailsoftheregulator"  // Text - Details when "Other" regulator
    };

    // Option Set Values
    var OPTIONS = {
        ACTIVITY_OTHER: 356960008,           // "Other" activity
        ACTIVITY_SELF_EMPLOYED: 356960001,   // "Self Employed" activity
        REASON_OTHER: 356960004,             // "Other" reason for leaving
        REGULATOR_OTHER: 356960087           // "Other" regulator
    };

    // Fields to show when Self Employed is selected
    var SELF_EMPLOYED_FIELDS = [
        FIELDS.ACTIVITIES_UNDERTAKEN,
        FIELDS.BUILDING_NAME,
        FIELDS.STREET_NAME,
        FIELDS.DISTRICT,
        FIELDS.CITY,
        FIELDS.POSTCODE,
        FIELDS.TELEPHONE,
        FIELDS.CONTACT_PERSON,
        FIELDS.CONTACT_TITLE,
        FIELDS.CONTACT_TELEPHONE,
        FIELDS.CONTACT_EMAIL,
        FIELDS.IS_WAS_REGULATED,
        FIELDS.ACTIVITIES_DETAILS
    ];

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (DEBUG && console && console.log) {
            console.log("[AICareerHistoryFormHandler] " + message);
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

    /**
     * Sets visibility for multiple fields
     */
    function setFieldsVisible(formContext, fieldNames, isVisible) {
        fieldNames.forEach(function (fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
    }

    // ============================================
    // SHOW/HIDE LOGIC - ACTIVITY
    // ============================================

    /**
     * Handles the activity dropdown change
     */
    function handleActivityChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateActivityVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on activity selection
     */
    function evaluateActivityVisibility(formContext) {
        var activityValue = getOptionSetValue(formContext, FIELDS.ACTIVITY);

        log("Activity value: " + activityValue);

        // Rule 1: Show explain activity field when "Other" is selected
        var isOther = (activityValue === OPTIONS.ACTIVITY_OTHER);
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, isOther);
        setFieldRequired(formContext, FIELDS.EXPLAIN_ACTIVITY, isOther);

        // Rule 2: Show self-employed fields when "Self Employed" is selected
        var isSelfEmployed = (activityValue === OPTIONS.ACTIVITY_SELF_EMPLOYED);
        setFieldsVisible(formContext, SELF_EMPLOYED_FIELDS, isSelfEmployed);

        // If Self Employed, also evaluate regulated status
        if (isSelfEmployed) {
            evaluateRegulatedVisibility(formContext);
        } else {
            // Hide regulated cascade fields when not self-employed
            setFieldVisible(formContext, FIELDS.PLEASE_SELECT_REGULATOR, false);
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        }
    }

    // ============================================
    // SHOW/HIDE LOGIC - REASON FOR LEAVING
    // ============================================

    /**
     * Handles the reason for leaving dropdown change
     */
    function handleReasonChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateReasonVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on reason for leaving selection
     */
    function evaluateReasonVisibility(formContext) {
        var reasonValue = getOptionSetValue(formContext, FIELDS.REASON_FOR_LEAVING);
        var isOther = (reasonValue === OPTIONS.REASON_OTHER);

        log("Reason for leaving value: " + reasonValue + ", isOther: " + isOther);

        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, isOther);
        setFieldRequired(formContext, FIELDS.EXPLAIN_REASON, isOther);
    }

    // ============================================
    // SHOW/HIDE LOGIC - REGULATED
    // ============================================

    /**
     * Handles the is/was regulated field change
     */
    function handleRegulatedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatedVisibility(formContext);
    }

    /**
     * Evaluates and sets visibility based on regulated status
     */
    function evaluateRegulatedVisibility(formContext) {
        var isRegulated = getBooleanValue(formContext, FIELDS.IS_WAS_REGULATED);

        log("Is/Was Regulated value: " + isRegulated);

        // Show regulator dropdown when Yes is selected
        setFieldVisible(formContext, FIELDS.PLEASE_SELECT_REGULATOR, isRegulated === true);
        setFieldRequired(formContext, FIELDS.PLEASE_SELECT_REGULATOR, isRegulated === true);

        // Cascade to regulator details
        if (isRegulated === true) {
            evaluateRegulatorSelection(formContext);
        } else {
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        }
    }

    /**
     * Handles the regulator selection dropdown change
     */
    function handleRegulatorSelectChange(executionContext) {
        var formContext = executionContext.getFormContext();
        evaluateRegulatorSelection(formContext);
    }

    /**
     * Evaluates and sets visibility based on regulator selection
     */
    function evaluateRegulatorSelection(formContext) {
        var regulatorValue = getOptionSetValue(formContext, FIELDS.PLEASE_SELECT_REGULATOR);
        var isOther = (regulatorValue === OPTIONS.REGULATOR_OTHER);

        log("Please Select Regulator value: " + regulatorValue + ", isOther: " + isOther);

        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, isOther);
        setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, isOther);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Activity conditional fields
        setFieldVisible(formContext, FIELDS.EXPLAIN_ACTIVITY, false);

        // Self-employed fields
        setFieldsVisible(formContext, SELF_EMPLOYED_FIELDS, false);

        // Reason conditional fields
        setFieldVisible(formContext, FIELDS.EXPLAIN_REASON, false);

        // Regulated cascade fields
        setFieldVisible(formContext, FIELDS.PLEASE_SELECT_REGULATOR, false);
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);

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
        evaluateActivityVisibility(formContext);
        evaluateReasonVisibility(formContext);

        log("Initial visibility set.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        // Activity change
        var activityAttr = formContext.getAttribute(FIELDS.ACTIVITY);
        if (activityAttr) {
            activityAttr.addOnChange(handleActivityChange);
            log("Registered onChange for: " + FIELDS.ACTIVITY);
        }

        // Reason for leaving change
        var reasonAttr = formContext.getAttribute(FIELDS.REASON_FOR_LEAVING);
        if (reasonAttr) {
            reasonAttr.addOnChange(handleReasonChange);
            log("Registered onChange for: " + FIELDS.REASON_FOR_LEAVING);
        }

        // Is/Was Regulated change
        var regulatedAttr = formContext.getAttribute(FIELDS.IS_WAS_REGULATED);
        if (regulatedAttr) {
            regulatedAttr.addOnChange(handleRegulatedChange);
            log("Registered onChange for: " + FIELDS.IS_WAS_REGULATED);
        }

        // Please Select Regulator change
        var regulatorSelectAttr = formContext.getAttribute(FIELDS.PLEASE_SELECT_REGULATOR);
        if (regulatorSelectAttr) {
            regulatorSelectAttr.addOnChange(handleRegulatorSelectChange);
            log("Registered onChange for: " + FIELDS.PLEASE_SELECT_REGULATOR);
        }

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== AICareerHistoryFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Set initial visibility based on current values
        setInitialVisibility(formContext);

        log("=== AICareerHistoryFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    AICareerHistoryFormHandler.onLoad = onLoad;
    AICareerHistoryFormHandler.handleActivityChange = handleActivityChange;
    AICareerHistoryFormHandler.handleReasonChange = handleReasonChange;
    AICareerHistoryFormHandler.handleRegulatedChange = handleRegulatedChange;
    AICareerHistoryFormHandler.handleRegulatorSelectChange = handleRegulatorSelectChange;

})();

