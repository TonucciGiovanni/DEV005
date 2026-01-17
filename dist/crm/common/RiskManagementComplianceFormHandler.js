/**
 * Risk Management & Compliance Form Handler (Step 3.4)
 * CRM Web Resource for General Requirements Form - 3.4 Risk Management & Compliance
 * 
 * OnLoad Function: RiskManagementComplianceFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * Training Section:
 * 1. dfsa_rmc_willtrainingtakeplaceinanyadditionalare (Yes) → Show additional training details
 * 2. Training fields (any selected) → Show frequency/ongoing details
 * 3. cr5f7_willstaffbetestedaftertraining (Yes) → Show assessment details
 * 4. cr5f7_whoprovidesthetraining (any selected) → Show please provide details
 * 
 * Compliance Section:
 * 5. dfsa_rmc_compliancemonitoring_frequency (356960004=Other) → Show compliance monitoring details
 * 6. dfsa_rmc_financialcrimemonitoring_frequency (356960004=Other) → Show financial crime details
 * 
 * Financial Crime Section:
 * 7. cr5f7_whichsoftwaresystemwillbeused includes 612320006 (Other) → Show software specify
 * 8. cr5f7_newtechnologiesinamlframework (Yes) → Show AML framework details
 * 9. cr5f7_cashacceptanceinbusinessactivities (Yes) → Show cash acceptance details
 * 10. dfsa_rmc_atauthorisationwilltheapplicantfirmhave (Yes→Hide sanctions, Show software; No→opposite)
 * 
 * Risk Management Section:
 * 11. cr5f7_appointmentofriskadvisor (Yes) → Show risk fields
 * 12. cr5f7_notinuseriskassessmentidentification (Yes) → Show risk assessment details
 * 
 * Business Continuity Section:
 * 13. cr5f7_businesscontinuityandrecoveryplanconfirmation (Yes→Show BCP fields; No→Show explanation)
 */

var RiskManagementComplianceFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Training Section (Rules 1-4)
        TRAINING_ADDITIONAL_TRIGGER: "dfsa_rmc_willtrainingtakeplaceinanyadditionalare",
        TRAINING_ADDITIONAL_DETAILS: "cr5f7_pleaseprovidedetailsoftheadditionaltraining",
        TRAINING_ALL_STAFF: "dfsa_allstaffwillbeappropriatelytrainedpriortoa",
        TRAINING_NEW_JOINERS: "dfsa_newjoinerswillreceivetrainingassoonasreaso",
        TRAINING_CONTINUOUS: "dfsa_staffwillbesubjectedtoaprogrammeofcontinuo",
        TRAINING_FREQUENCY_DETAILS: "cr5f7_pleaseprovidedetailsofthefrequencyofongoing",
        TRAINING_TESTED_TRIGGER: "cr5f7_willstaffbetestedaftertraining",
        TRAINING_TESTED_DETAILS: "cr5f7_providedetailsofassessmentspassratesandpr",
        TRAINING_PROVIDER_TRIGGER: "cr5f7_whoprovidesthetraining",
        TRAINING_PROVIDER_DETAILS: "cr5f7_pleaseprovidedetails",
        
        // Compliance Section (Rules 5-6)
        COMPLIANCE_FREQUENCY: "dfsa_rmc_compliancemonitoring_frequency",
        COMPLIANCE_DETAILS: "cr5f7_compliancemonitoringdetails",
        FINANCIAL_CRIME_FREQUENCY: "dfsa_rmc_financialcrimemonitoring_frequency",
        FINANCIAL_CRIME_DETAILS: "cr5f7_financialcrimemonitoringdetails",
        
        // Financial Crime Section (Rules 7-10)
        SOFTWARE_SYSTEM: "cr5f7_whichsoftwaresystemwillbeused",
        SOFTWARE_SPECIFY: "dfsa_whichsoftwaresystemwillbeusedotherpleasesp",
        NEW_TECHNOLOGIES_TRIGGER: "cr5f7_newtechnologiesinamlframework",
        NEW_TECHNOLOGIES_DETAILS: "cr5f7_providedetailsonamlframework",
        CASH_ACCEPTANCE_TRIGGER: "cr5f7_cashacceptanceinbusinessactivities",
        CASH_ACCEPTANCE_DETAILS: "cr5f7_providedetailsoncashacceptance",
        FIRM_SOFTWARE_TRIGGER: "dfsa_rmc_atauthorisationwilltheapplicantfirmhave",
        SANCTIONS_COMPLIANCE: "cr5f7_providecompliancewithtargetedfinancialsanctio",
        
        // Risk Management Section (Rules 11-12)
        RISK_ADVISOR_TRIGGER: "cr5f7_appointmentofriskadvisor",
        RISK_ADVISOR_DETAILS: "cr5f7_providedetailsonriskadvisor",
        RISK_APPETITE: "dfsa_rmc_thegoverningbodyhassetariskappetitefo",
        RISK_ASSESSMENT: "dfsa_rmc_anassessmentofriskstogetherwiththeirma",
        RISK_POLICIES: "dfsa_rmc_riskmanagementpolicieshavebeenpreparedth",
        RISK_SENIOR_MGMT: "dfsa_rmc_seniormanagementwillensuretheriskmanage",
        RISK_IDENTIFICATION_TRIGGER: "cr5f7_notinuseriskassessmentidentification",
        RISK_IDENTIFICATION_DETAILS: "cr5f7_externalinternalrisksmanagement",
        
        // Business Continuity Section (Rule 13)
        BCP_TRIGGER: "cr5f7_businesscontinuityandrecoveryplanconfirmation",
        BCP_CONSIDERATIONS: "cr5f7_considerationsforbusinesscontinuityplan",
        BCP_EXPLANATION: "cr5f7_detailedexplanationforrecoveryplan",
        BCP_IT_BREACH: "dfsa_rmc1_stepstotakeifthereisanitsystemsbreac",
        BCP_ALT_COMMS: "dfsa_rmc1_alternativemeansofcommunicationsifemail",
        BCP_EMERGENCY_CONTACTS: "dfsa_rmc1_emergencycontactdetailsofallstaff",
        BCP_BACKUPS: "dfsa_rmc1_regularbackupsofdataheldoffsite",
        BCP_ALT_PREMISES: "dfsa_rmc1_alternativepremises"
    };

    // Option Set Values
    var VALUES = {
        FREQUENCY_OTHER: 356960004,
        SOFTWARE_OTHER: 612320006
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

    function multiSelectHasAny(fieldName) {
        var value = getFieldValue(fieldName);
        if (value && Array.isArray(value)) {
            return value.length > 0;
        }
        if (value && typeof value === 'string') {
            return value.trim().length > 0;
        }
        return false;
    }

    function isYes(value) {
        return value === true || value === 1 || value == 1;
    }

    function hasAnyOptionSelected() {
        var val1 = getFieldValue(FIELDS.TRAINING_ALL_STAFF);
        var val2 = getFieldValue(FIELDS.TRAINING_NEW_JOINERS);
        var val3 = getFieldValue(FIELDS.TRAINING_CONTINUOUS);
        return val1 !== null || val2 !== null || val3 !== null;
    }

    // =====================================================
    // VISIBILITY HANDLERS
    // =====================================================

    // === Training Section ===

    /**
     * Rule 1: Additional Training
     */
    function handleAdditionalTraining() {
        var value = getFieldValue(FIELDS.TRAINING_ADDITIONAL_TRIGGER);
        setFieldVisible(FIELDS.TRAINING_ADDITIONAL_DETAILS, isYes(value));
    }

    /**
     * Rule 2: Training Fields - Any Selected
     */
    function handleTrainingFields() {
        var show = hasAnyOptionSelected();
        setFieldVisible(FIELDS.TRAINING_FREQUENCY_DETAILS, show);
    }

    /**
     * Rule 3: Staff Tested After Training
     */
    function handleTestedAfterTraining() {
        var value = getFieldValue(FIELDS.TRAINING_TESTED_TRIGGER);
        setFieldVisible(FIELDS.TRAINING_TESTED_DETAILS, isYes(value));
    }

    /**
     * Rule 4: Training Provider - Any Selected
     */
    function handleTrainingProvider() {
        var show = multiSelectHasAny(FIELDS.TRAINING_PROVIDER_TRIGGER);
        setFieldVisible(FIELDS.TRAINING_PROVIDER_DETAILS, show);
    }

    // === Compliance Section ===

    /**
     * Rule 5: Compliance Monitoring Frequency - Other
     */
    function handleComplianceFrequency() {
        var value = getFieldValue(FIELDS.COMPLIANCE_FREQUENCY);
        setFieldVisible(FIELDS.COMPLIANCE_DETAILS, value === VALUES.FREQUENCY_OTHER);
    }

    /**
     * Rule 6: Financial Crime Monitoring Frequency - Other
     */
    function handleFinancialCrimeFrequency() {
        var value = getFieldValue(FIELDS.FINANCIAL_CRIME_FREQUENCY);
        setFieldVisible(FIELDS.FINANCIAL_CRIME_DETAILS, value === VALUES.FREQUENCY_OTHER);
    }

    // === Financial Crime Section ===

    /**
     * Rule 7: Software System - Other
     */
    function handleSoftwareSystem() {
        var show = multiSelectContains(FIELDS.SOFTWARE_SYSTEM, VALUES.SOFTWARE_OTHER);
        setFieldVisible(FIELDS.SOFTWARE_SPECIFY, show);
    }

    /**
     * Rule 8: New Technologies in AML Framework
     */
    function handleNewTechnologies() {
        var value = getFieldValue(FIELDS.NEW_TECHNOLOGIES_TRIGGER);
        setFieldVisible(FIELDS.NEW_TECHNOLOGIES_DETAILS, isYes(value));
    }

    /**
     * Rule 9: Cash Acceptance
     */
    function handleCashAcceptance() {
        var value = getFieldValue(FIELDS.CASH_ACCEPTANCE_TRIGGER);
        setFieldVisible(FIELDS.CASH_ACCEPTANCE_DETAILS, isYes(value));
    }

    /**
     * Rule 10: Firm Software
     * Yes → Hide sanctions, Show software
     * No → Show sanctions, Hide software
     */
    function handleFirmSoftware() {
        var value = getFieldValue(FIELDS.FIRM_SOFTWARE_TRIGGER);
        
        if (isYes(value)) {
            setFieldVisible(FIELDS.SANCTIONS_COMPLIANCE, false);
            setFieldVisible(FIELDS.SOFTWARE_SYSTEM, true);
            handleSoftwareSystem(); // Evaluate dependent rule
        } else {
            setFieldVisible(FIELDS.SANCTIONS_COMPLIANCE, true);
            setFieldVisible(FIELDS.SOFTWARE_SYSTEM, false);
            setFieldVisible(FIELDS.SOFTWARE_SPECIFY, false);
        }
    }

    // === Risk Management Section ===

    /**
     * Rule 11: Risk Advisor Appointment
     * Yes → Show all risk fields
     * No → Show only advisor details, hide others
     */
    function handleRiskAdvisor() {
        var value = getFieldValue(FIELDS.RISK_ADVISOR_TRIGGER);
        var showRiskFields = isYes(value);
        
        // Always show advisor details
        setFieldVisible(FIELDS.RISK_ADVISOR_DETAILS, true);
        
        // Show/hide other risk fields based on Yes selection
        setFieldVisible(FIELDS.RISK_APPETITE, showRiskFields);
        setFieldVisible(FIELDS.RISK_ASSESSMENT, showRiskFields);
        setFieldVisible(FIELDS.RISK_POLICIES, showRiskFields);
        setFieldVisible(FIELDS.RISK_SENIOR_MGMT, showRiskFields);
    }

    /**
     * Rule 12: Risk Assessment Identification
     */
    function handleRiskIdentification() {
        var value = getFieldValue(FIELDS.RISK_IDENTIFICATION_TRIGGER);
        setFieldVisible(FIELDS.RISK_IDENTIFICATION_DETAILS, isYes(value));
    }

    // === Business Continuity Section ===

    /**
     * Rule 13: Business Continuity Plan
     * Yes → Show BCP fields, Hide explanation
     * No → Hide BCP fields, Show explanation
     */
    function handleBusinessContinuity() {
        var value = getFieldValue(FIELDS.BCP_TRIGGER);
        var hasConfirmed = isYes(value);
        
        // Show/hide based on confirmation
        setFieldVisible(FIELDS.BCP_CONSIDERATIONS, hasConfirmed);
        setFieldVisible(FIELDS.BCP_IT_BREACH, hasConfirmed);
        setFieldVisible(FIELDS.BCP_ALT_COMMS, hasConfirmed);
        setFieldVisible(FIELDS.BCP_EMERGENCY_CONTACTS, hasConfirmed);
        setFieldVisible(FIELDS.BCP_BACKUPS, hasConfirmed);
        setFieldVisible(FIELDS.BCP_ALT_PREMISES, hasConfirmed);
        
        // Show explanation only when No
        setFieldVisible(FIELDS.BCP_EXPLANATION, !hasConfirmed && value !== null);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Training
        setFieldVisible(FIELDS.TRAINING_ADDITIONAL_DETAILS, false);
        setFieldVisible(FIELDS.TRAINING_FREQUENCY_DETAILS, false);
        setFieldVisible(FIELDS.TRAINING_TESTED_DETAILS, false);
        setFieldVisible(FIELDS.TRAINING_PROVIDER_DETAILS, false);
        
        // Compliance
        setFieldVisible(FIELDS.COMPLIANCE_DETAILS, false);
        setFieldVisible(FIELDS.FINANCIAL_CRIME_DETAILS, false);
        
        // Financial Crime
        setFieldVisible(FIELDS.SOFTWARE_SPECIFY, false);
        setFieldVisible(FIELDS.NEW_TECHNOLOGIES_DETAILS, false);
        setFieldVisible(FIELDS.CASH_ACCEPTANCE_DETAILS, false);
        
        // Risk Management
        setFieldVisible(FIELDS.RISK_APPETITE, false);
        setFieldVisible(FIELDS.RISK_ASSESSMENT, false);
        setFieldVisible(FIELDS.RISK_POLICIES, false);
        setFieldVisible(FIELDS.RISK_SENIOR_MGMT, false);
        setFieldVisible(FIELDS.RISK_IDENTIFICATION_DETAILS, false);
        
        // Business Continuity
        setFieldVisible(FIELDS.BCP_CONSIDERATIONS, false);
        setFieldVisible(FIELDS.BCP_EXPLANATION, false);
        setFieldVisible(FIELDS.BCP_IT_BREACH, false);
        setFieldVisible(FIELDS.BCP_ALT_COMMS, false);
        setFieldVisible(FIELDS.BCP_EMERGENCY_CONTACTS, false);
        setFieldVisible(FIELDS.BCP_BACKUPS, false);
        setFieldVisible(FIELDS.BCP_ALT_PREMISES, false);
    }

    function registerEventHandlers() {
        var handlers = [
            // Training
            { field: FIELDS.TRAINING_ADDITIONAL_TRIGGER, handler: handleAdditionalTraining },
            { field: FIELDS.TRAINING_ALL_STAFF, handler: handleTrainingFields },
            { field: FIELDS.TRAINING_NEW_JOINERS, handler: handleTrainingFields },
            { field: FIELDS.TRAINING_CONTINUOUS, handler: handleTrainingFields },
            { field: FIELDS.TRAINING_TESTED_TRIGGER, handler: handleTestedAfterTraining },
            { field: FIELDS.TRAINING_PROVIDER_TRIGGER, handler: handleTrainingProvider },
            // Compliance
            { field: FIELDS.COMPLIANCE_FREQUENCY, handler: handleComplianceFrequency },
            { field: FIELDS.FINANCIAL_CRIME_FREQUENCY, handler: handleFinancialCrimeFrequency },
            // Financial Crime
            { field: FIELDS.SOFTWARE_SYSTEM, handler: handleSoftwareSystem },
            { field: FIELDS.NEW_TECHNOLOGIES_TRIGGER, handler: handleNewTechnologies },
            { field: FIELDS.CASH_ACCEPTANCE_TRIGGER, handler: handleCashAcceptance },
            { field: FIELDS.FIRM_SOFTWARE_TRIGGER, handler: handleFirmSoftware },
            // Risk Management
            { field: FIELDS.RISK_ADVISOR_TRIGGER, handler: handleRiskAdvisor },
            { field: FIELDS.RISK_IDENTIFICATION_TRIGGER, handler: handleRiskIdentification },
            // Business Continuity
            { field: FIELDS.BCP_TRIGGER, handler: handleBusinessContinuity }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleAdditionalTraining();
        handleTrainingFields();
        handleTestedAfterTraining();
        handleTrainingProvider();
        handleComplianceFrequency();
        handleFinancialCrimeFrequency();
        handleFirmSoftware();
        handleNewTechnologies();
        handleCashAcceptance();
        handleRiskAdvisor();
        handleRiskIdentification();
        handleBusinessContinuity();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("RiskManagementComplianceFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();
