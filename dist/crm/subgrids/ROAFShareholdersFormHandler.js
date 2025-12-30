/**
 * ROAF Shareholders Form Handler
 * CRM Web Resource for show/hide logic on the Ownership Information Shareholders subgrid form
 * 
 * Entity: dfsa_are_ownershipinformationshareholders
 * 
 * Show/Hide Rules:
 * 1. dfsa_typeofshareholder:
 *    - "Corporate entity" (356960000) OR "Publicly listed corporate entity" (356960001) → Show:
 *      - dfsa_are_ois_pleasetickifentityisin
 *    - "Natural person" (356960002) → Show:
 *      - dfsa_are_ois_pleasetickifnaturalpersonisreside
 *      - dfsa_are_ois_pleasetickifnaturalpersonisadfsa
 * 
 * 2. dfsa_are_ois_nameofshareholder:
 *    - When field is not empty → Show: dfsa_are_ois_pleasetickifshareholderisals
 * 
 * Attach this handler to both Quick Create and Main forms:
 * - Form OnLoad: ROAFShareholdersFormHandler.onLoad
 */

var ROAFShareholdersFormHandler = window.ROAFShareholdersFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true;

    var FIELDS = {
        // Trigger fields
        TYPE_OF_SHAREHOLDER: "dfsa_typeofshareholder",
        NAME_OF_SHAREHOLDER: "dfsa_are_ois_nameofshareholder",

        // Conditional fields - shown for Corporate/Publicly listed
        ENTITY_IS_IN: "dfsa_are_ois_pleasetickifentityisin",

        // Conditional fields - shown for Natural person
        NATURAL_PERSON_RESIDE: "dfsa_are_ois_pleasetickifnaturalpersonisreside",
        NATURAL_PERSON_DFSA: "dfsa_are_ois_pleasetickifnaturalpersonisadfsa",

        // Conditional field - shown when name is not empty
        SHAREHOLDER_IS_ALS: "dfsa_are_ois_pleasetickifshareholderisals"
    };

    var SHAREHOLDER_TYPE = {
        CORPORATE_ENTITY: 356960000,
        PUBLICLY_LISTED: 356960001,
        NATURAL_PERSON: 356960002
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[ROAF-SH] " + message, data);
            } else {
                console.log("[ROAF-SH] " + message);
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
     * Handles visibility based on "Type of Shareholder" picklist
     */
    function handleShareholderTypeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.TYPE_OF_SHAREHOLDER);

        log("Type of Shareholder value: " + value + " (type: " + typeof value + ")");

        // Hide all conditional fields first
        setFieldVisible(formContext, FIELDS.ENTITY_IS_IN, false);
        setFieldVisible(formContext, FIELDS.NATURAL_PERSON_RESIDE, false);
        setFieldVisible(formContext, FIELDS.NATURAL_PERSON_DFSA, false);

        if (value == SHAREHOLDER_TYPE.CORPORATE_ENTITY || value == SHAREHOLDER_TYPE.PUBLICLY_LISTED) {
            // Corporate entity or Publicly listed corporate entity
            log("Shareholder is Corporate/Publicly Listed - showing entity field");
            setFieldVisible(formContext, FIELDS.ENTITY_IS_IN, true);
        } else if (value == SHAREHOLDER_TYPE.NATURAL_PERSON) {
            // Natural person
            log("Shareholder is Natural Person - showing natural person fields");
            setFieldVisible(formContext, FIELDS.NATURAL_PERSON_RESIDE, true);
            setFieldVisible(formContext, FIELDS.NATURAL_PERSON_DFSA, true);
        } else {
            log("No shareholder type selected - all conditional fields hidden");
        }
    }

    /**
     * Handles visibility based on "Name of Shareholder" field (not empty)
     */
    function handleShareholderNameChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.NAME_OF_SHAREHOLDER);

        log("Name of Shareholder value: " + value);

        // Show the checkbox if name is not empty
        var hasName = (value !== null && value !== undefined && value.toString().trim() !== "");

        log("Has shareholder name: " + hasName);

        setFieldVisible(formContext, FIELDS.SHAREHOLDER_IS_ALS, hasName);
    }

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Type of shareholder conditional fields
        setFieldVisible(formContext, FIELDS.ENTITY_IS_IN, false);
        setFieldVisible(formContext, FIELDS.NATURAL_PERSON_RESIDE, false);
        setFieldVisible(formContext, FIELDS.NATURAL_PERSON_DFSA, false);

        // Name conditional field
        setFieldVisible(formContext, FIELDS.SHAREHOLDER_IS_ALS, false);

        log("All conditional fields hidden.");
    }

    /**
     * Evaluates all visibility rules based on current field values
     */
    function evaluateAllVisibility(formContext) {
        log("Evaluating visibility rules...");

        var executionContext = { getFormContext: function () { return formContext; } };

        handleShareholderTypeChange(executionContext);
        handleShareholderNameChange(executionContext);

        log("Visibility evaluation complete.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var handlers = [
            { field: FIELDS.TYPE_OF_SHAREHOLDER, handler: handleShareholderTypeChange },
            { field: FIELDS.NAME_OF_SHAREHOLDER, handler: handleShareholderNameChange }
        ];

        handlers.forEach(function (h) {
            var attribute = formContext.getAttribute(h.field);
            if (attribute) {
                attribute.addOnChange(h.handler);
                log("Registered onChange for: " + h.field);
            } else {
                log("Warning: Could not register onChange for: " + h.field + " (field not found)");
            }
        });

        log("Event handlers registered.");
    }

    /**
     * Main onLoad handler
     */
    function onLoad(executionContext) {
        log("=== ROAFShareholdersFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Register event handlers
        registerEventHandlers(formContext);

        // Evaluate visibility based on current values
        evaluateAllVisibility(formContext);

        log("=== ROAFShareholdersFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    ROAFShareholdersFormHandler.onLoad = onLoad;
    ROAFShareholdersFormHandler.handleShareholderTypeChange = handleShareholderTypeChange;
    ROAFShareholdersFormHandler.handleShareholderNameChange = handleShareholderNameChange;

})();

