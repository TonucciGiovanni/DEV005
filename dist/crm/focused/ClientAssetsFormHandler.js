/**
 * Client Assets Form Handler (Step 2.11)
 * CRM Web Resource for General Requirements Form - 2.11 Client Assets
 * 
 * OnLoad Function: ClientAssetsFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_willtheapplicantfirmonlycontrolclientassets (Yes) → Show systems/controls, Hide client money confirmations
 * 1. dfsa_willtheapplicantfirmonlycontrolclientassets (No) → Hide systems/controls, Show client money confirmations
 * 2. dfsa_willtheapplicantfirmobtainapowerofattorney (Yes) → Show power nature + upload POA
 * 3. dfsa_hasasuitabilityassessmentbeenconductedonthe (Yes) → Show confirm assessment, Hide explain
 * 3. dfsa_hasasuitabilityassessmentbeenconductedonthe (No) → Show explain, Hide confirm assessment
 * 4. dfsa_willtheapplicantfirmholdorcontrolyesno (Yes) → Show fund manager info
 * 5. dfsa_ca_completepoliciesproceduresconcerningthea (356960000 = I confirm) → Show transaction monitoring
 * 6. dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp (356960000 = Individual) → Show individual accounts brief
 * 6. dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp (356960001 = Omnibus) → Show omnibus accounts brief
 */

var ClientAssetsFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: Only Control Client Assets
        ONLY_CONTROL_TRIGGER: "dfsa_willtheapplicantfirmonlycontrolclientassets",
        SYSTEMS_CONTROLS: "dfsa_pleaseexplainthesystemsandcontrolsinplace",
        CLIENT_MONEY_CONFIRM: "dfsa_ca_theapplicantfirmwillproducebothclientmon",
        ALL_ASSETS_CONFIRM: "dfsa_ca_allclientassetsheldbytheapplicantwillbe",
        
        // Rule 2: Power of Attorney
        POA_TRIGGER: "dfsa_willtheapplicantfirmobtainapowerofattorney",
        POA_NATURE: "dfsa_pleasehighlightthenatureofthepowersought",
        POA_UPLOAD: "dfsa_pleaseuploadexamplesofthepowerofattorneydr",
        
        // Rule 3: Suitability Assessment
        SUITABILITY_TRIGGER: "dfsa_hasasuitabilityassessmentbeenconductedonthe",
        SUITABILITY_EXPLAIN: "dfsa_pleaseexplainwhytheapplicantfirmhasnotcond",
        SUITABILITY_CONFIRM: "dfsa_ca_pleaseticktoconfirmthattheassessmentcomp",
        
        // Rule 4: Hold or Control
        HOLD_CONTROL_TRIGGER: "dfsa_willtheapplicantfirmholdorcontrolyesno",
        FUND_MANAGER_INFO: "dfsa_pleaseprovideinformationonthefundmanagerand",
        
        // Rule 5: Complete Policies Procedures
        POLICIES_TRIGGER: "dfsa_ca_completepoliciesproceduresconcerningthea",
        TRANSACTION_MONITORING: "dfsa_pleasedescribetheapplicantfirmstransactionm",
        
        // Rule 6: Account Type Selection (Multi-select)
        ACCOUNT_TYPE_TRIGGER: "dfsa_ca_pleaseticktheboxesbelowtoindicatethetyp",
        INDIVIDUAL_ACCOUNTS: "dfsa_individualclientaccountspleaseprovideabrief",
        OMNIBUS_ACCOUNTS: "dfsa_omnibusaccountspleaseprovideabriefexplanati"
    };

    // Option Set Values
    var VALUES = {
        I_CONFIRM: 356960000,
        INDIVIDUAL_CLIENT_ACCOUNTS: 356960000,
        OMNIBUS_ACCOUNTS: 356960001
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

    function isYes(value) {
        return value === true || value === 1 || value == 1;
    }

    function isNo(value) {
        return value === false || value === 0 || value == 0;
    }

    // =====================================================
    // VISIBILITY HANDLERS
    // =====================================================

    /**
     * Rule 1: Only Control Client Assets
     * Yes → Show systems/controls, Hide client money confirmations
     * No → Hide systems/controls, Show client money confirmations
     */
    function handleOnlyControl() {
        var value = getFieldValue(FIELDS.ONLY_CONTROL_TRIGGER);
        
        if (isYes(value)) {
            // Yes - only control, not hold
            setFieldVisible(FIELDS.SYSTEMS_CONTROLS, true);
            setFieldVisible(FIELDS.CLIENT_MONEY_CONFIRM, false);
            setFieldVisible(FIELDS.ALL_ASSETS_CONFIRM, false);
        } else if (isNo(value)) {
            // No - will hold client assets
            setFieldVisible(FIELDS.SYSTEMS_CONTROLS, false);
            setFieldVisible(FIELDS.CLIENT_MONEY_CONFIRM, true);
            setFieldVisible(FIELDS.ALL_ASSETS_CONFIRM, true);
        } else {
            // No selection
            setFieldVisible(FIELDS.SYSTEMS_CONTROLS, false);
            setFieldVisible(FIELDS.CLIENT_MONEY_CONFIRM, false);
            setFieldVisible(FIELDS.ALL_ASSETS_CONFIRM, false);
        }
    }

    /**
     * Rule 2: Power of Attorney
     * Yes → Show power nature + upload POA
     * No → Hide these fields
     */
    function handlePowerOfAttorney() {
        var value = getFieldValue(FIELDS.POA_TRIGGER);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.POA_NATURE, show);
        setFieldVisible(FIELDS.POA_UPLOAD, show);
    }

    /**
     * Rule 3: Suitability Assessment
     * Yes → Show confirm assessment, Hide explain
     * No → Show explain, Hide confirm assessment
     */
    function handleSuitabilityAssessment() {
        var value = getFieldValue(FIELDS.SUITABILITY_TRIGGER);
        
        if (isYes(value)) {
            // Yes - assessment conducted
            setFieldVisible(FIELDS.SUITABILITY_CONFIRM, true);
            setFieldVisible(FIELDS.SUITABILITY_EXPLAIN, false);
        } else if (isNo(value)) {
            // No - assessment not conducted
            setFieldVisible(FIELDS.SUITABILITY_CONFIRM, false);
            setFieldVisible(FIELDS.SUITABILITY_EXPLAIN, true);
        } else {
            setFieldVisible(FIELDS.SUITABILITY_CONFIRM, false);
            setFieldVisible(FIELDS.SUITABILITY_EXPLAIN, false);
        }
    }

    /**
     * Rule 4: Hold or Control (Funds)
     * Yes → Show fund manager info
     */
    function handleHoldControl() {
        var value = getFieldValue(FIELDS.HOLD_CONTROL_TRIGGER);
        setFieldVisible(FIELDS.FUND_MANAGER_INFO, isYes(value));
    }

    /**
     * Rule 5: Complete Policies Procedures
     * When "I confirm" (356960000) is selected → Show transaction monitoring
     */
    function handlePoliciesProcedures() {
        var value = getFieldValue(FIELDS.POLICIES_TRIGGER);
        var show = (value === VALUES.I_CONFIRM);
        setFieldVisible(FIELDS.TRANSACTION_MONITORING, show);
    }

    /**
     * Rule 6: Account Type Selection (Multi-select)
     * 356960000 (Individual Client Accounts) selected → Show individual accounts brief
     * 356960001 (Omnibus accounts) selected → Show omnibus accounts brief
     */
    function handleAccountTypeSelection() {
        var showIndividual = multiSelectContains(FIELDS.ACCOUNT_TYPE_TRIGGER, VALUES.INDIVIDUAL_CLIENT_ACCOUNTS);
        var showOmnibus = multiSelectContains(FIELDS.ACCOUNT_TYPE_TRIGGER, VALUES.OMNIBUS_ACCOUNTS);
        
        setFieldVisible(FIELDS.INDIVIDUAL_ACCOUNTS, showIndividual);
        setFieldVisible(FIELDS.OMNIBUS_ACCOUNTS, showOmnibus);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Rule 1
        setFieldVisible(FIELDS.SYSTEMS_CONTROLS, false);
        setFieldVisible(FIELDS.CLIENT_MONEY_CONFIRM, false);
        setFieldVisible(FIELDS.ALL_ASSETS_CONFIRM, false);
        
        // Rule 2
        setFieldVisible(FIELDS.POA_NATURE, false);
        setFieldVisible(FIELDS.POA_UPLOAD, false);
        
        // Rule 3
        setFieldVisible(FIELDS.SUITABILITY_EXPLAIN, false);
        setFieldVisible(FIELDS.SUITABILITY_CONFIRM, false);
        
        // Rule 4
        setFieldVisible(FIELDS.FUND_MANAGER_INFO, false);
        
        // Rule 5
        setFieldVisible(FIELDS.TRANSACTION_MONITORING, false);
        
        // Rule 6
        setFieldVisible(FIELDS.INDIVIDUAL_ACCOUNTS, false);
        setFieldVisible(FIELDS.OMNIBUS_ACCOUNTS, false);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.ONLY_CONTROL_TRIGGER, handler: handleOnlyControl },
            { field: FIELDS.POA_TRIGGER, handler: handlePowerOfAttorney },
            { field: FIELDS.SUITABILITY_TRIGGER, handler: handleSuitabilityAssessment },
            { field: FIELDS.HOLD_CONTROL_TRIGGER, handler: handleHoldControl },
            { field: FIELDS.POLICIES_TRIGGER, handler: handlePoliciesProcedures },
            { field: FIELDS.ACCOUNT_TYPE_TRIGGER, handler: handleAccountTypeSelection }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleOnlyControl();
        handlePowerOfAttorney();
        handleSuitabilityAssessment();
        handleHoldControl();
        handlePoliciesProcedures();
        handleAccountTypeSelection();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("ClientAssetsFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleOnlyControl: handleOnlyControl,
        handlePowerOfAttorney: handlePowerOfAttorney,
        handleSuitabilityAssessment: handleSuitabilityAssessment,
        handleHoldControl: handleHoldControl,
        handlePoliciesProcedures: handlePoliciesProcedures,
        handleAccountTypeSelection: handleAccountTypeSelection,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();
