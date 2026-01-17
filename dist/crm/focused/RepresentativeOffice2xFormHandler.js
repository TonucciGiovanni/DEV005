/**
 * Representative Office Form Handler (Step 2.2)
 * CRM Web Resource for General Requirements - 2.x Focused Questions
 * 
 * This script handles show/hide logic for the Representative Office section.
 */

var RepresentativeOffice2xFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Unregulated Activities
        UNREGULATED_ACTIVITIES: "dfsa_ro_willtheapplicantundertakeanyunregulatedac",
        UNREG_PERCENTAGE: "dfsa_ro_whatpercentageofactivitieswillbeunregulat",
        UNREG_DETAIL: "dfsa_ro_pleasedetailtheunregulatedactivities",
        UNREG_CONFIRM_PRIOR: "dfsa_pleaseconfirmthattheapplicantwillobtainprio",
        UNREG_TYPE: "dfsa_ingeneralwhatwilltheseunregulatedactivitie",

        // Unregulated Type Values (multiselect)
        UNREG_TYPE_TELEPHONE: 356960003,
        UNREG_TYPE_OTHER: 356960004,

        // Marketing Target
        MARKETING_TARGET: "dfsa_ro_towhomwilltheapplicantprovidemarketing",
        MARKETING_TARGET_EXISTING: 612320000,
        MARKETING_TARGET_NEW: 612320001,
        MARKETING_TARGET_MIX: 612320002,
        
        // Percentage splits (shown for Mix option)
        PERCENTAGE_EXISTING: "dfsa_ro_pleaseprovideanestimatedpercentagesplitfo",
        PERCENTAGE_NEW: "dfsa_ro_pleaseprovideanestimatedpercentagesplit2",

        // Market RSIs
        MARKET_RSIS: "dfsa_ro_willtheapplicantmarketrestrictedspeculativ",
        SELF_CERTIFY_POINTS: "cr5f7_pleaseselfcertifythefollowingpoints",
        RSI_UPLOAD_1: "cr5f7_repoffice_upload11",
        RSI_UPLOAD_2: "cr5f7_repoffice_upload21",
        RSI_UPLOAD_3: "cr5f7_repoffice_upload31",
        RSI_RELATED_PARTY: "dfsa_rsismarketedareofferedbyarelatedpartyoft",
        RSI_SATISFIED: "dfsa_ro_theapplicanthassatisfieditselfthattherel",
        RSI_WILL_NOT_OFFER: "dfsa_ro_theapplicantwillnotofferorprovideanyinc",

        // Contact Frequency
        CONTACT_FREQUENCY: "dfsa_ro_howfrequentlywillthisindividualcontactthe",
        CONTACT_FREQUENCY_OTHER: 356960004,
        HOW_FREQUENTLY: "dfsa_ro_howfrequently",

        // Principal Representative
        PRINCIPAL_REP: "dfsa_ro_isitintendedthattheprincipalrepresentativ",
        PRINCIPAL_REP_DETAILS: "dfsa_pleaseprovidedetails",

        // Market Investment Funds
        MARKET_INVESTMENT_FUNDS: "dfsa_ro_willtheapplicantmarketinvestmentmutualfu",

        // Marketing Focus Sectors (multiselect)
        MARKETING_FOCUS: "dfsa_whatgeneralsectorswillmarketingfocusuponpl",
        FOCUS_WEALTH: 356960002,
        FOCUS_ADVISORY: 356960003,
        FOCUS_VIRTUAL_CURRENCY: 356960007,
        FOCUS_OTHER: 356960013,
        FOCUS_PLEASE_SPECIFY: "dfsa_ro_pleasespecify"
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[RepOffice2xFormHandler] " + message);
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        return attr ? attr.getValue() : null;
    }

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr && attr.controls) {
            attr.controls.forEach(function(control) {
                control.setVisible(isVisible);
            });
        }
    }

    function isYes(value) {
        return (value === true || value == 1);
    }

    function isNo(value) {
        return (value === false || value == 0);
    }

    /**
     * Check if a value exists in a multiselect array
     */
    function hasMultiselectValue(value, targetValue) {
        if (!value) return false;
        if (Array.isArray(value)) {
            return value.indexOf(targetValue) !== -1;
        }
        // Could be comma-separated string
        return value.toString().indexOf(targetValue.toString()) !== -1;
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Unregulated Activities → Show percentage, detail, confirm, and type fields
     */
    function handleUnregulatedActivities(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.UNREGULATED_ACTIVITIES);
        
        log("Unregulated Activities: " + value);
        
        var show = isYes(value);
        setFieldVisible(formContext, FIELDS.UNREG_PERCENTAGE, show);
        setFieldVisible(formContext, FIELDS.UNREG_TYPE, show);
        
        if (!show) {
            // Hide dependent fields when No
            setFieldVisible(formContext, FIELDS.UNREG_DETAIL, false);
            setFieldVisible(formContext, FIELDS.UNREG_CONFIRM_PRIOR, false);
        } else {
            // Evaluate unregulated type sub-logic
            handleUnregulatedType(executionContext);
        }
    }

    /**
     * Unregulated Activities Type (multiselect) → Show confirm prior and detail fields
     */
    function handleUnregulatedType(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.UNREG_TYPE);
        
        log("Unregulated Type: " + JSON.stringify(value));
        
        var hasTelephone = hasMultiselectValue(value, FIELDS.UNREG_TYPE_TELEPHONE);
        var hasOther = hasMultiselectValue(value, FIELDS.UNREG_TYPE_OTHER);
        
        setFieldVisible(formContext, FIELDS.UNREG_CONFIRM_PRIOR, hasTelephone);
        setFieldVisible(formContext, FIELDS.UNREG_DETAIL, hasOther);
    }

    /**
     * Marketing Target → Show/hide clients subgrid, locations subgrid, and percentage splits
     */
    function handleMarketingTarget(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.MARKETING_TARGET);
        
        log("Marketing Target: " + value);
        
        var showPercentages = (value == FIELDS.MARKETING_TARGET_MIX);
        
        setFieldVisible(formContext, FIELDS.PERCENTAGE_EXISTING, showPercentages);
        setFieldVisible(formContext, FIELDS.PERCENTAGE_NEW, showPercentages);
        
        // Note: Subgrid visibility may need to use setSubgridVisible if available
        // For now, field visibility is handled
    }

    /**
     * Market RSIs → Show self-certify, uploads, and related fields
     */
    function handleMarketRSIs(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.MARKET_RSIS);
        
        log("Market RSIs: " + value);
        
        var show = isYes(value);
        
        setFieldVisible(formContext, FIELDS.SELF_CERTIFY_POINTS, show);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_1, show);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_2, show);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_3, show);
        setFieldVisible(formContext, FIELDS.RSI_RELATED_PARTY, show);
        setFieldVisible(formContext, FIELDS.RSI_SATISFIED, show);
        setFieldVisible(formContext, FIELDS.RSI_WILL_NOT_OFFER, show);
    }

    /**
     * Contact Frequency → Show "how frequently" when Other selected
     */
    function handleContactFrequency(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.CONTACT_FREQUENCY);
        
        log("Contact Frequency: " + value);
        
        var showHowFrequently = (value == FIELDS.CONTACT_FREQUENCY_OTHER);
        setFieldVisible(formContext, FIELDS.HOW_FREQUENTLY, showHowFrequently);
    }

    /**
     * Principal Representative → Show details field
     */
    function handlePrincipalRepresentative(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.PRINCIPAL_REP);
        
        log("Principal Representative: " + value);
        
        setFieldVisible(formContext, FIELDS.PRINCIPAL_REP_DETAILS, isYes(value));
    }

    /**
     * Market Investment Funds → Show fund marketing section
     * Note: This may control a section or subgrid visibility
     */
    function handleMarketInvestmentFunds(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.MARKET_INVESTMENT_FUNDS);
        
        log("Market Investment Funds: " + value);
        
        // Fund marketing section visibility would be controlled here
        // May need section-level visibility control
    }

    /**
     * Marketing Focus Sectors (multiselect) → Show please specify, market investment question
     */
    function handleMarketingFocus(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.MARKETING_FOCUS);
        
        log("Marketing Focus: " + JSON.stringify(value));
        
        var hasOther = hasMultiselectValue(value, FIELDS.FOCUS_OTHER);
        var hasWealth = hasMultiselectValue(value, FIELDS.FOCUS_WEALTH);
        var hasAdvisory = hasMultiselectValue(value, FIELDS.FOCUS_ADVISORY) || 
                          hasMultiselectValue(value, FIELDS.FOCUS_VIRTUAL_CURRENCY);
        
        var hasWealthOrAdvisory = hasWealth || hasAdvisory;
        var hasWealthAndAdvisory = hasWealth && hasAdvisory;
        
        // Show "Please specify" when Other is selected
        setFieldVisible(formContext, FIELDS.FOCUS_PLEASE_SPECIFY, hasOther);
        
        // Show Market Investment Funds question when Wealth OR Advisory selected
        setFieldVisible(formContext, FIELDS.MARKET_INVESTMENT_FUNDS, hasWealthOrAdvisory);
        
        // If Wealth/Advisory not selected, hide dependent RSI fields
        if (!hasWealthOrAdvisory) {
            setFieldVisible(formContext, FIELDS.SELF_CERTIFY_POINTS, false);
            setFieldVisible(formContext, FIELDS.RSI_UPLOAD_1, false);
            setFieldVisible(formContext, FIELDS.RSI_UPLOAD_2, false);
            setFieldVisible(formContext, FIELDS.RSI_UPLOAD_3, false);
            setFieldVisible(formContext, FIELDS.RSI_RELATED_PARTY, false);
            setFieldVisible(formContext, FIELDS.RSI_SATISFIED, false);
            setFieldVisible(formContext, FIELDS.RSI_WILL_NOT_OFFER, false);
        } else {
            // Re-evaluate RSI visibility based on Market RSIs question
            handleMarketRSIs(executionContext);
        }
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    /**
     * Hide all conditional fields initially
     */
    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");

        // Unregulated Activities fields
        setFieldVisible(formContext, FIELDS.UNREG_PERCENTAGE, false);
        setFieldVisible(formContext, FIELDS.UNREG_DETAIL, false);
        setFieldVisible(formContext, FIELDS.UNREG_CONFIRM_PRIOR, false);
        setFieldVisible(formContext, FIELDS.UNREG_TYPE, false);

        // Marketing Target fields
        setFieldVisible(formContext, FIELDS.PERCENTAGE_EXISTING, false);
        setFieldVisible(formContext, FIELDS.PERCENTAGE_NEW, false);

        // Market RSIs fields
        setFieldVisible(formContext, FIELDS.SELF_CERTIFY_POINTS, false);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_1, false);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_2, false);
        setFieldVisible(formContext, FIELDS.RSI_UPLOAD_3, false);
        setFieldVisible(formContext, FIELDS.RSI_RELATED_PARTY, false);
        setFieldVisible(formContext, FIELDS.RSI_SATISFIED, false);
        setFieldVisible(formContext, FIELDS.RSI_WILL_NOT_OFFER, false);

        // Contact Frequency fields
        setFieldVisible(formContext, FIELDS.HOW_FREQUENTLY, false);

        // Principal Representative fields
        setFieldVisible(formContext, FIELDS.PRINCIPAL_REP_DETAILS, false);

        // Marketing Focus fields
        setFieldVisible(formContext, FIELDS.FOCUS_PLEASE_SPECIFY, false);
    }

    /**
     * Register all onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var handlers = [
            { field: FIELDS.UNREGULATED_ACTIVITIES, handler: handleUnregulatedActivities },
            { field: FIELDS.UNREG_TYPE, handler: handleUnregulatedType },
            { field: FIELDS.MARKETING_TARGET, handler: handleMarketingTarget },
            { field: FIELDS.MARKET_RSIS, handler: handleMarketRSIs },
            { field: FIELDS.CONTACT_FREQUENCY, handler: handleContactFrequency },
            { field: FIELDS.PRINCIPAL_REP, handler: handlePrincipalRepresentative },
            { field: FIELDS.MARKET_INVESTMENT_FUNDS, handler: handleMarketInvestmentFunds },
            { field: FIELDS.MARKETING_FOCUS, handler: handleMarketingFocus }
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

        handleUnregulatedActivities(executionContext);
        handleMarketingTarget(executionContext);
        handleMarketingFocus(executionContext);
        handleMarketRSIs(executionContext);
        handleContactFrequency(executionContext);
        handlePrincipalRepresentative(executionContext);
        handleMarketInvestmentFunds(executionContext);

        log("All visibility rules evaluated.");
    }

    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("Form OnLoad - Representative Office (Step 2.2)");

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
        handleUnregulatedActivities: handleUnregulatedActivities,
        handleUnregulatedType: handleUnregulatedType,
        handleMarketingTarget: handleMarketingTarget,
        handleMarketRSIs: handleMarketRSIs,
        handleContactFrequency: handleContactFrequency,
        handlePrincipalRepresentative: handlePrincipalRepresentative,
        handleMarketInvestmentFunds: handleMarketInvestmentFunds,
        handleMarketingFocus: handleMarketingFocus
    };

})();

