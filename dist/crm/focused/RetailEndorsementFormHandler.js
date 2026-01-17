/**
 * Retail Endorsement Form Handler (Step 2.10)
 * CRM Web Resource for General Requirements Form - 2.10 Retail Endorsement
 * 
 * OnLoad Function: RetailEndorsementFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_furthertosection15wheretheselectionofper (No/false) → Show dfsa_pleasedetailtherequestedpermissionsthatwill
 * 2. dfsa_rsi5furthertosection15wheretheselection (No/false) → Show dfsa_pleasedetailtherequestedpermissionsrsi5
 * 3. dfsa_re_willtheapplicantprovideadvisingandarrangi (Yes/true) → Show 3 fields
 * 4. dfsa_restrictedspeculativeinvestments (Yes/true) → Show RSI fields + Subgrid_new_2
 * 5. dfsa_advisingandarranginghighcommissionproducts (Yes/true) → Show high commission fields + Subgrid_new_1
 * 6. dfsa_aa5willfeesarrangementbedisclosed (Yes→Show disclosure, No→Show rationale)
 * 7. dfsa_aa2pleaseselectwhichofthefollowingproduct includes 356960007 (Other) → Show dfsa_req133pleaseprovidethedetails
 * 8. dfsa_howwillclientspayforfeescommissions includes 356960004 (Other) → Show dfsa_provideanoverview
 */

var RetailEndorsementFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: Section 1.5 Selection - No
        SECTION15_TRIGGER: "dfsa_furthertosection15wheretheselectionofper",
        SECTION15_DETAILS: "dfsa_pleasedetailtherequestedpermissionsthatwill",
        
        // Rule 2: RSI Section 1.5 - No
        RSI_SECTION15_TRIGGER: "dfsa_rsi5furthertosection15wheretheselection",
        RSI_SECTION15_DETAILS: "dfsa_pleasedetailtherequestedpermissionsrsi5",
        
        // Rule 3: Advising & Arranging
        ADVISING_ARRANGING_TRIGGER: "dfsa_re_willtheapplicantprovideadvisingandarrangi",
        AA_CONFIRM_REQUIREMENTS: "dfsa_re_pleaseticktoconfirmthattherequirementssp",
        AA_TYPICAL_PERCENT: "dfsa_pleaseselecttoindicatethetypicalpercen",
        AA_EXPECTED_NUMBER: "dfsa_re_pleaseselecttoindicatetheexpectednumbero",
        
        // Rule 4: Restricted Speculative Investments (RSI)
        RSI_TRIGGER: "dfsa_restrictedspeculativeinvestments",
        RSI_UPLOAD: "dfsa_pleaseuploadthefollowingitems2",
        RSI_LIABILITY: "dfsa_re_theliabilityofaretailclientdealinginres",
        RSI_NO_INCENTIVES: "dfsa_re_retailclientswillnotbeofferedincentivest",
        RSI_REASONABLE_STEPS_R: "dfsa_re_reasonablestepswillbetakentoensurethatr",
        RSI_REFERRALS: "dfsa_re_referralsofretailclientsbyunregulatedpers",
        RSI_REASONABLE_STEPS_T: "dfsa_re_reasonablestepswillbetakentoensurethatt",
        RSI_REGULATED_ENTITIES: "dfsa_re_whereregulatedentitiesbasedoutsidethedifc",
        
        // Rule 5: High Commission Products
        HIGH_COMMISSION_TRIGGER: "dfsa_advisingandarranginghighcommissionproducts",
        HC_PRODUCT_SELECT: "dfsa_aa2pleaseselectwhichofthefollowingproduct",
        HC_PRODUCT_DETAILS: "dfsa_req133pleaseprovidethedetails",
        HC_DESCRIBE_PRODUCT: "dfsa_describetheproductandhowitwillworkandthe",
        HC_FEES_BREAKDOWN: "dfsa_re_feesbreakdownwillbedisclosedintheclient",
        HC_SUITABILITY_W: "dfsa_re_appropriatesuitabilityandapprovalmeasuresw",
        HC_DESCRIBE_PRODUCT_2: "dfsa_re_describetheproductandhowitwillworkandt",  // Not found
        HC_CONFIRM_135: "dfsa_pleaseticktoconfirmthefollowingreq135",              // Not found
        HC_UPLOAD_SAMPLES: "dfsa_repleaseuploadsamplesoftheinsurancepolicies",
        HC_FEES_OVERVIEW: "dfsa_aa4pleaseprovideanoverviewofapplicantfirm",
        HC_FEES_DISCLOSED_TRIGGER: "dfsa_aa5willfeesarrangementbedisclosed",
        HC_FEES_PAYMENT: "dfsa_howwillclientspayforfeescommissions",
        HC_UPLOAD_AGREEMENT: "dfsa_re_pleaseuploadaclientagreement",
        HC_INSURANCE_MONIES: "dfsa_aa8howwillclientinsurancemoniespremiums",
        HC_CERTIFY_BOXES: "dfsa_aa9pleaseticktheboxesbelowtocertifythe",           // Not found
        HC_FEES_DISCLOSED_HOW: "dfsa_howwillfeesbedisclosedintheagreement",
        HC_FEES_OTHER_OVERVIEW: "dfsa_provideanoverview",
        HC_RATIONALE_NO_FEES: "dfsa_pleaseprovidetherationalefornotincludingfee",
        HC_REMUNERATION_POLICY: "dfsa_theapplicantfirmsremunerationpolicywillcomp",
        HC_REMUNERATION_POLICY_2: "dfsa_re_theapplicantfirmsremunerationpolicywillc",
        HC_EXTERNAL_ADVISORS: "dfsa_re_theexternaladvisorsconsultantswillbesubje",
        HC_ACCEPTS_COMPLY: "dfsa_re_theapplicantfirmacceptsandwillcomplywith",
        HC_UNDERSTANDS_DFSA: "dfsa_re_theapplicantfirmunderstandsthatthedfsaha",
        HC_NOT_PROVIDE_AA: "dfsa_re_theapplicantwillnotprovideadvisingandarr",
        HC_SUITABILITY_MEASURES: "dfsa_re_appropriatesuitabilityandapprovalmeasures"
    };

    // Subgrids
    var SUBGRIDS = {
        RSI_SUBGRID: "Subgrid_new_2",
        HIGH_COMMISSION_SUBGRID: "Subgrid_new_1"
    };

    // Option Set Values
    var VALUES = {
        OTHER_PRODUCT: 356960007,  // "Other" in product multi-select
        OTHER_FEES: 356960004      // "Other" in fees payment multi-select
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
     * Rule 1: Section 1.5 Selection
     * No (false) → Show details field
     */
    function handleSection15() {
        var value = getFieldValue(FIELDS.SECTION15_TRIGGER);
        setFieldVisible(FIELDS.SECTION15_DETAILS, isNo(value));
    }

    /**
     * Rule 2: RSI Section 1.5 Selection
     * No (false) → Show details field
     */
    function handleRSISection15() {
        var value = getFieldValue(FIELDS.RSI_SECTION15_TRIGGER);
        setFieldVisible(FIELDS.RSI_SECTION15_DETAILS, isNo(value));
    }

    /**
     * Rule 3: Advising & Arranging
     * Yes → Show 3 fields
     */
    function handleAdvisingArranging() {
        var value = getFieldValue(FIELDS.ADVISING_ARRANGING_TRIGGER);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.AA_CONFIRM_REQUIREMENTS, show);
        setFieldVisible(FIELDS.AA_TYPICAL_PERCENT, show);
        setFieldVisible(FIELDS.AA_EXPECTED_NUMBER, show);
    }

    /**
     * Rule 4: Restricted Speculative Investments
     * Yes → Show RSI fields + subgrid
     */
    function handleRSI() {
        var value = getFieldValue(FIELDS.RSI_TRIGGER);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.RSI_UPLOAD, show);
        setFieldVisible(FIELDS.RSI_LIABILITY, show);
        setFieldVisible(FIELDS.RSI_NO_INCENTIVES, show);
        setFieldVisible(FIELDS.RSI_REASONABLE_STEPS_R, show);
        setFieldVisible(FIELDS.RSI_REFERRALS, show);
        setFieldVisible(FIELDS.RSI_REASONABLE_STEPS_T, show);
        setFieldVisible(FIELDS.RSI_REGULATED_ENTITIES, show);
        setFieldVisible(FIELDS.RSI_SECTION15_TRIGGER, show);
        setSubgridVisible(SUBGRIDS.RSI_SUBGRID, show);
        
        // Also evaluate RSI Section 1.5 when RSI is shown
        if (show) {
            handleRSISection15();
        } else {
            setFieldVisible(FIELDS.RSI_SECTION15_DETAILS, false);
        }
    }

    /**
     * Rule 5: High Commission Products
     * Yes → Show all high commission fields + subgrid
     */
    function handleHighCommission() {
        var value = getFieldValue(FIELDS.HIGH_COMMISSION_TRIGGER);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.HC_PRODUCT_SELECT, show);
        setFieldVisible(FIELDS.HC_DESCRIBE_PRODUCT, show);
        setFieldVisible(FIELDS.HC_FEES_BREAKDOWN, show);
        setFieldVisible(FIELDS.HC_SUITABILITY_W, show);
        setFieldVisible(FIELDS.HC_DESCRIBE_PRODUCT_2, show);
        setFieldVisible(FIELDS.HC_CONFIRM_135, show);
        setFieldVisible(FIELDS.HC_UPLOAD_SAMPLES, show);
        setFieldVisible(FIELDS.HC_FEES_OVERVIEW, show);
        setFieldVisible(FIELDS.HC_FEES_DISCLOSED_TRIGGER, show);
        setFieldVisible(FIELDS.HC_FEES_PAYMENT, show);
        setFieldVisible(FIELDS.HC_UPLOAD_AGREEMENT, show);
        setFieldVisible(FIELDS.HC_INSURANCE_MONIES, show);
        setFieldVisible(FIELDS.HC_CERTIFY_BOXES, show);
        setFieldVisible(FIELDS.HC_REMUNERATION_POLICY, show);
        setFieldVisible(FIELDS.HC_REMUNERATION_POLICY_2, show);
        setFieldVisible(FIELDS.HC_EXTERNAL_ADVISORS, show);
        setFieldVisible(FIELDS.HC_ACCEPTS_COMPLY, show);
        setFieldVisible(FIELDS.HC_UNDERSTANDS_DFSA, show);
        setFieldVisible(FIELDS.HC_NOT_PROVIDE_AA, show);
        setFieldVisible(FIELDS.HC_SUITABILITY_MEASURES, show);
        setSubgridVisible(SUBGRIDS.HIGH_COMMISSION_SUBGRID, show);
        
        // Also evaluate dependent rules
        if (show) {
            handleFeesDisclosed();
            handleProductSelect();
            handleFeesPayment();
        } else {
            setFieldVisible(FIELDS.HC_PRODUCT_DETAILS, false);
            setFieldVisible(FIELDS.HC_FEES_DISCLOSED_HOW, false);
            setFieldVisible(FIELDS.HC_FEES_OTHER_OVERVIEW, false);
            setFieldVisible(FIELDS.HC_RATIONALE_NO_FEES, false);
        }
    }

    /**
     * Rule 6: Fees Arrangement Disclosed
     * Yes → Show how disclosed, Hide rationale
     * No → Show rationale, Hide how disclosed
     */
    function handleFeesDisclosed() {
        var value = getFieldValue(FIELDS.HC_FEES_DISCLOSED_TRIGGER);
        
        if (isYes(value)) {
            setFieldVisible(FIELDS.HC_FEES_DISCLOSED_HOW, true);
            setFieldVisible(FIELDS.HC_RATIONALE_NO_FEES, false);
        } else if (isNo(value)) {
            setFieldVisible(FIELDS.HC_FEES_DISCLOSED_HOW, false);
            setFieldVisible(FIELDS.HC_RATIONALE_NO_FEES, true);
        } else {
            setFieldVisible(FIELDS.HC_FEES_DISCLOSED_HOW, false);
            setFieldVisible(FIELDS.HC_RATIONALE_NO_FEES, false);
        }
    }

    /**
     * Rule 7: Product Select - Other
     * If 356960007 (Other) selected → Show details
     */
    function handleProductSelect() {
        var shouldShow = multiSelectContains(FIELDS.HC_PRODUCT_SELECT, VALUES.OTHER_PRODUCT);
        setFieldVisible(FIELDS.HC_PRODUCT_DETAILS, shouldShow);
    }

    /**
     * Rule 8: Fees Payment - Other
     * If 356960004 (Other) selected → Show overview
     */
    function handleFeesPayment() {
        var shouldShow = multiSelectContains(FIELDS.HC_FEES_PAYMENT, VALUES.OTHER_FEES);
        setFieldVisible(FIELDS.HC_FEES_OTHER_OVERVIEW, shouldShow);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Rule 1
        setFieldVisible(FIELDS.SECTION15_DETAILS, false);
        
        // Rule 2
        setFieldVisible(FIELDS.RSI_SECTION15_DETAILS, false);
        
        // Rule 3
        setFieldVisible(FIELDS.AA_CONFIRM_REQUIREMENTS, false);
        setFieldVisible(FIELDS.AA_TYPICAL_PERCENT, false);
        setFieldVisible(FIELDS.AA_EXPECTED_NUMBER, false);
        
        // Rule 4 - RSI
        setFieldVisible(FIELDS.RSI_UPLOAD, false);
        setFieldVisible(FIELDS.RSI_LIABILITY, false);
        setFieldVisible(FIELDS.RSI_NO_INCENTIVES, false);
        setFieldVisible(FIELDS.RSI_REASONABLE_STEPS_R, false);
        setFieldVisible(FIELDS.RSI_REFERRALS, false);
        setFieldVisible(FIELDS.RSI_REASONABLE_STEPS_T, false);
        setFieldVisible(FIELDS.RSI_REGULATED_ENTITIES, false);
        setFieldVisible(FIELDS.RSI_SECTION15_TRIGGER, false);
        setSubgridVisible(SUBGRIDS.RSI_SUBGRID, false);
        
        // Rule 5 - High Commission
        setFieldVisible(FIELDS.HC_PRODUCT_SELECT, false);
        setFieldVisible(FIELDS.HC_PRODUCT_DETAILS, false);
        setFieldVisible(FIELDS.HC_DESCRIBE_PRODUCT, false);
        setFieldVisible(FIELDS.HC_FEES_BREAKDOWN, false);
        setFieldVisible(FIELDS.HC_SUITABILITY_W, false);
        setFieldVisible(FIELDS.HC_DESCRIBE_PRODUCT_2, false);
        setFieldVisible(FIELDS.HC_CONFIRM_135, false);
        setFieldVisible(FIELDS.HC_UPLOAD_SAMPLES, false);
        setFieldVisible(FIELDS.HC_FEES_OVERVIEW, false);
        setFieldVisible(FIELDS.HC_FEES_DISCLOSED_TRIGGER, false);
        setFieldVisible(FIELDS.HC_FEES_PAYMENT, false);
        setFieldVisible(FIELDS.HC_UPLOAD_AGREEMENT, false);
        setFieldVisible(FIELDS.HC_INSURANCE_MONIES, false);
        setFieldVisible(FIELDS.HC_CERTIFY_BOXES, false);
        setFieldVisible(FIELDS.HC_FEES_DISCLOSED_HOW, false);
        setFieldVisible(FIELDS.HC_FEES_OTHER_OVERVIEW, false);
        setFieldVisible(FIELDS.HC_RATIONALE_NO_FEES, false);
        setFieldVisible(FIELDS.HC_REMUNERATION_POLICY, false);
        setFieldVisible(FIELDS.HC_REMUNERATION_POLICY_2, false);
        setFieldVisible(FIELDS.HC_EXTERNAL_ADVISORS, false);
        setFieldVisible(FIELDS.HC_ACCEPTS_COMPLY, false);
        setFieldVisible(FIELDS.HC_UNDERSTANDS_DFSA, false);
        setFieldVisible(FIELDS.HC_NOT_PROVIDE_AA, false);
        setFieldVisible(FIELDS.HC_SUITABILITY_MEASURES, false);
        setSubgridVisible(SUBGRIDS.HIGH_COMMISSION_SUBGRID, false);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.SECTION15_TRIGGER, handler: handleSection15 },
            { field: FIELDS.RSI_SECTION15_TRIGGER, handler: handleRSISection15 },
            { field: FIELDS.ADVISING_ARRANGING_TRIGGER, handler: handleAdvisingArranging },
            { field: FIELDS.RSI_TRIGGER, handler: handleRSI },
            { field: FIELDS.HIGH_COMMISSION_TRIGGER, handler: handleHighCommission },
            { field: FIELDS.HC_FEES_DISCLOSED_TRIGGER, handler: handleFeesDisclosed },
            { field: FIELDS.HC_PRODUCT_SELECT, handler: handleProductSelect },
            { field: FIELDS.HC_FEES_PAYMENT, handler: handleFeesPayment }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleSection15();
        handleAdvisingArranging();
        handleRSI();
        handleHighCommission();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("RetailEndorsementFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleSection15: handleSection15,
        handleRSISection15: handleRSISection15,
        handleAdvisingArranging: handleAdvisingArranging,
        handleRSI: handleRSI,
        handleHighCommission: handleHighCommission,
        handleFeesDisclosed: handleFeesDisclosed,
        handleProductSelect: handleProductSelect,
        handleFeesPayment: handleFeesPayment,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

