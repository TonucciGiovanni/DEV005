/**
 * AssetManagementFormHandler.js
 * CRM Web Resource for General Requirements Form - Step 2.6 Asset Management
 * 
 * This handler implements show/hide logic for the Asset Management focused questions.
 * Attach to: General Requirements Form (cr5f7_aborequestforservices)
 * Event: OnLoad - AssetManagementFormHandler.onLoad
 */

var AssetManagementFormHandler = (function () {
    "use strict";

    // ========================================
    // FIELD CONSTANTS
    // ========================================

    const FIELDS = {
        // Trigger Fields - Yes/No
        EMPLOY_LEVERAGE: "cr5f7_willtheapplicantfirmemployleverageasa",
        INDEX_BENCHMARKING: "dfsa_am_assetmanagement_hasanindexprindicesbeen",
        PREVIOUS_EXPERIENCE: "dfsa_am_assetmanagement_doestheapplicantfirmhavean",
        TEAM_BASED_DIFC: "cr5f7_willtheinvestmentteamwillbebasedinthe",
        INVESTMENT_COMMITTEE: "dfsa_am_assetmanagement_willtheapplicantfirmhavea",
        RECEIVE_INSTRUCTIONS: "dfsa_am_doestheapplicantfirmareceiveanyinstru",
        RECEIVE_ADVICE: "dfsa_am_doestheapplicantfirmreceiveadviceandre",
        PAID_FOR_DELEGATED: "dfsa_am_assetmanagement_istheapplicantfirmpaidfor",

        // Trigger Fields - Option Sets / Dropdowns
        LEVERAGE_TYPE: "dfsa_am_pleaseselectthetypicalleverageasamultip",
        HOW_FEES_PAID: "dfsa_am_assetmanagement_howarethesefeespaid",

        // Trigger Fields - Multi-Select
        GEOGRAPHICAL_AREA: "cr5f7_whichgeographicalareatypicallywillinvest",
        OPERATIONAL_PERSPECTIVE: "dfsa_am_fromanoperationalperspectivedoestheapp",
        DELEGATED_SERVICES: "dfsa_am_assetmanagement_inrelationtoanydelegatedse",

        // Conditional Fields - Leverage
        LEVERAGE_PLEASE_SPECIFY: "dfsa_am_typicalaverageasamultiplepleasespecify",

        // Conditional Fields - Geographical Area
        GEO_PLEASE_SPECIFY: "dfsa_am_geographicalareastypicallypleasespecify",

        // Conditional Fields - Benchmarking
        INDEX_DETAILS: "dfsa_am_pleaseprovidedetailsoftheindexorindices",

        // Conditional Fields - Experience
        FURTHER_INFORMATION: "dfsa_am_providefurtherinformation",

        // Conditional Fields - DIFC
        EXPLAIN_INVESTMENT_DETAILS: "dfsa_am_pleaseexplainhowinvestmentdetailswillbed",

        // Conditional Fields - Investment Committee
        UPLOAD_FIELD: "cr5f7_assets_upload22",

        // Conditional Fields - Instructions
        INSTRUCTIONS_EXPLANATION: "dfsa_am_provideadetailedexplanationofinstructions",
        INSTRUCTIONS_RECORDED: "dfsa_am_aretheseinstructionsrecordedinwriting",

        // Conditional Fields - Advice
        ADVICE_RECORDED: "dfsa_am_aretheseinstructionsrecordedinwriting2",

        // Conditional Fields - Operational Perspective
        OP_PLEASE_SPECIFY: "dfsa_am_pleasespecify",

        // Conditional Fields - Delegated Services
        DELEGATED_PLEASE_SPECIFY: "dfsa_am_pleasespecify3",
        MANDATE_ENGAGEMENT: "dfsa_am_doestheapplicantfirmhaveamandateforenga",
        FEES_PAID_QUESTION: "dfsa_am_assetmanagement_howarethesefeespaid",
        FEES_PLEASE_SPECIFY: "dfsa_am_thesefeespaidpleasespecify"
    };

    // Option Set Values
    const VALUES = {
        // Boolean Yes/No
        YES: 1,
        NO: 0,

        // Leverage Type - "Other"
        LEVERAGE_OTHER: 612320011,

        // How Fees Paid - "Other"
        FEES_OTHER: 612320002,

        // Geographical Area - "Other"
        GEO_OTHER: 612320017,

        // Operational Perspective - "Other"
        OP_OTHER: 612320012,

        // Delegated Services - "Other counter parties"
        DELEGATED_OTHER: 612320004
    };

    // Form context reference
    var _formContext = null;

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    /**
     * Sets visibility for a field (handles multiple controls)
     */
    function setFieldVisible(fieldName, isVisible) {
        var attribute = _formContext.getAttribute(fieldName);
        if (attribute) {
            var controls = attribute.controls;
            if (controls) {
                controls.forEach(function (control) {
                    control.setVisible(isVisible);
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
    function multiSelectContains(fieldName, value) {
        var selectedValues = getFieldValue(fieldName);
        if (selectedValues && Array.isArray(selectedValues)) {
            return selectedValues.indexOf(value) !== -1;
        }
        return false;
    }

    /**
     * Checks if a multi-select has any selection
     */
    function multiSelectHasAny(fieldName) {
        var selectedValues = getFieldValue(fieldName);
        return selectedValues && Array.isArray(selectedValues) && selectedValues.length > 0;
    }

    // ========================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ========================================

    /**
     * Rule 1: Employ Leverage
     * - Yes (1): Show leverage type dropdown
     * - No (0): Hide leverage type and please specify
     */
    function handleEmployLeverage() {
        var value = getFieldValue(FIELDS.EMPLOY_LEVERAGE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.LEVERAGE_TYPE, isYes);
        
        if (!isYes) {
            setFieldVisible(FIELDS.LEVERAGE_PLEASE_SPECIFY, false);
        } else {
            // If Yes, check if Other is selected in leverage type
            handleLeverageType();
        }
    }

    /**
     * Rule 2: Leverage Type - Other
     * - If leverage is Yes AND "Other" (612320011) selected: Show please specify
     */
    function handleLeverageType() {
        var leverageYes = getFieldValue(FIELDS.EMPLOY_LEVERAGE) == VALUES.YES;
        var leverageValue = getFieldValue(FIELDS.LEVERAGE_TYPE);
        var isOther = leverageValue == VALUES.LEVERAGE_OTHER;

        setFieldVisible(FIELDS.LEVERAGE_PLEASE_SPECIFY, leverageYes && isOther);
    }

    /**
     * Rule 3: Geographical Area - Other
     * - If 612320017 (Other) selected: Show please specify
     */
    function handleGeographicalArea() {
        var hasOther = multiSelectContains(FIELDS.GEOGRAPHICAL_AREA, VALUES.GEO_OTHER);

        setFieldVisible(FIELDS.GEO_PLEASE_SPECIFY, hasOther);
    }

    /**
     * Rule 4: Index Benchmarking
     * - Yes (1): Show index details
     * - No (0): Hide it
     */
    function handleIndexBenchmarking() {
        var value = getFieldValue(FIELDS.INDEX_BENCHMARKING);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.INDEX_DETAILS, isYes);
    }

    /**
     * Rule 5: Previous Experience
     * - Yes (1): Show further information
     * - No (0): Hide it
     */
    function handlePreviousExperience() {
        var value = getFieldValue(FIELDS.PREVIOUS_EXPERIENCE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.FURTHER_INFORMATION, isYes);
    }

    /**
     * Rule 6: Investment Team Based in DIFC
     * - Yes (1): Hide explanation
     * - No (0): Show explanation
     */
    function handleTeamBasedDIFC() {
        var value = getFieldValue(FIELDS.TEAM_BASED_DIFC);
        var isNo = value == VALUES.NO;

        setFieldVisible(FIELDS.EXPLAIN_INVESTMENT_DETAILS, isNo);
    }

    /**
     * Rule 7: Investment Committee
     * - Yes (1): Show upload field
     * - No (0): Hide it
     */
    function handleInvestmentCommittee() {
        var value = getFieldValue(FIELDS.INVESTMENT_COMMITTEE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.UPLOAD_FIELD, isYes);
    }

    /**
     * Rule 8: Receive Instructions
     * - Yes (1): Show instructions explanation and recorded in writing
     * - No (0): Hide them
     */
    function handleReceiveInstructions() {
        var value = getFieldValue(FIELDS.RECEIVE_INSTRUCTIONS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.INSTRUCTIONS_EXPLANATION, isYes);
        setFieldVisible(FIELDS.INSTRUCTIONS_RECORDED, isYes);
    }

    /**
     * Rule 9: Receive Advice
     * - Yes (1): Show recorded in writing 2
     * - No (0): Hide it
     */
    function handleReceiveAdvice() {
        var value = getFieldValue(FIELDS.RECEIVE_ADVICE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.ADVICE_RECORDED, isYes);
    }

    /**
     * Rule 10: Operational Perspective - Other
     * - If 612320012 (Other) selected: Show please specify
     */
    function handleOperationalPerspective() {
        var hasOther = multiSelectContains(FIELDS.OPERATIONAL_PERSPECTIVE, VALUES.OP_OTHER);

        setFieldVisible(FIELDS.OP_PLEASE_SPECIFY, hasOther);
    }

    /**
     * Rule 11: Delegated Services
     * - If any selected: Show delegated services fields
     * - If "Other counter parties" (612320004) selected: Show please specify 3
     */
    function handleDelegatedServices() {
        var hasAny = multiSelectHasAny(FIELDS.DELEGATED_SERVICES);
        var hasOther = multiSelectContains(FIELDS.DELEGATED_SERVICES, VALUES.DELEGATED_OTHER);

        setFieldVisible(FIELDS.DELEGATED_PLEASE_SPECIFY, hasOther);
        setFieldVisible(FIELDS.MANDATE_ENGAGEMENT, hasAny);
        setFieldVisible(FIELDS.PAID_FOR_DELEGATED, hasAny);

        if (hasAny) {
            // Check if paid for delegated services
            handlePaidForDelegated();
        } else {
            setFieldVisible(FIELDS.FEES_PAID_QUESTION, false);
            setFieldVisible(FIELDS.FEES_PLEASE_SPECIFY, false);
        }
    }

    /**
     * Rule 12: Paid for Delegated Services
     * - Yes (1) AND any delegated service selected: Show how fees paid
     * - No (0): Hide it
     */
    function handlePaidForDelegated() {
        var hasAnyDelegated = multiSelectHasAny(FIELDS.DELEGATED_SERVICES);
        var paidYes = getFieldValue(FIELDS.PAID_FOR_DELEGATED) == VALUES.YES;

        setFieldVisible(FIELDS.FEES_PAID_QUESTION, hasAnyDelegated && paidYes);

        if (hasAnyDelegated && paidYes) {
            handleHowFeesPaid();
        } else {
            setFieldVisible(FIELDS.FEES_PLEASE_SPECIFY, false);
        }
    }

    /**
     * Rule 13: How Fees Paid - Other
     * - If "Other" (612320002) selected: Show please specify
     */
    function handleHowFeesPaid() {
        var feesValue = getFieldValue(FIELDS.HOW_FEES_PAID);
        var isOther = feesValue == VALUES.FEES_OTHER;

        setFieldVisible(FIELDS.FEES_PLEASE_SPECIFY, isOther);
    }

    // ========================================
    // INITIALIZATION FUNCTIONS
    // ========================================

    /**
     * Hides all conditional fields on load
     */
    function hideAllConditionalFields() {
        // Leverage
        setFieldVisible(FIELDS.LEVERAGE_TYPE, false);
        setFieldVisible(FIELDS.LEVERAGE_PLEASE_SPECIFY, false);

        // Geographical Area
        setFieldVisible(FIELDS.GEO_PLEASE_SPECIFY, false);

        // Benchmarking
        setFieldVisible(FIELDS.INDEX_DETAILS, false);

        // Experience
        setFieldVisible(FIELDS.FURTHER_INFORMATION, false);

        // DIFC
        setFieldVisible(FIELDS.EXPLAIN_INVESTMENT_DETAILS, false);

        // Investment Committee
        setFieldVisible(FIELDS.UPLOAD_FIELD, false);

        // Instructions
        setFieldVisible(FIELDS.INSTRUCTIONS_EXPLANATION, false);
        setFieldVisible(FIELDS.INSTRUCTIONS_RECORDED, false);

        // Advice
        setFieldVisible(FIELDS.ADVICE_RECORDED, false);

        // Operational Perspective
        setFieldVisible(FIELDS.OP_PLEASE_SPECIFY, false);

        // Delegated Services
        setFieldVisible(FIELDS.DELEGATED_PLEASE_SPECIFY, false);
        setFieldVisible(FIELDS.MANDATE_ENGAGEMENT, false);
        setFieldVisible(FIELDS.FEES_PAID_QUESTION, false);
        setFieldVisible(FIELDS.FEES_PLEASE_SPECIFY, false);
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers() {
        var fieldHandlerMap = {
            [FIELDS.EMPLOY_LEVERAGE]: handleEmployLeverage,
            [FIELDS.LEVERAGE_TYPE]: handleLeverageType,
            [FIELDS.GEOGRAPHICAL_AREA]: handleGeographicalArea,
            [FIELDS.INDEX_BENCHMARKING]: handleIndexBenchmarking,
            [FIELDS.PREVIOUS_EXPERIENCE]: handlePreviousExperience,
            [FIELDS.TEAM_BASED_DIFC]: handleTeamBasedDIFC,
            [FIELDS.INVESTMENT_COMMITTEE]: handleInvestmentCommittee,
            [FIELDS.RECEIVE_INSTRUCTIONS]: handleReceiveInstructions,
            [FIELDS.RECEIVE_ADVICE]: handleReceiveAdvice,
            [FIELDS.OPERATIONAL_PERSPECTIVE]: handleOperationalPerspective,
            [FIELDS.DELEGATED_SERVICES]: handleDelegatedServices,
            [FIELDS.PAID_FOR_DELEGATED]: handlePaidForDelegated,
            [FIELDS.HOW_FEES_PAID]: handleHowFeesPaid
        };

        Object.keys(fieldHandlerMap).forEach(function (fieldName) {
            var attribute = _formContext.getAttribute(fieldName);
            if (attribute) {
                attribute.addOnChange(fieldHandlerMap[fieldName]);
            }
        });
    }

    /**
     * Evaluates all visibility rules based on current field values
     */
    function evaluateAllVisibility() {
        handleEmployLeverage();
        handleLeverageType();
        handleGeographicalArea();
        handleIndexBenchmarking();
        handlePreviousExperience();
        handleTeamBasedDIFC();
        handleInvestmentCommittee();
        handleReceiveInstructions();
        handleReceiveAdvice();
        handleOperationalPerspective();
        handleDelegatedServices();
        handlePaidForDelegated();
        handleHowFeesPaid();
    }

    // ========================================
    // PUBLIC API
    // ========================================

    /**
     * Form OnLoad event handler
     * @param {Object} executionContext - The execution context
     */
    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        console.log("AssetManagementFormHandler: Initializing...");

        // Hide all conditional fields first
        hideAllConditionalFields();

        // Register event handlers
        registerEventHandlers();

        // Evaluate current visibility state
        evaluateAllVisibility();

        console.log("AssetManagementFormHandler: Initialization complete.");
    }

    // Expose public methods
    return {
        onLoad: onLoad,
        handleEmployLeverage: handleEmployLeverage,
        handleLeverageType: handleLeverageType,
        handleGeographicalArea: handleGeographicalArea,
        handleIndexBenchmarking: handleIndexBenchmarking,
        handlePreviousExperience: handlePreviousExperience,
        handleTeamBasedDIFC: handleTeamBasedDIFC,
        handleInvestmentCommittee: handleInvestmentCommittee,
        handleReceiveInstructions: handleReceiveInstructions,
        handleReceiveAdvice: handleReceiveAdvice,
        handleOperationalPerspective: handleOperationalPerspective,
        handleDelegatedServices: handleDelegatedServices,
        handlePaidForDelegated: handlePaidForDelegated,
        handleHowFeesPaid: handleHowFeesPaid
    };
})();

