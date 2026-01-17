/**
 * Fund Management Form Handler (Step 2.1)
 * CRM Web Resource for General Requirements - 2.x Focused Questions
 * 
 * This script handles show/hide logic for the Fund Management section.
 */

var FundManagementFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Islamic Fund
        ISLAMIC_FUND: "cr5f7_willtheapplicantmanageanislamicfund",
        SHARIA_SUPERVISOR_FM: "dfsa_fm_willthefundmanagerhaveashariasupervisor",
        SHARIA_SUPERVISOR_BOARD: "dfsa_dm_willthefundhaveashariasupervisoryboard",
        PROSPECTUS_COMPLIES: "dfsa_fm_pleaseconfirmthattheprospectuscomplieswi",

        // Feeder Fund
        FEEDER_FUND: "cr5f7_willtheapplicantmanageafeederfund",
        FEEDER_PROSPECTUS_CONFIRM: "dfsa_fm_pleaseticktoconfirmtheprospectuscomp",

        // Specialist Fund
        SPECIALIST_FUND: "cr5f7_6willtheapplicantmanageaspecialistfund",
        SPECIALIST_FUND_COMPLY: "dfsa_fm_pleaseticktoconfirmthatthefundwillcompl",

        // Accounting Standards
        ACCOUNTING_STANDARDS: "cr5f7_pleaseselecttheaccountingstandardsapplytoth",
        ACCOUNTING_PLEASE_SPECIFY: "dfsa_pleasespecify",
        ACCOUNTING_OTHER_VALUE: 612320002,

        // Internally Managed Fund
        INTERNALLY_MANAGED: "cr5f7_internallymanagedfundanexternallymanaged",
        // Internal fund confirmation fields
        INTERNAL_LEGAL_STRUCTURE: "dfsa_fm_investment_company_is_the_legal_structure_for_t",
        INTERNAL_NO_DIRECTORS: "dfsa_fm_investment_company_will_not_have_any_directors",
        INTERNAL_CORP_DIRECTOR_REGISTERED: "dfsa_fm_corporate_director_registered_under_difc_law",
        INTERNAL_CORP_DIRECTOR_FM: "dfsa_fm_corporate_director_is_fund_manager_of_investmen",
        INTERNAL_CORP_NOT_FM_OTHER: "dfsa_fm_corporate_director_not_fm_of_other_funds",
        INTERNAL_CORP_NOT_MANAGE_ASSETS: "dfsa_fm_corporate_director_not_manage_assets_for_others",
        INTERNAL_CORP_NOT_PROVIDE_OTHER: "dfsa_fm_corporate_director_not_provide_other_fin_servic",
        // Director fields
        DIRECTOR_1: "cr5f7_director1",
        DIRECTOR_2: "cr5f7_director2",
        DIRECTOR_3: "cr5f7_director3",
        DIRECTOR_4: "cr5f7_director4",
        DIRECTOR_5: "cr5f7_director5",

        // External Fund
        EXTERNAL_FUND: "cr5f7_1willtheapplicantmanageanexternalfund",
        EXTERNAL_JURISDICTION: "dfsa_fm_pleaseselectthejurisdictioninwhich",
        EXTERNAL_HOST_JURISDICTION: "cr5f7_isthehostjurisdictionoftheexternalfund",
        EXTERNAL_RETAIL_INVESTORS: "cr5f7_willtheexternalfundbeopentoretailinvestors",
        EXTERNAL_REGULATED: "cr5f7_istheexternalfundregulated",
        EXTERNAL_ADEQUATE_SYSTEMS: "dfsa_fm_external_fund_has_adequate_systems_and_controls",
        EXTERNAL_CONFLICTS_RESOLVED: "dfsa_fm_external_fund_conflicts_resolved_to_dfsa_satisf",
        EXTERNAL_CIR_DISCLOSURE: "dfsa_fm_external_fund_complies_with_cir_disclosure_reqs",

        // Market Products by Other Providers
        MARKET_PRODUCTS_OTHER: "cr5f7_willyoumarketproductsdevelopedbyotherprovid",
        CIR_13_4_2_DETAILS: "cr5f7_pleasedetailstocir13_4_2",

        // Additional Comments
        ADDITIONAL_COMMENTS: "dfsa_doyouhaveanyadditionalcommentstomakeonany",
        ADDITIONAL_COMMENTS_TEXT: "dfsa_fm_pleasenotebelowandbeginbyquotingtheques",
        ADDITIONAL_COMMENTS_FILE: "dfsa_additional_input_upload_21"
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[FundManagementFormHandler] " + message);
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        return attr ? attr.getValue() : null;
    }

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.controls.forEach(function(control) {
                control.setVisible(isVisible);
            });
        }
    }

    function isYes(value) {
        return (value === true || value == 1 || value == true);
    }

    function isNo(value) {
        return (value === false || value == 0 || value == false);
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Islamic Fund → Show Sharia supervisor and prospectus fields
     */
    function handleIslamicFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.ISLAMIC_FUND);
        
        log("Islamic Fund: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, FIELDS.SHARIA_SUPERVISOR_FM, show);
        setFieldVisible(formContext, FIELDS.SHARIA_SUPERVISOR_BOARD, show);
        setFieldVisible(formContext, FIELDS.PROSPECTUS_COMPLIES, show);
    }

    /**
     * Feeder Fund → Show prospectus confirmation
     */
    function handleFeederFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.FEEDER_FUND);
        
        log("Feeder Fund: " + value);
        
        setFieldVisible(formContext, FIELDS.FEEDER_PROSPECTUS_CONFIRM, isYes(value));
    }

    /**
     * Specialist Fund → Show compliance confirmation
     */
    function handleSpecialistFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.SPECIALIST_FUND);
        
        log("Specialist Fund: " + value);
        
        setFieldVisible(formContext, FIELDS.SPECIALIST_FUND_COMPLY, isYes(value));
    }

    /**
     * Accounting Standards → Show "Please specify" when Other selected
     */
    function handleAccountingStandards(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.ACCOUNTING_STANDARDS);
        
        log("Accounting Standards: " + value);
        
        var showSpecify = (value == FIELDS.ACCOUNTING_OTHER_VALUE);
        setFieldVisible(formContext, FIELDS.ACCOUNTING_PLEASE_SPECIFY, showSpecify);
    }

    /**
     * Internally Managed Fund → Show confirmation checkboxes and director fields
     */
    function handleInternallyManagedFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.INTERNALLY_MANAGED);
        
        log("Internally Managed Fund: " + value);
        
        var show = isYes(value);
        
        // Confirmation checkboxes
        setFieldVisible(formContext, FIELDS.INTERNAL_LEGAL_STRUCTURE, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_NO_DIRECTORS, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_DIRECTOR_REGISTERED, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_DIRECTOR_FM, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_FM_OTHER, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_MANAGE_ASSETS, show);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_PROVIDE_OTHER, show);
        
        // Director fields
        setFieldVisible(formContext, FIELDS.DIRECTOR_1, show);
        setFieldVisible(formContext, FIELDS.DIRECTOR_2, show);
        setFieldVisible(formContext, FIELDS.DIRECTOR_3, show);
        setFieldVisible(formContext, FIELDS.DIRECTOR_4, show);
        setFieldVisible(formContext, FIELDS.DIRECTOR_5, show);
    }

    /**
     * External Fund → Show external fund questions
     */
    function handleExternalFund(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.EXTERNAL_FUND);
        
        log("External Fund: " + value);
        
        var show = isYes(value);
        
        setFieldVisible(formContext, FIELDS.EXTERNAL_JURISDICTION, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_HOST_JURISDICTION, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_RETAIL_INVESTORS, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_REGULATED, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_ADEQUATE_SYSTEMS, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_CONFLICTS_RESOLVED, show);
        setFieldVisible(formContext, FIELDS.EXTERNAL_CIR_DISCLOSURE, show);
    }

    /**
     * Market Products by Other Providers → Show CIR details when No
     */
    function handleMarketProductsOther(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.MARKET_PRODUCTS_OTHER);
        
        log("Market Products by Other Providers: " + value);
        
        // Show CIR details when "No" is selected
        var showDetails = isNo(value);
        setFieldVisible(formContext, FIELDS.CIR_13_4_2_DETAILS, showDetails);
    }

    /**
     * Additional Comments → Show text and file upload when Yes
     */
    function handleAdditionalComments(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.ADDITIONAL_COMMENTS);
        
        log("Additional Comments: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, FIELDS.ADDITIONAL_COMMENTS_TEXT, show);
        setFieldVisible(formContext, FIELDS.ADDITIONAL_COMMENTS_FILE, show);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Islamic Fund fields
        setFieldVisible(formContext, FIELDS.SHARIA_SUPERVISOR_FM, false);
        setFieldVisible(formContext, FIELDS.SHARIA_SUPERVISOR_BOARD, false);
        setFieldVisible(formContext, FIELDS.PROSPECTUS_COMPLIES, false);

        // Feeder Fund fields
        setFieldVisible(formContext, FIELDS.FEEDER_PROSPECTUS_CONFIRM, false);

        // Specialist Fund fields
        setFieldVisible(formContext, FIELDS.SPECIALIST_FUND_COMPLY, false);

        // Accounting Standards fields
        setFieldVisible(formContext, FIELDS.ACCOUNTING_PLEASE_SPECIFY, false);

        // Internally Managed Fund fields
        setFieldVisible(formContext, FIELDS.INTERNAL_LEGAL_STRUCTURE, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_NO_DIRECTORS, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_DIRECTOR_REGISTERED, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_DIRECTOR_FM, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_FM_OTHER, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_MANAGE_ASSETS, false);
        setFieldVisible(formContext, FIELDS.INTERNAL_CORP_NOT_PROVIDE_OTHER, false);
        setFieldVisible(formContext, FIELDS.DIRECTOR_1, false);
        setFieldVisible(formContext, FIELDS.DIRECTOR_2, false);
        setFieldVisible(formContext, FIELDS.DIRECTOR_3, false);
        setFieldVisible(formContext, FIELDS.DIRECTOR_4, false);
        setFieldVisible(formContext, FIELDS.DIRECTOR_5, false);

        // External Fund fields
        setFieldVisible(formContext, FIELDS.EXTERNAL_JURISDICTION, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_HOST_JURISDICTION, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_RETAIL_INVESTORS, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_REGULATED, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_ADEQUATE_SYSTEMS, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_CONFLICTS_RESOLVED, false);
        setFieldVisible(formContext, FIELDS.EXTERNAL_CIR_DISCLOSURE, false);

        // Market Products fields
        setFieldVisible(formContext, FIELDS.CIR_13_4_2_DETAILS, false);

        // Additional Comments fields
        setFieldVisible(formContext, FIELDS.ADDITIONAL_COMMENTS_TEXT, false);
        setFieldVisible(formContext, FIELDS.ADDITIONAL_COMMENTS_FILE, false);
    }

    /**
     * Register all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var handlers = [
            { field: FIELDS.ISLAMIC_FUND, handler: handleIslamicFund },
            { field: FIELDS.FEEDER_FUND, handler: handleFeederFund },
            { field: FIELDS.SPECIALIST_FUND, handler: handleSpecialistFund },
            { field: FIELDS.ACCOUNTING_STANDARDS, handler: handleAccountingStandards },
            { field: FIELDS.INTERNALLY_MANAGED, handler: handleInternallyManagedFund },
            { field: FIELDS.EXTERNAL_FUND, handler: handleExternalFund },
            { field: FIELDS.MARKET_PRODUCTS_OTHER, handler: handleMarketProductsOther },
            { field: FIELDS.ADDITIONAL_COMMENTS, handler: handleAdditionalComments }
        ];

        handlers.forEach(function(h) {
            var attr = formContext.getAttribute(h.field);
            if (attr) {
                attr.addOnChange(h.handler);
                log("Registered handler for: " + h.field);
            } else {
                log("WARNING: Field not found: " + h.field);
            }
        });
    }

    /**
     * Evaluate all visibility rules based on current values
     */
    function evaluateAllVisibility(executionContext) {
        log("Evaluating all visibility rules...");

        handleIslamicFund(executionContext);
        handleFeederFund(executionContext);
        handleSpecialistFund(executionContext);
        handleAccountingStandards(executionContext);
        handleInternallyManagedFund(executionContext);
        handleExternalFund(executionContext);
        handleMarketProductsOther(executionContext);
        handleAdditionalComments(executionContext);

        log("All visibility rules evaluated.");
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Fund Management (Step 2.1)");

        var formContext = executionContext.getFormContext();

        // Hide all conditional fields first
        hideAllConditionalFields(formContext);

        // Register event handlers
        registerEventHandlers(formContext);

        // Evaluate current state
        evaluateAllVisibility(executionContext);

        log("Form OnLoad completed.");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        onLoad: onLoad,
        handleIslamicFund: handleIslamicFund,
        handleFeederFund: handleFeederFund,
        handleSpecialistFund: handleSpecialistFund,
        handleAccountingStandards: handleAccountingStandards,
        handleInternallyManagedFund: handleInternallyManagedFund,
        handleExternalFund: handleExternalFund,
        handleMarketProductsOther: handleMarketProductsOther,
        handleAdditionalComments: handleAdditionalComments
    };

})();

