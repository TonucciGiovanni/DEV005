/**
 * Prudential Information Form Handler (Step 3.3)
 * CRM Web Resource for General Requirements Form - 3.3 Prudential Information
 * 
 * OnLoad Function: PrudentialInformationFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. cr5f7_willtheapplicantusetheinternationalfinancial (No/false) → Show stress testing description
 * 2. Cross-Step Section Logic: Based on Legal Status, Sector, and FSA selections from Step 1.3
 *    - Shows only ONE Prudential Category section based on complex conditions
 *    - All other Prudential Category sections are hidden
 * 
 * Prudential Category Sections:
 * - Prudential Category 1 – DIFC entity / Non-DIFC entity
 * - Prudential Category 2 – DIFC entity / Non-DIFC entity
 * - Prudential Category 3A – DIFC Entity / Non-DIFC Entity
 * - Prudential Category 3B – DIFC entity / Non-DIFC entity
 * - Prudential Category 3C – DIFC entity / Non-DIFC entity
 * - Prudential Category 3D – DIFC entity / Non-DIFC entity
 * - Prudential Category 4 – DIFC entity / Non-DIFC entity
 * - Prudential Category 5 – DIFC entity / Non-DIFC entity
 * - Insurance – DIFC entity / Non-DIFC entity
 */

var PrudentialInformationFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Simple Rule
        IFRS_TRIGGER: "cr5f7_willtheapplicantusetheinternationalfinancial",
        STRESS_TESTING: "cr5f7_pi_pleasedescribethestresstestinghasbeencar",
        
        // Cross-Step Fields (from Step 1.1 and 1.3)
        LEGAL_STATUS: "cr5f7_pleaseselectthelegalstatusoftheapplicant",
        FS_SECTOR: "dfsa_3_financialservicesbusinesssectors",
        
        // FSA Fields (Banking & Investment)
        FSA1_ACCEPTING_DEPOSITS: "dfsa_3_banking_acceptingdeposits",
        FSA2_ADVISING: "dfsa_3_banking_advisingonfinancialproducts",
        FSA3_ARRANGING_CREDIT: "dfsa_3_banking_arrangingcreditandadvisingoncredi",
        FSA4_ARRANGING_CUSTODY: "dfsa_3_banking_arrangingcustody",
        FSA5_ARRANGING_DEALS: "dfsa_3_banking_arrangingdealsininvestments",
        FSA6_DEALING_AGENT: "dfsa_3_banking_dealingininvestmentsasagent",
        FSA7_DEALING_PRINCIPAL: "dfsa_3_banking_dealingininvestmentsasprincipal",
        FSA8_INSURANCE_INTERMEDIATION: "dfsa_3_banking_insuranceintermediation",
        FSA9_INSURANCE_MANAGEMENT: "dfsa_3_banking_insurancemanagement",
        FSA10_MANAGING_CIF: "dfsa_3_banking_managingacollectiveinvestmentfund",
        FSA11_MANAGING_PSI: "dfsa_3_banking_managingaprofitsharinginvestment",
        FSA12_MANAGING_ASSETS: "dfsa_3_banking_managingassets",
        FSA14_CROWDFUNDING: "dfsa_3_banking_operatingacrowdfundingplatform",
        FSA16_PROVIDING_CREDIT: "dfsa_3_banking_providingcredit",
        FSA17_PROVIDING_CUSTODY: "dfsa_3_banking_providingcustody",
        FSA18_FUND_ADMIN: "dfsa_3_banking_providingfundadministration",
        FSA19_TRUST_SERVICES: "dfsa_3_banking_providingtrustservices",
        FSA20_TRUSTEE_FUND: "dfsa_3_banking_actingasthetrusteeofafund",
        
        // Restriction fields
        ADD_RESTRICTION: "cr5f7_doyouwanttoaddarestriction",
        RESTRICTION_TYPE: "cr5f7_doyouconsidertheproposedrestrictiontobesta",
        STANDARD_RESTRICTION: "cr5f7_permissions_pleaseselectthestandardrestrictio",
        
        // Endorsement fields
        ADD_ENDORSEMENT: "cr5f7_doyouwanttoaddalicenseendorsement",
        ENDORSEMENT_SELECTION: "cr5f7_licenceendorsementselection",
        
        // EMPS fields
        EMPS_ADMINISTRATOR: "dfsa_3_emps_actingastheadministratorofanemploye",
        EMPS_OPERATING: "dfsa_3_emps_operatinganemployeemoneypurchasesche",
        EMPS_ADVISING: "dfsa_3_emps_advisingonfinancialproductsemp",
        
        // MSB fields
        MSB_ARRANGING: "dfsa_3_msb_arrangingoradvisingonmoneyservices",
        MSB_PROVIDING: "dfsa_3_msb_providingmoneyservices"
    };

    // Section Names
    var SECTIONS = {
        CAT1_DIFC: "Prudential Category 1 - DIFC entity",
        CAT1_NON_DIFC: "General_section_8",  // Prudential Category 1 – Non-DIFC entity
        CAT2_DIFC: "Prudential Category 2 - DIFC entity",
        CAT2_NON_DIFC: "Prudential Category 2 - Non-DIFC entity",
        CAT3A_DIFC: "Prudential Category 3A - DIFC Entity",
        CAT3A_NON_DIFC: "Prudential Category 3A - Non-DIFC Entity",
        CAT3B_DIFC: "Prudential Category 3B - DIFC entity",
        CAT3B_NON_DIFC: "Prudential Category 3B - Non-DIFC entity",
        CAT3C_DIFC: "Prudential Category 3C - DIFC entity",
        CAT3C_NON_DIFC: "Prudential Category 3C - Non-DIFC entity",
        CAT3D_DIFC: "Prudential Category 3D - DIFC entity",
        CAT3D_NON_DIFC: "Prudential Category 3D - Non-DIFC entity",
        CAT4_DIFC: "Prudential Category 4 - DIFC entity",
        CAT4_NON_DIFC: "Prudential Category 4 - Non-DIFC entity",
        CAT5_DIFC: "Prudential Category 5 - DIFC entity",
        CAT5_NON_DIFC: "Prudential Category 5 - Non-DIFC entity",
        INSURANCE_DIFC: "Insurance - DIFC entity",
        INSURANCE_NON_DIFC: "Insurance - Non-DIFC entity"
    };

    // Legal Status Values
    var LEGAL_STATUS_VALUES = {
        DIFC: 612320000,
        NON_DIFC: 612320001
    };

    // Sector Values
    var SECTOR_VALUES = {
        BANKING_INVESTMENT: 356960000,
        INSURANCE_GENERAL: 356960001,
        INSURANCE_LIFE: 356960002,
        EMPS: 356960003,
        MSB: 356960004,
        REP_OFFICE: 356960006
    };

    // Standard Restriction Values
    var RESTRICTION_VALUES = {
        STANDARD: 612320000,
        PSI_RESTRICTION: 612320009,
        CUSTODY_SAFE_KEEPING: 612320010,
        TRUST_WILLS: 612320011
    };

    // Endorsement Values
    var ENDORSEMENT_VALUES = {
        ISLAMIC: 612320000
    };

    var _formContext = null;

    // =====================================================
    // UTILITY FUNCTIONS
    // =====================================================

    function setFieldVisible(fieldName, isVisible) {
        var attribute = _formContext.getAttribute(fieldName);
        if (attribute) {
            var controls = attribute.controls;
            if (controls) {
                controls.forEach(function(control) {
                    if (control && typeof control.setVisible === 'function') {
                        control.setVisible(isVisible);
                    }
                });
            }
        }
    }

    function setSectionVisible(sectionName, isVisible) {
        var section = null;
        _formContext.ui.tabs.forEach(function(tab) {
            var s = tab.sections.get(sectionName);
            if (s) {
                section = s;
            }
        });
        
        if (section && typeof section.setVisible === 'function') {
            section.setVisible(isVisible);
        }
    }

    function getFieldValue(fieldName) {
        var attribute = _formContext.getAttribute(fieldName);
        return attribute ? attribute.getValue() : null;
    }

    function isYes(value) {
        return value === true || value === 1 || value == 1 || value === '1' || value === 'true';
    }

    function isNo(value) {
        return value === false || value === 0 || value == 0;
    }

    function hasValue(fieldName, targetValue) {
        var value = getFieldValue(fieldName);
        if (value === null || value === undefined) return false;
        
        // Handle multi-select
        if (Array.isArray(value)) {
            return value.indexOf(targetValue) !== -1;
        }
        if (typeof value === 'string' && value.includes(',')) {
            var values = value.split(',').map(function(v) { return parseInt(v.trim(), 10); });
            return values.indexOf(targetValue) !== -1;
        }
        
        // Single value comparison
        return value == targetValue || value === targetValue.toString();
    }

    // =====================================================
    // VISIBILITY HANDLERS
    // =====================================================

    /**
     * Rule 1: IFRS Question
     * No (false) → Show stress testing description
     */
    function handleIFRSQuestion() {
        var value = getFieldValue(FIELDS.IFRS_TRIGGER);
        setFieldVisible(FIELDS.STRESS_TESTING, isNo(value));
    }

    /**
     * Hide all Prudential Category sections
     */
    function hideAllPrudentialSections() {
        Object.values(SECTIONS).forEach(function(sectionName) {
            setSectionVisible(sectionName, false);
        });
    }

    /**
     * Determine and show the correct Prudential Category section
     * Based on complex cross-step logic
     */
    function evaluatePrudentialCategory() {
        hideAllPrudentialSections();
        
        var legalStatus = getFieldValue(FIELDS.LEGAL_STATUS);
        var sector = getFieldValue(FIELDS.FS_SECTOR);
        var isDIFC = legalStatus == LEGAL_STATUS_VALUES.DIFC;
        var isNonDIFC = legalStatus == LEGAL_STATUS_VALUES.NON_DIFC;
        
        // Get FSA values
        var fsa1 = hasValue(FIELDS.FSA1_ACCEPTING_DEPOSITS, 356960000);
        var fsa2 = getFieldValue(FIELDS.FSA2_ADVISING);
        var fsa3 = hasValue(FIELDS.FSA3_ARRANGING_CREDIT, 356960000);
        var fsa4 = getFieldValue(FIELDS.FSA4_ARRANGING_CUSTODY);
        var fsa5 = getFieldValue(FIELDS.FSA5_ARRANGING_DEALS);
        var fsa6 = getFieldValue(FIELDS.FSA6_DEALING_AGENT);
        var fsa7 = getFieldValue(FIELDS.FSA7_DEALING_PRINCIPAL);
        var fsa8 = hasValue(FIELDS.FSA8_INSURANCE_INTERMEDIATION, 356960000);
        var fsa9 = hasValue(FIELDS.FSA9_INSURANCE_MANAGEMENT, 356960000);
        var fsa10 = hasValue(FIELDS.FSA10_MANAGING_CIF, 356960000);
        var fsa11 = hasValue(FIELDS.FSA11_MANAGING_PSI, 356960000);
        var fsa12 = getFieldValue(FIELDS.FSA12_MANAGING_ASSETS);
        var fsa14 = hasValue(FIELDS.FSA14_CROWDFUNDING, 356960000);
        var fsa16 = hasValue(FIELDS.FSA16_PROVIDING_CREDIT, 356960000);
        var fsa17 = getFieldValue(FIELDS.FSA17_PROVIDING_CUSTODY);
        var fsa18 = hasValue(FIELDS.FSA18_FUND_ADMIN, 356960000);
        var fsa19 = hasValue(FIELDS.FSA19_TRUST_SERVICES, 356960000);
        var fsa20 = hasValue(FIELDS.FSA20_TRUSTEE_FUND, 356960000);
        
        // Get restriction values
        var addRestriction = isYes(getFieldValue(FIELDS.ADD_RESTRICTION));
        var restrictionType = getFieldValue(FIELDS.RESTRICTION_TYPE);
        var standardRestriction = getFieldValue(FIELDS.STANDARD_RESTRICTION);
        var isStandardRestriction = restrictionType == RESTRICTION_VALUES.STANDARD;
        
        // Get endorsement values
        var addEndorsement = isYes(getFieldValue(FIELDS.ADD_ENDORSEMENT));
        var endorsementSelection = getFieldValue(FIELDS.ENDORSEMENT_SELECTION);
        var isIslamicEndorsement = endorsementSelection == ENDORSEMENT_VALUES.ISLAMIC;
        
        // Get EMPS values
        var empsAdmin = hasValue(FIELDS.EMPS_ADMINISTRATOR, 356960000);
        var empsOperating = hasValue(FIELDS.EMPS_OPERATING, 356960000);
        var empsAdvising = getFieldValue(FIELDS.EMPS_ADVISING);
        
        // Get MSB values
        var msbArranging = getFieldValue(FIELDS.MSB_ARRANGING);
        var msbProviding = getFieldValue(FIELDS.MSB_PROVIDING);
        
        var isBankingSector = sector == SECTOR_VALUES.BANKING_INVESTMENT;
        var isInsuranceSector = sector == SECTOR_VALUES.INSURANCE_GENERAL || sector == SECTOR_VALUES.INSURANCE_LIFE;
        var isEMPSSector = sector == SECTOR_VALUES.EMPS;
        var isMSBSector = sector == SECTOR_VALUES.MSB;
        var isRepOfficeSector = sector == SECTOR_VALUES.REP_OFFICE;
        
        var categoryFound = false;
        
        // Category 1: Accepting Deposits OR Managing PSI (without Islamic endorsement or PSI restriction)
        if (!categoryFound && isBankingSector && 
            (fsa1 || (fsa11 && 
                !(addRestriction && isStandardRestriction && standardRestriction == RESTRICTION_VALUES.PSI_RESTRICTION) &&
                !(addEndorsement && isIslamicEndorsement)))) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT1_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT1_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 5: Islamic Endorsement with Managing PSI
        if (!categoryFound && isBankingSector && fsa11 && addEndorsement && isIslamicEndorsement) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT5_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT5_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 2: Dealing as Principal OR Providing Credit
        if (!categoryFound && isBankingSector && (fsa7 || fsa16)) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT2_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT2_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 3A: Dealing as Agent
        if (!categoryFound && isBankingSector && fsa6) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT3A_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT3A_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 3B: Custody with Safe Keeping restriction, Trustee, or EMPS Admin/Operating
        if (!categoryFound && (
            (isBankingSector && fsa17 && addRestriction && isStandardRestriction && standardRestriction == RESTRICTION_VALUES.CUSTODY_SAFE_KEEPING) ||
            (isBankingSector && fsa20) ||
            (isEMPSSector && (empsAdmin || empsOperating))
        )) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT3B_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT3B_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 3C: Managing CIF, Managing Assets, PSI with restriction, Custody, Trust Services
        if (!categoryFound && (
            (isBankingSector && fsa10) ||
            (isBankingSector && fsa12) ||
            (isBankingSector && fsa11 && addRestriction && isStandardRestriction && standardRestriction == RESTRICTION_VALUES.PSI_RESTRICTION) ||
            (isBankingSector && fsa17) ||
            (isBankingSector && fsa19 && !(addRestriction && isStandardRestriction && standardRestriction == RESTRICTION_VALUES.TRUST_WILLS)) ||
            (isMSBSector && hasValue(FIELDS.MSB_PROVIDING, 356960004))
        )) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT3C_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT3C_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 3D: MSB Providing (not including specific MSB value)
        if (!categoryFound && isMSBSector && msbProviding) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT3D_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT3D_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Category 4: Arranging, Advising, Custody Arranging, Intermediation, Management, Fund Admin, Trust with Wills, Credit Arranging, Crowdfunding, Rep Office, MSB Arranging, EMPS Advising
        if (!categoryFound && (
            (isBankingSector && fsa5) ||
            fsa2 ||
            fsa4 ||
            fsa8 ||
            fsa9 ||
            fsa18 ||
            (isBankingSector && fsa19 && addRestriction && isStandardRestriction && standardRestriction == RESTRICTION_VALUES.TRUST_WILLS) ||
            fsa3 ||
            fsa14 ||
            isRepOfficeSector ||
            (isMSBSector && msbArranging) ||
            (isEMPSSector && empsAdvising)
        )) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.CAT4_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.CAT4_NON_DIFC, true);
            }
            categoryFound = true;
        }
        
        // Insurance: Insurance General or Life sector
        if (!categoryFound && isInsuranceSector) {
            if (isDIFC) {
                setSectionVisible(SECTIONS.INSURANCE_DIFC, true);
            } else if (isNonDIFC) {
                setSectionVisible(SECTIONS.INSURANCE_NON_DIFC, true);
            }
            categoryFound = true;
        }
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        setFieldVisible(FIELDS.STRESS_TESTING, false);
        hideAllPrudentialSections();
    }

    function registerEventHandlers() {
        // IFRS question handler
        var ifrsAttr = _formContext.getAttribute(FIELDS.IFRS_TRIGGER);
        if (ifrsAttr) {
            ifrsAttr.addOnChange(handleIFRSQuestion);
        }
        
        // Register handlers for all cross-step fields that affect prudential category
        var prudentialTriggers = [
            FIELDS.LEGAL_STATUS,
            FIELDS.FS_SECTOR,
            FIELDS.FSA1_ACCEPTING_DEPOSITS,
            FIELDS.FSA6_DEALING_AGENT,
            FIELDS.FSA7_DEALING_PRINCIPAL,
            FIELDS.FSA10_MANAGING_CIF,
            FIELDS.FSA11_MANAGING_PSI,
            FIELDS.FSA12_MANAGING_ASSETS,
            FIELDS.FSA16_PROVIDING_CREDIT,
            FIELDS.FSA17_PROVIDING_CUSTODY,
            FIELDS.FSA19_TRUST_SERVICES,
            FIELDS.FSA20_TRUSTEE_FUND,
            FIELDS.ADD_RESTRICTION,
            FIELDS.RESTRICTION_TYPE,
            FIELDS.STANDARD_RESTRICTION,
            FIELDS.ADD_ENDORSEMENT,
            FIELDS.ENDORSEMENT_SELECTION
        ];
        
        prudentialTriggers.forEach(function(fieldName) {
            var attr = _formContext.getAttribute(fieldName);
            if (attr) {
                attr.addOnChange(evaluatePrudentialCategory);
            }
        });
    }

    function evaluateAllVisibility() {
        handleIFRSQuestion();
        evaluatePrudentialCategory();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("PrudentialInformationFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleIFRSQuestion: handleIFRSQuestion,
        evaluatePrudentialCategory: evaluatePrudentialCategory,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

