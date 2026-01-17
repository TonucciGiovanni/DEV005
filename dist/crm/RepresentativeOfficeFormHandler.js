/**
 * Representative Office Authorisation Form Handler
 * Entity: dfsa_representativeofficeauthorisationformsd
 * 
 * This script handles all show/hide logic for the Representative Office Authorisation Form.
 * It consolidates logic from all Power Pages steps into a single CRM handler.
 * 
 * Steps Covered:
 * - Step 1.1: Applicant Information (10 rules)
 * - Step 1.2: Ownership Information (4 rules)
 * - Step 2.1: Representative Office (10+ rules)
 * - Step 3.1: Fit and Proper (11 rules)
 * - Step 3.2: Declaration (2 rules)
 * 
 * Deployment:
 * 1. Upload as Web Resource: dfsa_/scripts/RepresentativeOfficeFormHandler.js
 * 2. Add to the main form
 * 3. Register onLoad: RepresentativeOfficeFormHandler.onLoad
 */

var RepresentativeOfficeFormHandler = window.RepresentativeOfficeFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true; // Set to false in production

    // Option Set Values
    var OPTIONS = {
        YES: 356960001,
        NO: 356960000,
        YES_BOOL: true,
        NO_BOOL: false,
        // For two-option fields that use 0/1 instead of boolean
        YES_INT: 1,
        NO_INT: 0,
        // Frequency options
        FREQUENCY_OTHER: 356960004,
        // Marketing target options
        TARGET_EXISTING_CLIENTS: 356960000,
        TARGET_NEW_INTRODUCTIONS: 356960001,
        TARGET_MIX: 356960002,
        // Authority basis options
        AUTHORITY_OTHER: 356960003
    };

    // ============================================
    // STEP 1.1 - APPLICANT INFORMATION FIELDS
    // ============================================
    
    var STEP_1_1 = {
        // Trigger Fields
        BOARD_DIRECTORS_APPROVED: "dfsa_roaf_sd_ci_avetheboarddirectorsapproved",
        REP_OFFICE_ESTABLISHED: "dfsa_roaf_sd_ihog_repofficeestablished",
        APPLICANT_FROM_JURISDICTION: "dfsa_roaf_sd_ri_applicantfromajurisdiction",
        // Financial statement triggers (6 fields)
        FIN_STATEMENTS_AUDITED: "dfsa_roaf_sd_fi_financialstatementsaudited",
        FIN_AUDITOR_UNQUALIFIED: "dfsa_roaf_sd_fi_auditorhasgivenanunqualified",
        FIN_RECENT_CONCLUDED: "dfsa_roaf_sd_fi_representrecentlyconcludedfin",
        FIN_GOING_CONCERN: "dfsa_roaf_sd_fi_firmconsideredgoingconcern",
        FIN_POSITION: "dfsa_roaf_sd_fi_statementfinancialposition",
        FIN_SUFFICIENT_FUNDS: "dfsa_roaf_sd_fi_sufficientfundsexisttosupport",
        // DIFC Premises
        DIFC_PREMISES: "dfsa_roaf_sd_dp_dapplicantalready",
        OFFICE_SHARED: "dfsa_roaf_sd_dp_willofficesharedentity",
        OBJECTION_LETTER: "dfsa_roaf_sd_dp_objectionletterreceivedfrom",
        // Professional adviser
        USING_ADVISER: "dfsa_roaf_sd_pa_firmusingprofessionaladviser",
        // DFSA Rule modification
        DFSA_RULE_MOD: "dfsa_roaf_sd_mddr_willapplicantrequireanydfsa",

        // Conditional Fields
        BOARD_RESOLUTION_UPLOAD: "dfsa_roaf_sd_ci_ploadboardreslutassociateddoc1", // Board resolution upload field
        // Regulatory Information upload fields (always visible)
        REG_UPLOAD_DOC1: "dfsa_roaf_sd_ri_applicantfinservregdoc1",
        REG_UPLOAD_1: "dfsa_roaf_upload1",
        REG_UPLOAD_2: "dfsa_roaf_upload2",
        REG_UPLOAD_3: "dfsa_roaf_upload3",
        REP_OFFICE_JURISDICTION: "dfsa_roaf_sd_ihog_providorepofficejurisdiction",
        REGULATOR_SELECT: "dfsa_roaf_sd_ri_pleaseselectaregulatorfromthe",
        REG_ABOVE_FINANCIAL: "dfsa_roaf_sd_ri_applicantregabovefinancial",
        DETAILS_WHOM_REG: "dfsa_roaf_sd_ri_detailswhomregapplicant",
        FIN_OVERVIEW: "dfsa_roaf_sd_fi_finstatoverviewselected",
        // DIFC office fields
        OFFICE_NUMBER: "dfsa_roaf_sd_dp_officenumber",
        BUILDING: "dfsa_roaf_sd_dp_building",
        DIFC_DISTRICT: "dfsa_roaf_sd_dp_difcdistrict",
        OFFICE_TELEPHONE: "dfsa_roaf_sd_dp_officetelephonenumber",
        OFFICE_SHARED_WITH: "dfsa_roaf_sd_dp_willofficesharedentity",
        // Office shared fields
        SHARED_GROUP_ENTITY: "dfsa_roaf_sd_dp_willofficesharedgroupentity",
        NO_OBJECTION_LETTER_UPLOAD: "dfsa_roaf_sd_dp_uploadthenoobjectionletter",
        // Professional adviser fields
        ADVISER_SELECT: "dfsa_roaf_sd_pa_selectotheriftheadvisersdetail",
        ADVISER_NAME: "dfsa_roaf_sd_pa_contactname",
        ADVISER_EMAIL: "dfsa_roaf_sd_pa_contactemail",
        ADVISER_PHONE: "dfsa_roaf_sd_pa_contacttelephonenumber",
        ADVISER_COPY: "dfsa_roaf_sd_pa_wouldlikecopycorrespondence",
        ADVISER_OTHER: "dfsa_roaf_sd_pa_otherpleasespecify"
    };

    // ============================================
    // STEP 1.2 - OWNERSHIP INFORMATION FIELDS
    // ============================================

    var STEP_1_2 = {
        // Trigger Fields
        CONTROLLER_OF_APPLICANT: "dfsa_roaf_isacontrolleroftheapplicanta",
        HAS_CLOSE_LINK: "dfsa_roaf_doestheapplicanthaveacloselinkbo",
        CLOSE_LINKS_REMAIN: "dfsa_roaf_willanycloselinksremainoperationalbo",
        ADDITIONAL_COMMENTS: "dfsa_roaf_wouldyouliketomakeanyadditional",

        // Conditional Fields - Controller
        CONTROLLER_DETAILS: "dfsa_roaf_detailsapplicantacontrollerbo",
        CONTROLLER_AUTHORISATION: "dfsa_roaf_wouldauthorisationoftheapplicantbo",
        CONTROLLER_EXPLANATION: "dfsa_roaf_detailedexplanationauthorisationbo",

        // Conditional Fields - Close Links (shown when HAS_CLOSE_LINK = Yes)
        CLOSE_LINK_NAMES: "dfsa_roaf_namesdetailsabouttheseentitiesbo",
        CLOSE_LINK_BUSINESS: "dfsa_roaf_businessundertakendetailsabout",
        CLOSE_LINK_WHEN_ESTABLISHED: "dfsa_roaf_whenestablisheddetailsaboutentities",
        CLOSE_LINK_STAFF_COUNT: "dfsa_roaf_numberofstaffdetailsaboutentitiesbo",
        CLOSE_LINK_PROPOSED: "dfsa_roaf_anyproposedbusinesslinkstothe",

        // Conditional Fields - Close Links Remain (shown when CLOSE_LINKS_REMAIN = Yes)
        CLOSE_LINKS_REMAIN_DETAILS: "dfsa_roaf_detailsremainoperationaloncethe",

        // Conditional Fields - Additional Comments (shown when ADDITIONAL_COMMENTS = Yes)
        ADDITIONAL_DETAILS: "dfsa_roaf_detailsadditionalcomments"
    };

    // ============================================
    // STEP 2.1 - REPRESENTATIVE OFFICE FIELDS
    // ============================================

    var STEP_2_1 = {
        // Trigger Fields
        PRINCIPAL_REP_OTHER: "dfsa_roaf_isitintendedthattheprincipal",
        UNREGULATED_ACTIVITIES: "dfsa_roaf_willtheapplicantundertakeanyun",
        CONTACT_FREQUENCY: "dfsa_roaf_howfrequentlywillthisindividual",
        MARKETING_TARGET: "dfsa_roaf_towhomwilltheapplicantprovide",
        MARKET_INVESTMENT_FUNDS: "dfsa_roaf_willtheapplicantmarketinvestment",
        MARKET_RSI: "dfsa_roaf_willtheapplicantmarketrestricted",
        // Checkboxes
        CHECKBOX_WEALTH: "dfsa_roaf_wealthmanagement",
        CHECKBOX_ADVISORY: "dfsa_roaf_advisoryandarranging",
        CHECKBOX_BROKERAGE: "dfsa_roaf_brokerage",
        CHECKBOX_OTHER: "dfsa_roaf_other",

        // Conditional Fields
        PRINCIPAL_REP_DETAILS: "dfsa_roaf_pleaseprovidedetailshr",
        UNREGULATED_OVERVIEW: "dfsa_roaf_pleaseprovideabriefoverviewof",
        UNREGULATED_PERCENTAGE: "dfsa_roaf_whatpercentageofactivitieswillbeun",
        CONTACT_FREQUENCY_OTHER: "dfsa_roaf_otherfrequentlyindividualcontact",
        OTHER_FOCUS: "dfsa_roaf_otherfocusupon",

        // Marketing Target conditional fields (shown only for "Mix" option)
        ESTIMATED_PERCENT_EXISTING: "dfsa_roaf_estimatedpercentageexisting",
        ESTIMATED_PERCENT_NEW: "dfsa_roaf_estimatedpercentagenewintroductions",

        // Section: Significant Clients - Individual fields (5 rows × 3 columns = 15 fields)
        CLIENTS_FIELDS: [
            "dfsa_locationclient1", "dfsa_currentlyservedby1", "dfsa_briefrationaleforwhytheapplicant1",
            "dfsa_locationclient2", "dfsa_currentlyservedby2", "dfsa_briefrationaleforwhytheapplicant2",
            "dfsa_locationclient3", "dfsa_currentlyservedby3", "dfsa_briefrationaleforwhytheapplicant3",
            "dfsa_locationclient4", "dfsa_currentlyservedby4", "dfsa_briefrationaleforwhytheapplicant4",
            "dfsa_locationclient5", "dfsa_currentlyservedby5", "dfsa_briefrationaleforwhytheapplicant5"
        ],

        // Section: Significant Locations - Individual fields (5 rows × 2 columns = 10 fields)
        LOCATIONS_FIELDS: [
            "dfsa_location1", "dfsa_briefoverviewoftargetedsources1",
            "dfsa_location2", "dfsa_briefoverviewoftargetedsources2",
            "dfsa_location3", "dfsa_briefoverviewoftargetedsources3",
            "dfsa_location4", "dfsa_briefoverviewoftargetedsources4",
            "dfsa_location5", "dfsa_briefoverviewoftargetedsources5"
        ],

        // Self-Certification fields (shown when Advisory checkbox is checked)
        SC_SATISFIED: "dfsa_roaf_sc_theapplicanthassatisfieditselfth",
        SC_RSI_RELATED: "dfsa_roaf_sc_rsismarketedareofferedbyarelate",
        SC_NOT_OFFER: "dfsa_roaf_sc_theapplicantwillnotofferorprovid",

        // RSI (Restricted Speculative Investments) conditional fields
        // Shown when dfsa_roaf_willtheapplicantmarketrestricted = Yes
        RSI_OFFERED_BY_RELATED: "dfsa_roaf_rsismarketedareofferedbyarelated",
        RSI_SATISFIED: "dfsa_roaf_theapplicanthassatisfieditselfthat",
        RSI_NOT_OFFER: "dfsa_roaf_theapplicantwillnotofferorprovideany",
        RSI_UPLOAD1: "dfsa_roaf_upload1",
        RSI_UPLOAD2: "dfsa_roaf_upload2",
        RSI_UPLOAD3: "dfsa_roaf_upload3",

        // Subgrid control names (verified from CRM)
        SUBGRID_SHAREHOLDERS: "Subgrid_new_1",                      // Step 1.2 - Shareholders
        SUBGRID_BENEFICIAL_OWNERS: "Subgrid_new_2",                 // Step 1.2 - Beneficial Owners
        SUBGRID_HUMAN_RESOURCE: "Subgrid_ROAF_Human_Ressource",     // Step 2.1 - Human Resources
        SUBGRID_APPLICANT_FUNCTION: "Subgrid_ROAF_applicant_function", // Step 2.1 - Applicant Function
        SUBGRID_FUND_MARKETING: "Subgrid_ROAF_Mkting_Fund_marketing",  // Step 2.1 - Fund Marketing
        SUBGRID_DESIGNATED_FUND: "Subgrid_Designated_Fund",            // Step 2.1 - Designated Fund
        SUBGRID_NON_DESIGNATED_FUND: "Subgrid_Non_Designated_Fund"     // Step 2.1 - Non-Designated Fund
    };

    // ============================================
    // STEP 3.1 - FIT AND PROPER FIELDS
    // ============================================

    var STEP_3_1 = {
        // Trigger → Explanation pairs (Yes = 356960001 → Show)
        // Updated with correct CRM field names
        QUESTIONS: [
            { trigger: "cr5f7_roaf_istheapplicantoranymemberapplicants", explanation: "dfsa_roaf_pleaseprovideadetailedexplanation" },
            { trigger: "dfsa_roaf_upbeenconvictedorfoundguiltybyany", explanation: "cr5f7_roaf_leaseprovidedetailedexplanatione" },
            { trigger: "dfsa_roaf_upbeenthesubjectofdisciplinary", explanation: "dfsa_roaf_pleaseprovideadetailede" },
            { trigger: "dfsa_roaf_contravenedanyprovisionoffinancial", explanation: "dfsa_roaf_provideadetailedexpcontravened" },
            { trigger: "dfsa_roaf_beenrefusedorhadarestrictionplaced", explanation: "dfsa_roaf_pleaseprovideadetailedexprefused" },
            { trigger: "dfsa_roaf_beenthesubjectofanadversefinding", explanation: "dfsa_roaf_pleaseprovideadetailedexpsubject" },
            { trigger: "dfsa_roaf_beencensureddisciplinedcriticised", explanation: "dfsa_roaf_pleaseprovideadetailedexpcensured" },
            { trigger: "dfsa_roaf_receivedawarningwhetherpublic", explanation: "dfsa_roaf_pleaseprovideadetailedexpreceived" },
            { trigger: "dfsa_roaf_withdrawnorbeenrequestedtowithdraw", explanation: "dfsa_roaf_pleaseprovideadetailedexpwithdrawn" },
            { trigger: "dfsa_roaf_subjectcomplaintsinpastyear", explanation: "dfsa_roaf_pleasestatenumbercomplaintsreceived" },
            { trigger: "dfsa_roaf_isthereanyotherinformationapplicant", explanation: "dfsa_roaf_pleaseprovideadetailedexpother", usesBoolYes: true }
        ]
    };

    // ============================================
    // STEP 3.2 - DECLARATION FIELDS
    // ============================================

    var STEP_3_2 = {
        // Trigger Fields
        AUTHORITY_BASIS: "dfsa_pleaseselectthebasis",
        UPLOAD_FILE_PREFERENCE: "dfsa_roaf_alternativelyisanuploadedfile",

        // Conditional Fields
        AUTHORITY_EXPLANATION: "dfsa_roaf_pleaseprovideanexplanation",
        UPLOAD_FILE: "dfsa_roaf_uploadafileheadofficerepresentative"
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[RepOfficeFormHandler] " + message, data);
            } else {
                console.log("[RepOfficeFormHandler] " + message);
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

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute && attribute.controls) {
            attribute.controls.forEach(function (control) {
                if (control && typeof control.setVisible === "function") {
                    control.setVisible(isVisible);
                }
            });
            log("Set '" + fieldName + "' visible: " + isVisible);
        } else {
            log("Warning: Field '" + fieldName + "' not found on form or has no controls");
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
        if (control) {
            // Check if setVisible method exists (different control types)
            if (typeof control.setVisible === "function") {
                control.setVisible(isVisible);
                log("Set subgrid '" + subgridName + "' visible: " + isVisible);
            } else {
                // Try alternative approach for UCI subgrids
                log("Warning: Subgrid '" + subgridName + "' does not support setVisible directly");
            }
        } else {
            log("Warning: Subgrid '" + subgridName + "' not found on form");
        }
    }

    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                log("Set section '" + tabName + "/" + sectionName + "' visible: " + isVisible);
            }
        }
    }

    // ============================================
    // STEP 1.1 - APPLICANT INFORMATION LOGIC
    // ============================================

    /**
     * Board Directors Approved → Show Board Resolution Upload
     */
    function handleBoardDirectorsApproved(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.BOARD_DIRECTORS_APPROVED);
        log("Board Directors Approved:", value);

        var showUpload = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);
        setFieldVisible(formContext, STEP_1_1.BOARD_RESOLUTION_UPLOAD, showUpload);
    }

    /**
     * Rep Office Established → Show Jurisdiction (if NO)
     */
    function handleRepOfficeEstablished(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.REP_OFFICE_ESTABLISHED);
        log("Rep Office Established:", value);

        // Show jurisdiction field when "No" (0 or false)
        var showJurisdiction = (value == OPTIONS.NO_INT || value === OPTIONS.NO_BOOL);
        setFieldVisible(formContext, STEP_1_1.REP_OFFICE_JURISDICTION, showJurisdiction);
    }

    /**
     * Applicant from Recognized Jurisdiction → Toggle fields
     */
    function handleApplicantFromJurisdiction(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.APPLICANT_FROM_JURISDICTION);
        log("Applicant from Jurisdiction:", value);

        var isFromJurisdiction = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_1_1.REGULATOR_SELECT, isFromJurisdiction);
        setFieldVisible(formContext, STEP_1_1.REG_ABOVE_FINANCIAL, isFromJurisdiction);
        setFieldVisible(formContext, STEP_1_1.DETAILS_WHOM_REG, !isFromJurisdiction);
    }

    /**
     * Financial Statements (Composite) → Show Overview if ANY is "No"
     */
    function handleFinancialStatements(executionContext) {
        var formContext = executionContext.getFormContext();

        var fields = [
            STEP_1_1.FIN_STATEMENTS_AUDITED,
            STEP_1_1.FIN_AUDITOR_UNQUALIFIED,
            STEP_1_1.FIN_RECENT_CONCLUDED,
            STEP_1_1.FIN_GOING_CONCERN,
            STEP_1_1.FIN_POSITION,
            STEP_1_1.FIN_SUFFICIENT_FUNDS
        ];

        var anyNo = false;
        fields.forEach(function (fieldName) {
            var value = getFieldValue(formContext, fieldName);
            if (value == OPTIONS.NO_INT || value === OPTIONS.NO_BOOL) {
                anyNo = true;
            }
        });

        log("Financial Statements - Any No:", anyNo);
        setFieldVisible(formContext, STEP_1_1.FIN_OVERVIEW, anyNo);
    }

    /**
     * DIFC Premises → Show office details
     */
    function handleDIFCPremises(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.DIFC_PREMISES);
        log("DIFC Premises:", value);

        var hasPremises = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_1_1.OFFICE_NUMBER, hasPremises);
        setFieldVisible(formContext, STEP_1_1.BUILDING, hasPremises);
        setFieldVisible(formContext, STEP_1_1.DIFC_DISTRICT, hasPremises);
        setFieldVisible(formContext, STEP_1_1.OFFICE_TELEPHONE, hasPremises);
        setFieldVisible(formContext, STEP_1_1.OFFICE_SHARED_WITH, hasPremises);

        // If premises is hidden, also hide dependent fields
        if (!hasPremises) {
            setFieldVisible(formContext, STEP_1_1.SHARED_GROUP_ENTITY, false);
            setFieldVisible(formContext, STEP_1_1.NO_OBJECTION_LETTER_UPLOAD, false);
        }
    }

    /**
     * Office Shared with Entity → Show group entity & objection letter fields
     */
    function handleOfficeShared(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.OFFICE_SHARED);
        log("Office Shared:", value);

        var isShared = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_1_1.SHARED_GROUP_ENTITY, isShared);
        setFieldVisible(formContext, STEP_1_1.OBJECTION_LETTER, isShared);

        // If not shared, hide dependent upload field
        if (!isShared) {
            setFieldVisible(formContext, STEP_1_1.NO_OBJECTION_LETTER_UPLOAD, false);
        }
    }

    /**
     * Objection Letter Received → Show upload field
     */
    function handleObjectionLetter(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.OBJECTION_LETTER);
        log("Objection Letter:", value);

        var hasLetter = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);
        setFieldVisible(formContext, STEP_1_1.NO_OBJECTION_LETTER_UPLOAD, hasLetter);
    }

    /**
     * Using Professional Adviser → Show adviser details
     */
    function handleProfessionalAdviser(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.USING_ADVISER);
        log("Using Adviser:", value);

        var usingAdviser = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_1_1.ADVISER_SELECT, usingAdviser);
        setFieldVisible(formContext, STEP_1_1.ADVISER_NAME, usingAdviser);
        setFieldVisible(formContext, STEP_1_1.ADVISER_EMAIL, usingAdviser);
        setFieldVisible(formContext, STEP_1_1.ADVISER_PHONE, usingAdviser);
        setFieldVisible(formContext, STEP_1_1.ADVISER_COPY, usingAdviser);
        setFieldVisible(formContext, STEP_1_1.ADVISER_OTHER, usingAdviser);
    }

    // ============================================
    // STEP 1.2 - OWNERSHIP INFORMATION LOGIC
    // ============================================

    /**
     * Controller of Applicant → Show controller details
     */
    function handleControllerOfApplicant(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.CONTROLLER_OF_APPLICANT);
        log("Controller of Applicant:", value);

        var isController = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_1_2.CONTROLLER_DETAILS, isController);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_AUTHORISATION, isController);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_EXPLANATION, isController);
    }

    /**
     * Has Close Link → Show close links details
     * Default is "No", so all close link fields are hidden on load
     * When "Yes" is selected, show all close link detail fields
     */
    function handleHasCloseLink(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.HAS_CLOSE_LINK);
        log("Has Close Link:", value);

        var hasCloseLink = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        // Show/hide all close link detail fields
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_NAMES, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_BUSINESS, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_WHEN_ESTABLISHED, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_STAFF_COUNT, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_PROPOSED, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_REMAIN, hasCloseLink);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS, hasCloseLink);

        // If no close link, hide all dependent fields (cascade)
        if (!hasCloseLink) {
            setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_REMAIN_DETAILS, false);
            setFieldVisible(formContext, STEP_1_2.ADDITIONAL_DETAILS, false);
        } else {
            // Re-evaluate dependent fields based on their current values
            handleCloseLinksRemain(executionContext);
            handleAdditionalComments(executionContext);
        }
    }

    /**
     * Close Links Remain Operational → Show details
     * Default is "No", so details field is hidden
     * When "Yes" is selected, show details field
     */
    function handleCloseLinksRemain(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.CLOSE_LINKS_REMAIN);
        log("Close Links Remain:", value);

        var linksRemain = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_REMAIN_DETAILS, linksRemain);
    }

    /**
     * Additional Comments → Show details
     */
    function handleAdditionalComments(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.ADDITIONAL_COMMENTS);
        log("Additional Comments:", value);

        var hasComments = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_DETAILS, hasComments);
    }

    // ============================================
    // STEP 2.1 - REPRESENTATIVE OFFICE LOGIC
    // ============================================

    /**
     * Principal Representative Other Responsibility → Show details
     */
    function handlePrincipalRepOther(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.PRINCIPAL_REP_OTHER);
        log("Principal Rep Other:", value);

        var hasOther = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);
        setFieldVisible(formContext, STEP_2_1.PRINCIPAL_REP_DETAILS, hasOther);
    }

    /**
     * Unregulated Activities → Show overview and percentage
     */
    function handleUnregulatedActivities(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.UNREGULATED_ACTIVITIES);
        log("Unregulated Activities:", value);

        var hasUnregulated = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        setFieldVisible(formContext, STEP_2_1.UNREGULATED_OVERVIEW, hasUnregulated);
        setFieldVisible(formContext, STEP_2_1.UNREGULATED_PERCENTAGE, hasUnregulated);
    }

    /**
     * Contact Frequency → Show "Other" field if selected
     */
    function handleContactFrequency(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.CONTACT_FREQUENCY);
        log("Contact Frequency:", value);

        var isOther = (value == OPTIONS.FREQUENCY_OTHER);
        setFieldVisible(formContext, STEP_2_1.CONTACT_FREQUENCY_OTHER, isOther);
    }

    /**
     * Marketing Target → Show clients/locations sections and percentage fields based on selection
     * 
     * OnLoad: No default selection, all conditional fields/sections hidden
     * - "Existing Group clients only" (356960000): Show ROAF_Mkting_significant_clients section only
     * - "New introductions for the Group only" (356960001): Show ROAF_Mkting_significant_locations section only
     * - "A mix of existing clients and new introductions" (356960002): Show both sections + percentage fields
     */
    function handleMarketingTarget(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.MARKETING_TARGET);
        log("Marketing Target:", value);

        // Determine what to show based on selection
        var isExistingOnly = (value == OPTIONS.TARGET_EXISTING_CLIENTS);
        var isNewOnly = (value == OPTIONS.TARGET_NEW_INTRODUCTIONS);
        var isMix = (value == OPTIONS.TARGET_MIX);

        // Show clients section fields for "Existing only" or "Mix"
        var showClients = isExistingOnly || isMix;
        setClientsFieldsVisible(formContext, showClients);

        // Show locations section fields for "New introductions only" or "Mix"
        var showLocations = isNewOnly || isMix;
        setLocationsFieldsVisible(formContext, showLocations);

        // Show percentage fields ONLY for "Mix" option
        setFieldVisible(formContext, STEP_2_1.ESTIMATED_PERCENT_EXISTING, isMix);
        setFieldVisible(formContext, STEP_2_1.ESTIMATED_PERCENT_NEW, isMix);

        log("Clients section visible:", showClients);
        log("Locations section visible:", showLocations);
        log("Percentage fields visible:", isMix);
    }

    /**
     * Helper: Show/Hide all Significant Clients fields (15 fields)
     */
    function setClientsFieldsVisible(formContext, isVisible) {
        STEP_2_1.CLIENTS_FIELDS.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
        log("Set all " + STEP_2_1.CLIENTS_FIELDS.length + " clients fields visible: " + isVisible);
    }

    /**
     * Helper: Show/Hide all Significant Locations fields (10 fields)
     */
    function setLocationsFieldsVisible(formContext, isVisible) {
        STEP_2_1.LOCATIONS_FIELDS.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
        log("Set all " + STEP_2_1.LOCATIONS_FIELDS.length + " locations fields visible: " + isVisible);
    }

    /**
     * Market Investment Funds → Show RSI question + fund marketing subgrids
     * 
     * When "Yes" is selected:
     * - Show question: dfsa_roaf_willtheapplicantmarketrestricted
     * - Show subgrids: Fund Marketing, Designated Fund, Non-Designated Fund
     */
    function handleMarketInvestmentFunds(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.MARKET_INVESTMENT_FUNDS);
        log("Market Investment Funds:", value);

        var marketsFunds = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        // Show/hide the RSI question
        setFieldVisible(formContext, STEP_2_1.MARKET_RSI, marketsFunds);

        // Show/hide fund marketing subgrids
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_FUND_MARKETING, marketsFunds);
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_DESIGNATED_FUND, marketsFunds);
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_NON_DESIGNATED_FUND, marketsFunds);

        // If hiding investment funds, also hide all RSI dependent fields
        if (!marketsFunds) {
            hideAllRSIFields(formContext);
        } else {
            // Re-evaluate RSI visibility based on current value
            handleMarketRSI(executionContext);
        }
    }

    /**
     * Market RSI → Show RSI certification fields and uploads
     * 
     * When "Yes" is selected on dfsa_roaf_willtheapplicantmarketrestricted:
     * - Show: dfsa_roaf_rsismarketedareofferedbyarelated
     * - Show: dfsa_roaf_theapplicanthassatisfieditselfthat
     * - Show: dfsa_roaf_theapplicantwillnotofferorprovideany
     * - Show: dfsa_roaf_upload1, dfsa_roaf_upload2, dfsa_roaf_upload3
     */
    function handleMarketRSI(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_2_1.MARKET_RSI);
        log("Market RSI:", value);

        var marketsRSI = (value == OPTIONS.YES_INT || value === OPTIONS.YES_BOOL);

        // Show/hide RSI certification fields
        setFieldVisible(formContext, STEP_2_1.RSI_OFFERED_BY_RELATED, marketsRSI);
        setFieldVisible(formContext, STEP_2_1.RSI_SATISFIED, marketsRSI);
        setFieldVisible(formContext, STEP_2_1.RSI_NOT_OFFER, marketsRSI);

        // Show/hide RSI upload fields
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD1, marketsRSI);
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD2, marketsRSI);
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD3, marketsRSI);
    }

    /**
     * Helper: Hide all RSI related fields
     */
    function hideAllRSIFields(formContext) {
        setFieldVisible(formContext, STEP_2_1.RSI_OFFERED_BY_RELATED, false);
        setFieldVisible(formContext, STEP_2_1.RSI_SATISFIED, false);
        setFieldVisible(formContext, STEP_2_1.RSI_NOT_OFFER, false);
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD1, false);
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD2, false);
        setFieldVisible(formContext, STEP_2_1.RSI_UPLOAD3, false);
    }

    /**
     * Checkbox: Wealth Management OR Advisory → Show Investment Funds question
     */
    function handleWealthAdvisoryCheckboxes(executionContext) {
        var formContext = executionContext.getFormContext();

        var wealthChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_WEALTH) === true;
        var advisoryChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_ADVISORY) === true;

        log("Wealth checkbox:", wealthChecked, "Advisory checkbox:", advisoryChecked);

        var showInvestmentQuestion = wealthChecked || advisoryChecked;
        setFieldVisible(formContext, STEP_2_1.MARKET_INVESTMENT_FUNDS, showInvestmentQuestion);

        // If hidden, also hide dependent fields and subgrids (cascade)
        if (!showInvestmentQuestion) {
            // Hide the RSI question
            setFieldVisible(formContext, STEP_2_1.MARKET_RSI, false);
            // Hide RSI dependent fields
            hideAllRSIFields(formContext);
            // Hide fund marketing subgrids
            setSubgridVisible(formContext, STEP_2_1.SUBGRID_FUND_MARKETING, false);
            setSubgridVisible(formContext, STEP_2_1.SUBGRID_DESIGNATED_FUND, false);
            setSubgridVisible(formContext, STEP_2_1.SUBGRID_NON_DESIGNATED_FUND, false);
        }
    }

    /**
     * Checkbox: Brokerage OR Advisory
     * Note: RSI question visibility is now controlled ONLY by dfsa_roaf_willtheapplicantmarketinvestment
     * This function is kept for potential future use or can be removed if not needed
     */
    function handleBrokerageAdvisoryCheckboxes(executionContext) {
        var formContext = executionContext.getFormContext();

        var brokerageChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_BROKERAGE) === true;
        var advisoryChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_ADVISORY) === true;

        log("Brokerage checkbox:", brokerageChecked, "Advisory checkbox:", advisoryChecked);

        // RSI question is now controlled by handleMarketInvestmentFunds only
        // No action needed here
    }

    /**
     * Checkbox: Other → Show "Other focus" field
     */
    function handleOtherCheckbox(executionContext) {
        var formContext = executionContext.getFormContext();
        var otherChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_OTHER) === true;
        log("Other checkbox:", otherChecked);

        setFieldVisible(formContext, STEP_2_1.OTHER_FOCUS, otherChecked);
    }

    /**
     * Checkbox: Advisory → Show self-certify fields
     */
    function handleAdvisoryForSelfCertify(executionContext) {
        var formContext = executionContext.getFormContext();
        var advisoryChecked = getFieldValue(formContext, STEP_2_1.CHECKBOX_ADVISORY) === true;
        log("Advisory for self-certify:", advisoryChecked);

        setFieldVisible(formContext, STEP_2_1.SC_SATISFIED, advisoryChecked);
        setFieldVisible(formContext, STEP_2_1.SC_RSI_RELATED, advisoryChecked);
        setFieldVisible(formContext, STEP_2_1.SC_NOT_OFFER, advisoryChecked);
    }

    // ============================================
    // STEP 3.1 - FIT AND PROPER LOGIC
    // ============================================

    /**
     * Generic handler for Fit and Proper Yes/No questions
     * Handles all possible "Yes" values: boolean true, integer 1, option set 356960001
     */
    function handleFitAndProperQuestion(formContext, triggerField, explanationField, usesBoolYes) {
        var value = getFieldValue(formContext, triggerField);
        log("Fit & Proper - " + triggerField + ": " + value + " (type: " + typeof value + ")");

        // Check for all possible "Yes" values to handle different field types:
        // - Boolean fields return true/false
        // - Integer fields return 1/0
        // - Option set fields return 356960001/356960000
        var showExplanation = (value === true || value == 1 || value == OPTIONS.YES);

        log("  -> showExplanation: " + showExplanation);

        setFieldVisible(formContext, explanationField, showExplanation);
        setFieldRequired(formContext, explanationField, showExplanation);
    }

    /**
     * Wrapper to handle all Fit and Proper questions
     */
    function handleAllFitAndProper(executionContext) {
        var formContext = executionContext.getFormContext();

        STEP_3_1.QUESTIONS.forEach(function (q) {
            handleFitAndProperQuestion(formContext, q.trigger, q.explanation, q.usesBoolYes || false);
        });
    }

    /**
     * Individual handlers for each Fit and Proper question (for onChange events)
     */
    function createFitAndProperHandler(index) {
        return function (executionContext) {
            var formContext = executionContext.getFormContext();
            var q = STEP_3_1.QUESTIONS[index];
            handleFitAndProperQuestion(formContext, q.trigger, q.explanation, q.usesBoolYes || false);
        };
    }

    // ============================================
    // STEP 3.2 - DECLARATION LOGIC
    // ============================================

    /**
     * Authority Basis → Show explanation if "Other"
     */
    function handleAuthorityBasis(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_2.AUTHORITY_BASIS);
        log("Authority Basis:", value);

        // Check for "Other" option (356960003) or by text
        var isOther = (value == OPTIONS.AUTHORITY_OTHER);
        setFieldVisible(formContext, STEP_3_2.AUTHORITY_EXPLANATION, isOther);
        setFieldRequired(formContext, STEP_3_2.AUTHORITY_EXPLANATION, isOther);
    }

    /**
     * Upload File Preference → Show upload section
     */
    function handleUploadPreference(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_3_2.UPLOAD_FILE_PREFERENCE);
        log("Upload Preference: " + value + " (type: " + typeof value + ")");

        // Check for all possible "Yes" values
        var wantsUpload = (value === true || value == 1 || value == OPTIONS.YES);
        setFieldVisible(formContext, STEP_3_2.UPLOAD_FILE, wantsUpload);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hides all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Step 1.1 conditional fields
        setFieldVisible(formContext, STEP_1_1.BOARD_RESOLUTION_UPLOAD, false);
        
        // Regulatory Information upload fields - ALWAYS VISIBLE (do not hide)
        // These fields should remain visible on load, so we don't hide them here
        setFieldVisible(formContext, STEP_1_1.REP_OFFICE_JURISDICTION, false);
        setFieldVisible(formContext, STEP_1_1.REGULATOR_SELECT, false);
        setFieldVisible(formContext, STEP_1_1.REG_ABOVE_FINANCIAL, false);
        setFieldVisible(formContext, STEP_1_1.DETAILS_WHOM_REG, false);
        setFieldVisible(formContext, STEP_1_1.FIN_OVERVIEW, false);
        setFieldVisible(formContext, STEP_1_1.OFFICE_NUMBER, false);
        setFieldVisible(formContext, STEP_1_1.BUILDING, false);
        setFieldVisible(formContext, STEP_1_1.DIFC_DISTRICT, false);
        setFieldVisible(formContext, STEP_1_1.OFFICE_TELEPHONE, false);
        setFieldVisible(formContext, STEP_1_1.SHARED_GROUP_ENTITY, false);
        setFieldVisible(formContext, STEP_1_1.OBJECTION_LETTER, false);
        setFieldVisible(formContext, STEP_1_1.NO_OBJECTION_LETTER_UPLOAD, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_SELECT, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_NAME, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_EMAIL, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_PHONE, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_COPY, false);
        setFieldVisible(formContext, STEP_1_1.ADVISER_OTHER, false);

        // Step 1.2 conditional fields - Controller
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_DETAILS, false);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_AUTHORISATION, false);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_EXPLANATION, false);

        // Step 1.2 conditional fields - Close Links (all hidden when default "No")
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_NAMES, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_BUSINESS, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_WHEN_ESTABLISHED, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_STAFF_COUNT, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINK_PROPOSED, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_REMAIN, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_REMAIN_DETAILS, false);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS, false);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_DETAILS, false);

        // Step 2.1 conditional fields
        setFieldVisible(formContext, STEP_2_1.PRINCIPAL_REP_DETAILS, false);
        setFieldVisible(formContext, STEP_2_1.UNREGULATED_OVERVIEW, false);
        setFieldVisible(formContext, STEP_2_1.UNREGULATED_PERCENTAGE, false);
        setFieldVisible(formContext, STEP_2_1.CONTACT_FREQUENCY_OTHER, false);
        setFieldVisible(formContext, STEP_2_1.OTHER_FOCUS, false);
        setFieldVisible(formContext, STEP_2_1.MARKET_INVESTMENT_FUNDS, false);

        // Self-certification fields - hidden on load (shown when Advisory checkbox is checked)
        setFieldVisible(formContext, STEP_2_1.SC_SATISFIED, false);
        setFieldVisible(formContext, STEP_2_1.SC_RSI_RELATED, false);
        setFieldVisible(formContext, STEP_2_1.SC_NOT_OFFER, false);

        // RSI question and all dependent fields - hidden on load
        setFieldVisible(formContext, STEP_2_1.MARKET_RSI, false);
        hideAllRSIFields(formContext);

        // Step 2.1 - Marketing target percentage fields (only visible for "Mix" option)
        setFieldVisible(formContext, STEP_2_1.ESTIMATED_PERCENT_EXISTING, false);
        setFieldVisible(formContext, STEP_2_1.ESTIMATED_PERCENT_NEW, false);

        // Step 2.1 - Significant Clients section fields (15 fields)
        setClientsFieldsVisible(formContext, false);

        // Step 2.1 - Significant Locations section fields (10 fields)
        setLocationsFieldsVisible(formContext, false);

        // Step 2.1 subgrids - Fund Marketing related (hidden on load)
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_FUND_MARKETING, false);
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_DESIGNATED_FUND, false);
        setSubgridVisible(formContext, STEP_2_1.SUBGRID_NON_DESIGNATED_FUND, false);

        // Step 3.1 - Hide all explanation fields
        STEP_3_1.QUESTIONS.forEach(function (q) {
            setFieldVisible(formContext, q.explanation, false);
        });

        // Step 3.2 conditional fields
        setFieldVisible(formContext, STEP_3_2.AUTHORITY_EXPLANATION, false);
        setFieldVisible(formContext, STEP_3_2.UPLOAD_FILE, false);

        log("All conditional fields hidden.");
    }

    /**
     * Shows fields that should always be visible on load
     */
    function showAlwaysVisibleFields(formContext) {
        log("Setting always-visible fields to visible...");
        
        // Regulatory Information upload fields - ALWAYS VISIBLE
        setFieldVisible(formContext, STEP_1_1.REG_UPLOAD_DOC1, true);
        setFieldVisible(formContext, STEP_1_1.REG_UPLOAD_1, true);
        setFieldVisible(formContext, STEP_1_1.REG_UPLOAD_2, true);
        setFieldVisible(formContext, STEP_1_1.REG_UPLOAD_3, true);
        
        log("Always-visible fields set to visible.");
    }

    /**
     * Evaluates all visibility rules based on current field values
     */
    function evaluateAllVisibility(formContext) {
        log("Evaluating all visibility rules...");

        var executionContext = { getFormContext: function () { return formContext; } };

        // Step 1.1
        handleBoardDirectorsApproved(executionContext);
        handleRepOfficeEstablished(executionContext);
        handleApplicantFromJurisdiction(executionContext);
        handleFinancialStatements(executionContext);
        handleDIFCPremises(executionContext);
        handleOfficeShared(executionContext);
        handleObjectionLetter(executionContext);
        handleProfessionalAdviser(executionContext);

        // Step 1.2
        handleControllerOfApplicant(executionContext);
        handleHasCloseLink(executionContext);
        handleCloseLinksRemain(executionContext);
        handleAdditionalComments(executionContext);

        // Step 2.1
        handlePrincipalRepOther(executionContext);
        handleUnregulatedActivities(executionContext);
        handleContactFrequency(executionContext);
        handleMarketingTarget(executionContext);
        handleWealthAdvisoryCheckboxes(executionContext);
        handleBrokerageAdvisoryCheckboxes(executionContext);
        handleOtherCheckbox(executionContext);
        handleAdvisoryForSelfCertify(executionContext);
        handleMarketInvestmentFunds(executionContext);
        handleMarketRSI(executionContext);

        // Step 3.1
        handleAllFitAndProper(executionContext);

        // Step 3.2
        handleAuthorityBasis(executionContext);
        handleUploadPreference(executionContext);
        
        // Show fields that should always be visible (e.g., Regulatory Information uploads)
        showAlwaysVisibleFields(formContext);

        log("All visibility rules evaluated.");
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers...");

        var handlers = [
            // Step 1.1
            { field: STEP_1_1.BOARD_DIRECTORS_APPROVED, handler: handleBoardDirectorsApproved },
            { field: STEP_1_1.REP_OFFICE_ESTABLISHED, handler: handleRepOfficeEstablished },
            { field: STEP_1_1.APPLICANT_FROM_JURISDICTION, handler: handleApplicantFromJurisdiction },
            { field: STEP_1_1.FIN_STATEMENTS_AUDITED, handler: handleFinancialStatements },
            { field: STEP_1_1.FIN_AUDITOR_UNQUALIFIED, handler: handleFinancialStatements },
            { field: STEP_1_1.FIN_RECENT_CONCLUDED, handler: handleFinancialStatements },
            { field: STEP_1_1.FIN_GOING_CONCERN, handler: handleFinancialStatements },
            { field: STEP_1_1.FIN_POSITION, handler: handleFinancialStatements },
            { field: STEP_1_1.FIN_SUFFICIENT_FUNDS, handler: handleFinancialStatements },
            { field: STEP_1_1.DIFC_PREMISES, handler: handleDIFCPremises },
            { field: STEP_1_1.OFFICE_SHARED, handler: handleOfficeShared },
            { field: STEP_1_1.OBJECTION_LETTER, handler: handleObjectionLetter },
            { field: STEP_1_1.USING_ADVISER, handler: handleProfessionalAdviser },

            // Step 1.2
            { field: STEP_1_2.CONTROLLER_OF_APPLICANT, handler: handleControllerOfApplicant },
            { field: STEP_1_2.HAS_CLOSE_LINK, handler: handleHasCloseLink },
            { field: STEP_1_2.CLOSE_LINKS_REMAIN, handler: handleCloseLinksRemain },
            { field: STEP_1_2.ADDITIONAL_COMMENTS, handler: handleAdditionalComments },

            // Step 2.1
            { field: STEP_2_1.PRINCIPAL_REP_OTHER, handler: handlePrincipalRepOther },
            { field: STEP_2_1.UNREGULATED_ACTIVITIES, handler: handleUnregulatedActivities },
            { field: STEP_2_1.CONTACT_FREQUENCY, handler: handleContactFrequency },
            { field: STEP_2_1.MARKETING_TARGET, handler: handleMarketingTarget },
            { field: STEP_2_1.MARKET_INVESTMENT_FUNDS, handler: handleMarketInvestmentFunds },
            { field: STEP_2_1.MARKET_RSI, handler: handleMarketRSI },
            { field: STEP_2_1.CHECKBOX_WEALTH, handler: handleWealthAdvisoryCheckboxes },
            { field: STEP_2_1.CHECKBOX_ADVISORY, handler: function(ec) {
                handleWealthAdvisoryCheckboxes(ec);
                handleBrokerageAdvisoryCheckboxes(ec);
                handleAdvisoryForSelfCertify(ec);
            }},
            { field: STEP_2_1.CHECKBOX_BROKERAGE, handler: handleBrokerageAdvisoryCheckboxes },
            { field: STEP_2_1.CHECKBOX_OTHER, handler: handleOtherCheckbox },

            // Step 3.2
            { field: STEP_3_2.AUTHORITY_BASIS, handler: handleAuthorityBasis },
            { field: STEP_3_2.UPLOAD_FILE_PREFERENCE, handler: handleUploadPreference }
        ];

        // Register Step 3.1 Fit and Proper handlers
        STEP_3_1.QUESTIONS.forEach(function (q, index) {
            handlers.push({ field: q.trigger, handler: createFitAndProperHandler(index) });
        });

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
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        log("=== RepresentativeOfficeFormHandler onLoad started ===");

        var formContext = executionContext.getFormContext();

        // Register event handlers
        registerEventHandlers(formContext);

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Show fields that should always be visible (e.g., Regulatory Information uploads)
        // Call this BEFORE evaluateAllVisibility to ensure they stay visible
        showAlwaysVisibleFields(formContext);

        // Evaluate visibility based on current values
        evaluateAllVisibility(formContext);

        log("=== RepresentativeOfficeFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    RepresentativeOfficeFormHandler.onLoad = onLoad;

    // Expose individual handlers for direct use if needed
    RepresentativeOfficeFormHandler.handleBoardDirectorsApproved = handleBoardDirectorsApproved;
    RepresentativeOfficeFormHandler.handleRepOfficeEstablished = handleRepOfficeEstablished;
    RepresentativeOfficeFormHandler.handleApplicantFromJurisdiction = handleApplicantFromJurisdiction;
    RepresentativeOfficeFormHandler.handleFinancialStatements = handleFinancialStatements;
    RepresentativeOfficeFormHandler.handleDIFCPremises = handleDIFCPremises;
    RepresentativeOfficeFormHandler.handleOfficeShared = handleOfficeShared;
    RepresentativeOfficeFormHandler.handleObjectionLetter = handleObjectionLetter;
    RepresentativeOfficeFormHandler.handleProfessionalAdviser = handleProfessionalAdviser;
    RepresentativeOfficeFormHandler.handleControllerOfApplicant = handleControllerOfApplicant;
    RepresentativeOfficeFormHandler.handleHasCloseLink = handleHasCloseLink;
    RepresentativeOfficeFormHandler.handleCloseLinksRemain = handleCloseLinksRemain;
    RepresentativeOfficeFormHandler.handleAdditionalComments = handleAdditionalComments;
    RepresentativeOfficeFormHandler.handlePrincipalRepOther = handlePrincipalRepOther;
    RepresentativeOfficeFormHandler.handleUnregulatedActivities = handleUnregulatedActivities;
    RepresentativeOfficeFormHandler.handleContactFrequency = handleContactFrequency;
    RepresentativeOfficeFormHandler.handleMarketingTarget = handleMarketingTarget;
    RepresentativeOfficeFormHandler.handleMarketInvestmentFunds = handleMarketInvestmentFunds;
    RepresentativeOfficeFormHandler.handleMarketRSI = handleMarketRSI;
    RepresentativeOfficeFormHandler.handleAuthorityBasis = handleAuthorityBasis;
    RepresentativeOfficeFormHandler.handleUploadPreference = handleUploadPreference;

})();

