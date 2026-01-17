/**
 * General Requirements Form Handler
 * CRM Web Resource for show/hide logic on the GR main form
 * 
 * Entity: dfsa_general_requirements_fomr
 * 
 * MAIN GR STEPS with Show/Hide Logic:
 * - Step 1.1: Standing Data (30+ rules)
 * - Step 1.2: Ownership Information (7 rules)
 * - Step 1.3: Permissions (12 rules)
 * - Step 4.1: Final Stages (10 rules - separate entity)
 * 
 * Attach to form OnLoad: GeneralRequirementsFormHandler.onLoad
 */

var GeneralRequirementsFormHandler = window.GeneralRequirementsFormHandler || {};

(function () {
    "use strict";

    // ============================================
    // CONFIGURATION
    // ============================================

    var DEBUG = true;

    // Option Set Values
    var OPTIONS = {
        YES: 356960001,
        NO: 356960000,
        YES_BOOL: true,
        NO_BOOL: false,
        YES_INT: 1,
        NO_INT: 0,
        // Legal Status
        LEGAL_STATUS_DIFC: 612320000,         // Entity incorporated/formed in the DIFC
        LEGAL_STATUS_NON_DIFC: 612320001,     // Entity incorporated/formed outside the DIFC
        // General Structure - Other
        GENERAL_STRUCTURE_OTHER: 356960004,
        // Sector Values
        SECTOR_BANKING: 356960000,
        SECTOR_INSURANCE_GENERAL: 356960001,
        SECTOR_INSURANCE_LIFE: 356960002,
        SECTOR_EMPS: 356960003,
        SECTOR_MONEY_SERVICES: 356960004,
        // Restriction Type
        RESTRICTION_STANDARD: 612320000,
        RESTRICTION_NON_STANDARD: 612320001,
        // Authority Basis - Other
        AUTHORITY_BASIS_OTHER: 612320004,
        // General Sector values (for head office)
        GEN_SECTOR_BANKING: 612320000,
        GEN_SECTOR_INSURANCE: 612320001,
        GEN_SECTOR_WEALTH_MGMT: 612320002,
        GEN_SECTOR_ADVISORY: 612320003,
        GEN_SECTOR_BROKERAGE: 612320004,
        GEN_SECTOR_FINTECH: 612320005,
        GEN_SECTOR_CREDIT_RATING: 612320006,
        GEN_SECTOR_VIRTUAL_CURRENCY: 612320007,
        GEN_SECTOR_CROWDFUNDING: 612320008,
        GEN_SECTOR_MONEY_SERVICES: 612320009,
        GEN_SECTOR_REGTECH: 612320010,
        GEN_SECTOR_TECH_PROVIDER: 612320011,
        GEN_SECTOR_EXCHANGE: 612320012,
        GEN_SECTOR_OTHER: 612320013
    };

    // ============================================
    // GENERAL SECTOR → SUBSECTOR MAPPING
    // ============================================

    /**
     * Mapping of General Sector values to allowed Subsector values
     * Based on CRM option set values from console inspection
     */
    var SECTOR_TO_SUBSECTOR_MAP = {
        // Banking (612320000) → Commercial Banking, Credit Provider, Retail banking
        612320000: [612320000, 612320001, 612320002],
        
        // Insurance (612320001) → Reinsurance, Captive Insurance, Insurance Intermediation, Insurance Management
        612320001: [612320003, 612320004, 612320005, 612320006],
        
        // Wealth management (612320002) → Investment Management, Fund Management, Ancillary services, Investment Banking, Private Banking
        612320002: [612320007, 612320008, 612320009, 612320010, 612320011],
        
        // Advisory and arranging (612320003) → Arranger, Financial Advisor, Advisory, Digital Assets
        612320003: [612320012, 612320013, 612320014, 612320015],
        
        // Brokerage (612320004) → Executing Brokers, Platform Brokers, Arranging Brokers
        612320004: [612320016, 612320017, 612320018],
        
        // Financial Technology (FinTech) (612320005) → Crowdfunding, Digital Assets, Money Services
        612320005: [612320019, 612320015, 612320021],
        
        // Credit Rating Agency (612320006) → Credit Rating Agency
        612320006: [612320022],
        
        // Virtual currency/cryptocurrency (612320007) → Virtual currency/cryptocurrency
        612320007: [612320023],
        
        // Crowdfunding (612320008) → Property, Investment, Loan, Reward crowdfunding
        612320008: [612320024, 612320025, 612320026, 612320027],
        
        // Money Services (612320009) → Arranging Money Services, Providing Money Services
        612320009: [612320028, 612320029],
        
        // Regulatory Technology (RegTech) (612320010) → Compliance, Digital onboarding, CDD/KYC, AML/Fin Crime, Risk Management
        612320010: [612320030, 612320031, 612320032, 612320033, 612320034],
        
        // Technology Provider (612320011) → Other
        612320011: [612320035],
        
        // Exchange (612320012) → Other
        612320012: [612320035],
        
        // Other (612320013) → Hide subsector field entirely (empty array signals hide)
        612320013: []
    };

    // Store original subsector options for restoration
    var _originalSubsectorOptions = null;

    // ============================================
    // STEP 1.1 - STANDING DATA SECTIONS (from CRM form)
    // ============================================

    var SECTIONS_1_1 = {
        TAB_NAME: "GR_Standing_Data_1.1",
        LEGAL_STATUS: "Legal_Status",
        GENERAL_INFORMATION: "General_Information",           // Startup = Yes section
        HEAD_OFFICE_GENERAL: "Head_Office1",                  // Startup = No - General Details
        HEAD_OFFICE_FULL: "Head_office_information",          // Startup = No - Full details
        INFO_ABOUT_HOG: "Information_about_HOG",              // Head Office and Group info
        START_UP_ENTITIES: "Start_up_entities"                // Startup = Yes - Initial Capital
    };

    // ============================================
    // STEP 1.1 - STANDING DATA FIELDS
    // ============================================

    var STEP_1_1 = {
        // Master Trigger Questions
        REP_OFFICE: "cr5f7_willtheapplicantbeapplyingforthefinancials",
        LEGAL_STATUS: "cr5f7_pleaseselectthelegalstatusoftheapplicant",
        STARTUP_ENTITY: "dfsa_difcentitiesistheapplicantastartupentit",

        // General Structure
        GENERAL_STRUCTURE: "dfsa_pleaseselectthegeneralstructureoftheapplica",
        GENERAL_STRUCTURE_DETAILS: "cr5f7_pleaseprovidethedetails2",

        // Startup-specific fields (visible when DIFC + Startup = Yes) - General Information section
        RISK_BASED_APPROACH: "cr5f7_pleasereadthedfsasriskbasedapproachtostar",
        SD_PROPOSED_NAME: "dfsa_sd_proposedorgivenname",
        SD_PROPOSED_TRADING_NAMES: "dfsa_sd_proposedtradingnames",
        SD_MAIN_CONTACT: "dfsa_sd_mainpointofcontact",
        SD_CONTACT_EMAIL: "dfsa_sd_contactemailaddress",
        SD_CONTACT_TELEPHONE: "dfsa_sd_contacttelephone",
        SD_WEBSITE_ADDRESS: "dfsa_sd_websiteaddress",
        SD_BUILDING: "dfsa_sd_buildingnamenumber",
        SD_STREET: "dfsa_sd_streetname",
        SD_DISTRICT: "dfsa_sd_district",
        SD_CITY: "dfsa_sd_city",
        SD_POSTCODE: "dfsa_sd_postcodepobox",

        // Head Office Group fields (visible when applicable)
        HEAD_OFFICE: "cr5f7_headoffice",
        WHOLE_GROUP: "cr5f7_wholegroup",
        FS_SECTORS_HEAD_OFFICE: "cr5f7_whatgeneralfinancialservicessectorsisthehea",
        FS_SUBSECTOR: "cr5f7_whichsubsectorwithinyourchosenbusinesssect",
        FS_PLEASE_SPECIFY: "dfsa_sd_pleasespecify_whatgeneralfsheadoffice",
        LONG_TERM_CREDIT_RATING: "cr5f7_doestheapplicantorparenthavealongtermcred",
        BUSINESS_OVERVIEW: "dfsa_sd_pleaseprovideanoverviewofbusinessconduct",
        // Regional presence fields
        EUROPE: "cr5f7_europe",
        NORTH_AMERICA: "cr5f7_northamerica",
        CENTRAL_AMERICA: "cr5f7_centralamericaandcaribbean",
        SOUTH_AMERICA: "cr5f7_southamerica",
        SOUTH_ASIA: "cr5f7_southasia",
        EAST_ASIA: "cr5f7_eastasia",
        AUSTRALASIA: "cr5f7_australasia",
        AFRICA: "cr5f7_africa",
        GCC_STATE: "cr5f7_gulfcooperativecouncilgccstate",

        // Head Office details (Non-DIFC/Startup=No)
        HO_FULL_NAME: "dfsa_sd_headoffice_fullnameasshownonincorporation",
        HO_LEGAL_STATUS: "dfsa_sd_headoffice_generallegalstatuscompanypartne",
        HO_DATE_FORMATION: "dfsa_sd_headoffice_dateofformationestablishmentofh",
        HO_PLACE_FORMATION: "dfsa_sd_headoffice_placeofformationestablishment",
        HO_BUILDING: "dfsa_sd_headoffice_buildingnamenumber",
        HO_STREET: "dfsa_sd_headoffice_streetname",
        HO_DISTRICT: "dfsa_sd_headoffice_district",
        HO_CITY: "dfsa_sd_headoffice_city",
        HO_COUNTRY: "dfsa_sd_headoffice_country",
        HO_MAIN_CONTACT: "dfsa_sd_headoffice_mainpointofcontact",
        HO_CONTACT_EMAIL: "dfsa_sd_headoffice_contactemailaddress",

        // Rating subgrid
        RATING_SUBGRID: "Subgrid_new_24",  // cr5f7_gr_informationabouthog_q26 - Credit Rating Agency

        // Regulatory Information
        FROM_MOU_JURISDICTION: "cr5f7_istheapplicantfromajurisdictionwheretherei",
        SELECT_REGULATOR: "dfsa_pleaseselecttheregulator",
        REGULATED_BY_ABOVE: "cr5f7_istheapplicantregulatedbytheabovenotedfina",
        REGULATOR_DETAILS: "cr5f7_pleaseprovidedetailsofwhomregulatestheappli",
        REGULATOR_NAME: "cr5f7_regulatorname",
        CONTACT_NAME: "cr5f7_contactname",
        CONTACT_NUMBER: "cr5f7_contactnumberregulatoryinfo",
        CONTACT_EMAIL_REG: "cr5f7_contactemailaddressregulatoryinformation",
        UPLOAD_CERT: "dfsa_sd_upload_certificateofincorporationformation",

        // External Audit
        NON_DIFC_AUDITOR: "cr5f7_nondifccompanieswillyoubeusingadfsaregi",
        AUDITOR_LOOKUP: "dfsa_sd_auditor",
        AUDIT_PRINCIPAL: "cr5f7_pleaseprovidethenameoftheauditor",
        AUDITOR_NAME: "dfsa_sd_pleaseprovidethenameoftheauditor",
        AUDITOR_CONTACT_PERSON: "dfsa_sd_pleaseprovidethenameofthecontactperson",
        AUDITOR_TELEPHONE: "dfsa_sd_contacttelephonenumberforauditor",
        AUDITOR_EMAIL: "dfsa_sd_contactemailaddressforauditor",

        // DIFC Premises
        HAS_PREMISES: "cr5f7_doestheapplicanthaveorhastheapplicantalre",
        OFFICE_NUMBER: "cr5f7_officenumber",
        BUILDING: "cr5f7_building",
        DIFC_DISTRICT: "cr5f7_difcdistrict",
        OFFICE_TELEPHONE: "cr5f7_officetelephonenumber",
        OFFICE_SHARED: "cr5f7_willthisofficebesharedwithanotherentit9",
        NOC_RECEIVED: "dfsa_sd_hasanoobjectiontosharingofficeslette",
        NOC_UPLOAD: "dfsa_sd_pleaseuploadthenoobjectionletter",

        // IT Systems & Cyber Security - "Other" (index 3) triggers explanation fields
        IT_Q313: "cr5f7_pleasemakeaselectionbelowtoindicatehowmuch",
        IT_Q313_EXPLAIN: "dfsa_sd_pleaseexplain",
        IT_Q314: "cr5f7_pleasemakeaselectionbelowtoindicatethecomp",
        IT_Q314_EXPLAIN: "dfsa_sd_pleaseexplain2",
        IT_Q315: "cr5f7_pleasemakeaselectionbelowtoindicatethevolu",
        IT_Q315_EXPLAIN: "dfsa_sd_pleaseexplain3",
        IT_Q316: "cr5f7_pleasemakeaselectionbelowtoindicatewhether",
        IT_Q316_EXPLAIN: "dfsa_sd_pleaseexplain4",
        IT_Q317: "cr5f7_pleasemakeselectionbelowtoindicatewhether",
        IT_Q317_EXPLAIN: "dfsa_sd_pleaseexplain5",
        IT_Q318: "cr5f7_pleasemakeselectionbelowtoindicatehether",
        IT_Q318_EXPLAIN: "dfsa_sd_pleaseexplain6",
        IT_Q319: "cr5f7_pleasemakeaselectionbelowtoindicatetheappl",
        IT_Q319_EXPLAIN: "dfsa_sd_pleaseexplain7",
        IT_Q320: "cr5f7_pleaseselectionbelowtoindicatetheappl",
        IT_Q320_EXPLAIN: "dfsa_sd_pleaseexplain8",
        IT_Q321: "cr5f7_it",
        IT_Q321_EXPLAIN: "dfsa_sd_pleaseexplain9",
        CYBER_Q323: "dfsa_sd_asecuritypolicyisunderdevelopment",
        CYBER_Q323_EXPLAIN: "dfsa_sd_pleaseexplain10",
        CYBER_Q324: "dfsa_sd_havecyberrisksthatrelatetotheapplicantb",
        CYBER_Q324_EXPLAIN: "dfsa_sd_pleaseexplain11",
        CYBER_Q325: "dfsa_sd_hastheapplicantimplementedacyberincident",
        CYBER_Q325_EXPLAIN: "dfsa_sd_pleaseexplain12",

        // Additional Comments
        ADDITIONAL_COMMENTS: "cr5f7_doyouhaveanyadditionalcommentstomakeonany",
        ADDITIONAL_COMMENTS_TEXT: "dfsa_sd_pleasenotebelowandbeginbyquotingtheques",
        ADDITIONAL_COMMENTS_FILE: "dfsa_additional_input_upload_11"
    };

    // ============================================
    // STEP 1.2 - OWNERSHIP INFORMATION FIELDS
    // ============================================

    var STEP_1_2 = {
        // Additional comments
        ADDITIONAL_COMMENTS_OI: "cr5f7_wouldyouliketomakeanyadditionalcommentsrel",
        ADDITIONAL_COMMENTS_DETAILS: "cr5f7_pleaseprovidedetailsbelow",
        ADDITIONAL_COMMENTS_FILE: "dfsa_additional_input_upload_12",

        // Controller Information
        CONTROLLER_OF_ANOTHER: "cr5f7_isacontrolleroftheapplicantacontrollerofa",
        CONTROLLER_DETAILS: "cr5f7_pleaseprovidedetailsiedfsareferencenumbe",
        GIVES_RISE_TO_CONFLICT: "cr5f7_wouldauthorisationoftheapplicantgiveriseto",
        CONFLICT_EXPLANATION: "cr5f7_pleaseprovideadetailedexplanationwhyyoubeli",

        // Close Links
        HAS_CLOSE_LINKS: "cr5f7_doestheapplicanthaveacloselinkstoanother",
        CLOSE_LINKS_DETAILS: "cr5f7_pleaseprovidedetailsabouttheseentitiessuch",
        CLOSE_LINKS_OPERATIONAL: "cr5f7_willanycloselinksremainoperationaloncethea",
        OPERATIONAL_DETAILS: "cr5f7_pleaseprovidedetails"
    };

    // ============================================
    // STEP 1.3 - PERMISSIONS FIELDS
    // ============================================

    var STEP_1_3 = {
        // Legal Advice
        RECEIVED_LEGAL_ADVICE: "cr5f7_hastheapplicantreceivedlegaladviceinrelatio",
        LEGAL_ADVICE_FIRM: "cr5f7_whichfirmprovidedthelegaladvice",
        LEGAL_ADVICE_AUTHOR: "cr5f7_legaladviceauthor",
        LEGAL_ADVICE_DATE: "cr5f7_dateoflegaladvice",

        // Sector Selection
        SECTOR: "dfsa_3_financialservicesbusinesssectors",

        // Sector Option Values
        SECTOR_BANKING: 356960000,           // Banking, Investment, Insurance Intermediation business
        SECTOR_INSURANCE_GENERAL: 356960001, // Insurance (General) Business
        SECTOR_INSURANCE_LIFE: 356960002,    // Insurance (Life) Business
        SECTOR_EMPS: 356960003,              // Employee Money Purchase Scheme
        SECTOR_MONEY_SERVICES: 356960004,    // Money Services business
        SECTOR_CREDIT_RATING: 356960005,     // Operating a Credit Rating Agency
        SECTOR_ALT_TRADING: 356960006,       // Operating an Alternative Trading System
        SECTOR_PROTECTED_CELL: 356960007,    // Protected Cell Company (Insurance)

        // Restrictions
        ADD_RESTRICTION: "cr5f7_doyouwanttoaddarestriction",
        RESTRICTION_TYPE: "cr5f7_doyouconsidertheproposedrestrictiontobesta",
        STANDARD_RESTRICTIONS: "cr5f7_permissions_pleaseselectthestandardrestrictio",
        NON_STANDARD_RESTRICTION: "cr5f7_pleaseaddtheproposednonstandardrestriction",
        
        // Restriction Type Values
        RESTRICTION_STANDARD: 612320000,
        RESTRICTION_NON_STANDARD: 612320001,

        // License Endorsement
        ADD_ENDORSEMENT: "cr5f7_doyouwanttoaddalicenseendorsement",
        ENDORSEMENT_SELECTION: "cr5f7_licenceendorsementselection",

        // Additional Comments (1.3)
        ADDITIONAL_COMMENTS_13: "cr5f7_doyouhaveanyadditionalcommentstomakeonany",
        ADDITIONAL_COMMENTS_TEXT_13: "dfsa_pleasenotebelowandbeginbyquotingthequestio",
        ADDITIONAL_COMMENTS_FILE_13: "dfsa_additional_input_upload_13"
    };

    // Step 1.3 Section Names (from CRM form)
    var SECTIONS_1_3 = {
        TAB_NAME: "GR_Permissions_1.3",
        SECTOR: "Sector",
        BANKING_INVESTMENT: "Banking_and_investment_business",
        INSURANCE_GENERAL: "Insurance_business_General",
        INSURANCE_LIFE: "Insurance_business_Life",
        EMPS: "EMPS",
        MONEY_SERVICES: "Money_Services_Business",
        RESTRICTIONS: "Restrictions_to_a_Licence",
        ENDORSEMENT: "License_Endorsement"
    };

    // ============================================
    // STEP 4.1 - FINAL STAGES FIELDS (Separate Entity)
    // ============================================

    var STEP_4_1 = {
        // Fit and Proper questions (Yes triggers explanation)
        FP_QUESTIONS: [
            { trigger: "cr5f7_q_fs_haveyouoranydirector", explanation: "cr5f7_pleaseprovideanexplanation" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorbeen", explanation: "cr5f7_pleaseprovideanexplanation2" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorbeenco", explanation: "cr5f7_pleaseprovideanexplanation3" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorbeenr", explanation: "cr5f7_pleaseprovideanexplanation4" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorbeenma", explanation: "cr5f7_pleaseprovideanexplanation5" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorhad", explanation: "cr5f7_pleaseprovideanexplanation6" },
            { trigger: "cr5f7_q_fs_haveyouoranydirectorbeensu", explanation: "cr5f7_pleaseprovideanexplanation7" },
            { trigger: "cr5f7_q_fs_isthereanyotherinformatio", explanation: "cr5f7_pleaseprovideanexplanation8" }
        ],
        // Authority Basis
        AUTHORITY_BASIS: "cr5f7_pleaseselectthebasisofyourauthoritytosign",
        AUTHORITY_DETAILS: "cr5f7_pleaseprovidedetails3",
        // Signature Upload preference
        UPLOAD_PREF: "cr5f7_willtheelectronicsignaturebeusedtosignthe",
        UPLOAD_FILE: "cr5f7_pleaseuploadthesignedfile"
    };

    // IT Questions with "Other" option (value index that triggers explanation)
    var IT_CYBER_QUESTIONS = [
        // IT Systems questions - "Other" triggers "Please explain"
        { trigger: STEP_1_1.IT_Q313, explain: STEP_1_1.IT_Q313_EXPLAIN },
        { trigger: STEP_1_1.IT_Q314, explain: STEP_1_1.IT_Q314_EXPLAIN },
        { trigger: STEP_1_1.IT_Q315, explain: STEP_1_1.IT_Q315_EXPLAIN },
        { trigger: STEP_1_1.IT_Q316, explain: STEP_1_1.IT_Q316_EXPLAIN },
        { trigger: STEP_1_1.IT_Q317, explain: STEP_1_1.IT_Q317_EXPLAIN },
        { trigger: STEP_1_1.IT_Q318, explain: STEP_1_1.IT_Q318_EXPLAIN },
        { trigger: STEP_1_1.IT_Q319, explain: STEP_1_1.IT_Q319_EXPLAIN },
        { trigger: STEP_1_1.IT_Q320, explain: STEP_1_1.IT_Q320_EXPLAIN },
        { trigger: STEP_1_1.IT_Q321, explain: STEP_1_1.IT_Q321_EXPLAIN },
        // Cyber Security questions - "Other" or specific answers trigger "Please explain"
        { trigger: STEP_1_1.CYBER_Q323, explain: STEP_1_1.CYBER_Q323_EXPLAIN },
        { trigger: STEP_1_1.CYBER_Q324, explain: STEP_1_1.CYBER_Q324_EXPLAIN },
        { trigger: STEP_1_1.CYBER_Q325, explain: STEP_1_1.CYBER_Q325_EXPLAIN }
    ];

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[GR Form] " + message, data);
            } else {
                console.log("[GR Form] " + message);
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
                control.setVisible(isVisible);
            });
            log("Set " + fieldName + " visible: " + isVisible);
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
        }
    }

    function setTabVisible(formContext, tabName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            tab.setVisible(isVisible);
            log("Set tab " + tabName + " visible: " + isVisible);
        }
    }

    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                log("Set section " + tabName + "/" + sectionName + " visible: " + isVisible);
            }
        }
    }

    function setMultipleFieldsVisible(formContext, fieldNames, isVisible) {
        fieldNames.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isVisible);
        });
    }

    function isYes(value) {
        return (value === true || value == 1 || value == OPTIONS.YES || value == OPTIONS.YES_INT);
    }

    function isNo(value) {
        return (value === false || value == 0 || value == OPTIONS.NO || value == OPTIONS.NO_INT);
    }

    // ============================================
    // STEP 1.1 HANDLERS - STANDING DATA
    // ============================================

    /**
     * Master handler for Rep Office / Legal Status / Startup visibility
     * This controls the major section visibility across the form
     */
    function handleMasterSwitches(executionContext) {
        var formContext = executionContext.getFormContext();
        
        var repOffice = getFieldValue(formContext, STEP_1_1.REP_OFFICE);
        var legalStatus = getFieldValue(formContext, STEP_1_1.LEGAL_STATUS);
        var isStartup = getFieldValue(formContext, STEP_1_1.STARTUP_ENTITY);
        
        log("Master Switches - RepOffice: " + repOffice + ", LegalStatus: " + legalStatus + ", Startup: " + isStartup);
        
        var isRepOfficeYes = isYes(repOffice);
        var isRepOfficeNo = isNo(repOffice);
        var isDIFC = (legalStatus == OPTIONS.LEGAL_STATUS_DIFC);
        var isNonDIFC = (legalStatus == OPTIONS.LEGAL_STATUS_NON_DIFC);
        var isStartupYes = isYes(isStartup);
        var isStartupNo = isNo(isStartup);

        // ==========================================
        // SECTION VISIBILITY CONTROL
        // ==========================================

        // General Information section (DIFC + Startup = Yes)
        var showGeneralInfo = isRepOfficeNo && isDIFC && isStartupYes;
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.GENERAL_INFORMATION, showGeneralInfo);
        log("General Information section visible: " + showGeneralInfo);

        // Start Up Entities section (DIFC + Startup = Yes)
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.START_UP_ENTITIES, showGeneralInfo);
        log("Start Up Entities section visible: " + showGeneralInfo);

        // Head Office General Details section (Head_Office1) - ONLY for Non-DIFC entities
        // This is the summary section with just Full name and Trading names
        var showHeadOfficeGeneral = isRepOfficeNo && isNonDIFC;
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_GENERAL, showHeadOfficeGeneral);
        log("Head Office General Details section visible: " + showHeadOfficeGeneral);

        // Head Office Full section (Head_office_information) - (DIFC + Startup = No) OR Non-DIFC
        // This is the full section with all head office fields
        var showHeadOfficeFull = (isRepOfficeNo && isDIFC && isStartupNo) || (isRepOfficeNo && isNonDIFC);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_FULL, showHeadOfficeFull);
        log("Head Office Full section visible: " + showHeadOfficeFull);

        // Information about Head Office and Group: RepOffice=Yes OR (DIFC + Startup=No) OR Non-DIFC
        var showHOGInfo = isRepOfficeYes || (isRepOfficeNo && isDIFC && isStartupNo) || (isRepOfficeNo && isNonDIFC);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.INFO_ABOUT_HOG, showHOGInfo);
        log("Information about HOG section visible: " + showHOGInfo);

        // ==========================================
        // FIELD VISIBILITY CONTROL
        // ==========================================

        // Legal Status visibility (controlled by Rep Office)
        setFieldVisible(formContext, STEP_1_1.LEGAL_STATUS, isRepOfficeNo);
        
        // Startup question visibility (only when DIFC entity)
        setFieldVisible(formContext, STEP_1_1.STARTUP_ENTITY, isRepOfficeNo && isDIFC);
        
        // Risk-Based Approach (Startup = Yes)
        setFieldVisible(formContext, STEP_1_1.RISK_BASED_APPROACH, isRepOfficeNo && isDIFC && isStartupYes);
        
        // Startup-specific fields (DIFC + Startup = Yes) - in General Information section
        var showStartupFields = isRepOfficeNo && isDIFC && isStartupYes;
        var startupFields = [
            STEP_1_1.SD_PROPOSED_NAME,
            STEP_1_1.SD_PROPOSED_TRADING_NAMES,
            STEP_1_1.SD_MAIN_CONTACT,
            STEP_1_1.SD_CONTACT_EMAIL,
            STEP_1_1.SD_CONTACT_TELEPHONE,
            STEP_1_1.SD_WEBSITE_ADDRESS,
            STEP_1_1.SD_BUILDING,
            STEP_1_1.SD_STREET,
            STEP_1_1.SD_DISTRICT,
            STEP_1_1.SD_CITY,
            STEP_1_1.SD_POSTCODE
        ];
        setMultipleFieldsVisible(formContext, startupFields, showStartupFields);

        // Head Office Group fields (in "Information about Head Office and Group" section)
        // Visible when: RepOffice=Yes OR (DIFC + Startup=No) OR Non-DIFC
        var showHeadOfficeGroup = isRepOfficeYes || (isRepOfficeNo && isDIFC && isStartupNo) || (isRepOfficeNo && isNonDIFC);
        var headOfficeGroupFields = [
            STEP_1_1.HEAD_OFFICE, STEP_1_1.WHOLE_GROUP, STEP_1_1.FS_SECTORS_HEAD_OFFICE,
            STEP_1_1.LONG_TERM_CREDIT_RATING, STEP_1_1.BUSINESS_OVERVIEW,
            STEP_1_1.EUROPE, STEP_1_1.NORTH_AMERICA, STEP_1_1.CENTRAL_AMERICA,
            STEP_1_1.SOUTH_AMERICA, STEP_1_1.SOUTH_ASIA, STEP_1_1.EAST_ASIA,
            STEP_1_1.AUSTRALASIA, STEP_1_1.AFRICA, STEP_1_1.GCC_STATE
        ];
        setMultipleFieldsVisible(formContext, headOfficeGroupFields, showHeadOfficeGroup);

        // Head Office Detail fields (in "Head office information, non-DIFC entities and subsidiaries" section)
        // Visible when: (DIFC + Startup=No) OR Non-DIFC
        var showHeadOfficeDetails = (isRepOfficeNo && isDIFC && isStartupNo) || (isRepOfficeNo && isNonDIFC);
        var headOfficeDetailFields = [
            STEP_1_1.HO_FULL_NAME, STEP_1_1.HO_LEGAL_STATUS, STEP_1_1.HO_DATE_FORMATION,
            STEP_1_1.HO_PLACE_FORMATION, STEP_1_1.HO_BUILDING, STEP_1_1.HO_STREET,
            STEP_1_1.HO_DISTRICT, STEP_1_1.HO_CITY, STEP_1_1.HO_COUNTRY,
            STEP_1_1.HO_MAIN_CONTACT, STEP_1_1.HO_CONTACT_EMAIL
        ];
        setMultipleFieldsVisible(formContext, headOfficeDetailFields, showHeadOfficeDetails);

        // Non-DIFC Auditor question
        setFieldVisible(formContext, STEP_1_1.NON_DIFC_AUDITOR, isRepOfficeNo && isNonDIFC);

        // External Audit fields - hidden for Rep Office
        var showExternalAudit = isRepOfficeNo;
        setFieldVisible(formContext, STEP_1_1.AUDITOR_LOOKUP, showExternalAudit);
        setFieldVisible(formContext, STEP_1_1.AUDIT_PRINCIPAL, showExternalAudit);

        // Re-evaluate dependent handlers
        if (showHeadOfficeGroup) {
            handleLongTermCreditRating(executionContext);
        } else {
            setSubgridVisible(formContext, STEP_1_1.RATING_SUBGRID, false);
        }
        
        handleRegulatorVisibility(executionContext);
        handleNonDIFCAuditor(executionContext);

        // ==========================================
        // STEP 1.3 SECTION VISIBILITY (Rep Office Impact)
        // ==========================================
        // When Rep Office = Yes: Hide Sector, Restrictions, Endorsement sections
        // When Rep Office = No: Show these sections and evaluate sector-specific logic

        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.SECTOR, isRepOfficeNo);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.RESTRICTIONS, isRepOfficeNo);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.ENDORSEMENT, isRepOfficeNo);
        log("Step 1.3 sections (Sector, Restrictions, Endorsement) visible: " + isRepOfficeNo);

        // Hide all sector-specific sections when Rep Office = Yes
        if (isRepOfficeYes) {
            setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.BANKING_INVESTMENT, false);
            setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_GENERAL, false);
            setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_LIFE, false);
            setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.EMPS, false);
            setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.MONEY_SERVICES, false);
        } else {
            // When Rep Office = No, evaluate sector selection to show appropriate section
            handleSectorSelection(executionContext);
        }
    }

    /**
     * General Structure "Other" → Show details field
     */
    function handleGeneralStructure(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.GENERAL_STRUCTURE);
        
        log("General Structure: " + value);
        
        var isOther = (value == OPTIONS.GENERAL_STRUCTURE_OTHER);
        setFieldVisible(formContext, STEP_1_1.GENERAL_STRUCTURE_DETAILS, isOther);
        setFieldRequired(formContext, STEP_1_1.GENERAL_STRUCTURE_DETAILS, isOther);
    }

    /**
     * Long-term credit rating → Show Rating subgrid
     */
    function handleLongTermCreditRating(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.LONG_TERM_CREDIT_RATING);
        
        log("Long-term Credit Rating: " + value);
        
        setSubgridVisible(formContext, STEP_1_1.RATING_SUBGRID, isYes(value));
    }

    /**
     * General Sector → Subsector filtering
     * Filters the Subsector dropdown options based on the selected General Sector
     * Also controls visibility of "Please Specify" field when "Other" is selected
     */
    function handleGeneralSectorSubsector(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // Get the General Sector field
        var generalSectorAttr = formContext.getAttribute(STEP_1_1.FS_SECTORS_HEAD_OFFICE);
        if (!generalSectorAttr) {
            log("General Sector attribute not found");
            return;
        }
        
        var selectedValue = generalSectorAttr.getValue();
        log("General Sector changed to: " + selectedValue);
        
        // Get the Subsector control
        var subsectorCtrl = formContext.getControl(STEP_1_1.FS_SUBSECTOR);
        var subsectorAttr = formContext.getAttribute(STEP_1_1.FS_SUBSECTOR);
        
        // Handle "Please Specify" visibility - show only when "Other" (612320013) is selected
        var showPleaseSpecify = (selectedValue == OPTIONS.GEN_SECTOR_OTHER);
        setFieldVisible(formContext, STEP_1_1.FS_PLEASE_SPECIFY, showPleaseSpecify);
        log("Please Specify visibility: " + showPleaseSpecify);
        
        // Handle Subsector visibility and filtering
        if (!subsectorCtrl || !subsectorAttr) {
            log("Subsector control/attribute not found");
            return;
        }
        
        // If no selection or "Other" is selected, hide subsector field
        if (selectedValue === null || selectedValue == OPTIONS.GEN_SECTOR_OTHER) {
            subsectorCtrl.setVisible(false);
            log("Subsector field hidden (no selection or Other)");
            return;
        }
        
        // Show the subsector field
        subsectorCtrl.setVisible(true);
        
        // Get allowed subsector values for the selected general sector
        var allowedSubsectors = SECTOR_TO_SUBSECTOR_MAP[selectedValue];
        
        if (!allowedSubsectors) {
            log("No mapping found for sector: " + selectedValue);
            return;
        }
        
        log("Allowed subsectors: " + allowedSubsectors.join(", "));
        
        // Store original options if not already stored
        if (_originalSubsectorOptions === null) {
            _originalSubsectorOptions = subsectorAttr.getOptions();
            log("Stored " + _originalSubsectorOptions.length + " original subsector options");
        }
        
        // Clear current options and add only the allowed ones
        subsectorCtrl.clearOptions();
        
        _originalSubsectorOptions.forEach(function(option) {
            if (allowedSubsectors.indexOf(option.value) !== -1) {
                subsectorCtrl.addOption(option);
                log("Added subsector option: " + option.text + " = " + option.value);
            }
        });
        
        // If current subsector value is not in allowed list, clear it
        var currentSubsectorValue = subsectorAttr.getValue();
        if (currentSubsectorValue !== null && allowedSubsectors.indexOf(currentSubsectorValue) === -1) {
            subsectorAttr.setValue(null);
            log("Cleared invalid subsector selection: " + currentSubsectorValue);
        }
    }

    /**
     * MOU Jurisdiction → Show regulator selection and related fields
     */
    function handleRegulatorVisibility(executionContext) {
        var formContext = executionContext.getFormContext();
        var fromMOU = getFieldValue(formContext, STEP_1_1.FROM_MOU_JURISDICTION);
        
        log("From MOU Jurisdiction: " + fromMOU);
        
        if (isYes(fromMOU)) {
            // Show select regulator and regulated by above question
            setFieldVisible(formContext, STEP_1_1.SELECT_REGULATOR, true);
            setFieldVisible(formContext, STEP_1_1.REGULATED_BY_ABOVE, true);
            setFieldVisible(formContext, STEP_1_1.REGULATOR_NAME, false);
            
            // Check if regulated by above is "No"
            var regulatedByAbove = getFieldValue(formContext, STEP_1_1.REGULATED_BY_ABOVE);
            setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, isNo(regulatedByAbove));
        } else if (isNo(fromMOU)) {
            // Show regulator name directly
            setFieldVisible(formContext, STEP_1_1.SELECT_REGULATOR, false);
            setFieldVisible(formContext, STEP_1_1.REGULATED_BY_ABOVE, false);
            setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, false);
            setFieldVisible(formContext, STEP_1_1.REGULATOR_NAME, true);
        } else {
            // Neither selected - hide all
            setFieldVisible(formContext, STEP_1_1.SELECT_REGULATOR, false);
            setFieldVisible(formContext, STEP_1_1.REGULATED_BY_ABOVE, false);
            setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, false);
        }
    }

    /**
     * Regulated by above → Show details if No
     */
    function handleRegulatedByAbove(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.REGULATED_BY_ABOVE);
        
        log("Regulated by Above: " + value);
        
        setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, isNo(value));
        setFieldRequired(formContext, STEP_1_1.REGULATOR_DETAILS, isNo(value));
    }

    /**
     * Non-DIFC Auditor → Toggle auditor fields
     */
    function handleNonDIFCAuditor(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.NON_DIFC_AUDITOR);
        
        log("Non-DIFC Auditor (Using DFSA): " + value);
        
        var isDFSA = isYes(value);
        var isExternal = isNo(value);
        
        // DFSA registered auditor fields
        setFieldVisible(formContext, STEP_1_1.AUDITOR_LOOKUP, isDFSA);
        setFieldVisible(formContext, STEP_1_1.AUDIT_PRINCIPAL, isDFSA);
        
        // External auditor fields
        setFieldVisible(formContext, STEP_1_1.AUDITOR_NAME, isExternal);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_CONTACT_PERSON, isExternal);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_TELEPHONE, isExternal);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_EMAIL, isExternal);
    }

    /**
     * Has Premises → Show premises details
     */
    function handlePremises(executionContext) {
        var formContext = executionContext.getFormContext();
        var hasPremises = getFieldValue(formContext, STEP_1_1.HAS_PREMISES);
        
        log("Has Premises: " + hasPremises);
        
        var show = isYes(hasPremises);
        var premisesFields = [
            STEP_1_1.OFFICE_NUMBER, STEP_1_1.BUILDING, STEP_1_1.DIFC_DISTRICT,
            STEP_1_1.OFFICE_TELEPHONE, STEP_1_1.OFFICE_SHARED
        ];
        setMultipleFieldsVisible(formContext, premisesFields, show);
        
        if (!show) {
            setFieldVisible(formContext, STEP_1_1.NOC_RECEIVED, false);
            setFieldVisible(formContext, STEP_1_1.NOC_UPLOAD, false);
        } else {
            handleOfficeShared(executionContext);
        }
    }

    /**
     * Office Shared → Show NOC question
     */
    function handleOfficeShared(executionContext) {
        var formContext = executionContext.getFormContext();
        var hasPremises = getFieldValue(formContext, STEP_1_1.HAS_PREMISES);
        var officeShared = getFieldValue(formContext, STEP_1_1.OFFICE_SHARED);
        
        log("Office Shared value: " + officeShared);
        
        // Office shared options:
        // 612320000 = "Yes – a related Group entity"
        // 612320001 = "Yes – an unrelated entity"
        // 612320002 = "No"
        // Show NOC question when either "Yes" option is selected
        
        var isShared = (officeShared == 612320000 || officeShared == 612320001);
        log("Is office shared (Yes option selected): " + isShared);
        
        var showNOC = isYes(hasPremises) && isShared;
        
        setFieldVisible(formContext, STEP_1_1.NOC_RECEIVED, showNOC);
        
        if (!showNOC) {
            setFieldVisible(formContext, STEP_1_1.NOC_UPLOAD, false);
        } else {
            handleNOCReceived(executionContext);
        }
    }

    /**
     * NOC Received → Show upload field
     */
    function handleNOCReceived(executionContext) {
        var formContext = executionContext.getFormContext();
        var nocReceived = getFieldValue(formContext, STEP_1_1.NOC_RECEIVED);
        
        log("NOC Received: " + nocReceived);
        
        setFieldVisible(formContext, STEP_1_1.NOC_UPLOAD, isYes(nocReceived));
    }

    /**
     * IT/Cyber Questions "Other" selection → Show explanation
     */
    function handleITCyberQuestion(formContext, triggerField, explainField, otherValue) {
        var value = getFieldValue(formContext, triggerField);
        var showExplain = false;
        
        if (value !== null && value !== undefined) {
            // Check if selected option is "Other" by:
            // 1. Check if value matches the expected "Other" option value
            // 2. Or check if the selected option text contains "Other"
            var attr = formContext.getAttribute(triggerField);
            if (attr) {
                var selectedOption = attr.getSelectedOption();
                if (selectedOption) {
                    var optionText = selectedOption.text || "";
                    showExplain = (optionText.toLowerCase().indexOf("other") !== -1);
                    log("IT/Cyber field " + triggerField + " selected: " + optionText + " | Show explain: " + showExplain);
                }
            }
        }
        
        setFieldVisible(formContext, explainField, showExplain);
        setFieldRequired(formContext, explainField, showExplain);
    }

    function handleAllITCyberQuestions(executionContext) {
        var formContext = executionContext.getFormContext();
        
        IT_CYBER_QUESTIONS.forEach(function(q) {
            handleITCyberQuestion(formContext, q.trigger, q.explain);
        });
    }

    /**
     * Additional Comments → Show text field
     */
    function handleAdditionalComments(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_1.ADDITIONAL_COMMENTS);
        
        log("Additional Comments: " + value);
        
        var showFields = isYes(value);
        // Step 1.1 fields
        setFieldVisible(formContext, STEP_1_1.ADDITIONAL_COMMENTS_TEXT, showFields);
        setFieldVisible(formContext, STEP_1_1.ADDITIONAL_COMMENTS_FILE, showFields);
        // Step 1.3 fields (same trigger field)
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_TEXT_13, showFields);
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_FILE_13, showFields);
    }

    // ============================================
    // STEP 1.2 HANDLERS - OWNERSHIP INFORMATION
    // ============================================

    /**
     * Additional comments (OI) → Show details
     */
    function handleAdditionalCommentsOI(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.ADDITIONAL_COMMENTS_OI);
        
        log("Additional Comments OI: " + value);
        
        var showFields = isYes(value);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS_DETAILS, showFields);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS_FILE, showFields);
    }

    /**
     * Controller of another → Show details and conflict question
     */
    function handleControllerOfAnother(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.CONTROLLER_OF_ANOTHER);
        
        log("Controller of Another: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_DETAILS, show);
        setFieldVisible(formContext, STEP_1_2.GIVES_RISE_TO_CONFLICT, show);
        
        if (!show) {
            setFieldVisible(formContext, STEP_1_2.CONFLICT_EXPLANATION, false);
        } else {
            handleConflictOfInterest(executionContext);
        }
    }

    /**
     * Gives rise to conflict → Show explanation
     */
    function handleConflictOfInterest(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.GIVES_RISE_TO_CONFLICT);
        
        log("Gives Rise to Conflict: " + value);
        
        setFieldVisible(formContext, STEP_1_2.CONFLICT_EXPLANATION, isYes(value));
    }

    /**
     * Has close links → Show details and operational question
     */
    function handleCloseLinks(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.HAS_CLOSE_LINKS);
        
        log("Has Close Links: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_DETAILS, show);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_OPERATIONAL, show);
        
        if (!show) {
            setFieldVisible(formContext, STEP_1_2.OPERATIONAL_DETAILS, false);
        } else {
            handleCloseLinksOperational(executionContext);
        }
    }

    /**
     * Close links operational → Show details
     */
    function handleCloseLinksOperational(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_2.CLOSE_LINKS_OPERATIONAL);
        
        log("Close Links Operational: " + value);
        
        setFieldVisible(formContext, STEP_1_2.OPERATIONAL_DETAILS, isYes(value));
    }

    // ============================================
    // STEP 1.3 HANDLERS - PERMISSIONS
    // ============================================

    /**
     * Received Legal Advice → Show legal advice fields
     */
    function handleLegalAdvice(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_3.RECEIVED_LEGAL_ADVICE);
        
        log("Received Legal Advice: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_FIRM, show);
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_AUTHOR, show);
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_DATE, show);
    }

    /**
     * Sector Selection → Show corresponding business section
     * Note: In CRM, these may be separate tabs or sections
     */
    function handleSectorSelection(executionContext) {
        var formContext = executionContext.getFormContext();
        var sector = getFieldValue(formContext, STEP_1_3.SECTOR);
        
        log("Sector Selection: " + sector);
        
        // Show/hide sector-specific sections based on selection
        // Banking, Investment, Insurance Intermediation business
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.BANKING_INVESTMENT, 
            sector == STEP_1_3.SECTOR_BANKING);
        
        // Insurance (General) Business
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_GENERAL, 
            sector == STEP_1_3.SECTOR_INSURANCE_GENERAL);
        
        // Insurance (Life) Business
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_LIFE, 
            sector == STEP_1_3.SECTOR_INSURANCE_LIFE);
        
        // Employee Money Purchase Scheme
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.EMPS, 
            sector == STEP_1_3.SECTOR_EMPS);
        
        // Money Services Business
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.MONEY_SERVICES, 
            sector == STEP_1_3.SECTOR_MONEY_SERVICES);
    }

    /**
     * Add Restriction → Show restriction type question
     */
    function handleAddRestriction(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_3.ADD_RESTRICTION);
        
        log("Add Restriction: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, STEP_1_3.RESTRICTION_TYPE, show);
        
        if (!show) {
            setFieldVisible(formContext, STEP_1_3.STANDARD_RESTRICTIONS, false);
            setFieldVisible(formContext, STEP_1_3.NON_STANDARD_RESTRICTION, false);
        } else {
            handleRestrictionType(executionContext);
        }
    }

    /**
     * Restriction Type → Show standard or non-standard fields
     * Note: This is a multi-select in Power Pages
     */
    function handleRestrictionType(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_3.RESTRICTION_TYPE);
        
        log("Restriction Type value: " + value);
        
        // Multi-select handling - check if specific values are selected
        var hasStandard = false;
        var hasNonStandard = false;
        
        if (Array.isArray(value)) {
            // Multi-select array
            hasStandard = value.indexOf(STEP_1_3.RESTRICTION_STANDARD) !== -1;
            hasNonStandard = value.indexOf(STEP_1_3.RESTRICTION_NON_STANDARD) !== -1;
        } else if (value !== null && value !== undefined) {
            // Could be comma-separated string or single value
            var valueStr = value.toString();
            hasStandard = valueStr.indexOf(STEP_1_3.RESTRICTION_STANDARD.toString()) !== -1;
            hasNonStandard = valueStr.indexOf(STEP_1_3.RESTRICTION_NON_STANDARD.toString()) !== -1;
        }
        
        log("Has Standard: " + hasStandard + ", Has Non-Standard: " + hasNonStandard);
        
        setFieldVisible(formContext, STEP_1_3.STANDARD_RESTRICTIONS, hasStandard);
        setFieldVisible(formContext, STEP_1_3.NON_STANDARD_RESTRICTION, hasNonStandard);
    }

    /**
     * Add Endorsement → Show endorsement selection
     */
    function handleAddEndorsement(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_3.ADD_ENDORSEMENT);
        
        log("Add Endorsement: " + value);
        
        setFieldVisible(formContext, STEP_1_3.ENDORSEMENT_SELECTION, isYes(value));
    }

    /**
     * Additional Comments (1.3) → Show text and file upload fields
     */
    function handleAdditionalComments13(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_1_3.ADDITIONAL_COMMENTS_13);
        
        log("Additional Comments 1.3: " + value);
        
        var showFields = isYes(value);
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_TEXT_13, showFields);
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_FILE_13, showFields);
    }

    // ============================================
    // STEP 4.1 HANDLERS - FINAL STAGES
    // ============================================

    /**
     * Fit and Proper questions → Show explanation
     */
    function handleFitAndProperQuestion(formContext, triggerField, explanationField) {
        var value = getFieldValue(formContext, triggerField);
        log("F&P Question " + triggerField + ": " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, explanationField, show);
        setFieldRequired(formContext, explanationField, show);
    }

    function handleAllFitAndProper(executionContext) {
        var formContext = executionContext.getFormContext();
        
        STEP_4_1.FP_QUESTIONS.forEach(function(q) {
            handleFitAndProperQuestion(formContext, q.trigger, q.explanation);
        });
    }

    /**
     * Authority Basis → Show details if "Other"
     */
    function handleAuthorityBasis(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_4_1.AUTHORITY_BASIS);
        
        log("Authority Basis: " + value);
        
        var isOther = (value == OPTIONS.AUTHORITY_BASIS_OTHER);
        setFieldVisible(formContext, STEP_4_1.AUTHORITY_DETAILS, isOther);
        setFieldRequired(formContext, STEP_4_1.AUTHORITY_DETAILS, isOther);
    }

    /**
     * Upload preference → Show upload field
     */
    function handleUploadPreference(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, STEP_4_1.UPLOAD_PREF);
        
        log("Upload Preference: " + value);
        
        setFieldVisible(formContext, STEP_4_1.UPLOAD_FILE, isYes(value));
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields and sections initially...");
        
        // Step 1.1 conditional SECTIONS - hide all initially
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.GENERAL_INFORMATION, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.START_UP_ENTITIES, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_GENERAL, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_FULL, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.INFO_ABOUT_HOG, false);
        
        // Step 1.1 conditional fields
        setFieldVisible(formContext, STEP_1_1.GENERAL_STRUCTURE_DETAILS, false);
        setFieldVisible(formContext, STEP_1_1.RISK_BASED_APPROACH, false);
        // Startup General Information fields
        setFieldVisible(formContext, STEP_1_1.SD_PROPOSED_NAME, false);
        setFieldVisible(formContext, STEP_1_1.SD_PROPOSED_TRADING_NAMES, false);
        setFieldVisible(formContext, STEP_1_1.SD_MAIN_CONTACT, false);
        setFieldVisible(formContext, STEP_1_1.SD_CONTACT_EMAIL, false);
        setFieldVisible(formContext, STEP_1_1.SD_CONTACT_TELEPHONE, false);
        setFieldVisible(formContext, STEP_1_1.SD_WEBSITE_ADDRESS, false);
        setFieldVisible(formContext, STEP_1_1.SD_BUILDING, false);
        setFieldVisible(formContext, STEP_1_1.SD_STREET, false);
        setFieldVisible(formContext, STEP_1_1.SD_DISTRICT, false);
        setFieldVisible(formContext, STEP_1_1.SD_CITY, false);
        setFieldVisible(formContext, STEP_1_1.SD_POSTCODE, false);
        setSubgridVisible(formContext, STEP_1_1.RATING_SUBGRID, false);
        setFieldVisible(formContext, STEP_1_1.FS_PLEASE_SPECIFY, false);
        setFieldVisible(formContext, STEP_1_1.SELECT_REGULATOR, false);
        setFieldVisible(formContext, STEP_1_1.REGULATED_BY_ABOVE, false);
        setFieldVisible(formContext, STEP_1_1.REGULATOR_DETAILS, false);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_NAME, false);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_CONTACT_PERSON, false);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_TELEPHONE, false);
        setFieldVisible(formContext, STEP_1_1.AUDITOR_EMAIL, false);
        setFieldVisible(formContext, STEP_1_1.OFFICE_NUMBER, false);
        setFieldVisible(formContext, STEP_1_1.BUILDING, false);
        setFieldVisible(formContext, STEP_1_1.DIFC_DISTRICT, false);
        setFieldVisible(formContext, STEP_1_1.OFFICE_TELEPHONE, false);
        setFieldVisible(formContext, STEP_1_1.OFFICE_SHARED, false);
        setFieldVisible(formContext, STEP_1_1.NOC_RECEIVED, false);
        setFieldVisible(formContext, STEP_1_1.NOC_UPLOAD, false);
        setFieldVisible(formContext, STEP_1_1.ADDITIONAL_COMMENTS_TEXT, false);
        setFieldVisible(formContext, STEP_1_1.ADDITIONAL_COMMENTS_FILE, false);
        
        // IT/Cyber explanation fields
        IT_CYBER_QUESTIONS.forEach(function(q) {
            setFieldVisible(formContext, q.explain, false);
        });
        
        // Step 1.2 conditional fields
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS_DETAILS, false);
        setFieldVisible(formContext, STEP_1_2.ADDITIONAL_COMMENTS_FILE, false);
        setFieldVisible(formContext, STEP_1_2.CONTROLLER_DETAILS, false);
        setFieldVisible(formContext, STEP_1_2.GIVES_RISE_TO_CONFLICT, false);
        setFieldVisible(formContext, STEP_1_2.CONFLICT_EXPLANATION, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_DETAILS, false);
        setFieldVisible(formContext, STEP_1_2.CLOSE_LINKS_OPERATIONAL, false);
        setFieldVisible(formContext, STEP_1_2.OPERATIONAL_DETAILS, false);
        
        // Step 1.3 conditional fields
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_FIRM, false);
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_AUTHOR, false);
        setFieldVisible(formContext, STEP_1_3.LEGAL_ADVICE_DATE, false);
        setFieldVisible(formContext, STEP_1_3.RESTRICTION_TYPE, false);
        setFieldVisible(formContext, STEP_1_3.STANDARD_RESTRICTIONS, false);
        setFieldVisible(formContext, STEP_1_3.NON_STANDARD_RESTRICTION, false);
        setFieldVisible(formContext, STEP_1_3.ENDORSEMENT_SELECTION, false);
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_TEXT_13, false);
        setFieldVisible(formContext, STEP_1_3.ADDITIONAL_COMMENTS_FILE_13, false);
        
        // Step 1.3 conditional SECTIONS - hide all sector-specific sections initially
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.BANKING_INVESTMENT, false);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_GENERAL, false);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.INSURANCE_LIFE, false);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.EMPS, false);
        setSectionVisible(formContext, SECTIONS_1_3.TAB_NAME, SECTIONS_1_3.MONEY_SERVICES, false);
        
        // Step 4.1 conditional fields
        STEP_4_1.FP_QUESTIONS.forEach(function(q) {
            setFieldVisible(formContext, q.explanation, false);
        });
        setFieldVisible(formContext, STEP_4_1.AUTHORITY_DETAILS, false);
        setFieldVisible(formContext, STEP_4_1.UPLOAD_FILE, false);
        
        log("All conditional fields hidden.");
    }

    function registerEventHandlers(formContext) {
        log("Registering event handlers...");
        
        var handlers = [
            // Step 1.1
            { field: STEP_1_1.REP_OFFICE, handler: handleMasterSwitches },
            { field: STEP_1_1.LEGAL_STATUS, handler: handleMasterSwitches },
            { field: STEP_1_1.STARTUP_ENTITY, handler: handleMasterSwitches },
            { field: STEP_1_1.GENERAL_STRUCTURE, handler: handleGeneralStructure },
            { field: STEP_1_1.FS_SECTORS_HEAD_OFFICE, handler: handleGeneralSectorSubsector },
            { field: STEP_1_1.LONG_TERM_CREDIT_RATING, handler: handleLongTermCreditRating },
            { field: STEP_1_1.FROM_MOU_JURISDICTION, handler: handleRegulatorVisibility },
            { field: STEP_1_1.REGULATED_BY_ABOVE, handler: handleRegulatedByAbove },
            { field: STEP_1_1.NON_DIFC_AUDITOR, handler: handleNonDIFCAuditor },
            { field: STEP_1_1.HAS_PREMISES, handler: handlePremises },
            { field: STEP_1_1.OFFICE_SHARED, handler: handleOfficeShared },
            { field: STEP_1_1.NOC_RECEIVED, handler: handleNOCReceived },
            { field: STEP_1_1.ADDITIONAL_COMMENTS, handler: handleAdditionalComments },
            
            // Step 1.2
            { field: STEP_1_2.ADDITIONAL_COMMENTS_OI, handler: handleAdditionalCommentsOI },
            { field: STEP_1_2.CONTROLLER_OF_ANOTHER, handler: handleControllerOfAnother },
            { field: STEP_1_2.GIVES_RISE_TO_CONFLICT, handler: handleConflictOfInterest },
            { field: STEP_1_2.HAS_CLOSE_LINKS, handler: handleCloseLinks },
            { field: STEP_1_2.CLOSE_LINKS_OPERATIONAL, handler: handleCloseLinksOperational },
            
            // Step 1.3
            { field: STEP_1_3.RECEIVED_LEGAL_ADVICE, handler: handleLegalAdvice },
            { field: STEP_1_3.SECTOR, handler: handleSectorSelection },
            { field: STEP_1_3.ADD_RESTRICTION, handler: handleAddRestriction },
            { field: STEP_1_3.RESTRICTION_TYPE, handler: handleRestrictionType },
            { field: STEP_1_3.ADD_ENDORSEMENT, handler: handleAddEndorsement },
            { field: STEP_1_3.ADDITIONAL_COMMENTS_13, handler: handleAdditionalComments13 },
            
            // Step 4.1
            { field: STEP_4_1.AUTHORITY_BASIS, handler: handleAuthorityBasis },
            { field: STEP_4_1.UPLOAD_PREF, handler: handleUploadPreference }
        ];
        
        // IT/Cyber questions
        IT_CYBER_QUESTIONS.forEach(function(q) {
            handlers.push({
                field: q.trigger,
                handler: function(executionContext) {
                    var fc = executionContext.getFormContext();
                    handleITCyberQuestion(fc, q.trigger, q.explain, q.otherIndex);
                }
            });
        });
        
        // Fit and Proper questions
        STEP_4_1.FP_QUESTIONS.forEach(function(q) {
            handlers.push({
                field: q.trigger,
                handler: function(executionContext) {
                    var fc = executionContext.getFormContext();
                    handleFitAndProperQuestion(fc, q.trigger, q.explanation);
                }
            });
        });
        
        handlers.forEach(function(h) {
            var attribute = formContext.getAttribute(h.field);
            if (attribute) {
                attribute.addOnChange(h.handler);
                log("Registered onChange for: " + h.field);
            }
        });
        
        log("Event handlers registered.");
    }

    function evaluateAllVisibility(formContext) {
        log("Evaluating all visibility rules...");
        
        var executionContext = { getFormContext: function() { return formContext; } };
        
        // Step 1.1
        handleMasterSwitches(executionContext);
        handleGeneralStructure(executionContext);
        handleGeneralSectorSubsector(executionContext);
        handlePremises(executionContext);
        handleAdditionalComments(executionContext);
        handleAllITCyberQuestions(executionContext);
        
        // Step 1.2
        handleAdditionalCommentsOI(executionContext);
        handleControllerOfAnother(executionContext);
        handleCloseLinks(executionContext);
        
        // Step 1.3
        handleLegalAdvice(executionContext);
        handleSectorSelection(executionContext);
        handleAddRestriction(executionContext);
        handleAddEndorsement(executionContext);
        handleAdditionalComments13(executionContext);
        
        // Step 4.1
        handleAllFitAndProper(executionContext);
        handleAuthorityBasis(executionContext);
        handleUploadPreference(executionContext);
        
        log("All visibility rules evaluated.");
    }

    function onLoad(executionContext) {
        log("=== GeneralRequirementsFormHandler onLoad started ===");
        
        var formContext = executionContext.getFormContext();
        
        // Hide all conditional fields first
        hideAllConditionalFields(formContext);
        
        // Register event handlers
        registerEventHandlers(formContext);
        
        // Evaluate visibility based on current values
        evaluateAllVisibility(formContext);
        
        log("=== GeneralRequirementsFormHandler onLoad completed ===");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    GeneralRequirementsFormHandler.onLoad = onLoad;
    
    // Expose individual handlers for direct use if needed
    GeneralRequirementsFormHandler.handleMasterSwitches = handleMasterSwitches;
    GeneralRequirementsFormHandler.handleGeneralStructure = handleGeneralStructure;
    GeneralRequirementsFormHandler.handleGeneralSectorSubsector = handleGeneralSectorSubsector;
    GeneralRequirementsFormHandler.handleLongTermCreditRating = handleLongTermCreditRating;
    GeneralRequirementsFormHandler.handleRegulatorVisibility = handleRegulatorVisibility;
    GeneralRequirementsFormHandler.handlePremises = handlePremises;
    GeneralRequirementsFormHandler.handleAddRestriction = handleAddRestriction;
    GeneralRequirementsFormHandler.handleAllFitAndProper = handleAllFitAndProper;

})();

