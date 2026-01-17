/**
 * Authorised Individual Principal Rep Form Handler
 * CRM Web Resource for show/hide logic on the AIPRF main form
 * 
 * Entity: dfsa_authorisedindividualprincipalrepform
 * 
 * Steps with Show/Hide Logic:
 * - Step 1.1: Applicant Information (6 rules)
 * - Step 2.2: Applicant Qualifications (6 rules + 4 subgrids)
 * - Step 2.3: Other Holdings (1 rule + 1 subgrid)
 * - Step 2.4: Fit and Proper Questions (18 rules)
 * - Step 3.1: Declaration (3 rules)
 * 
 * Attach to form OnLoad: AIPRFFormHandler.onLoad
 */

var AIPRFFormHandler = window.AIPRFFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true;

    // Option values
    var OPTIONS = {
        YES: 356960001,
        NO: 356960000,
        YES_INT: 1,
        NO_INT: 0,
        // Licensed Function options
        LF_PRINCIPAL_REP: 356960003,
        LF_SEO: 356960000,
        LF_LRO: 356960001,
        // Authority Basis - Other
        AUTHORITY_OTHER: 356960004
    };

    // ============================================
    // STEP 1.1 - APPLICANT INFORMATION FIELDS
    // ============================================

    var STEP_1_1 = {
        // Trigger: Has candidate previously held DFSA authorisation?
        PREV_HELD_DFSA: "dfsa_aiprf_iac_hasthecandidatepreviouslyheld",
        SELECT_CANDIDATE_LIST: "dfsa_aiprf_iac_pleaseselectcadidatefromthelist",
        SELECT_CANDIDATE_UP: "dfsa_aiprf_iac_pleaseselectcandidateup",

        // Trigger: Has candidate ever used other names?
        USED_OTHER_NAMES: "dfsa_aiprf_iac_hasthecandidateeverusedother",
        STATE_OTHER_NAMES: "dfsa_aiprf_iac_stateothernames",
        DATE_NAME_CHANGED: "dfsa_aiprf_iac_datenamechanged",
        REASON_NAME_CHANGE: "dfsa_aiprf_iac_reasonforchangeofname",

        // Trigger: How long has candidate resided?
        HOW_LONG_RESIDED: "dfsa_aiprf_iac_forhowlonghasthecandidateresid",
        FHL_BUILDING: "dfsa_aiprf_iac_fhlbuildingnamenumber",
        FHL_STREET: "dfsa_aiprf_iac_fhlstreetname",
        FHL_DISTRICT: "dfsa_aiprf_iac_fhldistrict",
        FHL_CITY: "dfsa_aiprf_iac_fhlcity",
        FHL_POSTCODE: "dfsa_aiprf_iac_fhlpostcodepobox",

        // Trigger: Does candidate hold or has held licensed status?
        HOLDS_LICENSED_STATUS: "dfsa_aiprf_iac_doesthecandidateholdor",
        REGULATOR: "dfsa_aiprf_iac_regulator",
        DATE_STARTED: "dfsa_aiprf_iac_datestarted",
        SUBGRID_MANDATORY_LF: "Mandatory_license_Subgrid",
        // Note: Career History subgrid (Subgrid_new_3) is on Step 2.1 and always visible

        // Trigger: Licensed Function selected
        LICENSED_FUNCTION: "dfsa_aiprf_iac_pleaseselectthelicensedfunction",
        NAME_A: "dfsa_aiprf_iac_anameasitappearsinprincipal",
        NAME_B: "dfsa_aiprf_iac_bnameasitappearsinprincipal",
        NAME_C: "dfsa_aiprf_iac_cnameasitappearsinprincipal",
        SEO_MLF: "dfsa_aiprf_iac_seniorexecutiveofficermlf",
        FINANCE_MLF: "dfsa_aiprf_iac_financeofficermlf",
        MLRO_MLF: "dfsa_aiprf_iac_moneylaunderingreportingofficer",
        COMPLIANCE_MLF: "dfsa_aiprf_iac_complianceofficermlf",
        NO_MANDATORY_MLF: "dfsa_aiprf_iac_nomandatoryfunctionmlf",
        WILL_BE_EXECUTIVE: "dfsa_aiprf_iac_willthecandidatebeanexecutive"
    };

    // ============================================
    // STEP 2.2 - QUALIFICATIONS FIELDS
    // ============================================

    var STEP_2_2 = {
        // Higher Education
        HAS_HIGHER_ED: "dfsa_aiprf_epqe_doesthecandidatehaveanyhighere",
        SUBGRID_HIGHER_ED: "Subgrid_new_6",

        // Professional Qualifications
        HAS_PROF_QUAL: "dfsa_aiprf_epqe_professionalqualifications",
        SUBGRID_PROF_QUAL: "Subgrid_new_5",

        // Other Qualifications
        HAS_OTHER_QUAL: "dfsa_aiprf_epqe_otherrelevantqualifications",
        SUBGRID_OTHER_QUAL: "Subgrid_new_7",

        // Current Professional Memberships
        HAS_MEMBERSHIPS: "dfsa_aiprf_epqe_currentprofessionalmembership",
        SUBGRID_MEMBERSHIPS: "Subgrid_new_4",

        // DIFC Experience
        PREV_WORKED_DIFC: "dfsa_aiprf_epqe_hasthecandidatepreviouslyworke",
        OVERVIEW_DIFC: "dfsa_aiprf_epqe_overviewofdifcexperience",
        HOW_OBTAIN_DIFC: "dfsa_aiprf_epqe_howthecandidatewillobtainrelev",

        // Industry Experience
        PREV_WORKED_INDUSTRY: "dfsa_aiprf_epqe_hasthecandidatepreviouslywork",
        YEARS_EXPERIENCE: "dfsa_aiprf_epqe_yearsexperiencedoesthecandidat",
        HOW_OBTAIN_INDUSTRY: "dfsa_aiprf_epqe_candidateobtaintherelevant"
    };

    // ============================================
    // STEP 2.3 - OTHER HOLDINGS FIELDS
    // ============================================

    var STEP_2_3 = {
        HOLDS_OTHER_POSITIONS: "dfsa_aiprf_oh_doesthecandidatecurrentlyhold",
        SUBGRID_OTHER_POSITIONS: "Subgrid_new_8",
        FURTHER_SUPPORT: "dfsa_aiprf_oh_pleaseprovideanyfurthersupportin"
    };

    // ============================================
    // STEP 2.4 - FIT AND PROPER QUESTIONS
    // ============================================

    var STEP_2_4 = {
        // Trigger → Explanation pairs
        QUESTIONS: [
            { trigger: "dfsa_aiprf_fpq_hasthecandidateever", explanation: "dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany", isChained: true },
            { trigger: "dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany", explanation: "dfsa_aiprf_fpq_pleaseprovideadetailedexplce" },
            { trigger: "dfsa_aiprf_fpq_beenthesubjectofdisciplinary", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce02" },
            { trigger: "dfsa_aiprf_fpq_contravenedanyprovisionoffina", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce03" },
            { trigger: "dfsa_aiprf_fpq_beenrefusedorrestrictedtheright", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce04" },
            { trigger: "dfsa_aiprf_fpq_beendismissedorrequestedtoresig", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce05" },
            { trigger: "dfsa_aiprf_fpq_beenconcernedwiththemanagement", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce06" },
            { trigger: "dfsa_aiprf_fpq_beenthesubjectofanadversefind", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce07" },
            { trigger: "dfsa_aiprf_fpq_beenthesubjectanadversefind", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce08" },
            { trigger: "dfsa_aiprf_fpq_beenthesubjectofanorderof", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce09" },
            { trigger: "dfsa_aiprf_fpq_beenadirectororconcernedin", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce10" },
            { trigger: "dfsa_aiprf_fpq_beenapartnerorconcernedinthe", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce11" },
            { trigger: "dfsa_aiprf_fpq_beenthesubjectofacomplaintin", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce12" },
            { trigger: "dfsa_aiprf_fpq_beencensureddisciplinedcriticis", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce13" },
            { trigger: "dfsa_aiprf_fpq_receivedawarningwhetherpubli", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationce14" },
            { trigger: "dfsa_aiprf_fpq_thesubjectofanycriminal", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationcc01" },
            { trigger: "dfsa_aiprf_fpq_thesubjectofanyproceedings", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationcc02" },
            { trigger: "dfsa_aiprf_fpq_apartytoanycivilproceeding", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationcc03" },
            { trigger: "dfsa_aiprf_fpq_thesubjectofanyinvestigation", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationcc04" },
            { trigger: "dfsa_aiprf_fpq_isthereanyotherinformation", explanation: "dfsa_aiprf_fpq_provideadetailedexplanationcc05" }
        ],
        // Upload document fields (show/hide based on any question = Yes)
        UPLOAD_FIELDS: [
            "dfsa_aiprf_fpq_documents1",
            "dfsa_aiprf_fpq_document2",
            "dfsa_aiprf_fpq_document3",
            "dfsa_aiprf_fpq_document4",
            "dfsa_aiprf_fpq_document5",
            "dfsa_aiprf_fpq_document6"
        ]
    };

    // ============================================
    // STEP 3.1 - DECLARATION FIELDS
    // ============================================

    var STEP_3_1 = {
        // Upload preference - Authorised Firm
        UPLOAD_PREF_FIRM: "dfsa_aiprf_d_ifnoisselectedanelectronicsigna",
        UPLOAD_FILE_FIRM: "dfsa_aiprf_d_uploadafiilecandidate",

        // Authority Basis
        AUTHORITY_BASIS: "dfsa__aiprf_fpq_pleaseselectthebasisof",
        AUTHORITY_DETAILS: "dfsa_aiprf_d_pleaseprovidedetailsdaf",

        // Upload preference - Candidate
        UPLOAD_PREF_CANDIDATE: "dfsa_aiprf_d_ifnoisselectedanelectronicsig",
        UPLOAD_FILE_CANDIDATE: "dfsa_aiprf_d_uploadafilecandidated"
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[AIPRF] " + message, data);
            } else {
                console.log("[AIPRF] " + message);
            }
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        log("Warning: Field not found - " + fieldName);
        return null;
    }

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

    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
        }
    }

    function setSubgridVisible(formContext, subgridName, isVisible) {
        var control = formContext.getControl(subgridName);
        if (control && typeof control.setVisible === 'function') {
            control.setVisible(isVisible);
            log("Set subgrid " + subgridName + " visible: " + isVisible);
        } else {
            log("Warning: Subgrid not found or setVisible not available - " + subgridName);
        }
    }

    function setSectionVisible(formContext, sectionName, isVisible) {
        try {
            var tabs = formContext.ui.tabs;
            var sectionFound = false;
            
            log("Attempting to set section visibility: " + sectionName + " = " + isVisible);
            
            // Try to get section from all tabs
            for (var i = 0; i < tabs.getLength(); i++) {
                var tab = tabs.get(i);
                var sections = tab.sections;
                
                for (var j = 0; j < sections.getLength(); j++) {
                    try {
                        var section = sections.get(j);
                        var currentName = section.getName();
                        
                        if (currentName === sectionName) {
                            section.setVisible(isVisible);
                            log("✓ Successfully set section '" + sectionName + "' visible: " + isVisible);
                            sectionFound = true;
                            return;
                        }
                    } catch (sectionError) {
                        // Skip sections that can't be accessed
                        continue;
                    }
                }
            }
            
            if (!sectionFound) {
                log("⚠ Warning: Section '" + sectionName + "' not found. This may be normal if the section doesn't exist on this form.");
                // Try alternative: search by label "Disclosure Documents"
                try {
                    for (var i = 0; i < tabs.getLength(); i++) {
                        var tab = tabs.get(i);
                        var sections = tab.sections;
                        for (var j = 0; j < sections.getLength(); j++) {
                            try {
                                var section = sections.get(j);
                                var label = section.getLabel();
                                if (label && label.toLowerCase().indexOf("disclosure") !== -1) {
                                    section.setVisible(isVisible);
                                    log("✓ Found section by label 'Disclosure Documents' and set visible: " + isVisible);
                                    return;
                                }
                            } catch (e) {
                                continue;
                            }
                        }
                    }
                } catch (e) {
                    log("⚠ Could not find section by label either: " + e.message);
                }
            }
        } catch (e) {
            log("⚠ Error setting section visibility for '" + sectionName + "': " + e.message);
        }
    }

    function isYes(value) {
        return (value === true || value == 1 || value == OPTIONS.YES);
    }

    function isNo(value) {
        return (value === false || value == 0 || value == OPTIONS.NO);
    }

    // ============================================
    // STEP 1.1 - APPLICANT INFORMATION LOGIC
    // ============================================

    /**
     * Previously held DFSA authorisation → Show candidate selection
     */
    function handlePrevHeldDFSA(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.PREV_HELD_DFSA);
        log("Prev Held DFSA: " + value);

        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE_LIST, show);
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE_UP, show);
    }

    /**
     * Used other names → Show name change fields
     */
    function handleUsedOtherNames(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.USED_OTHER_NAMES);
        log("Used Other Names: " + value);

        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_1.STATE_OTHER_NAMES, show);
        setFieldVisible(formContext, STEP_1_1.DATE_NAME_CHANGED, show);
        setFieldVisible(formContext, STEP_1_1.REASON_NAME_CHANGE, show);
    }

    /**
     * How long resided → Show previous address (if less than 5 years / No)
     */
    function handleHowLongResided(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.HOW_LONG_RESIDED);
        log("How Long Resided: " + value);

        // Show address fields if NO (0) - meaning less than 5 years
        var show = isNo(value);
        setFieldVisible(formContext, STEP_1_1.FHL_BUILDING, show);
        setFieldVisible(formContext, STEP_1_1.FHL_STREET, show);
        setFieldVisible(formContext, STEP_1_1.FHL_DISTRICT, show);
        setFieldVisible(formContext, STEP_1_1.FHL_CITY, show);
        setFieldVisible(formContext, STEP_1_1.FHL_POSTCODE, show);
    }

    /**
     * Holds licensed status → Show regulator, date, Mandatory LF subgrid
     * Note: Career History subgrid (Subgrid_new_3) is on Step 2.1 and always visible
     */
    function handleHoldsLicensedStatus(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.HOLDS_LICENSED_STATUS);
        log("Holds Licensed Status: " + value);

        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_1.REGULATOR, show);
        setFieldVisible(formContext, STEP_1_1.DATE_STARTED, show);
        setSubgridVisible(formContext, STEP_1_1.SUBGRID_MANDATORY_LF, show);
    }

    /**
     * Licensed Function selected → Show relevant fields based on selection
     */
    function handleLicensedFunction(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.LICENSED_FUNCTION);
        log("Licensed Function: " + value);

        var isPrincipalRep = (value == OPTIONS.LF_PRINCIPAL_REP);
        var isSEOorLRO = (value == OPTIONS.LF_SEO || value == OPTIONS.LF_LRO);
        var hasValue = (value !== null && value !== undefined);

        // Name fields (a, b, c) - only for Principal Rep
        setFieldVisible(formContext, STEP_1_1.NAME_A, isPrincipalRep);
        setFieldVisible(formContext, STEP_1_1.NAME_B, isPrincipalRep);
        setFieldVisible(formContext, STEP_1_1.NAME_C, isPrincipalRep);

        // Mandatory functions - shown when NOT Principal Rep and has value
        var showMandatory = hasValue && !isPrincipalRep;
        setFieldVisible(formContext, STEP_1_1.SEO_MLF, showMandatory);
        setFieldVisible(formContext, STEP_1_1.FINANCE_MLF, showMandatory);
        setFieldVisible(formContext, STEP_1_1.MLRO_MLF, showMandatory);
        setFieldVisible(formContext, STEP_1_1.COMPLIANCE_MLF, showMandatory);
        setFieldVisible(formContext, STEP_1_1.NO_MANDATORY_MLF, showMandatory);

        // Will be executive - only for SEO or LRO
        setFieldVisible(formContext, STEP_1_1.WILL_BE_EXECUTIVE, isSEOorLRO);
    }

    // ============================================
    // STEP 2.2 - QUALIFICATIONS LOGIC
    // ============================================

    /**
     * Has Higher Education → Show subgrid
     */
    function handleHigherEducation(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_HIGHER_ED);
        log("Has Higher Education: " + value);

        setSubgridVisible(formContext, STEP_2_2.SUBGRID_HIGHER_ED, isYes(value));
    }

    /**
     * Has Professional Qualifications → Show subgrid
     */
    function handleProfessionalQualifications(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_PROF_QUAL);
        log("Has Professional Qualifications: " + value);

        setSubgridVisible(formContext, STEP_2_2.SUBGRID_PROF_QUAL, isYes(value));
    }

    /**
     * Has Other Qualifications → Show subgrid
     */
    function handleOtherQualifications(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_OTHER_QUAL);
        log("Has Other Qualifications: " + value);

        setSubgridVisible(formContext, STEP_2_2.SUBGRID_OTHER_QUAL, isYes(value));
    }

    /**
     * Has Current Memberships → Show subgrid
     */
    function handleCurrentMemberships(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.HAS_MEMBERSHIPS);
        log("Has Current Memberships: " + value);

        setSubgridVisible(formContext, STEP_2_2.SUBGRID_MEMBERSHIPS, isYes(value));
    }

    /**
     * Previously worked in DIFC → Show overview / Hide how to obtain
     */
    function handleDIFCExperience(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.PREV_WORKED_DIFC);
        log("Previously Worked DIFC: " + value);

        var hasExperience = isYes(value);
        setFieldVisible(formContext, STEP_2_2.OVERVIEW_DIFC, hasExperience);
        setFieldVisible(formContext, STEP_2_2.HOW_OBTAIN_DIFC, !hasExperience);
    }

    /**
     * Previously worked in industry → Show years / Hide how to obtain
     */
    function handleIndustryExperience(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_2.PREV_WORKED_INDUSTRY);
        log("Previously Worked Industry: " + value);

        var hasExperience = isYes(value);
        setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, hasExperience);
        setFieldVisible(formContext, STEP_2_2.HOW_OBTAIN_INDUSTRY, !hasExperience);
    }

    // ============================================
    // STEP 2.3 - OTHER HOLDINGS LOGIC
    // ============================================

    /**
     * Holds Other Positions → Show subgrid and further support field
     */
    function handleOtherPositions(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_3.HOLDS_OTHER_POSITIONS);
        log("Holds Other Positions: " + value);

        var show = isYes(value);
        setSubgridVisible(formContext, STEP_2_3.SUBGRID_OTHER_POSITIONS, show);
        setFieldVisible(formContext, STEP_2_3.FURTHER_SUPPORT, show);
    }

    // ============================================
    // STEP 2.4 - FIT AND PROPER LOGIC
    // ============================================

    /**
     * Checks if ANY Fit & Proper question (excluding the first chained one) has value = Yes
     * Returns true if at least one question is answered Yes
     */
    function checkAnyFitAndProperYes(formContext) {
        // Skip index 0 (dfsa_aiprf_fpq_hasthecandidateever) as it's the chained question
        // Check all questions from index 1 onwards
        for (var i = 1; i < STEP_2_4.QUESTIONS.length; i++) {
            var q = STEP_2_4.QUESTIONS[i];
            var value = getFieldValue(formContext, q.trigger);
            if (isYes(value)) {
                log("Fit & Proper - Found Yes answer on: " + q.trigger);
                return true;
            }
        }
        return false;
    }

    /**
     * Updates upload fields visibility based on whether ANY Fit & Proper question is Yes
     */
    function updateUploadFieldsVisibility(formContext) {
        var showUpload = checkAnyFitAndProperYes(formContext);
        log("Update upload fields visibility: " + showUpload);
        
        STEP_2_4.UPLOAD_FIELDS.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, showUpload);
        });
    }

    /**
     * Generic handler for Fit and Proper Yes/No questions
     */
    function handleFitAndProperQuestion(formContext, triggerField, explanationField) {
        var value = getFieldValue(formContext, triggerField);
        log("Fit & Proper - " + triggerField + ": " + value);

        var show = isYes(value);
        setFieldVisible(formContext, explanationField, show);
        setFieldRequired(formContext, explanationField, show);

        // Update upload fields visibility when any question changes
        updateUploadFieldsVisibility(formContext);
    }

    /**
     * Handle all Fit and Proper questions
     */
    function handleAllFitAndProper(executionContext) {
        var formContext = executionContext.getFormContext();

        // Handle chained question (index 0) separately
        var firstQ = STEP_2_4.QUESTIONS[0];
        var firstValue = getFieldValue(formContext, firstQ.trigger);
        var showChained = isYes(firstValue);
        setFieldVisible(formContext, firstQ.explanation, showChained);

        // Handle all other questions
        for (var i = 1; i < STEP_2_4.QUESTIONS.length; i++) {
            var q = STEP_2_4.QUESTIONS[i];
            var value = getFieldValue(formContext, q.trigger);
            var show = isYes(value);
            setFieldVisible(formContext, q.explanation, show);
            setFieldRequired(formContext, q.explanation, show);
        }

        // Update upload fields visibility once after evaluating all questions
        updateUploadFieldsVisibility(formContext);
    }

    /**
     * Handler for the first chained question
     */
    function handleFitAndProperChained(executionContext) {
        var formContext = executionContext.getFormContext();
        var q = STEP_2_4.QUESTIONS[0];
        var value = getFieldValue(formContext, q.trigger);
        log("Fit & Proper - Chained question " + q.trigger + ": " + value);

        var show = isYes(value);
        setFieldVisible(formContext, q.explanation, show);
    }

    /**
     * Create individual handler for each F&P question (from index 1 onwards)
     */
    function createFitAndProperHandler(index) {
        return function (executionContext) {
            var formContext = executionContext.getFormContext();
            var q = STEP_2_4.QUESTIONS[index];
            handleFitAndProperQuestion(formContext, q.trigger, q.explanation);
        };
    }

    // ============================================
    // STEP 3.1 - DECLARATION LOGIC
    // ============================================

    /**
     * Upload preference (Firm) → Show upload file field
     */
    function handleUploadPrefFirm(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_1.UPLOAD_PREF_FIRM);
        log("Upload Pref Firm: " + value);

        setFieldVisible(formContext, STEP_3_1.UPLOAD_FILE_FIRM, isYes(value));
    }

    /**
     * Authority Basis → Show details if "Other"
     */
    function handleAuthorityBasis(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_1.AUTHORITY_BASIS);
        log("Authority Basis: " + value);

        var isOther = (value == OPTIONS.AUTHORITY_OTHER);
        setFieldVisible(formContext, STEP_3_1.AUTHORITY_DETAILS, isOther);
        setFieldRequired(formContext, STEP_3_1.AUTHORITY_DETAILS, isOther);
    }

    /**
     * Upload preference (Candidate) → Show upload file field
     */
    function handleUploadPrefCandidate(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_1.UPLOAD_PREF_CANDIDATE);
        log("Upload Pref Candidate: " + value);

        setFieldVisible(formContext, STEP_3_1.UPLOAD_FILE_CANDIDATE, isYes(value));
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Step 1.1
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE_LIST, false);
        setFieldVisible(formContext, STEP_1_1.SELECT_CANDIDATE_UP, false);
        setFieldVisible(formContext, STEP_1_1.STATE_OTHER_NAMES, false);
        setFieldVisible(formContext, STEP_1_1.DATE_NAME_CHANGED, false);
        setFieldVisible(formContext, STEP_1_1.REASON_NAME_CHANGE, false);
        setFieldVisible(formContext, STEP_1_1.FHL_BUILDING, false);
        setFieldVisible(formContext, STEP_1_1.FHL_STREET, false);
        setFieldVisible(formContext, STEP_1_1.FHL_DISTRICT, false);
        setFieldVisible(formContext, STEP_1_1.FHL_CITY, false);
        setFieldVisible(formContext, STEP_1_1.FHL_POSTCODE, false);
        setFieldVisible(formContext, STEP_1_1.REGULATOR, false);
        setFieldVisible(formContext, STEP_1_1.DATE_STARTED, false);
        setSubgridVisible(formContext, STEP_1_1.SUBGRID_MANDATORY_LF, false);
        // Note: Career History subgrid (Subgrid_new_3) is on Step 2.1 and always visible - not hidden
        setFieldVisible(formContext, STEP_1_1.NAME_A, false);
        setFieldVisible(formContext, STEP_1_1.NAME_B, false);
        setFieldVisible(formContext, STEP_1_1.NAME_C, false);
        setFieldVisible(formContext, STEP_1_1.SEO_MLF, false);
        setFieldVisible(formContext, STEP_1_1.FINANCE_MLF, false);
        setFieldVisible(formContext, STEP_1_1.MLRO_MLF, false);
        setFieldVisible(formContext, STEP_1_1.COMPLIANCE_MLF, false);
        setFieldVisible(formContext, STEP_1_1.NO_MANDATORY_MLF, false);
        setFieldVisible(formContext, STEP_1_1.WILL_BE_EXECUTIVE, false);

        // Step 2.2 subgrids
        setSubgridVisible(formContext, STEP_2_2.SUBGRID_HIGHER_ED, false);
        setSubgridVisible(formContext, STEP_2_2.SUBGRID_PROF_QUAL, false);
        setSubgridVisible(formContext, STEP_2_2.SUBGRID_OTHER_QUAL, false);
        setSubgridVisible(formContext, STEP_2_2.SUBGRID_MEMBERSHIPS, false);
        setFieldVisible(formContext, STEP_2_2.OVERVIEW_DIFC, false);
        setFieldVisible(formContext, STEP_2_2.YEARS_EXPERIENCE, false);

        // Step 2.3 subgrid and field
        setSubgridVisible(formContext, STEP_2_3.SUBGRID_OTHER_POSITIONS, false);
        setFieldVisible(formContext, STEP_2_3.FURTHER_SUPPORT, false);

        // Step 2.4 - Hide all explanations
        STEP_2_4.QUESTIONS.forEach(function (q) {
            setFieldVisible(formContext, q.explanation, false);
        });
        
        // Step 2.4 - Hide upload fields initially
        STEP_2_4.UPLOAD_FIELDS.forEach(function (fieldName) {
            setFieldVisible(formContext, fieldName, false);
        });

        // Step 3.1
        setFieldVisible(formContext, STEP_3_1.UPLOAD_FILE_FIRM, false);
        setFieldVisible(formContext, STEP_3_1.AUTHORITY_DETAILS, false);
        setFieldVisible(formContext, STEP_3_1.UPLOAD_FILE_CANDIDATE, false);

        log("All conditional fields hidden.");
    }

    /**
     * Evaluates all visibility rules based on current field values
     */
    function evaluateAllVisibility(formContext) {
        log("Evaluating all visibility rules...");

        var executionContext = { getFormContext: function () { return formContext; } };

        // Step 1.1
        handlePrevHeldDFSA(executionContext);
        handleUsedOtherNames(executionContext);
        handleHowLongResided(executionContext);
        handleHoldsLicensedStatus(executionContext);
        handleLicensedFunction(executionContext);

        // Step 2.2
        handleHigherEducation(executionContext);
        handleProfessionalQualifications(executionContext);
        handleOtherQualifications(executionContext);
        handleCurrentMemberships(executionContext);
        handleDIFCExperience(executionContext);
        handleIndustryExperience(executionContext);

        // Step 2.3
        handleOtherPositions(executionContext);

        // Step 2.4
        handleAllFitAndProper(executionContext);

        // Step 3.1
        handleUploadPrefFirm(executionContext);
        handleAuthorityBasis(executionContext);
        handleUploadPrefCandidate(executionContext);

        log("All visibility rules evaluated.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var handlers = [
            // Step 1.1
            { field: STEP_1_1.PREV_HELD_DFSA, handler: handlePrevHeldDFSA },
            { field: STEP_1_1.USED_OTHER_NAMES, handler: handleUsedOtherNames },
            { field: STEP_1_1.HOW_LONG_RESIDED, handler: handleHowLongResided },
            { field: STEP_1_1.HOLDS_LICENSED_STATUS, handler: handleHoldsLicensedStatus },
            { field: STEP_1_1.LICENSED_FUNCTION, handler: handleLicensedFunction },

            // Step 2.2
            { field: STEP_2_2.HAS_HIGHER_ED, handler: handleHigherEducation },
            { field: STEP_2_2.HAS_PROF_QUAL, handler: handleProfessionalQualifications },
            { field: STEP_2_2.HAS_OTHER_QUAL, handler: handleOtherQualifications },
            { field: STEP_2_2.HAS_MEMBERSHIPS, handler: handleCurrentMemberships },
            { field: STEP_2_2.PREV_WORKED_DIFC, handler: handleDIFCExperience },
            { field: STEP_2_2.PREV_WORKED_INDUSTRY, handler: handleIndustryExperience },

            // Step 2.3
            { field: STEP_2_3.HOLDS_OTHER_POSITIONS, handler: handleOtherPositions },

            // Step 3.1
            { field: STEP_3_1.UPLOAD_PREF_FIRM, handler: handleUploadPrefFirm },
            { field: STEP_3_1.AUTHORITY_BASIS, handler: handleAuthorityBasis },
            { field: STEP_3_1.UPLOAD_PREF_CANDIDATE, handler: handleUploadPrefCandidate }
        ];

        // Register Step 2.4 Fit and Proper handlers
        // Index 0 is the chained question - use special handler
        handlers.push({ field: STEP_2_4.QUESTIONS[0].trigger, handler: handleFitAndProperChained });
        
        // Index 1 onwards use the regular handlers
        for (var i = 1; i < STEP_2_4.QUESTIONS.length; i++) {
            handlers.push({ field: STEP_2_4.QUESTIONS[i].trigger, handler: createFitAndProperHandler(i) });
        }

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
        log("=== AIPRFFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Register event handlers
        registerEventHandlers(formContext);

        // Evaluate visibility based on current values
        evaluateAllVisibility(formContext);

        log("=== AIPRFFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    AIPRFFormHandler.onLoad = onLoad;

    // Expose individual handlers for direct use if needed
    AIPRFFormHandler.handlePrevHeldDFSA = handlePrevHeldDFSA;
    AIPRFFormHandler.handleUsedOtherNames = handleUsedOtherNames;
    AIPRFFormHandler.handleHowLongResided = handleHowLongResided;
    AIPRFFormHandler.handleHoldsLicensedStatus = handleHoldsLicensedStatus;
    AIPRFFormHandler.handleLicensedFunction = handleLicensedFunction;
    AIPRFFormHandler.handleHigherEducation = handleHigherEducation;
    AIPRFFormHandler.handleProfessionalQualifications = handleProfessionalQualifications;
    AIPRFFormHandler.handleOtherQualifications = handleOtherQualifications;
    AIPRFFormHandler.handleCurrentMemberships = handleCurrentMemberships;
    AIPRFFormHandler.handleDIFCExperience = handleDIFCExperience;
    AIPRFFormHandler.handleIndustryExperience = handleIndustryExperience;
    AIPRFFormHandler.handleOtherPositions = handleOtherPositions;
    AIPRFFormHandler.handleUploadPrefFirm = handleUploadPrefFirm;
    AIPRFFormHandler.handleAuthorityBasis = handleAuthorityBasis;
    AIPRFFormHandler.handleUploadPrefCandidate = handleUploadPrefCandidate;

})();

