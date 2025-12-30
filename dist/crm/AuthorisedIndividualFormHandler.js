/**
 * ============================================================================
 * CRM Web Resource: Authorised Individual - Consolidated Form Handler
 * ============================================================================
 * 
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM (Type: JavaScript)
 *    Name: dfsa_AuthorisedIndividualFormHandler
 * 2. Add to the Authorised Individual form as a Form Library
 * 3. Configure Form OnLoad event: AuthorisedIndividualFormHandler.onLoad
 * 4. Pass execution context as first parameter: YES
 * 
 * ============================================================================
 * SHOW/HIDE RULES SUMMARY (42 Total)
 * ============================================================================
 * 
 * STEP 1.1: Application Information (9 Rules)
 * - Rule 1: Representative Office → Functions/Licensed Functions toggle
 * - Rule 2: Previous AI Status → Candidate Selection
 * - Rule 3: Name Change → Name details fields
 * - Rule 4: Residency Duration → Previous Address section
 * - Rule 5: Proposed Start Date → Date/Explanation toggle
 * - Rule 6: Licensed Function → Q24/Q25/Q26-28 cascade
 * - Rule 7: Mandatory Function → Mutually exclusive checkboxes
 * - Rule 8: Previous Licence → Regulator fields + subgrid
 * - Rule 9: Regulator Other → Details field
 * 
 * ============================================================================
 */

var AuthorisedIndividualFormHandler = window.AuthorisedIndividualFormHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;
    var NO_VALUE = 0;
    var DEBUG = true;  // Set to false in production

    // ============================================================
    // OPTION SET VALUES
    // ============================================================
    
    var OPTIONS = {
        // Licensed Function (Q22)
        LICENSED_DIRECTOR: 1,
        LICENSED_PARTNER: 2,
        SENIOR_MANAGER: 3,
        RESPONSIBLE_OFFICER: 4,
        
        // Residency Duration
        LESS_THAN_3_YEARS: 612320000,
        
        // Regulator
        REGULATOR_OTHER: 356960087,
        
        // External Provider (Q113)
        PROVIDER_OTHER: 612320037,
        
        // Authority Basis (Q167)
        AUTHORITY_OTHER: 356960004,
        
        // Licensed Function for Rep Office (Q8)
        PRINCIPAL_REP: 356960000,
        MLRO_PRINCIPAL_REP: 356960002
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 1.1: APPLICATION INFORMATION
    // ============================================================
    
    var STEP_1_1 = {
        // Rule 1: Representative Office
        IS_REP_OFFICE: "dfsa_ai_isthecandidateapplyingonbehalfofarepres",
        REP_OFFICE_FUNCTIONS: "dfsa_ai_pleaseindicatethefunctionsthecandidate",
        
        // Rule 2: Previous AI Status
        PREVIOUSLY_HELD_AI: "dfsa_hasthecandidatepreviouslyheldauthorisedindiv",
        SELECT_CANDIDATE: "cr5f7_pleaseselectcandidateup",
        
        // Rule 3: Name Change - ALL fields in null_section_12
        USED_OTHER_NAMES: "dfsa_hasthecandidateeverusedothernamesorchanged",
        STATE_OTHER_NAMES: "dfsa_stateothernames",
        NAME_NATIVE_LANGUAGE: "dfsa_nameinnativelanguageifapplicable",
        DATE_NAME_CHANGED: "cr5f7_datenamechanged1",
        REASON_NAME_CHANGE: "dfsa_reasonforchangeofname",
        
        // Rule 4: Residency Duration / Previous Address
        RESIDENCY_DURATION: "cr5f7_howlonghasthecandidateresidedattheabov",
        PREVIOUS_ADDRESS: "dfsa_buildingnamenumber",
        PREVIOUS_POSTCODE: "dfsa_postcode_pobox",
        PREVIOUS_COUNTRY: "dfsa_country2",
        
        // Rule 5: Proposed Starting Date
        HAS_START_DATE: "new_ai_doyouhaveproposedstartingdate",
        START_DATE: "cr5f7_whatisthecandidatesproposedstartingdate",
        EXPLAIN_NO_DATE: "new_ai_pleaseexplain",
        
        // Rule 6: Licensed Function
        LICENSED_FUNCTION: "dfsa_pleaseselectthelicensedfunctiontobecarried",
        MANDATORY_FUNCTIONS: "dfsa_pleaseindicateifthecandidatewillalsocarryo",  // ALWAYS VISIBLE
        EXECUTIVE_TYPE: "dfsa_ai_willthecandidatebeanexecutiveornonexecu",
        
        // Rule 6 - Responsible Officer fields ONLY
        SIGNIFICANT_RESPONSIBILITY: "cr5f7_theapplicanthassignificantresponsibilityfort",
        SIGNIFICANT_INFLUENCE: "cr5f7_theapplicantexercisesasignificantinfluenceon",
        NOT_EMPLOYEE: "cr5f7_theapplicantisnotanemployeeoftheauthorised",
        
        // Rule 7: Mandatory Function Checkboxes
        ML_SEO: "dfsa_ml_seniorexecutiveofficer",
        ML_FINANCE: "dfsa_ml_financeofficer",
        ML_COMPLIANCE: "dfsa_ml_complianceofficer1",
        ML_MLRO: "dfsa_ml_moneylaunderingreportingofficer",
        ML_NO_MANDATORY: "dfsa_ml_nomandatoryfunction",
        
        // Rule 8: Previous Licence
        HAS_PREVIOUS_LICENCE: "dfsa_doesthecandidateholdorhaspreviouslyheldin",
        REGULATOR: "dfsa_regulator",
        DATE_STARTED: "dfsa_datestarted",
        
        // Rule 9: Regulator Other
        REGULATOR_DETAILS: "dfsa_regulatorrownumberinq28pleaseprovidedet",
        
        // Sections
        SECTION_LICENSED_FUNCTIONS: "Licensed_Functions",
        SECTION_PREVIOUS_ADDRESS: "previous_address",
        SECTION_REGULATORY_HISTORY: "career_history_matrix_1",
        
        // Subgrids
        SUBGRID_LICENSE_DETAILS: "License_Details"
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 2.2: APPLICANT QUALIFICATIONS
    // ============================================================
    
    var STEP_2_2 = {
        // Rule 10: Higher Education
        HAS_HIGHER_EDUCATION: "dfsa_doesthecandidatehaveanyhighereducationalawa",
        SUBGRID_HIGHER_EDUCATION: "subgrid_new_1",  // Higher Education Records
        
        // Rule 11: Professional Qualifications
        HAS_PROF_QUALIFICATIONS: "dfsa_doesthecandidatehaveanyprofessionalqualifica",
        SUBGRID_PROF_QUALIFICATIONS: "Subgrid_new_3",  // Professional Qualification Records
        
        // Rule 12: Other Qualifications
        HAS_OTHER_QUALIFICATIONS: "dfsa_doesthecandidatehaveanyotherrelevantqualifi",
        SUBGRID_OTHER_QUALIFICATIONS: "Subgrid_new_4",  // Other Qualification Records
        
        // Rule 13: Professional Memberships
        HAS_PROF_MEMBERSHIPS: "dfsa_doesthecandidatehaveanycurrentprofession22",
        SUBGRID_PROF_MEMBERSHIPS: "Subgrid_new_5",  // Professional Membership Records
        
        // Rule 14: DIFC Experience
        WORKED_IN_DIFC: "dfsa_hasthecandidatepreviouslyworkedinthedifc",
        DIFC_OVERVIEW: "dfsa_pleaseprovideanoverviewofdifcexperience",
        DIFC_KNOWLEDGE: "dfsa_pleaseexplainhowthecandidatewillobtainrelev",
        
        // Rule 15: Similar Role Experience
        WORKED_SIMILAR_ROLE: "dfsa_hasthecandidatepreviouslyworkedinasimilarr",
        YEARS_EXPERIENCE: "dfsa_howmanyyearsexperiencedoesthecandidatehave",
        EXPERIENCE_ACQUISITION: "dfsa_howwillthecandidateobtaintherelevantexperie"
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 2.3: OTHER HOLDINGS
    // ============================================================
    
    var STEP_2_3 = {
        HOLDS_POSITIONS: "dfsa_doesthecandidatecurrentlyholdorhasthecand",
        SUBGRID_OTHER_HOLDINGS: "Other_Holdings_Matrix"
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 2.4: OUTSOURCING
    // ============================================================
    
    var STEP_2_4 = {
        IS_OUTSOURCED: "cr5f7_isthecandidateapplyingasanoutsourcedindivid",
        EXTERNAL_PROVIDER: "cr5f7_nameofexternaloutsourcedserviceprovider",
        COMPETENCE_EXPLANATION: "dfsa_4_pleaseprovideanexplanationtodemonstrate",
        SUBGRID_OUTSOURCED: "Subgrid_new_6",  // Outsourced Positions
        PLEASE_SPECIFY: "cr5f7_pleasespecify"
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 3.1: FIT AND PROPER
    // ============================================================
    
    var STEP_3_1 = {
        REGULATORY_MAPPINGS: [
            { question: "dfsa_beenconvictedorfoundguiltybyanycourtofcom", explanation: "dfsa_pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenthesubjectofdisciplinaryproceduresbyag", explanation: "cr5f7_q123pleaseprovideadetailedexplanation" },
            { question: "dfsa_contravenedanyprovisionoffinancialservicesle", explanation: "cr5f7_q125pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenrefusedorrestrictedtherighttocarryona", explanation: "cr5f7_q127pleaseprovideadetailedexplanation" },
            { question: "dfsa_beendismissedorrequestedtoresignfromanyoff", explanation: "cr5f7_q129pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenconcernedwiththemanagementofabodycorpo", explanation: "cr5f7_q131pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenthesubjectofanadversefindinginacivil", explanation: "cr5f7_q133pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenthesubjectanadversefindingoranagreeds", explanation: "cr5f7_q135pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenthesubjectofanorderofdisqualificationa", explanation: "cr5f7_q137pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenadirectororconcernedinthemanagementof", explanation: "cr5f7_q139pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenapartnerorconcernedinthemanagementofa", explanation: "cr5f7_q141pleaseprovideadetailedexplanation" },
            { question: "dfsa_beenthesubjectofacomplaintinconnectionwith", explanation: "cr5f7_q143pleaseprovideadetailedexplanation" },
            { question: "dfsa_beencensureddisciplinedcriticisedbyorbeen", explanation: "cr5f7_q145pleaseprovideadetailedexplanation" },
            { question: "dfsa_receivedawarningwhetherpublicorprivatetha", explanation: "cr5f7_q147pleaseprovideadetailedexplanation" }
        ],
        LEGAL_MAPPINGS: [
            { question: "dfsa_thesubjectofanycriminalinvestigation", explanation: "cr5f7_q149pleaseprovideadetailedexplanation" },
            { question: "dfsa_thesubjectofanyproceedingsrelatingtoanycri", explanation: "cr5f7_q151pleaseprovideadetailedexplanation" },
            { question: "dfsa_apartytoanycivilproceeding", explanation: "cr5f7_q153pleaseprovideadetailedexplanation" },
            { question: "dfsa_thesubjectofanyinvestigationreviewordiscip", explanation: "cr5f7_q155pleaseprovideadetailedexplanation" }
        ],
        OTHER_INFO_QUESTION: "dfsa_isthereanyotherinformationthatthecandidate",
        OTHER_INFO_EXPLANATION: "cr5f7_q157pleaseprovideadetailedexplanation",
        OTHER_INFO_FILE_UPLOAD: "dfsa_pleaseuploadanysupportingdocuments"
    };

    // ============================================================
    // FIELD DEFINITIONS - STEP 3.2: DECLARATION
    // ============================================================
    
    var STEP_3_2 = {
        CANDIDATE_UPLOAD_PREF: "dfsa_ifnoisselectedanelectronicsignaturemustbe",
        CANDIDATE_SIGNATURE: "dfsa_signatureofd1aif",
        CANDIDATE_FILE_UPLOAD: "dfsa_uploadafilecandidate",
        AUTHORITY_BASIS: "dfsa_pleaseselectthebasisofyourauthoritytosign",
        AUTHORITY_DETAILS: "dfsa_pleaseprovidedetails",
        FIRM_UPLOAD_PREF: "dfsa_alternativelyisanuploaded",
        FIRM_SIGNATURE: "dfsa_signatureofd2aif",
        FIRM_FILE_UPLOAD: "dfsa_uploadafilecandidate2",
        REP_OFFICE_ACK: "dfsa_iacknowledgethatarepresentativeofficeisper2",
        PRINCIPAL_REP_ACK: "dfsa_iacknowledgethatasaprincipalrepresentative2"
    };

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[AIForm] " + message, data);
            } else {
                console.log("[AIForm] " + message);
            }
        }
    }
    
    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        return null;
    }
    
    /**
     * IMPORTANT: This function hides/shows ALL controls bound to a field
     * A field can have multiple controls on different tabs/sections in CRM
     */
    function setFieldVisible(formContext, fieldName, isVisible) {
        // Get all controls bound to this field (there can be multiple)
        formContext.ui.controls.forEach(function(control) {
            if (control.getName() === fieldName || 
                (control.getAttribute && control.getAttribute() && 
                 control.getAttribute().getName() === fieldName)) {
                control.setVisible(isVisible);
            }
        });
        log("Set ALL controls for " + fieldName + " visible: " + isVisible);
    }
    
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
        }
    }
    
    function setControlVisible(formContext, controlName, isVisible) {
        var control = formContext.getControl(controlName);
        if (control) {
            control.setVisible(isVisible);
        }
    }
    
    function setSectionVisible(formContext, sectionName, isVisible) {
        formContext.ui.tabs.forEach(function(tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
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
    // STEP 1.1 HANDLERS
    // ============================================================

    /**
     * Rule 1: Representative Office Application
     * Yes → Show Rep Office Functions, Hide Licensed Functions section
     * No → Hide Rep Office Functions, Show Licensed Functions section
     */
    function handleRepOfficeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.IS_REP_OFFICE);
        var isRepOffice = isYes(value);
        
        log("Rule 1 - Rep Office: " + value);
        
        setFieldVisible(formContext, STEP_1_1.REP_OFFICE_FUNCTIONS, isRepOffice);
        setFieldRequired(formContext, STEP_1_1.REP_OFFICE_FUNCTIONS, isRepOffice);
        setSectionVisible(formContext, STEP_1_1.SECTION_LICENSED_FUNCTIONS, !isRepOffice);
    }

    /**
     * Rule 2: Previous AI Status
     * Yes → Show Candidate Selection
     */
    function handlePreviousAIStatusChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.PREVIOUSLY_HELD_AI);
        
        log("Rule 2 - Previous AI: " + value);
        
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE, isYes(value));
    }

    /**
     * Rule 3: Name Change Details (Section: null_section_12)
     * Yes → Show ALL name change fields: dfsa_stateothernames, dfsa_nameinnativelanguageifapplicable, 
     *       cr5f7_datenamechanged1, dfsa_reasonforchangeofname
     * No (default) → Hide ALL these fields
     */
    function handleNameChangeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.USED_OTHER_NAMES);
        var showFields = isYes(value);
        
        log("Rule 3 - Name Change: " + value + " (showFields: " + showFields + ")");
        
        // HIDE ALL name change fields when No is selected (default)
        // SHOW ALL when Yes is selected
        setFieldVisible(formContext, STEP_1_1.STATE_OTHER_NAMES, showFields);
        setFieldVisible(formContext, STEP_1_1.NAME_NATIVE_LANGUAGE, showFields);
        setFieldVisible(formContext, STEP_1_1.DATE_NAME_CHANGED, showFields);
        setFieldVisible(formContext, STEP_1_1.REASON_NAME_CHANGE, showFields);
        
        // Set required only when shown
        setFieldRequired(formContext, STEP_1_1.STATE_OTHER_NAMES, showFields);
        setFieldRequired(formContext, STEP_1_1.DATE_NAME_CHANGED, showFields);
        setFieldRequired(formContext, STEP_1_1.REASON_NAME_CHANGE, showFields);
    }

    /**
     * Rule 4: Residency Duration
     * Less than 3 years → Show Previous Address section
     */
    function handleResidencyDurationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.RESIDENCY_DURATION);
        var showPrevAddress = (value === OPTIONS.LESS_THAN_3_YEARS);
        
        log("Rule 4 - Residency: " + value);
        
        setSectionVisible(formContext, STEP_1_1.SECTION_PREVIOUS_ADDRESS, showPrevAddress);
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_ADDRESS, showPrevAddress);
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_POSTCODE, showPrevAddress);
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_COUNTRY, showPrevAddress);
    }

    /**
     * Rule 5: Proposed Starting Date
     * Yes → Show date field, hide explanation
     * No (default) → Hide date field, show explanation
     * 
     * IMPORTANT: Default is "No", so date field should be HIDDEN on load
     */
    function handleStartDateChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.HAS_START_DATE);
        
        log("Rule 5 - Start Date: " + value);
        
        if (isYes(value)) {
            // Yes selected - show date, hide explanation
            setFieldVisible(formContext, STEP_1_1.START_DATE, true);
            setFieldRequired(formContext, STEP_1_1.START_DATE, true);
            setFieldVisible(formContext, STEP_1_1.EXPLAIN_NO_DATE, false);
            setFieldRequired(formContext, STEP_1_1.EXPLAIN_NO_DATE, false);
        } else {
            // No selected (default) or null - hide date, show explanation
            setFieldVisible(formContext, STEP_1_1.START_DATE, false);
            setFieldRequired(formContext, STEP_1_1.START_DATE, false);
            setFieldVisible(formContext, STEP_1_1.EXPLAIN_NO_DATE, isNo(value));
            setFieldRequired(formContext, STEP_1_1.EXPLAIN_NO_DATE, isNo(value));
        }
    }

    /**
     * Rule 6: Licensed Function Selection
     * 
     * IMPORTANT: dfsa_pleaseindicateifthecandidatewillalsocarryo should ALWAYS be visible
     * 
     * Director/Partner (1,2) → Show executive type, show mandatory checkboxes
     * Senior Manager (3) → Show mandatory checkboxes
     * Responsible Officer (4) → Show Q26, Q27, Q28 (responsibility confirmation fields)
     * Other/null → Just show mandatory checkboxes
     */
    function handleLicensedFunctionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.LICENSED_FUNCTION);
        
        log("Rule 6 - Licensed Function: " + value);
        
        // dfsa_pleaseindicateifthecandidatewillalsocarryo (Q24) is ALWAYS visible
        // Do NOT hide it
        
        // Hide conditional fields first (but NOT MANDATORY_FUNCTIONS)
        setFieldVisible(formContext, STEP_1_1.EXECUTIVE_TYPE, false);
        setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_RESPONSIBILITY, false);
        setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_INFLUENCE, false);
        setFieldVisible(formContext, STEP_1_1.NOT_EMPLOYEE, false);
        hideMandatoryCheckboxes(formContext);
        
        if (value === OPTIONS.LICENSED_DIRECTOR || value === OPTIONS.LICENSED_PARTNER) {
            // Director or Partner - show executive type and mandatory checkboxes
            setFieldVisible(formContext, STEP_1_1.EXECUTIVE_TYPE, true);
            showMandatoryCheckboxes(formContext);
        } else if (value === OPTIONS.SENIOR_MANAGER) {
            // Senior Manager - show mandatory checkboxes only
            showMandatoryCheckboxes(formContext);
        } else if (value === OPTIONS.RESPONSIBLE_OFFICER) {
            // Responsible Officer - show Q26, Q27, Q28
            setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_RESPONSIBILITY, true);
            setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_INFLUENCE, true);
            setFieldVisible(formContext, STEP_1_1.NOT_EMPLOYEE, true);
        } else if (value !== null) {
            // Other selection - show mandatory checkboxes
            showMandatoryCheckboxes(formContext);
        }
    }
    
    function showMandatoryCheckboxes(formContext) {
        setFieldVisible(formContext, STEP_1_1.ML_SEO, true);
        setFieldVisible(formContext, STEP_1_1.ML_FINANCE, true);
        setFieldVisible(formContext, STEP_1_1.ML_COMPLIANCE, true);
        setFieldVisible(formContext, STEP_1_1.ML_MLRO, true);
        setFieldVisible(formContext, STEP_1_1.ML_NO_MANDATORY, true);
    }
    
    function hideMandatoryCheckboxes(formContext) {
        setFieldVisible(formContext, STEP_1_1.ML_SEO, false);
        setFieldVisible(formContext, STEP_1_1.ML_FINANCE, false);
        setFieldVisible(formContext, STEP_1_1.ML_COMPLIANCE, false);
        setFieldVisible(formContext, STEP_1_1.ML_MLRO, false);
        setFieldVisible(formContext, STEP_1_1.ML_NO_MANDATORY, false);
    }

    /**
     * Rule 7: Mandatory Licensed Functions (Mutually Exclusive)
     */
    function handleMandatoryFunctionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        
        var seo = isYes(getFieldValue(formContext, STEP_1_1.ML_SEO));
        var finance = isYes(getFieldValue(formContext, STEP_1_1.ML_FINANCE));
        var compliance = isYes(getFieldValue(formContext, STEP_1_1.ML_COMPLIANCE));
        var mlro = isYes(getFieldValue(formContext, STEP_1_1.ML_MLRO));
        var noMandatory = isYes(getFieldValue(formContext, STEP_1_1.ML_NO_MANDATORY));
        
        log("Rule 7 - Mandatory Functions: SEO=" + seo + ", Finance=" + finance + 
            ", Compliance=" + compliance + ", MLRO=" + mlro + ", NoMandatory=" + noMandatory);
        
        // Reset all to visible first
        showMandatoryCheckboxes(formContext);
        
        if (seo) {
            setFieldVisible(formContext, STEP_1_1.ML_FINANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_COMPLIANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_MLRO, false);
            setFieldVisible(formContext, STEP_1_1.ML_NO_MANDATORY, false);
        } else if (finance) {
            setFieldVisible(formContext, STEP_1_1.ML_SEO, false);
            setFieldVisible(formContext, STEP_1_1.ML_COMPLIANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_MLRO, false);
            setFieldVisible(formContext, STEP_1_1.ML_NO_MANDATORY, false);
        } else if (compliance || mlro) {
            setFieldVisible(formContext, STEP_1_1.ML_SEO, false);
            setFieldVisible(formContext, STEP_1_1.ML_FINANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_NO_MANDATORY, false);
        } else if (noMandatory) {
            setFieldVisible(formContext, STEP_1_1.ML_SEO, false);
            setFieldVisible(formContext, STEP_1_1.ML_FINANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_COMPLIANCE, false);
            setFieldVisible(formContext, STEP_1_1.ML_MLRO, false);
        }
    }

    /**
     * Rule 8: Previous Licence/Registration
     */
    function handlePreviousLicenceChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.HAS_PREVIOUS_LICENCE);
        var showLicence = isYes(value);
        
        log("Rule 8 - Previous Licence: " + value);
        
        setFieldVisible(formContext, STEP_1_1.REGULATOR, showLicence);
        setFieldVisible(formContext, STEP_1_1.DATE_STARTED, showLicence);
        setSectionVisible(formContext, STEP_1_1.SECTION_REGULATORY_HISTORY, showLicence);
        setControlVisible(formContext, STEP_1_1.SUBGRID_LICENSE_DETAILS, showLicence);
        
        if (!showLicence) {
            setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, false);
        } else {
            handleRegulatorChange(executionContext);
        }
    }

    /**
     * Rule 9: Regulator "Other" Selection
     */
    function handleRegulatorChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.REGULATOR);
        var isOther = (value === OPTIONS.REGULATOR_OTHER);
        
        log("Rule 9 - Regulator: " + value);
        
        setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, isOther);
        setFieldRequired(formContext, STEP_1_1.REGULATOR_DETAILS, isOther);
    }

    // ============================================================
    // STEP 2.2 HANDLERS
    // ============================================================

    function handleHigherEducationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_HIGHER_EDUCATION);
        log("Rule 10 - Higher Education: " + value);
        setControlVisible(formContext, STEP_2_2.SUBGRID_HIGHER_EDUCATION, isYes(value));
    }

    function handleProfQualificationsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_PROF_QUALIFICATIONS);
        log("Rule 11 - Prof Qualifications: " + value);
        setControlVisible(formContext, STEP_2_2.SUBGRID_PROF_QUALIFICATIONS, isYes(value));
    }

    function handleOtherQualificationsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_OTHER_QUALIFICATIONS);
        log("Rule 12 - Other Qualifications: " + value);
        setControlVisible(formContext, STEP_2_2.SUBGRID_OTHER_QUALIFICATIONS, isYes(value));
    }

    function handleProfMembershipsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_PROF_MEMBERSHIPS);
        log("Rule 13 - Prof Memberships: " + value);
        setControlVisible(formContext, STEP_2_2.SUBGRID_PROF_MEMBERSHIPS, isYes(value));
    }

    function handleDIFCExperienceChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.WORKED_IN_DIFC);
        
        log("Rule 14 - DIFC Experience: " + value);
        
        if (isYes(value)) {
            setFieldVisible(formContext, STEP_2_2.DIFC_OVERVIEW, true);
            setFieldRequired(formContext, STEP_2_2.DIFC_OVERVIEW, true);
            setFieldVisible(formContext, STEP_2_2.DIFC_KNOWLEDGE, false);
            setFieldRequired(formContext, STEP_2_2.DIFC_KNOWLEDGE, false);
        } else if (isNo(value)) {
            setFieldVisible(formContext, STEP_2_2.DIFC_OVERVIEW, false);
            setFieldRequired(formContext, STEP_2_2.DIFC_OVERVIEW, false);
            setFieldVisible(formContext, STEP_2_2.DIFC_KNOWLEDGE, true);
            setFieldRequired(formContext, STEP_2_2.DIFC_KNOWLEDGE, true);
        } else {
            setFieldVisible(formContext, STEP_2_2.DIFC_OVERVIEW, false);
            setFieldVisible(formContext, STEP_2_2.DIFC_KNOWLEDGE, false);
        }
    }

    function handleSimilarRoleChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.WORKED_SIMILAR_ROLE);
        
        log("Rule 15 - Similar Role: " + value);
        
        if (isYes(value)) {
            setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, true);
            setFieldRequired(formContext, STEP_2_2.YEARS_EXPERIENCE, true);
            setFieldVisible(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, false);
            setFieldRequired(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, false);
        } else if (isNo(value)) {
            setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, false);
            setFieldRequired(formContext, STEP_2_2.YEARS_EXPERIENCE, false);
            setFieldVisible(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, true);
            setFieldRequired(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, true);
        } else {
            setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, false);
            setFieldVisible(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, false);
        }
    }

    // ============================================================
    // STEP 2.3 HANDLERS
    // ============================================================

    function handleOtherHoldingsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_3.HOLDS_POSITIONS);
        log("Rule 16 - Other Holdings: " + value);
        setControlVisible(formContext, STEP_2_3.SUBGRID_OTHER_HOLDINGS, isYes(value));
    }

    // ============================================================
    // STEP 2.4 HANDLERS
    // ============================================================

    function handleOutsourcedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_4.IS_OUTSOURCED);
        var showOutsourcing = isYes(value);
        
        log("Rule 17 - Outsourced: " + value);
        
        setFieldVisible(formContext, STEP_2_4.EXTERNAL_PROVIDER, showOutsourcing);
        setControlVisible(formContext, STEP_2_4.SUBGRID_OUTSOURCED, showOutsourcing);
        setFieldVisible(formContext, STEP_2_4.COMPETENCE_EXPLANATION, showOutsourcing);
        
        setFieldRequired(formContext, STEP_2_4.EXTERNAL_PROVIDER, showOutsourcing);
        setFieldRequired(formContext, STEP_2_4.COMPETENCE_EXPLANATION, showOutsourcing);
        
        if (!showOutsourcing) {
            setFieldVisible(formContext, STEP_2_4.PLEASE_SPECIFY, false);
        } else {
            handleExternalProviderChange(executionContext);
        }
    }

    function handleExternalProviderChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_4.EXTERNAL_PROVIDER);
        var isOther = (value === OPTIONS.PROVIDER_OTHER);
        
        log("Rule 18 - External Provider: " + value);
        
        setFieldVisible(formContext, STEP_2_4.PLEASE_SPECIFY, isOther);
        setFieldRequired(formContext, STEP_2_4.PLEASE_SPECIFY, isOther);
    }

    // ============================================================
    // STEP 3.1 HANDLERS
    // ============================================================

    function createDisclosureHandler(mapping) {
        return function(executionContext) {
            var formContext = executionContext.getFormContext();
            var value = getFieldValue(formContext, mapping.question);
            var showExplanation = isYes(value);
            
            setFieldVisible(formContext, mapping.explanation, showExplanation);
            setFieldRequired(formContext, mapping.explanation, showExplanation);
        };
    }

    function handleOtherInfoChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_1.OTHER_INFO_QUESTION);
        var showFields = isYes(value);
        
        log("Rule 38 - Other Info: " + value);
        
        setFieldVisible(formContext, STEP_3_1.OTHER_INFO_EXPLANATION, showFields);
        setFieldRequired(formContext, STEP_3_1.OTHER_INFO_EXPLANATION, showFields);
        setFieldVisible(formContext, STEP_3_1.OTHER_INFO_FILE_UPLOAD, showFields);
    }

    // ============================================================
    // STEP 3.2 HANDLERS
    // ============================================================

    function handleCandidateUploadChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_2.CANDIDATE_UPLOAD_PREF);
        var preferUpload = isYes(value);
        
        log("Rule 39 - Candidate Upload: " + value);
        
        setFieldVisible(formContext, STEP_3_2.CANDIDATE_FILE_UPLOAD, preferUpload);
        setFieldVisible(formContext, STEP_3_2.CANDIDATE_SIGNATURE, !preferUpload);
        setFieldRequired(formContext, STEP_3_2.CANDIDATE_FILE_UPLOAD, preferUpload);
        setFieldRequired(formContext, STEP_3_2.CANDIDATE_SIGNATURE, !preferUpload);
    }

    function handleAuthorityBasisChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_2.AUTHORITY_BASIS);
        var isOther = (value === OPTIONS.AUTHORITY_OTHER);
        
        log("Rule 40 - Authority Basis: " + value);
        
        setFieldVisible(formContext, STEP_3_2.AUTHORITY_DETAILS, isOther);
        setFieldRequired(formContext, STEP_3_2.AUTHORITY_DETAILS, isOther);
    }

    function handleFirmUploadChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_2.FIRM_UPLOAD_PREF);
        var preferUpload = isYes(value);
        
        log("Rule 41 - Firm Upload: " + value);
        
        setFieldVisible(formContext, STEP_3_2.FIRM_FILE_UPLOAD, preferUpload);
        setFieldVisible(formContext, STEP_3_2.FIRM_SIGNATURE, !preferUpload);
        setFieldRequired(formContext, STEP_3_2.FIRM_FILE_UPLOAD, preferUpload);
        setFieldRequired(formContext, STEP_3_2.FIRM_SIGNATURE, !preferUpload);
    }

    function handleFunctionForAcknowledgmentsChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.REP_OFFICE_FUNCTIONS);
        var showAcknowledgments = (value === OPTIONS.PRINCIPAL_REP || value === OPTIONS.MLRO_PRINCIPAL_REP);
        
        log("Rule 42 - Function for Acknowledgments: " + value);
        
        setFieldVisible(formContext, STEP_3_2.REP_OFFICE_ACK, showAcknowledgments);
        setFieldVisible(formContext, STEP_3_2.PRINCIPAL_REP_ACK, showAcknowledgments);
    }

    // ============================================================
    // INITIALIZATION - HIDE ALL CONDITIONAL FIELDS FIRST
    // ============================================================

    /**
     * Explicitly hide all conditional fields before evaluating current values
     * This ensures proper initial state
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields...");
        
        // Step 1.1 conditional fields
        setFieldVisible(formContext, STEP_1_1.REP_OFFICE_FUNCTIONS, false);
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE, false);
        
        // Name change fields - ALL HIDDEN BY DEFAULT
        setFieldVisible(formContext, STEP_1_1.STATE_OTHER_NAMES, false);
        setFieldVisible(formContext, STEP_1_1.NAME_NATIVE_LANGUAGE, false);
        setFieldVisible(formContext, STEP_1_1.DATE_NAME_CHANGED, false);
        setFieldVisible(formContext, STEP_1_1.REASON_NAME_CHANGE, false);
        
        // Previous address
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_ADDRESS, false);
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_POSTCODE, false);
        setFieldVisible(formContext, STEP_1_1.PREVIOUS_COUNTRY, false);
        
        // Proposed start date - HIDDEN BY DEFAULT (No is default)
        setFieldVisible(formContext, STEP_1_1.START_DATE, false);
        setFieldVisible(formContext, STEP_1_1.EXPLAIN_NO_DATE, false);
        
        // Licensed function conditional fields (NOT MANDATORY_FUNCTIONS - that's always visible)
        setFieldVisible(formContext, STEP_1_1.EXECUTIVE_TYPE, false);
        setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_RESPONSIBILITY, false);
        setFieldVisible(formContext, STEP_1_1.SIGNIFICANT_INFLUENCE, false);
        setFieldVisible(formContext, STEP_1_1.NOT_EMPLOYEE, false);
        hideMandatoryCheckboxes(formContext);
        
        // Previous licence fields
        setFieldVisible(formContext, STEP_1_1.REGULATOR, false);
        setFieldVisible(formContext, STEP_1_1.DATE_STARTED, false);
        setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, false);
        setControlVisible(formContext, STEP_1_1.SUBGRID_LICENSE_DETAILS, false);
        
        // Step 2.2 conditional fields
        setControlVisible(formContext, STEP_2_2.SUBGRID_HIGHER_EDUCATION, false);
        setControlVisible(formContext, STEP_2_2.SUBGRID_PROF_QUALIFICATIONS, false);
        setControlVisible(formContext, STEP_2_2.SUBGRID_OTHER_QUALIFICATIONS, false);
        setControlVisible(formContext, STEP_2_2.SUBGRID_PROF_MEMBERSHIPS, false);
        setFieldVisible(formContext, STEP_2_2.DIFC_OVERVIEW, false);
        setFieldVisible(formContext, STEP_2_2.DIFC_KNOWLEDGE, false);
        setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, false);
        setFieldVisible(formContext, STEP_2_2.EXPERIENCE_ACQUISITION, false);
        
        // Step 2.3
        setControlVisible(formContext, STEP_2_3.SUBGRID_OTHER_HOLDINGS, false);
        
        // Step 2.4
        setFieldVisible(formContext, STEP_2_4.EXTERNAL_PROVIDER, false);
        setControlVisible(formContext, STEP_2_4.SUBGRID_OUTSOURCED, false);
        setFieldVisible(formContext, STEP_2_4.COMPETENCE_EXPLANATION, false);
        setFieldVisible(formContext, STEP_2_4.PLEASE_SPECIFY, false);
        
        // Step 3.1 - Hide all explanation fields
        var allMappings = STEP_3_1.REGULATORY_MAPPINGS.concat(STEP_3_1.LEGAL_MAPPINGS);
        allMappings.forEach(function(mapping) {
            setFieldVisible(formContext, mapping.explanation, false);
        });
        setFieldVisible(formContext, STEP_3_1.OTHER_INFO_EXPLANATION, false);
        setFieldVisible(formContext, STEP_3_1.OTHER_INFO_FILE_UPLOAD, false);
        
        // Step 3.2
        setFieldVisible(formContext, STEP_3_2.CANDIDATE_FILE_UPLOAD, false);
        setFieldVisible(formContext, STEP_3_2.AUTHORITY_DETAILS, false);
        setFieldVisible(formContext, STEP_3_2.FIRM_FILE_UPLOAD, false);
        setFieldVisible(formContext, STEP_3_2.REP_OFFICE_ACK, false);
        setFieldVisible(formContext, STEP_3_2.PRINCIPAL_REP_ACK, false);
        
        log("All conditional fields hidden.");
    }

    function setInitialVisibility(formContext) {
        log("Setting initial visibility for all rules...");
        
        var mockContext = { getFormContext: function() { return formContext; } };
        
        // FIRST: Hide all conditional fields
        hideAllConditionalFields(formContext);
        
        // THEN: Evaluate current values and show appropriate fields
        
        // Step 1.1
        handleRepOfficeChange(mockContext);
        handlePreviousAIStatusChange(mockContext);
        handleNameChangeChange(mockContext);
        handleResidencyDurationChange(mockContext);
        handleStartDateChange(mockContext);
        handleLicensedFunctionChange(mockContext);
        handleMandatoryFunctionChange(mockContext);
        handlePreviousLicenceChange(mockContext);
        
        // Step 2.2
        handleHigherEducationChange(mockContext);
        handleProfQualificationsChange(mockContext);
        handleOtherQualificationsChange(mockContext);
        handleProfMembershipsChange(mockContext);
        handleDIFCExperienceChange(mockContext);
        handleSimilarRoleChange(mockContext);
        
        // Step 2.3
        handleOtherHoldingsChange(mockContext);
        
        // Step 2.4
        handleOutsourcedChange(mockContext);
        
        // Step 3.1
        var allMappings = STEP_3_1.REGULATORY_MAPPINGS.concat(STEP_3_1.LEGAL_MAPPINGS);
        allMappings.forEach(function(mapping) {
            createDisclosureHandler(mapping)(mockContext);
        });
        handleOtherInfoChange(mockContext);
        
        // Step 3.2
        handleCandidateUploadChange(mockContext);
        handleAuthorityBasisChange(mockContext);
        handleFirmUploadChange(mockContext);
        handleFunctionForAcknowledgmentsChange(mockContext);
        
        log("Initial visibility complete.");
    }

    function registerEventHandlers(formContext) {
        log("Registering event handlers...");
        
        var step11Handlers = [
            { field: STEP_1_1.IS_REP_OFFICE, handler: handleRepOfficeChange },
            { field: STEP_1_1.PREVIOUSLY_HELD_AI, handler: handlePreviousAIStatusChange },
            { field: STEP_1_1.USED_OTHER_NAMES, handler: handleNameChangeChange },
            { field: STEP_1_1.RESIDENCY_DURATION, handler: handleResidencyDurationChange },
            { field: STEP_1_1.HAS_START_DATE, handler: handleStartDateChange },
            { field: STEP_1_1.LICENSED_FUNCTION, handler: handleLicensedFunctionChange },
            { field: STEP_1_1.ML_SEO, handler: handleMandatoryFunctionChange },
            { field: STEP_1_1.ML_FINANCE, handler: handleMandatoryFunctionChange },
            { field: STEP_1_1.ML_COMPLIANCE, handler: handleMandatoryFunctionChange },
            { field: STEP_1_1.ML_MLRO, handler: handleMandatoryFunctionChange },
            { field: STEP_1_1.ML_NO_MANDATORY, handler: handleMandatoryFunctionChange },
            { field: STEP_1_1.HAS_PREVIOUS_LICENCE, handler: handlePreviousLicenceChange },
            { field: STEP_1_1.REGULATOR, handler: handleRegulatorChange }
        ];
        
        var step22Handlers = [
            { field: STEP_2_2.HAS_HIGHER_EDUCATION, handler: handleHigherEducationChange },
            { field: STEP_2_2.HAS_PROF_QUALIFICATIONS, handler: handleProfQualificationsChange },
            { field: STEP_2_2.HAS_OTHER_QUALIFICATIONS, handler: handleOtherQualificationsChange },
            { field: STEP_2_2.HAS_PROF_MEMBERSHIPS, handler: handleProfMembershipsChange },
            { field: STEP_2_2.WORKED_IN_DIFC, handler: handleDIFCExperienceChange },
            { field: STEP_2_2.WORKED_SIMILAR_ROLE, handler: handleSimilarRoleChange }
        ];
        
        var step23Handlers = [
            { field: STEP_2_3.HOLDS_POSITIONS, handler: handleOtherHoldingsChange }
        ];
        
        var step24Handlers = [
            { field: STEP_2_4.IS_OUTSOURCED, handler: handleOutsourcedChange },
            { field: STEP_2_4.EXTERNAL_PROVIDER, handler: handleExternalProviderChange }
        ];
        
        var step32Handlers = [
            { field: STEP_3_2.CANDIDATE_UPLOAD_PREF, handler: handleCandidateUploadChange },
            { field: STEP_3_2.AUTHORITY_BASIS, handler: handleAuthorityBasisChange },
            { field: STEP_3_2.FIRM_UPLOAD_PREF, handler: handleFirmUploadChange },
            { field: STEP_1_1.REP_OFFICE_FUNCTIONS, handler: handleFunctionForAcknowledgmentsChange }
        ];
        
        var allHandlers = step11Handlers
            .concat(step22Handlers)
            .concat(step23Handlers)
            .concat(step24Handlers)
            .concat(step32Handlers);
        
        allHandlers.forEach(function(config) {
            var attr = formContext.getAttribute(config.field);
            if (attr) {
                attr.addOnChange(config.handler);
                log("Registered: " + config.field);
            } else {
                log("WARNING - Field not found: " + config.field);
            }
        });
        
        // Step 3.1 - Disclosure handlers
        var allMappings = STEP_3_1.REGULATORY_MAPPINGS.concat(STEP_3_1.LEGAL_MAPPINGS);
        allMappings.forEach(function(mapping) {
            var attr = formContext.getAttribute(mapping.question);
            if (attr) {
                attr.addOnChange(createDisclosureHandler(mapping));
            }
        });
        
        var otherInfoAttr = formContext.getAttribute(STEP_3_1.OTHER_INFO_QUESTION);
        if (otherInfoAttr) {
            otherInfoAttr.addOnChange(handleOtherInfoChange);
        }
        
        log("Event handlers registered.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    AuthorisedIndividualFormHandler.onLoad = function(executionContext) {
        log("=== Authorised Individual Form OnLoad ===");
        log("Total Rules: 42");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose for debugging
    AuthorisedIndividualFormHandler.STEP_1_1 = STEP_1_1;
    AuthorisedIndividualFormHandler.STEP_2_2 = STEP_2_2;
    AuthorisedIndividualFormHandler.STEP_2_3 = STEP_2_3;
    AuthorisedIndividualFormHandler.STEP_2_4 = STEP_2_4;
    AuthorisedIndividualFormHandler.STEP_3_1 = STEP_3_1;
    AuthorisedIndividualFormHandler.STEP_3_2 = STEP_3_2;
    AuthorisedIndividualFormHandler.OPTIONS = OPTIONS;

})();
