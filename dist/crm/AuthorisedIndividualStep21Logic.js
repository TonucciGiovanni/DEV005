/**
 * CRM Web Resource: Authorised Individual - Step 2.1 Main Form Logic
 * Form: Authorised Individual form 21
 * Entity: dfsa_authorised_individual
 * Step: 2.1 Career History (Main Form)
 * 
 * Generated from: Authorised_Individual_Step_2.1_Canonical_Structure.md
 * 
 * NOTE: The main form for Step 2.1 only has 2 file upload fields with no show/hide logic.
 * This script handles file validation and is a placeholder for any future logic.
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Authorised Individual main form
 * 3. Configure Form OnLoad event: AuthorisedIndividualStep21.onLoad
 * 4. Pass execution context as first parameter
 */

var AuthorisedIndividualStep21 = window.AuthorisedIndividualStep21 || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var FIELDS = {
        // File Upload Fields (Always Visible, Required)
        CV_UPLOAD: "dfsa_pleaseuploadthecandidatescurriculumvitae",
        JOB_DESCRIPTION_UPLOAD: "dfsa_pleaseuploadthecandidatesjobdescription"
    };
    
    // Allowed file extensions for uploads
    var ALLOWED_FILE_TYPES = [
        "jpg", "jpeg", "png", "gif",
        "mp4", "mov", "wmv",
        "doc", "docx", "txt", "xlsx", "pdf",
        "pptx"
    ];

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[AuthIndStep21] " + message, data);
            } else {
                console.log("[AuthIndStep21] " + message);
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

    // ============================================================
    // FILE VALIDATION (Client-side reference only)
    // ============================================================
    
    /**
     * Note: File type validation in model-driven apps is typically handled
     * by the platform or via custom validation. This function is provided
     * for reference but may need adjustment based on your specific implementation.
     */
    function validateFileType(fileName) {
        if (!fileName) return true;
        
        var extension = fileName.split('.').pop().toLowerCase();
        var isValid = ALLOWED_FILE_TYPES.indexOf(extension) !== -1;
        
        if (!isValid) {
            log("Invalid file type: " + extension);
        }
        
        return isValid;
    }
    
    function getInvalidFileTypeMessage() {
        return "Invalid file type! Please select only images, videos, documents, xls, or pdf files.\n\nAllowed types: " + ALLOWED_FILE_TYPES.join(", ");
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial state for form fields
     * Note: Based on the canonical structure, there's no show/hide logic
     * for the main form fields - both file uploads are always visible and required
     */
    function setInitialState(formContext) {
        log("Setting initial state...");
        
        // Both file fields are always visible and required
        setFieldVisible(formContext, FIELDS.CV_UPLOAD, true);
        setFieldVisible(formContext, FIELDS.JOB_DESCRIPTION_UPLOAD, true);
        
        setFieldRequired(formContext, FIELDS.CV_UPLOAD, true);
        setFieldRequired(formContext, FIELDS.JOB_DESCRIPTION_UPLOAD, true);
        
        log("Initial state set complete.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    /**
     * Form OnLoad Handler
     * Call this from Form Properties -> Event Handlers -> OnLoad
     * Function: AuthorisedIndividualStep21.onLoad
     * Pass execution context: Yes (checked)
     */
    AuthorisedIndividualStep21.onLoad = function(executionContext) {
        log("=== Authorised Individual Step 2.1 Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        // Set initial state
        setInitialState(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose utility functions for potential use
    AuthorisedIndividualStep21.validateFileType = validateFileType;
    AuthorisedIndividualStep21.ALLOWED_FILE_TYPES = ALLOWED_FILE_TYPES;

})();

