/**
 * Money Services Form Handler (Step 2.8)
 * CRM Web Resource for General Requirements Form - 2.8 Money Services
 * 
 * OnLoad Function: MoneyServicesFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. cr5f7_moneyservices_togetherwiththeselectionsmade (Yes) → Show cr5f7_moneyservices_pleaseoutlinetheadditionalfinan
 * 2. cr5f7_moneyservices_willtheapplicantofferthecapabil (Yes) → Show cr5f7_moneyservices_pleaseoutlinethecurrencies, cr5f7_moneyservices_whatjurisdictionswouldtherelevan
 * 3. cr5f7_moneyservices_pleaseselectthemaximumexpectedd (612320000/612320001/612320002) → Show cr5f7_moneyservices_pleaseexplaintherationalewhyfun
 * 4. dfsa_willtheapplicantofferthecapabilitytodealtr (Yes) → Show dfsa_ms_auaecentaccentmustbeopenedforthepurpos, dfsa_ms_theclientaccountwillbeheldinthenameof
 * 
 * Cross-Step Logic (based on Step 1.3 Permissions - dfsa_3_financialservicesbusinesssectors = 356960004):
 * 5. dfsa_3_msb_providingmoneyservices includes 356960000 → Show dfsa_ms_providing_or_operating_a_payment_account
 * 6. dfsa_3_msb_providingmoneyservices includes 356960001 → Show dfsa_ms_providing_money_transmission
 * 7. dfsa_3_msb_providingmoneyservices includes 356960004 → Show dfsa_ms_issuing_stored_value
 * 8. dfsa_3_msb_arrangingoradvisingonmoneyservices includes 356960002 → Show dfsa_ms_providing_an_account_information_service
 * 9. dfsa_3_msb_arrangingoradvisingonmoneyservices includes 356960003 → Show dfsa_ms_providing_a_payment_initiation_service
 */

var MoneyServicesFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Trigger fields - Simple Rules
        ADDITIONAL_SERVICES_TRIGGER: "cr5f7_moneyservices_togetherwiththeselectionsmade",      // Boolean
        CURRENCIES_TRIGGER: "cr5f7_moneyservices_willtheapplicantofferthecapabil",             // Boolean
        MAX_DURATION_TRIGGER: "cr5f7_moneyservices_pleaseselectthemaximumexpectedd",           // Option Set
        DEAL_TRIGGER: "dfsa_willtheapplicantofferthecapabilitytodealtr",                       // Boolean
        
        // Target fields - Simple Rules
        ADDITIONAL_SERVICES_EXPLAIN: "cr5f7_moneyservices_pleaseoutlinetheadditionalfinan",
        CURRENCIES_OUTLINE: "cr5f7_moneyservices_pleaseoutlinethecurrencies",
        JURISDICTIONS: "cr5f7_moneyservices_whatjurisdictionswouldtherelevan",
        RATIONALE_EXPLAIN: "cr5f7_moneyservices_pleaseexplaintherationalewhyfun",
        UAE_ACCOUNT: "dfsa_ms_auaecentaccentmustbeopenedforthepurpos",
        CLIENT_ACCOUNT_NAME: "dfsa_ms_theclientaccountwillbeheldinthenameof",
        
        // Cross-Step Trigger fields (from Step 1.3)
        SECTORS: "dfsa_3_financialservicesbusinesssectors",
        PROVIDING_MONEY_SERVICES: "dfsa_3_msb_providingmoneyservices",
        ARRANGING_MONEY_SERVICES: "dfsa_3_msb_arrangingoradvisingonmoneyservices",
        
        // Cross-Step Target fields
        PAYMENT_ACCOUNT: "dfsa_ms_providing_or_operating_a_payment_account",
        MONEY_TRANSMISSION: "dfsa_ms_providing_money_transmission",
        STORED_VALUE: "dfsa_ms_issuing_stored_value",
        ACCOUNT_INFO_SERVICE: "dfsa_ms_providing_an_account_information_service",
        PAYMENT_INITIATION: "dfsa_ms_providing_a_payment_initiation_service"
    };

    // Option Set Values
    var VALUES = {
        // Max Duration options that show rationale
        MAX_DURATION_14_DAYS: 612320000,
        MAX_DURATION_30_DAYS: 612320001,
        MAX_DURATION_MORE_30: 612320002,
        
        // Sector value for Money Services
        MONEY_SERVICES_SECTOR: 356960004,
        
        // Providing Money Services multi-select values
        MSB_PAYMENT_ACCOUNT: 356960000,
        MSB_MONEY_TRANSMISSION: 356960001,
        MSB_STORED_VALUE: 356960004,
        
        // Arranging Money Services multi-select values
        MSB_ACCOUNT_INFO: 356960002,
        MSB_PAYMENT_INITIATION: 356960003
    };

    var _formContext = null;

    // =====================================================
    // UTILITY FUNCTIONS
    // =====================================================

    /**
     * Sets visibility of a field by iterating through all its controls
     */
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

    /**
     * Gets the value of a field
     */
    function getFieldValue(fieldName) {
        var attribute = _formContext.getAttribute(fieldName);
        return attribute ? attribute.getValue() : null;
    }

    /**
     * Checks if a multi-select option set contains a specific value
     */
    function multiSelectContains(fieldName, targetValue) {
        var value = getFieldValue(fieldName);
        if (value && Array.isArray(value)) {
            return value.indexOf(targetValue) !== -1;
        }
        // Handle comma-separated string (in case it's stored differently)
        if (value && typeof value === 'string') {
            var values = value.split(',').map(function(v) { return parseInt(v.trim(), 10); });
            return values.indexOf(targetValue) !== -1;
        }
        return false;
    }

    /**
     * Checks if sector is Money Services (356960004)
     */
    function isMoneyServicesSector() {
        var sectorValue = getFieldValue(FIELDS.SECTORS);
        return sectorValue == VALUES.MONEY_SERVICES_SECTOR;
    }

    // =====================================================
    // VISIBILITY HANDLERS - Simple Rules
    // =====================================================

    /**
     * Rule 1: Additional Financial Services
     * When cr5f7_moneyservices_togetherwiththeselectionsmade = Yes (true)
     * Show: cr5f7_moneyservices_pleaseoutlinetheadditionalfinan
     */
    function handleAdditionalServices() {
        var value = getFieldValue(FIELDS.ADDITIONAL_SERVICES_TRIGGER);
        var isYes = value === true || value === 1 || value == 1;
        
        setFieldVisible(FIELDS.ADDITIONAL_SERVICES_EXPLAIN, isYes);
    }

    /**
     * Rule 2: Currencies/Jurisdictions
     * When cr5f7_moneyservices_willtheapplicantofferthecapabil = Yes (true)
     * Show: cr5f7_moneyservices_pleaseoutlinethecurrencies, cr5f7_moneyservices_whatjurisdictionswouldtherelevan
     */
    function handleCurrencies() {
        var value = getFieldValue(FIELDS.CURRENCIES_TRIGGER);
        var isYes = value === true || value === 1 || value == 1;
        
        setFieldVisible(FIELDS.CURRENCIES_OUTLINE, isYes);
        setFieldVisible(FIELDS.JURISDICTIONS, isYes);
    }

    /**
     * Rule 3: Maximum Expected Duration
     * When cr5f7_moneyservices_pleaseselectthemaximumexpectedd = 612320000, 612320001, or 612320002
     * Show: cr5f7_moneyservices_pleaseexplaintherationalewhyfun
     */
    function handleMaxDuration() {
        var value = getFieldValue(FIELDS.MAX_DURATION_TRIGGER);
        var shouldShow = value == VALUES.MAX_DURATION_14_DAYS || 
                         value == VALUES.MAX_DURATION_30_DAYS || 
                         value == VALUES.MAX_DURATION_MORE_30;
        
        setFieldVisible(FIELDS.RATIONALE_EXPLAIN, shouldShow);
    }

    /**
     * Rule 4: Deal in Trust
     * When dfsa_willtheapplicantofferthecapabilitytodealtr = Yes (true)
     * Show: dfsa_ms_auaecentaccentmustbeopenedforthepurpos, dfsa_ms_theclientaccountwillbeheldinthenameof
     */
    function handleDealInTrust() {
        var value = getFieldValue(FIELDS.DEAL_TRIGGER);
        var isYes = value === true || value === 1 || value == 1;
        
        setFieldVisible(FIELDS.UAE_ACCOUNT, isYes);
        setFieldVisible(FIELDS.CLIENT_ACCOUNT_NAME, isYes);
    }

    // =====================================================
    // VISIBILITY HANDLERS - Cross-Step Logic
    // =====================================================

    /**
     * Rule 5: Payment Account Column
     * When Sector = Money Services (356960004) AND Providing Money Services includes 356960000
     * Show: dfsa_ms_providing_or_operating_a_payment_account
     */
    function handlePaymentAccount() {
        var shouldShow = isMoneyServicesSector() && 
                         multiSelectContains(FIELDS.PROVIDING_MONEY_SERVICES, VALUES.MSB_PAYMENT_ACCOUNT);
        
        setFieldVisible(FIELDS.PAYMENT_ACCOUNT, shouldShow);
    }

    /**
     * Rule 6: Money Transmission Column
     * When Sector = Money Services (356960004) AND Providing Money Services includes 356960001
     * Show: dfsa_ms_providing_money_transmission
     */
    function handleMoneyTransmission() {
        var shouldShow = isMoneyServicesSector() && 
                         multiSelectContains(FIELDS.PROVIDING_MONEY_SERVICES, VALUES.MSB_MONEY_TRANSMISSION);
        
        setFieldVisible(FIELDS.MONEY_TRANSMISSION, shouldShow);
    }

    /**
     * Rule 7: Stored Value Column
     * When Sector = Money Services (356960004) AND Providing Money Services includes 356960004
     * Show: dfsa_ms_issuing_stored_value
     */
    function handleStoredValue() {
        var shouldShow = isMoneyServicesSector() && 
                         multiSelectContains(FIELDS.PROVIDING_MONEY_SERVICES, VALUES.MSB_STORED_VALUE);
        
        setFieldVisible(FIELDS.STORED_VALUE, shouldShow);
    }

    /**
     * Rule 8: Account Information Service Column
     * When Sector = Money Services (356960004) AND Arranging Money Services includes 356960002
     * Show: dfsa_ms_providing_an_account_information_service
     */
    function handleAccountInfoService() {
        var shouldShow = isMoneyServicesSector() && 
                         multiSelectContains(FIELDS.ARRANGING_MONEY_SERVICES, VALUES.MSB_ACCOUNT_INFO);
        
        setFieldVisible(FIELDS.ACCOUNT_INFO_SERVICE, shouldShow);
    }

    /**
     * Rule 9: Payment Initiation Service Column
     * When Sector = Money Services (356960004) AND Arranging Money Services includes 356960003
     * Show: dfsa_ms_providing_a_payment_initiation_service
     */
    function handlePaymentInitiation() {
        var shouldShow = isMoneyServicesSector() && 
                         multiSelectContains(FIELDS.ARRANGING_MONEY_SERVICES, VALUES.MSB_PAYMENT_INITIATION);
        
        setFieldVisible(FIELDS.PAYMENT_INITIATION, shouldShow);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    /**
     * Hide all conditional fields on load
     */
    function hideAllConditionalFields() {
        // Simple rule targets
        setFieldVisible(FIELDS.ADDITIONAL_SERVICES_EXPLAIN, false);
        setFieldVisible(FIELDS.CURRENCIES_OUTLINE, false);
        setFieldVisible(FIELDS.JURISDICTIONS, false);
        setFieldVisible(FIELDS.RATIONALE_EXPLAIN, false);
        setFieldVisible(FIELDS.UAE_ACCOUNT, false);
        setFieldVisible(FIELDS.CLIENT_ACCOUNT_NAME, false);
        
        // Cross-step targets
        setFieldVisible(FIELDS.PAYMENT_ACCOUNT, false);
        setFieldVisible(FIELDS.MONEY_TRANSMISSION, false);
        setFieldVisible(FIELDS.STORED_VALUE, false);
        setFieldVisible(FIELDS.ACCOUNT_INFO_SERVICE, false);
        setFieldVisible(FIELDS.PAYMENT_INITIATION, false);
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.ADDITIONAL_SERVICES_TRIGGER, handler: handleAdditionalServices },
            { field: FIELDS.CURRENCIES_TRIGGER, handler: handleCurrencies },
            { field: FIELDS.MAX_DURATION_TRIGGER, handler: handleMaxDuration },
            { field: FIELDS.DEAL_TRIGGER, handler: handleDealInTrust },
            { field: FIELDS.SECTORS, handler: evaluateCrossStepVisibility },
            { field: FIELDS.PROVIDING_MONEY_SERVICES, handler: evaluateCrossStepVisibility },
            { field: FIELDS.ARRANGING_MONEY_SERVICES, handler: evaluateCrossStepVisibility }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    /**
     * Evaluate all cross-step visibility rules
     */
    function evaluateCrossStepVisibility() {
        handlePaymentAccount();
        handleMoneyTransmission();
        handleStoredValue();
        handleAccountInfoService();
        handlePaymentInitiation();
    }

    /**
     * Evaluate all visibility rules
     */
    function evaluateAllVisibility() {
        // Simple rules
        handleAdditionalServices();
        handleCurrencies();
        handleMaxDuration();
        handleDealInTrust();
        
        // Cross-step rules
        evaluateCrossStepVisibility();
    }

    /**
     * Main onLoad handler
     */
    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        // Hide all conditional fields initially
        hideAllConditionalFields();

        // Register event handlers
        registerEventHandlers();

        // Evaluate current values
        evaluateAllVisibility();

        console.log("MoneyServicesFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleAdditionalServices: handleAdditionalServices,
        handleCurrencies: handleCurrencies,
        handleMaxDuration: handleMaxDuration,
        handleDealInTrust: handleDealInTrust,
        handlePaymentAccount: handlePaymentAccount,
        handleMoneyTransmission: handleMoneyTransmission,
        handleStoredValue: handleStoredValue,
        handleAccountInfoService: handleAccountInfoService,
        handlePaymentInitiation: handlePaymentInitiation,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

