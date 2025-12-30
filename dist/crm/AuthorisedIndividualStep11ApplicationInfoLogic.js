/**
 * CRM Web Resource: Authorised Individual - Step 1.1 Application Information Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 1.1 Application Information
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM (Type: JavaScript)
 *    Name: dfsa_AuthorisedIndividualStep11ApplicationInfoLogic
 * 2. Add to the Authorised Individual form as a Form Library
 * 3. Configure Form OnLoad event: ApplicationInfoHandler.onLoad
 * 4. Pass execution context as first parameter: YES
 * 
 * SHOW/HIDE RULES (9 Total):
 * Rule 1: Representative Office Application - Q7/Q8
 * Rule 2: Previous AI Status - Candidate Selection
 * Rule 3: Name Change Details - Q14
 * Rule 4: Previous Address (Residency Duration) - Q19
 * Rule 5: Proposed Starting Date - Q21
 * Rule 6: Licensed Function Selection - Q22/Q24/Q25
 * Rule 7: Mandatory Licensed Function (Mutually Exclusive)
 * Rule 8: Previous Licence/Registration - Q27
 * Rule 9: Regulator Other Selection
 */

var ApplicationInfoHandler = window.ApplicationInfoHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;   // Yes option value for Two Options field
    var NO_VALUE = 0;    // No option value for Two Options field
    var DEBUG = true;    // Set to false in production

    // Licensed Function Option Values
    var LICENSED_FUNCTION = {
        LICENSED_DIRECTOR: 1,
        LICENSED_PARTNER: 2,
        SENIOR_MANAGER: 3,
        RESPONSIBLE_OFFICER: 4
    };

    // Residency Duration Option Values
    var RESIDENCY_DURATION = {
        LESS_THAN_3_YEARS: 612320000
    };

    // Regulator Option Values
    var REGULATOR_OPTIONS = {
        OTHER: 356960087
    };

    // ============================================================
    // FIELD NAMES
    // ============================================================
    
    var FIELDS = {
        // Representative Office Application (Rule 1)
        IS_REP_OFFICE_APPLICATION: "dfsa_ai_isthecandidateapplyingonbehalfofarepres",
        REP_OFFICE_FUNCTIONS: "dfsa_ai_pleaseindicatethefunctionsthecandidate",
        
        // Previous AI Status (Rule 2)
        PREVIOUSLY_HELD_AI_STATUS: "dfsa_hasthecandidatepreviouslyheldauthorisedindiv",
        SELECT_CANDIDATE: "cr5f7_pleaseselectcandidateup",
        APPLYING_AS_MLRO: "cr5f7_areyouapplyingasanmlro",
        
        // Name Change Details (Rule 3)
        USED_OTHER_NAMES: "dfsa_hasthecandidateeverusedothernamesorchanged",
        STATE_OTHER_NAMES: "dfsa_stateothernames",
        NAME_IN_NATIVE_LANGUAGE: "dfsa_nameinnativelanguageifapplicable",
        DATE_NAME_CHANGED: "cr5f7_datenamechanged1",
        REASON_FOR_NAME_CHANGE: "dfsa_reasonforchangeofname",
        
        // Address and Contact (Rule 4)
        RESIDENCY_DURATION: "cr5f7_howlonghasthecandidateresidedattheabov",
        PREVIOUS_ADDRESS: "dfsa_buildingnamenumber",
        PREVIOUS_POSTCODE: "dfsa_postcode_pobox",
        PREVIOUS_COUNTRY: "dfsa_country2",
        
        // Proposed Starting Date (Rule 5)
        HAS_PROPOSED_START_DATE: "new_ai_doyouhaveproposedstartingdate",
        PROPOSED_START_DATE: "cr5f7_whatisthecandidatesproposedstartingdate",
        PLEASE_EXPLAIN_NO_DATE: "new_ai_pleaseexplain",
        
        // Licensed Functions (Rule 6)
        LICENSED_FUNCTION: "dfsa_pleaseselectthelicensedfunctiontobecarried",
        MANDATORY_LICENSED_FUNCTIONS: "dfsa_pleaseindicateifthecandidatewillalsocarryo",
        EXECUTIVE_TYPE: "dfsa_ai_willthecandidatebeanexecutiveornonexecu",
        
        // Responsibility Confirmation Fields (Rule 6 - Responsible Officer)
        SIGNIFICANT_RESPONSIBILITY: "cr5f7_theapplicanthassignificantresponsibilityfort",
        SIGNIFICANT_INFLUENCE: "cr5f7_theapplicantexercisesasignificantinfluenceon",
        NOT_EMPLOYEE: "cr5f7_theapplicantisnotanemployeeoftheauthorised",
        
        // Mandatory Functions (Rule 7)
        ML_SEO: "dfsa_ml_seniorexecutiveofficer",
        ML_FINANCE: "dfsa_ml_financeofficer",
        ML_COMPLIANCE: "dfsa_ml_complianceofficer1",
        ML_MLRO: "dfsa_ml_moneylaunderingreportingofficer",
        ML_NO_MANDATORY: "dfsa_ml_nomandatoryfunction",
        
        // Previous Licence (Rule 8)
        HOLDS_PREVIOUS_LICENCE: "dfsa_doesthecandidateholdorhaspreviouslyheldin",
        REGULATOR: "dfsa_regulator",
        DATE_STARTED: "dfsa_datestarted",
        REGULATOR_DETAILS: "dfsa_regulatorrownumberinq28pleaseprovidedet",
        
        // Principal Rep MLRO Question
        PRINCIPAL_REP_MLRO: "new_ai_willthecandidateapplyingforprincipalrepre"
    };

    // ============================================================
    // SECTION NAMES
    // ============================================================
    
    var SECTIONS = {
        LICENSED_FUNCTIONS: "Licensed_Functions",
        PREVIOUS_ADDRESS: "previous_address",
        REGULATORY_HISTORY: "career_history_matrix_1"
    };

    // ============================================================
    // SUBGRID NAMES
    // ============================================================
    
    var SUBGRIDS = {
        LICENSE_DETAILS: "License_Details"
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[ApplicationInfo] " + message, data);
            } else {
                console.log("[ApplicationInfo] " + message);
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

    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                log("Set section " + sectionName + " visible: " + isVisible);
                return true;
            }
        }
        // Try finding section across all tabs
        formContext.ui.tabs.forEach(function(tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                log("Set section " + sectionName + " visible: " + isVisible);
            }
        });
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
     * Rule 1: Representative Office Application
     * Trigger: dfsa_ai_isthecandidateapplyingonbehalfofarepres
     * 
     * Yes: Show Rep Office function field (Q8), Hide Licensed Functions section
     * No:  Hide Rep Office function field, Show Licensed Functions section
     */
    function handleRepOfficeApplicationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.IS_REP_OFFICE_APPLICATION);
        
        log("Rep Office Application (Q7) changed to:", value);
        
        if (isYes(value)) {
            // Show Rep Office function selector, hide Licensed Functions
            setFieldVisible(formContext, FIELDS.REP_OFFICE_FUNCTIONS, true);
            setFieldRequired(formContext, FIELDS.REP_OFFICE_FUNCTIONS, true);
            setSectionVisible(formContext, null, SECTIONS.LICENSED_FUNCTIONS, false);
        } else {
            // Hide Rep Office function selector, show Licensed Functions
            setFieldVisible(formContext, FIELDS.REP_OFFICE_FUNCTIONS, false);
            setFieldRequired(formContext, FIELDS.REP_OFFICE_FUNCTIONS, false);
            setSectionVisible(formContext, null, SECTIONS.LICENSED_FUNCTIONS, true);
        }
    }

    /**
     * Rule 2: Previous AI Status - Candidate Selection
     * Trigger: dfsa_hasthecandidatepreviouslyheldauthorisedindiv
     * 
     * Yes: Show candidate selection dropdown
     * No:  Hide candidate selection dropdown
     */
    function handlePreviousAIStatusChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.PREVIOUSLY_HELD_AI_STATUS);
        
        log("Previously Held AI Status (Q9) changed to:", value);
        
        setFieldVisible(formContext, FIELDS.SELECT_CANDIDATE, isYes(value));
    }

    /**
     * Rule 3: Name Change Details
     * Trigger: dfsa_hasthecandidateeverusedothernamesorchanged
     * 
     * Yes: Show name change detail fields
     * No:  Hide name change detail fields
     */
    function handleNameChangeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.USED_OTHER_NAMES);
        
        log("Used Other Names (Q14) changed to:", value);
        
        var showDetails = isYes(value);
        
        setFieldVisible(formContext, FIELDS.STATE_OTHER_NAMES, showDetails);
        setFieldVisible(formContext, FIELDS.NAME_IN_NATIVE_LANGUAGE, showDetails);
        setFieldVisible(formContext, FIELDS.DATE_NAME_CHANGED, showDetails);
        setFieldVisible(formContext, FIELDS.REASON_FOR_NAME_CHANGE, showDetails);
        
        // Make fields required when shown
        setFieldRequired(formContext, FIELDS.STATE_OTHER_NAMES, showDetails);
        setFieldRequired(formContext, FIELDS.DATE_NAME_CHANGED, showDetails);
        setFieldRequired(formContext, FIELDS.REASON_FOR_NAME_CHANGE, showDetails);
    }

    /**
     * Rule 4: Previous Address (Residency Duration)
     * Trigger: cr5f7_howlonghasthecandidateresidedattheabov
     * 
     * Less than 3 years (612320000): Show previous address section
     * Other values: Hide previous address section
     */
    function handleResidencyDurationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.RESIDENCY_DURATION);
        
        log("Residency Duration (Q19) changed to:", value);
        
        var showPreviousAddress = (value === RESIDENCY_DURATION.LESS_THAN_3_YEARS);
        
        setSectionVisible(formContext, null, SECTIONS.PREVIOUS_ADDRESS, showPreviousAddress);
        
        // Also control individual fields if section not working
        setFieldVisible(formContext, FIELDS.PREVIOUS_ADDRESS, showPreviousAddress);
        setFieldVisible(formContext, FIELDS.PREVIOUS_POSTCODE, showPreviousAddress);
        setFieldVisible(formContext, FIELDS.PREVIOUS_COUNTRY, showPreviousAddress);
    }

    /**
     * Rule 5: Proposed Starting Date
     * Trigger: new_ai_doyouhaveproposedstartingdate
     * 
     * Yes: Show date field, hide explanation
     * No:  Hide date field, show explanation
     */
    function handleProposedStartDateChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HAS_PROPOSED_START_DATE);
        
        log("Has Proposed Start Date (Q21) changed to:", value);
        
        if (isYes(value)) {
            setFieldVisible(formContext, FIELDS.PROPOSED_START_DATE, true);
            setFieldRequired(formContext, FIELDS.PROPOSED_START_DATE, true);
            setFieldVisible(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, false);
            setFieldRequired(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, false);
        } else if (isNo(value)) {
            setFieldVisible(formContext, FIELDS.PROPOSED_START_DATE, false);
            setFieldRequired(formContext, FIELDS.PROPOSED_START_DATE, false);
            setFieldVisible(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, true);
            setFieldRequired(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, true);
        } else {
            // Null - hide both
            setFieldVisible(formContext, FIELDS.PROPOSED_START_DATE, false);
            setFieldRequired(formContext, FIELDS.PROPOSED_START_DATE, false);
            setFieldVisible(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, false);
            setFieldRequired(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, false);
        }
    }

    /**
     * Rule 6: Licensed Function Selection
     * Trigger: dfsa_pleaseselectthelicensedfunctiontobecarried
     * 
     * Director/Partner (1,2): Show Q24 (mandatory functions), Q25 (executive type)
     * Senior Manager (3): Show Q24 only
     * Responsible Officer (4): Show Q26-Q28 (responsibility confirmation)
     * No value: Show Q24 only
     */
    function handleLicensedFunctionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.LICENSED_FUNCTION);
        
        log("Licensed Function (Q22) changed to:", value);
        
        // Default: hide all conditional fields
        setFieldVisible(formContext, FIELDS.MANDATORY_LICENSED_FUNCTIONS, false);
        setFieldVisible(formContext, FIELDS.EXECUTIVE_TYPE, false);
        setFieldVisible(formContext, FIELDS.SIGNIFICANT_RESPONSIBILITY, false);
        setFieldVisible(formContext, FIELDS.SIGNIFICANT_INFLUENCE, false);
        setFieldVisible(formContext, FIELDS.NOT_EMPLOYEE, false);
        
        // Also hide mandatory function checkboxes initially
        setFieldVisible(formContext, FIELDS.ML_SEO, false);
        setFieldVisible(formContext, FIELDS.ML_FINANCE, false);
        setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, false);
        setFieldVisible(formContext, FIELDS.ML_MLRO, false);
        setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, false);
        
        if (value === LICENSED_FUNCTION.LICENSED_DIRECTOR || value === LICENSED_FUNCTION.LICENSED_PARTNER) {
            // Director or Partner - Show mandatory functions and executive type
            setFieldVisible(formContext, FIELDS.MANDATORY_LICENSED_FUNCTIONS, true);
            setFieldVisible(formContext, FIELDS.EXECUTIVE_TYPE, true);
            showMandatoryFunctionCheckboxes(formContext);
        } else if (value === LICENSED_FUNCTION.SENIOR_MANAGER) {
            // Senior Manager - Show mandatory functions only
            setFieldVisible(formContext, FIELDS.MANDATORY_LICENSED_FUNCTIONS, true);
            showMandatoryFunctionCheckboxes(formContext);
        } else if (value === LICENSED_FUNCTION.RESPONSIBLE_OFFICER) {
            // Responsible Officer - Show responsibility confirmation fields
            setFieldVisible(formContext, FIELDS.SIGNIFICANT_RESPONSIBILITY, true);
            setFieldVisible(formContext, FIELDS.SIGNIFICANT_INFLUENCE, true);
            setFieldVisible(formContext, FIELDS.NOT_EMPLOYEE, true);
        } else {
            // No value - Show mandatory functions (default behavior)
            setFieldVisible(formContext, FIELDS.MANDATORY_LICENSED_FUNCTIONS, true);
            showMandatoryFunctionCheckboxes(formContext);
        }
    }

    /**
     * Helper: Show mandatory function checkboxes
     */
    function showMandatoryFunctionCheckboxes(formContext) {
        setFieldVisible(formContext, FIELDS.ML_SEO, true);
        setFieldVisible(formContext, FIELDS.ML_FINANCE, true);
        setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, true);
        setFieldVisible(formContext, FIELDS.ML_MLRO, true);
        setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, true);
    }

    /**
     * Rule 7: Mandatory Licensed Function (Mutually Exclusive)
     * When one checkbox is selected, hide incompatible options
     * 
     * SEO checked → Hide Finance, Compliance, MLRO, No mandatory
     * Finance checked → Hide SEO, Compliance, MLRO, No mandatory
     * Compliance checked → Hide SEO, Finance, No mandatory (MLRO visible - can coexist)
     * MLRO checked → Hide SEO, Finance, No mandatory (Compliance visible - can coexist)
     */
    function handleMandatoryFunctionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        
        var seoChecked = isYes(getFieldValue(formContext, FIELDS.ML_SEO));
        var financeChecked = isYes(getFieldValue(formContext, FIELDS.ML_FINANCE));
        var complianceChecked = isYes(getFieldValue(formContext, FIELDS.ML_COMPLIANCE));
        var mlroChecked = isYes(getFieldValue(formContext, FIELDS.ML_MLRO));
        var noMandatoryChecked = isYes(getFieldValue(formContext, FIELDS.ML_NO_MANDATORY));
        
        log("Mandatory Function Change - SEO:" + seoChecked + ", Finance:" + financeChecked + 
            ", Compliance:" + complianceChecked + ", MLRO:" + mlroChecked + ", NoMandatory:" + noMandatoryChecked);
        
        // Reset all to visible first
        setFieldVisible(formContext, FIELDS.ML_SEO, true);
        setFieldVisible(formContext, FIELDS.ML_FINANCE, true);
        setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, true);
        setFieldVisible(formContext, FIELDS.ML_MLRO, true);
        setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, true);
        
        if (seoChecked) {
            // SEO is exclusive - hide all others
            setFieldVisible(formContext, FIELDS.ML_FINANCE, false);
            setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, false);
            setFieldVisible(formContext, FIELDS.ML_MLRO, false);
            setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, false);
        } else if (financeChecked) {
            // Finance is exclusive - hide all others
            setFieldVisible(formContext, FIELDS.ML_SEO, false);
            setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, false);
            setFieldVisible(formContext, FIELDS.ML_MLRO, false);
            setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, false);
        } else if (complianceChecked || mlroChecked) {
            // Compliance and MLRO can coexist - hide SEO, Finance, No mandatory
            setFieldVisible(formContext, FIELDS.ML_SEO, false);
            setFieldVisible(formContext, FIELDS.ML_FINANCE, false);
            setFieldVisible(formContext, FIELDS.ML_NO_MANDATORY, false);
            // Keep Compliance and MLRO visible
        } else if (noMandatoryChecked) {
            // No mandatory - hide all others
            setFieldVisible(formContext, FIELDS.ML_SEO, false);
            setFieldVisible(formContext, FIELDS.ML_FINANCE, false);
            setFieldVisible(formContext, FIELDS.ML_COMPLIANCE, false);
            setFieldVisible(formContext, FIELDS.ML_MLRO, false);
        }
    }

    /**
     * Rule 8: Previous Licence/Registration
     * Trigger: dfsa_doesthecandidateholdorhaspreviouslyheldin
     * 
     * Yes: Show regulator fields and licence details subgrid
     * No:  Hide all licence-related fields
     */
    function handlePreviousLicenceChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.HOLDS_PREVIOUS_LICENCE);
        
        log("Holds Previous Licence (Q27) changed to:", value);
        
        var showLicence = isYes(value);
        
        setFieldVisible(formContext, FIELDS.REGULATOR, showLicence);
        setFieldVisible(formContext, FIELDS.DATE_STARTED, showLicence);
        setSectionVisible(formContext, null, SECTIONS.REGULATORY_HISTORY, showLicence);
        setControlVisible(formContext, SUBGRIDS.LICENSE_DETAILS, showLicence);
        
        // Hide regulator details (will be shown by Rule 9 if needed)
        if (!showLicence) {
            setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        } else {
            // Re-evaluate regulator selection
            handleRegulatorChange(executionContext);
        }
    }

    /**
     * Rule 9: Regulator - Other Selection
     * Trigger: dfsa_regulator
     * 
     * Other (356960087): Show details field
     * Other values: Hide details field
     */
    function handleRegulatorChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.REGULATOR);
        
        log("Regulator changed to:", value);
        
        var isOther = (value === REGULATOR_OPTIONS.OTHER);
        
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, isOther);
        setFieldRequired(formContext, FIELDS.REGULATOR_DETAILS, isOther);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 1.1...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide all conditional elements initially
        setFieldVisible(formContext, FIELDS.REP_OFFICE_FUNCTIONS, false);
        setFieldVisible(formContext, FIELDS.SELECT_CANDIDATE, false);
        setFieldVisible(formContext, FIELDS.STATE_OTHER_NAMES, false);
        setFieldVisible(formContext, FIELDS.NAME_IN_NATIVE_LANGUAGE, false);
        setFieldVisible(formContext, FIELDS.DATE_NAME_CHANGED, false);
        setFieldVisible(formContext, FIELDS.REASON_FOR_NAME_CHANGE, false);
        setFieldVisible(formContext, FIELDS.PREVIOUS_ADDRESS, false);
        setFieldVisible(formContext, FIELDS.PREVIOUS_POSTCODE, false);
        setFieldVisible(formContext, FIELDS.PREVIOUS_COUNTRY, false);
        setFieldVisible(formContext, FIELDS.PROPOSED_START_DATE, false);
        setFieldVisible(formContext, FIELDS.PLEASE_EXPLAIN_NO_DATE, false);
        setFieldVisible(formContext, FIELDS.REGULATOR, false);
        setFieldVisible(formContext, FIELDS.DATE_STARTED, false);
        setFieldVisible(formContext, FIELDS.REGULATOR_DETAILS, false);
        setControlVisible(formContext, SUBGRIDS.LICENSE_DETAILS, false);
        
        // Evaluate current values
        handleRepOfficeApplicationChange(mockContext);
        handlePreviousAIStatusChange(mockContext);
        handleNameChangeChange(mockContext);
        handleResidencyDurationChange(mockContext);
        handleProposedStartDateChange(mockContext);
        handleLicensedFunctionChange(mockContext);
        handleMandatoryFunctionChange(mockContext);
        handlePreviousLicenceChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 1.1...");
        
        var handlers = [
            { field: FIELDS.IS_REP_OFFICE_APPLICATION, handler: handleRepOfficeApplicationChange },
            { field: FIELDS.PREVIOUSLY_HELD_AI_STATUS, handler: handlePreviousAIStatusChange },
            { field: FIELDS.USED_OTHER_NAMES, handler: handleNameChangeChange },
            { field: FIELDS.RESIDENCY_DURATION, handler: handleResidencyDurationChange },
            { field: FIELDS.HAS_PROPOSED_START_DATE, handler: handleProposedStartDateChange },
            { field: FIELDS.LICENSED_FUNCTION, handler: handleLicensedFunctionChange },
            { field: FIELDS.ML_SEO, handler: handleMandatoryFunctionChange },
            { field: FIELDS.ML_FINANCE, handler: handleMandatoryFunctionChange },
            { field: FIELDS.ML_COMPLIANCE, handler: handleMandatoryFunctionChange },
            { field: FIELDS.ML_MLRO, handler: handleMandatoryFunctionChange },
            { field: FIELDS.ML_NO_MANDATORY, handler: handleMandatoryFunctionChange },
            { field: FIELDS.HOLDS_PREVIOUS_LICENCE, handler: handlePreviousLicenceChange },
            { field: FIELDS.REGULATOR, handler: handleRegulatorChange }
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
     * - Library: dfsa_AuthorisedIndividualStep11ApplicationInfoLogic
     * - Function: ApplicationInfoHandler.onLoad
     * - Pass execution context: Yes
     */
    ApplicationInfoHandler.onLoad = function(executionContext) {
        log("=== Step 1.1 Application Information Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing/debugging
    ApplicationInfoHandler.handleRepOfficeApplicationChange = handleRepOfficeApplicationChange;
    ApplicationInfoHandler.handlePreviousAIStatusChange = handlePreviousAIStatusChange;
    ApplicationInfoHandler.handleNameChangeChange = handleNameChangeChange;
    ApplicationInfoHandler.handleResidencyDurationChange = handleResidencyDurationChange;
    ApplicationInfoHandler.handleProposedStartDateChange = handleProposedStartDateChange;
    ApplicationInfoHandler.handleLicensedFunctionChange = handleLicensedFunctionChange;
    ApplicationInfoHandler.handleMandatoryFunctionChange = handleMandatoryFunctionChange;
    ApplicationInfoHandler.handlePreviousLicenceChange = handlePreviousLicenceChange;
    ApplicationInfoHandler.handleRegulatorChange = handleRegulatorChange;

})();

