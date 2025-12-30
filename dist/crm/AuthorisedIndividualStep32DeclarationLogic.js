/**
 * CRM Web Resource: Authorised Individual - Step 3.2 Declaration Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 3.2 Declaration
 * 
 * This step handles visibility logic for:
 * - Candidate Declaration section signature/file upload
 * - Authorised Firm Declaration section signature/file upload
 * - "Please provide details" field based on authority basis selection
 * - Representative Office acknowledgments based on function selected
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Authorised Individual form
 * 3. Configure Form OnLoad event: DeclarationHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var DeclarationHandler = window.DeclarationHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;  // Yes option value for Two Options field
    var NO_VALUE = 0;   // No option value for Two Options field
    
    // Authority basis option values
    var AUTHORITY_BASIS_OPTIONS = {
        OTHER: 356960004  // "Other" option
    };
    
    // Function values for showing representative office acknowledgments
    var FUNCTION_OPTIONS = {
        PRINCIPAL_REP: 356960000,
        MLRO_PRINCIPAL_REP: 356960002
    };

    // ============================================================
    // FIELD NAMES
    // ============================================================
    
    var FIELDS = {
        // Candidate Declaration Section
        CANDIDATE_SIGNATURE: "dfsa_signatureofd1aif",
        CANDIDATE_UPLOAD_PREFERRED: "dfsa_ifnoisselectedanelectronicsignaturemustbe",
        CANDIDATE_FILE_UPLOAD: "dfsa_uploadafilecandidate",
        
        // Authorised Firm Declaration Section
        AUTHORITY_BASIS: "dfsa_pleaseselectthebasisofyourauthoritytosign",
        PLEASE_PROVIDE_DETAILS: "dfsa_pleaseprovidedetails",
        FIRM_SIGNATURE: "dfsa_signatureofd2aif",
        FIRM_UPLOAD_PREFERRED: "dfsa_alternativelyisanuploaded",
        FIRM_FILE_UPLOAD: "dfsa_uploadafilecandidate2",
        
        // Representative Office Acknowledgments (conditional on function selected)
        REP_OFFICE_ACKNOWLEDGMENT: "dfsa_iacknowledgethatarepresentativeofficeisper2",
        PRINCIPAL_REP_ACKNOWLEDGMENT: "dfsa_iacknowledgethatasaprincipalrepresentative2",
        
        // Function field (from Step 1.1 - cross-step reference)
        FUNCTION_SELECTED: "dfsa_ai_pleaseindicatethefunctionsthecandidate"
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[Declaration] " + message, data);
            } else {
                console.log("[Declaration] " + message);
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
    
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
            log("Set " + fieldName + " required: " + isRequired);
        }
    }

    // ============================================================
    // SHOW/HIDE LOGIC HANDLERS
    // ============================================================

    /**
     * Q164 - Candidate wants to upload file instead of electronic signature
     * Trigger: dfsa_ifnoisselectedanelectronicsignaturemustbe
     * 
     * Logic:
     * - If Yes (1): Show file upload field, hide signature requirement
     * - If No (0): Hide file upload, require signature
     */
    function handleCandidateUploadPreferredChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.CANDIDATE_UPLOAD_PREFERRED);
        
        log("Candidate upload preferred changed to:", value);
        
        var isYes = (value === YES_VALUE || value === true);
        
        // Show/hide file upload field
        setControlVisible(formContext, FIELDS.CANDIDATE_FILE_UPLOAD, isYes);
        
        // Toggle signature visibility (opposite of upload preference)
        setControlVisible(formContext, FIELDS.CANDIDATE_SIGNATURE, !isYes);
        
        // Set required levels
        setFieldRequired(formContext, FIELDS.CANDIDATE_FILE_UPLOAD, isYes);
        setFieldRequired(formContext, FIELDS.CANDIDATE_SIGNATURE, !isYes);
    }

    /**
     * Q167 - Please select the basis of your authority to sign
     * Trigger: dfsa_pleaseselectthebasisofyourauthoritytosign
     * 
     * Logic:
     * - If "Other" (356960004): Show "Please provide details"
     * - Otherwise: Hide the field
     */
    function handleAuthorityBasisChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.AUTHORITY_BASIS);
        
        log("Authority basis changed to:", value);
        
        var isOther = (value === AUTHORITY_BASIS_OPTIONS.OTHER);
        
        setControlVisible(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, isOther);
        setFieldRequired(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, isOther);
    }

    /**
     * Q171 - Firm wants to upload non-electronic signature
     * Trigger: dfsa_alternativelyisanuploaded
     * 
     * Logic:
     * - If Yes (1): Show file upload field, hide signature requirement
     * - If No (0): Hide file upload, require signature
     */
    function handleFirmUploadPreferredChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FIRM_UPLOAD_PREFERRED);
        
        log("Firm upload preferred changed to:", value);
        
        var isYes = (value === YES_VALUE || value === true);
        
        // Show/hide file upload field
        setControlVisible(formContext, FIELDS.FIRM_FILE_UPLOAD, isYes);
        
        // Toggle signature visibility (opposite of upload preference)
        setControlVisible(formContext, FIELDS.FIRM_SIGNATURE, !isYes);
        
        // Set required levels
        setFieldRequired(formContext, FIELDS.FIRM_FILE_UPLOAD, isYes);
        setFieldRequired(formContext, FIELDS.FIRM_SIGNATURE, !isYes);
    }

    /**
     * Function Selection Handler (Cross-step logic from Step 1.1)
     * Shows/hides representative office acknowledgments based on function
     * 
     * Logic:
     * - If Principal Representative (356960000) OR MLRO/Principal Rep (356960002):
     *   Show both acknowledgment fields
     * - Otherwise: Hide both
     */
    function handleFunctionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var functionValue = getFieldValue(formContext, FIELDS.FUNCTION_SELECTED);
        
        log("Function selected changed to:", functionValue);
        
        var isPrincipalRep = (functionValue === FUNCTION_OPTIONS.PRINCIPAL_REP);
        var isMLROPrincipalRep = (functionValue === FUNCTION_OPTIONS.MLRO_PRINCIPAL_REP);
        var showAcknowledgments = isPrincipalRep || isMLROPrincipalRep;
        
        setControlVisible(formContext, FIELDS.REP_OFFICE_ACKNOWLEDGMENT, showAcknowledgments);
        setControlVisible(formContext, FIELDS.PRINCIPAL_REP_ACKNOWLEDGMENT, showAcknowledgments);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 3.2...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide conditional fields initially
        setControlVisible(formContext, FIELDS.CANDIDATE_FILE_UPLOAD, false);
        setControlVisible(formContext, FIELDS.PLEASE_PROVIDE_DETAILS, false);
        setControlVisible(formContext, FIELDS.FIRM_FILE_UPLOAD, false);
        setControlVisible(formContext, FIELDS.REP_OFFICE_ACKNOWLEDGMENT, false);
        setControlVisible(formContext, FIELDS.PRINCIPAL_REP_ACKNOWLEDGMENT, false);
        
        // Evaluate current values
        handleCandidateUploadPreferredChange(mockContext);
        handleAuthorityBasisChange(mockContext);
        handleFirmUploadPreferredChange(mockContext);
        handleFunctionChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 3.2...");
        
        var handlers = [
            { field: FIELDS.CANDIDATE_UPLOAD_PREFERRED, handler: handleCandidateUploadPreferredChange },
            { field: FIELDS.AUTHORITY_BASIS, handler: handleAuthorityBasisChange },
            { field: FIELDS.FIRM_UPLOAD_PREFERRED, handler: handleFirmUploadPreferredChange },
            { field: FIELDS.FUNCTION_SELECTED, handler: handleFunctionChange }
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
    DeclarationHandler.onLoad = function(executionContext) {
        log("=== Step 3.2 Declaration Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing
    DeclarationHandler.handleCandidateUploadPreferredChange = handleCandidateUploadPreferredChange;
    DeclarationHandler.handleAuthorityBasisChange = handleAuthorityBasisChange;
    DeclarationHandler.handleFirmUploadPreferredChange = handleFirmUploadPreferredChange;
    DeclarationHandler.handleFunctionChange = handleFunctionChange;

})();

