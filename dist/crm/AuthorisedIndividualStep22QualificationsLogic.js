/**
 * CRM Web Resource: Authorised Individual - Step 2.2 Applicant Qualifications Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 2.2 Applicant Qualifications (Education and Professional Qualifications)
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM (Type: JavaScript)
 *    Name: dfsa_AuthorisedIndividualStep22QualificationsLogic
 * 2. Add to the Authorised Individual form as a Form Library
 * 3. Configure Form OnLoad event: QualificationsHandler.onLoad
 * 4. Pass execution context as first parameter: YES
 * 
 * SHOW/HIDE RULES (6 Total):
 * Rule 1: Higher Education Subgrid - Show when Q93 = Yes
 * Rule 2: Professional Qualification Subgrid - Show when Q95 = Yes
 * Rule 3: Other Qualifications Subgrid - Show when Q98 = Yes
 * Rule 4: Professional Memberships Subgrid - Show when Q101 = Yes
 * Rule 5: DIFC Experience (Mutually Exclusive) - Q103
 * Rule 6: Similar Role Experience (Mutually Exclusive) - Q106
 */

var QualificationsHandler = window.QualificationsHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;   // Yes option value for Two Options field
    var NO_VALUE = 0;    // No option value for Two Options field
    var DEBUG = true;    // Set to false in production

    // ============================================================
    // FIELD NAMES
    // ============================================================
    
    var FIELDS = {
        // Section 3: Higher Education
        HAS_HIGHER_EDUCATION: "dfsa_doesthecandidatehaveanyhighereducationalawa",
        
        // Section 4: Professional Qualifications
        HAS_PROFESSIONAL_QUALIFICATIONS: "dfsa_doesthecandidatehaveanyprofessionalqualifica",
        
        // Section 5: Other Qualifications
        HAS_OTHER_QUALIFICATIONS: "dfsa_doesthecandidatehaveanyotherrelevantqualifi",
        
        // Section 6: Professional Memberships
        HAS_PROFESSIONAL_MEMBERSHIPS: "dfsa_doesthecandidatehaveanycurrentprofession22",
        
        // Section 7: Work Experience - DIFC
        WORKED_IN_DIFC: "dfsa_hasthecandidatepreviouslyworkedinthedifc",
        DIFC_EXPERIENCE_OVERVIEW: "dfsa_pleaseprovideanoverviewofdifcexperience",
        DIFC_KNOWLEDGE_EXPLANATION: "dfsa_pleaseexplainhowthecandidatewillobtainrelev",
        
        // Section 7: Work Experience - Similar Role
        WORKED_IN_SIMILAR_ROLE: "dfsa_hasthecandidatepreviouslyworkedinasimilarr",
        YEARS_EXPERIENCE: "dfsa_howmanyyearsexperiencedoesthecandidatehave",
        EXPERIENCE_ACQUISITION: "dfsa_howwillthecandidateobtaintherelevantexperie"
    };

    // ============================================================
    // SUBGRID NAMES
    // ============================================================
    
    var SUBGRIDS = {
        HIGHER_EDUCATION: "Subgrid_new_1",
        PROFESSIONAL_QUALIFICATIONS: "Subgrid_new_2",
        OTHER_QUALIFICATIONS: "Subgrid_new_3",
        PROFESSIONAL_MEMBERSHIPS: "Subgrid_new_4"
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[Qualifications] " + message, data);
            } else {
                console.log("[Qualifications] " + message);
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
        } else {
            log("Attribute not found for required: " + fieldName);
        }
    }

    function setControlVisible(formContext, controlName, isVisible) {
        var control = formContext.getControl(controlName);
        if (control) {
            control.setVisible(isVisible);
            log("Set control " + controlName + " visible: " + isVisible);
        } else {
            log("Control not found: " + controlName);
        }
    }

    function isYes(value) {
        return value === YES_VALUE || value === true;
    }

    function isNo(value) {
        return value === NO_VALUE || value === false;
    }

    // ============================================================
    // SHOW/HIDE LOGIC HANDLERS
    // ============================================================

    /**
     * Rule 1: Higher Education Subgrid
     * Trigger: dfsa_doesthecandidatehaveanyhighereducationalawa
     * Show Subgrid_new_1 when Yes, hide when No
     */
    function handleHigherEducationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HAS_HIGHER_EDUCATION);
        
        log("Higher Education (Q93) changed to:", value);
        
        setControlVisible(formContext, SUBGRIDS.HIGHER_EDUCATION, isYes(value));
    }

    /**
     * Rule 2: Professional Qualification Subgrid
     * Trigger: dfsa_doesthecandidatehaveanyprofessionalqualifica
     * Show Subgrid_new_2 when Yes, hide when No
     */
    function handleProfessionalQualificationsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HAS_PROFESSIONAL_QUALIFICATIONS);
        
        log("Professional Qualifications (Q95) changed to:", value);
        
        setControlVisible(formContext, SUBGRIDS.PROFESSIONAL_QUALIFICATIONS, isYes(value));
    }

    /**
     * Rule 3: Other Qualifications Subgrid
     * Trigger: dfsa_doesthecandidatehaveanyotherrelevantqualifi
     * Show Subgrid_new_3 when Yes, hide when No
     */
    function handleOtherQualificationsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HAS_OTHER_QUALIFICATIONS);
        
        log("Other Qualifications (Q98) changed to:", value);
        
        setControlVisible(formContext, SUBGRIDS.OTHER_QUALIFICATIONS, isYes(value));
    }

    /**
     * Rule 4: Professional Memberships Subgrid
     * Trigger: dfsa_doesthecandidatehaveanycurrentprofession22
     * Show Subgrid_new_4 when Yes, hide when No
     */
    function handleProfessionalMembershipsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HAS_PROFESSIONAL_MEMBERSHIPS);
        
        log("Professional Memberships (Q101) changed to:", value);
        
        setControlVisible(formContext, SUBGRIDS.PROFESSIONAL_MEMBERSHIPS, isYes(value));
    }

    /**
     * Rule 5: DIFC Experience (Mutually Exclusive)
     * Trigger: dfsa_hasthecandidatepreviouslyworkedinthedifc
     * 
     * Yes: Show overview field, hide knowledge explanation
     * No:  Hide overview field, show knowledge explanation
     */
    function handleDIFCExperienceChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.WORKED_IN_DIFC);
        
        log("DIFC Experience (Q103) changed to:", value);
        
        if (isYes(value)) {
            // Yes - Show overview, hide how-to-obtain
            setFieldVisible(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, true);
            setFieldRequired(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, true);
            setFieldVisible(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, false);
            setFieldRequired(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, false);
        } else if (isNo(value)) {
            // No - Hide overview, show how-to-obtain
            setFieldVisible(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, false);
            setFieldRequired(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, false);
            setFieldVisible(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, true);
            setFieldRequired(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, true);
        } else {
            // Null - Hide both
            setFieldVisible(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, false);
            setFieldRequired(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, false);
            setFieldVisible(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, false);
            setFieldRequired(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, false);
        }
    }

    /**
     * Rule 6: Similar Role Experience (Mutually Exclusive)
     * Trigger: dfsa_hasthecandidatepreviouslyworkedinasimilarr
     * 
     * Yes: Show years experience dropdown, hide how-to-obtain
     * No:  Hide years experience, show how-to-obtain
     */
    function handleSimilarRoleExperienceChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.WORKED_IN_SIMILAR_ROLE);
        
        log("Similar Role Experience (Q106) changed to:", value);
        
        if (isYes(value)) {
            // Yes - Show years experience, hide how-to-obtain
            setFieldVisible(formContext, FIELDS.YEARS_EXPERIENCE, true);
            setFieldRequired(formContext, FIELDS.YEARS_EXPERIENCE, true);
            setFieldVisible(formContext, FIELDS.EXPERIENCE_ACQUISITION, false);
            setFieldRequired(formContext, FIELDS.EXPERIENCE_ACQUISITION, false);
        } else if (isNo(value)) {
            // No - Hide years experience, show how-to-obtain
            setFieldVisible(formContext, FIELDS.YEARS_EXPERIENCE, false);
            setFieldRequired(formContext, FIELDS.YEARS_EXPERIENCE, false);
            setFieldVisible(formContext, FIELDS.EXPERIENCE_ACQUISITION, true);
            setFieldRequired(formContext, FIELDS.EXPERIENCE_ACQUISITION, true);
        } else {
            // Null - Hide both
            setFieldVisible(formContext, FIELDS.YEARS_EXPERIENCE, false);
            setFieldRequired(formContext, FIELDS.YEARS_EXPERIENCE, false);
            setFieldVisible(formContext, FIELDS.EXPERIENCE_ACQUISITION, false);
            setFieldRequired(formContext, FIELDS.EXPERIENCE_ACQUISITION, false);
        }
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 2.2...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide all conditional elements initially
        setControlVisible(formContext, SUBGRIDS.HIGHER_EDUCATION, false);
        setControlVisible(formContext, SUBGRIDS.PROFESSIONAL_QUALIFICATIONS, false);
        setControlVisible(formContext, SUBGRIDS.OTHER_QUALIFICATIONS, false);
        setControlVisible(formContext, SUBGRIDS.PROFESSIONAL_MEMBERSHIPS, false);
        setFieldVisible(formContext, FIELDS.DIFC_EXPERIENCE_OVERVIEW, false);
        setFieldVisible(formContext, FIELDS.DIFC_KNOWLEDGE_EXPLANATION, false);
        setFieldVisible(formContext, FIELDS.YEARS_EXPERIENCE, false);
        setFieldVisible(formContext, FIELDS.EXPERIENCE_ACQUISITION, false);
        
        // Evaluate current values
        handleHigherEducationChange(mockContext);
        handleProfessionalQualificationsChange(mockContext);
        handleOtherQualificationsChange(mockContext);
        handleProfessionalMembershipsChange(mockContext);
        handleDIFCExperienceChange(mockContext);
        handleSimilarRoleExperienceChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 2.2...");
        
        var handlers = [
            { field: FIELDS.HAS_HIGHER_EDUCATION, handler: handleHigherEducationChange },
            { field: FIELDS.HAS_PROFESSIONAL_QUALIFICATIONS, handler: handleProfessionalQualificationsChange },
            { field: FIELDS.HAS_OTHER_QUALIFICATIONS, handler: handleOtherQualificationsChange },
            { field: FIELDS.HAS_PROFESSIONAL_MEMBERSHIPS, handler: handleProfessionalMembershipsChange },
            { field: FIELDS.WORKED_IN_DIFC, handler: handleDIFCExperienceChange },
            { field: FIELDS.WORKED_IN_SIMILAR_ROLE, handler: handleSimilarRoleExperienceChange }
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
     * Configure in CRM Form Properties:
     * - Library: dfsa_AuthorisedIndividualStep22QualificationsLogic
     * - Function: QualificationsHandler.onLoad
     * - Pass execution context: Yes
     */
    QualificationsHandler.onLoad = function(executionContext) {
        log("=== Step 2.2 Applicant Qualifications Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing/debugging
    QualificationsHandler.handleHigherEducationChange = handleHigherEducationChange;
    QualificationsHandler.handleProfessionalQualificationsChange = handleProfessionalQualificationsChange;
    QualificationsHandler.handleOtherQualificationsChange = handleOtherQualificationsChange;
    QualificationsHandler.handleProfessionalMembershipsChange = handleProfessionalMembershipsChange;
    QualificationsHandler.handleDIFCExperienceChange = handleDIFCExperienceChange;
    QualificationsHandler.handleSimilarRoleExperienceChange = handleSimilarRoleExperienceChange;

})();

