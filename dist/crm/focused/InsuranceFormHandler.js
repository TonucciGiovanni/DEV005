/**
 * Insurance Form Handler (Step 2.9)
 * CRM Web Resource for General Requirements Form - 2.9 Insurance
 * 
 * OnLoad Function: InsuranceFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_doestheinsurerhaveariskmanagementsystemtha (Yes) → Show dfsa_pleaseprovideanoverviewofhowthesystemfunct, Hide dfsa_pleaseexplainwhyanappropriateriskmanagement
 * 1b. dfsa_doestheinsurerhaveariskmanagementsystemtha (No) → Show dfsa_pleaseexplainwhyanappropriateriskmanagement, Hide dfsa_pleaseprovideanoverviewofhowthesystemfunct
 * 2. dfsa_11doyouintendtoestablishacaptiveinsurer (Yes/356960001) → Show captive fields
 * 3. dfsa_11hasacaptivemanagementcompanybeenused (Yes/356960001) → Show cr5f7_insurance_pleaseprovidedetailsofthecaptivem
 * 4. cr5f7_insurance_doyoucurrentlyhavethepoliciesandp (No/false) → Show cr5f7_insurance_pleaseexplain
 * 5. cr5f7_insurance_whichofthefollowingbestdescribesth includes 612320002 → Show cr5f7_pleaseexplain
 * 6. dfsa_whatisthestatusofanactuaryactuariesthat (Identified/Appointed) → Show subgrid, Hide explanation
 * 6b. dfsa_whatisthestatusofanactuaryactuariesthat (Neither) → Hide subgrid, Show explanation
 * 
 * Cross-Step Section Rules:
 * 7. Capital section - cr5f7_pleaseselectthelegalstatusoftheapplicant = 612320000
 * 8. Life Insurance section - dfsa_3_financialservicesbusinesssectors = 356960002
 * 9. Surety Insurance section - Sector = 356960001 AND (carryingout OR effecting includes 356960007)
 */

var InsuranceFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: Risk Management System
        RISK_MANAGEMENT_TRIGGER: "dfsa_doestheinsurerhaveariskmanagementsystemtha",      // Boolean
        RISK_OVERVIEW: "dfsa_pleaseprovideanoverviewofhowthesystemfunct",
        RISK_EXPLAIN: "dfsa_pleaseexplainwhyanappropriateriskmanagement",
        
        // Rule 2: Captive Insurer
        CAPTIVE_INSURER_TRIGGER: "dfsa_11doyouintendtoestablishacaptiveinsurer",          // Option Set (356960001 = Yes)
        CAPTIVE_CLASS: "cr5f7_insurance_whatclassofcaptiveinsurerdoyouint",
        CAPTIVE_PROTECTED: "dfsa_11willthecaptiveoperatethroughaprotected",
        CAPTIVE_FURTHER_INFO: "cr5f7_insurance_pleaseprovidefurtherinformationonth",
        CAPTIVE_MGMT_TRIGGER: "dfsa_11hasacaptivemanagementcompanybeenused",              // Option Set (356960001 = Yes)
        CAPTIVE_MGMT_DETAILS: "cr5f7_insurance_pleaseprovidedetailsofthecaptivem",
        
        // Rule 4: Policies and Procedures
        POLICIES_TRIGGER: "cr5f7_insurance_doyoucurrentlyhavethepoliciesandp",            // Boolean
        POLICIES_EXPLAIN: "cr5f7_insurance_pleaseexplain",
        
        // Rule 5: Long-Term Insurance Fund
        LTI_FUND_TRIGGER: "cr5f7_insurance_whichofthefollowingbestdescribesth",           // Multi-Select
        LTI_EXPLAIN: "cr5f7_pleaseexplain",
        
        // Rule 6: Actuary Status
        ACTUARY_STATUS_TRIGGER: "dfsa_whatisthestatusofanactuaryactuariesthat",           // Option Set
        ACTUARY_EXPLAIN: "dfsa_pleaseexplainwhyanactuaryactuarieshavenotb",
        
        // Cross-Step Fields (from Step 1.3)
        LEGAL_STATUS: "cr5f7_pleaseselectthelegalstatusoftheapplicant",
        SECTORS: "dfsa_3_financialservicesbusinesssectors",
        INS_CARRYING_OUT: "dfsa_3_insgen_carryingoutcontractsofinsurance",
        INS_EFFECTING: "dfsa_3_insgen_effectingcontractsofinsurance"
    };

    // Subgrids
    var SUBGRIDS = {
        ACTUARY_GRID: "Subgrid_new_1"  // Assuming this is the actuary subgrid
    };

    // Sections
    var SECTIONS = {
        CAPITAL: "Capital",
        LIFE_INSURANCE: "Life Insurance",
        SURETY_INSURANCE: "Surety insurance, Class 7(b)"
    };

    // Option Set Values
    var VALUES = {
        YES: 356960001,
        NO: 356960000,
        
        // Actuary Status
        ACTUARY_IDENTIFIED: 356960000,
        ACTUARY_APPOINTED: 356960001,
        ACTUARY_NEITHER: 356960002,
        
        // LTI Fund - Single Fund option
        LTI_SINGLE_FUND: 612320002,
        
        // Cross-Step Values
        LEGAL_STATUS_DIFC: 612320000,
        SECTOR_LIFE_INSURANCE: 356960002,
        SECTOR_GENERAL_INSURANCE: 356960001,
        SURETY_CLASS: 356960007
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

    function setSubgridVisible(subgridName, isVisible) {
        var control = _formContext.getControl(subgridName);
        if (control && typeof control.setVisible === 'function') {
            control.setVisible(isVisible);
        }
    }

    function setSectionVisible(tabName, sectionName, isVisible) {
        var tab = _formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
            }
        }
    }

    function getFieldValue(fieldName) {
        var attribute = _formContext.getAttribute(fieldName);
        return attribute ? attribute.getValue() : null;
    }

    function multiSelectContains(fieldName, targetValue) {
        var value = getFieldValue(fieldName);
        if (value && Array.isArray(value)) {
            return value.indexOf(targetValue) !== -1;
        }
        if (value && typeof value === 'string') {
            var values = value.split(',').map(function(v) { return parseInt(v.trim(), 10); });
            return values.indexOf(targetValue) !== -1;
        }
        return false;
    }

    // =====================================================
    // VISIBILITY HANDLERS
    // =====================================================

    /**
     * Rule 1: Risk Management System
     * Yes → Show overview, Hide explanation
     * No → Show explanation, Hide overview
     */
    function handleRiskManagement() {
        var value = getFieldValue(FIELDS.RISK_MANAGEMENT_TRIGGER);
        var isYes = value === true || value === 1 || value == 1;
        var isNo = value === false || value === 0 || value == 0;
        
        if (isYes) {
            setFieldVisible(FIELDS.RISK_OVERVIEW, true);
            setFieldVisible(FIELDS.RISK_EXPLAIN, false);
        } else if (isNo) {
            setFieldVisible(FIELDS.RISK_OVERVIEW, false);
            setFieldVisible(FIELDS.RISK_EXPLAIN, true);
        } else {
            // No selection - hide both
            setFieldVisible(FIELDS.RISK_OVERVIEW, false);
            setFieldVisible(FIELDS.RISK_EXPLAIN, false);
        }
    }

    /**
     * Rule 2: Captive Insurer
     * Yes (356960001) → Show captive fields
     * No → Hide captive fields
     */
    function handleCaptiveInsurer() {
        var value = getFieldValue(FIELDS.CAPTIVE_INSURER_TRIGGER);
        var isYes = value == VALUES.YES;
        
        setFieldVisible(FIELDS.CAPTIVE_CLASS, isYes);
        setFieldVisible(FIELDS.CAPTIVE_PROTECTED, isYes);
        setFieldVisible(FIELDS.CAPTIVE_FURTHER_INFO, isYes);
        setFieldVisible(FIELDS.CAPTIVE_MGMT_TRIGGER, isYes);
        
        // If not Yes, also hide the management details
        if (!isYes) {
            setFieldVisible(FIELDS.CAPTIVE_MGMT_DETAILS, false);
        } else {
            // Evaluate management company question
            handleCaptiveManagement();
        }
    }

    /**
     * Rule 3: Captive Management Company
     * Yes (356960001) → Show details
     */
    function handleCaptiveManagement() {
        var value = getFieldValue(FIELDS.CAPTIVE_MGMT_TRIGGER);
        var isYes = value == VALUES.YES;
        
        setFieldVisible(FIELDS.CAPTIVE_MGMT_DETAILS, isYes);
    }

    /**
     * Rule 4: Policies and Procedures
     * No (false) → Show explanation
     */
    function handlePolicies() {
        var value = getFieldValue(FIELDS.POLICIES_TRIGGER);
        var isNo = value === false || value === 0 || value == 0;
        
        setFieldVisible(FIELDS.POLICIES_EXPLAIN, isNo);
    }

    /**
     * Rule 5: Long-Term Insurance Fund Multi-Select
     * If 612320002 selected → Show explanation
     */
    function handleLTIFund() {
        var shouldShow = multiSelectContains(FIELDS.LTI_FUND_TRIGGER, VALUES.LTI_SINGLE_FUND);
        
        setFieldVisible(FIELDS.LTI_EXPLAIN, shouldShow);
    }

    /**
     * Rule 6: Actuary Status
     * Identified/Appointed → Show subgrid, Hide explanation
     * Neither → Hide subgrid, Show explanation
     * No selection → Hide both
     */
    function handleActuaryStatus() {
        var value = getFieldValue(FIELDS.ACTUARY_STATUS_TRIGGER);
        
        if (value == VALUES.ACTUARY_IDENTIFIED || value == VALUES.ACTUARY_APPOINTED) {
            setSubgridVisible(SUBGRIDS.ACTUARY_GRID, true);
            setFieldVisible(FIELDS.ACTUARY_EXPLAIN, false);
        } else if (value == VALUES.ACTUARY_NEITHER) {
            setSubgridVisible(SUBGRIDS.ACTUARY_GRID, false);
            setFieldVisible(FIELDS.ACTUARY_EXPLAIN, true);
        } else {
            // No selection
            setSubgridVisible(SUBGRIDS.ACTUARY_GRID, false);
            setFieldVisible(FIELDS.ACTUARY_EXPLAIN, false);
        }
    }

    // =====================================================
    // CROSS-STEP SECTION HANDLERS
    // =====================================================

    /**
     * Rule 7: Capital Section
     * Show when Legal Status = DIFC Entity (612320000)
     */
    function handleCapitalSection() {
        var value = getFieldValue(FIELDS.LEGAL_STATUS);
        var shouldShow = value == VALUES.LEGAL_STATUS_DIFC;
        
        // Try to find and set section visibility
        _formContext.ui.tabs.forEach(function(tab) {
            var section = tab.sections.get(SECTIONS.CAPITAL);
            if (section) {
                section.setVisible(shouldShow);
            }
        });
    }

    /**
     * Rule 8: Life Insurance Section
     * Show when Sector = Life Insurance (356960002)
     */
    function handleLifeInsuranceSection() {
        var value = getFieldValue(FIELDS.SECTORS);
        var shouldShow = value == VALUES.SECTOR_LIFE_INSURANCE;
        
        _formContext.ui.tabs.forEach(function(tab) {
            var section = tab.sections.get(SECTIONS.LIFE_INSURANCE);
            if (section) {
                section.setVisible(shouldShow);
            }
        });
    }

    /**
     * Rule 9: Surety Insurance Section
     * Show when Sector = General Insurance (356960001) AND 
     * (Carrying Out OR Effecting includes Surety Class 356960007)
     */
    function handleSuretyInsuranceSection() {
        var sectorValue = getFieldValue(FIELDS.SECTORS);
        var isCorrectSector = sectorValue == VALUES.SECTOR_GENERAL_INSURANCE;
        
        var carryingOutMatch = multiSelectContains(FIELDS.INS_CARRYING_OUT, VALUES.SURETY_CLASS);
        var effectingMatch = multiSelectContains(FIELDS.INS_EFFECTING, VALUES.SURETY_CLASS);
        
        var shouldShow = isCorrectSector && (carryingOutMatch || effectingMatch);
        
        _formContext.ui.tabs.forEach(function(tab) {
            var section = tab.sections.get(SECTIONS.SURETY_INSURANCE);
            if (section) {
                section.setVisible(shouldShow);
            }
        });
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Rule 1 targets
        setFieldVisible(FIELDS.RISK_OVERVIEW, false);
        setFieldVisible(FIELDS.RISK_EXPLAIN, false);
        
        // Rule 2 targets
        setFieldVisible(FIELDS.CAPTIVE_CLASS, false);
        setFieldVisible(FIELDS.CAPTIVE_PROTECTED, false);
        setFieldVisible(FIELDS.CAPTIVE_FURTHER_INFO, false);
        setFieldVisible(FIELDS.CAPTIVE_MGMT_TRIGGER, false);
        setFieldVisible(FIELDS.CAPTIVE_MGMT_DETAILS, false);
        
        // Rule 4 target
        setFieldVisible(FIELDS.POLICIES_EXPLAIN, false);
        
        // Rule 5 target
        setFieldVisible(FIELDS.LTI_EXPLAIN, false);
        
        // Rule 6 targets
        setSubgridVisible(SUBGRIDS.ACTUARY_GRID, false);
        setFieldVisible(FIELDS.ACTUARY_EXPLAIN, false);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.RISK_MANAGEMENT_TRIGGER, handler: handleRiskManagement },
            { field: FIELDS.CAPTIVE_INSURER_TRIGGER, handler: handleCaptiveInsurer },
            { field: FIELDS.CAPTIVE_MGMT_TRIGGER, handler: handleCaptiveManagement },
            { field: FIELDS.POLICIES_TRIGGER, handler: handlePolicies },
            { field: FIELDS.LTI_FUND_TRIGGER, handler: handleLTIFund },
            { field: FIELDS.ACTUARY_STATUS_TRIGGER, handler: handleActuaryStatus },
            { field: FIELDS.LEGAL_STATUS, handler: handleCapitalSection },
            { field: FIELDS.SECTORS, handler: evaluateCrossStepVisibility },
            { field: FIELDS.INS_CARRYING_OUT, handler: handleSuretyInsuranceSection },
            { field: FIELDS.INS_EFFECTING, handler: handleSuretyInsuranceSection }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateCrossStepVisibility() {
        handleCapitalSection();
        handleLifeInsuranceSection();
        handleSuretyInsuranceSection();
    }

    function evaluateAllVisibility() {
        // Simple rules
        handleRiskManagement();
        handleCaptiveInsurer();
        handlePolicies();
        handleLTIFund();
        handleActuaryStatus();
        
        // Cross-step rules
        evaluateCrossStepVisibility();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("InsuranceFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleRiskManagement: handleRiskManagement,
        handleCaptiveInsurer: handleCaptiveInsurer,
        handleCaptiveManagement: handleCaptiveManagement,
        handlePolicies: handlePolicies,
        handleLTIFund: handleLTIFund,
        handleActuaryStatus: handleActuaryStatus,
        handleCapitalSection: handleCapitalSection,
        handleLifeInsuranceSection: handleLifeInsuranceSection,
        handleSuretyInsuranceSection: handleSuretyInsuranceSection,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

