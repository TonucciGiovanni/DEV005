/**
 * SalesTradingFormHandler.js
 * CRM Web Resource for General Requirements Form - Step 2.7 Sales & Trading
 * 
 * This handler implements show/hide logic for the Sales & Trading focused questions.
 * Attach to: General Requirements Form (cr5f7_aborequestforservices)
 * Event: OnLoad - SalesTradingFormHandler.onLoad
 */

var SalesTradingFormHandler = (function () {
    "use strict";

    // ========================================
    // FIELD CONSTANTS
    // ========================================

    const FIELDS = {
        // Trigger Fields - Boolean Yes/No
        PUBLISH_INVEST_RESEARCH: "dfsa_doesthefirmintendtoprepareandpubishinves",
        AGGREGATE_ORDERS: "dfsa_33doesthefirmintendtoaggregateorders",
        MARGIN_FINANCE: "dfsa_1willyoubeprovidingmarginfinance",
        USE_ESTABLISHED_SYSTEMS: "dfsa_st_willtheapplicantuseestablishedsystemsorv",
        SYSTEMS_CONTROLS: "dfsa_st_willtheapplicanthavesystemsandcontrolsto",
        PROCESSES_IN_PLACE: "dfsa_st_willtheapplicanthaveprocessesinplacetoe",
        DOCUMENTED_ORDER_EXEC: "dfsa_st_willtheapplicanthaveadocumentedorderexec",
        DOCUMENTED_PROCESS: "dfsa_st_willtheapplicanthaveadocumentedprocessfo",
        REVIEW_ESCALATE_ERROR: "dfsa_st_willtheapplicantreviewandescalateerrortr",
        MONITOR_SETTLEMENT: "dfsa_st_willtheapplicantmonitorsettlementstatusan",
        PROCEDURES_ESCALATE: "dfsa_st_willtheapplicanthaveprocedurestoescalate",
        CONTROLS_IDENTIFY: "dfsa_st_willtheapplicanthavecontrolstoidentifyan",

        // Trigger Fields - Option Set (Yes/No/NA)
        VALUATION_METHODOLOGIES: "dfsa_st_arethevaluationmethodologiessubjecttoover",
        APPROPRIATE_CONTROLS: "dfsa_st_willtheapplicanthaveappropriatecontrols2",
        CONTROLS_IN_PLACE: "dfsa_st_willtheapplicanthavecontrolsinplacetoen",

        // Trigger Fields - Frequency Dropdown
        FREQUENCY_TRADING_BOOK: "dfsa_st_whatfrequencyaretradingbookpositionsvalue",

        // Trigger Fields - Multi-Select
        INVESTMENTS_AGENT: "dfsa_st_invesments_agent",
        INVESTMENTS_PRINCIPAL: "dfsa_st_invesments_prexchangetradedsecuritiesexcha",

        // Conditional Fields - Publish/Aggregate
        CONFIRM_POLICIES: "dfsa_st_pleaseticktoconfirmthattheapplicantspol",
        CONFIRM_AGGREGATION: "dfsa_st_pleaseticktoconfirmthattheapplicantsp2",

        // Conditional Fields - Margin Finance
        MARGIN_CONFIRM: "dfsa_st_pleaseticktoconfirmthattheapplicantsmar",
        MARGIN_COLLATERAL: "dfsa_st_typesofcollateral",
        MARGIN_CRITERIA: "dfsa_st_confirmcriteriaforgrantingmarginfinancear",
        MARGIN_INTEREST: "dfsa_st_confirmrateofinterestisaddressedinmargin",
        MARGIN_SHORTFALLS: "dfsa_st_proceduresforcomputingmarginshortfallsmak",
        MARGIN_PERSONNEL: "dfsa_st_personnelresponsibleforcomputingmarginshor",
        MARGIN_REVIEW_DATE: "dfsa_dateoflastreviewandfrequencyofreviews",

        // Conditional Fields - Explanation Fields
        EXPLAIN_Q5: "dfsa_st_pleaseprovideanexplanation_q5",
        EXPLAIN_Q7: "dfsa_st_pleaseprovideanexplanationifanswered_q7",
        EXPLAIN_Q21: "dfsa_st_pleaseprovideanexplanation_q21",
        EXPLAIN_Q19: "dfsa_st_pleaseprovideanexplanation_q19",
        EXPLAIN_Q31: "dfsa_st_pleaseprovideanexplanation_q31",
        EXPLAIN_Q15: "dfsa_st_pleaseprovideanexplanation_q15",
        EXPLAIN_Q27: "dfsa_st_pleaseprovideanexplanation_q27",
        EXPLAIN_QQ: "dfsa_st_pleaseprovideanexplanation_qq",
        EXPLAIN_Q17: "dfsa_st_pleaseprovideanexplanation_q17",
        EXPLAIN_Q11: "dfsa_st_pleaseprovideanexplanation_q11",
        EXPLAIN_Q13: "dfsa_st_pleaseprovideanexplanation_q13",
        EXPLAIN_Q29: "dfsa_st_pleaseprovideanexplanation_q29",
        EXPLAIN_Q2: "dfsa_st_pleaseprovideanexplanation_q2",
        EXPLAIN_FREQUENCY: "dfsa_st_pleaseexplainwhythisfrequencyisappropriat",

        // Conditional Fields - Exchange Traded Securities
        SECURITIES_AGENT: "dfsa_st_securities_agent",
        SECURITIES_AGENT_PERCENT: "dfsa_st_securities_agent_percentvolume",
        SECURITIES_AGENT_VALUE: "dfsa_st_securities_agent_expectedvalueusd",
        SECURITIES_PRINCIPAL: "dfsa_st_securities_principal",
        SECURITIES_PRINCIPAL_PERCENT: "dfsa_st_securities_principal_percentvolume",
        SECURITIES_PRINCIPAL_VALUE: "dfsa_st_securities_principal_expectedvalueusd",
        SECURITIES_EXCHANGES: "dfsa_st_securities_tradingexchanges",

        // Conditional Fields - Exchange Traded Derivatives
        DERIVATIVES_AGENT_PERCENT: "dfsa_st_derivatives_agent_percentvolume",
        DERIVATIVES_AGENT_VALUE: "dfsa_st_derivatives_agent_expectedvalueusd",
        DERIVATIVES_PRINCIPAL_PERCENT: "dfsa_st_derivatives_principal_percentvolume",
        DERIVATIVES_PRINCIPAL_VALUE: "dfsa_st_derivatives_expected_value_principal",
        DERIVATIVES_EXCHANGES: "dfsa_b2whichexchangeswilltradingtakeplace",

        // Conditional Fields - OTC
        OTC_AGENT: "dfsa_st_otc_agent",
        OTC_AGENT_PERCENT: "dfsa_st_otc_agent_percentvolume",
        OTC_AGENT_VALUE: "dfsa_st_otc_agent_expectedvalueusd",
        OTC_PRINCIPAL: "dfsa_st_otc_principal",
        OTC_PRINCIPAL_PERCENT: "dfsa_st_otc_principal_percentvolume",
        OTC_PRINCIPAL_VALUE: "dfsa_st_otc_principal_expectedvalueusd",
        OTC_EXCHANGES: "cr5f7_salestrading_whichexchangeswilltradingtakepla",

        // Conditional Fields - Restricted Speculative
        RESTRICTED_AGENT: "dfsa_st_restricted_agent",
        RESTRICTED_AGENT_PERCENT: "dfsa_st_restricted_agent_percentvolume",
        RESTRICTED_AGENT_VALUE: "dfsa_st_restricted_agent_expectedvalueusd",
        RESTRICTED_PRINCIPAL: "dfsa_st_restricted_principal",
        RESTRICTED_PRINCIPAL_PERCENT: "dfsa_st_restricted_principal_percentvolume",
        RESTRICTED_PRINCIPAL_VALUE: "dfsa_st_restricted_principal_expectedvalueusd",
        RESTRICTED_OVERVIEW: "dfsa_salestrading_pleaseprovideanoverviewoftheex",
        RESTRICTED_COB_RULES: "cr5f7_salestrading_pleasecommentbelowuponhowcobrul",
        RESTRICTED_FILE: "cr5f7_salestrading_fileupload55",

        // Conditional Fields - Collective Investment
        COLLECTIVE_AGENT: "dfsa_st_collective_agent",
        COLLECTIVE_AGENT_PERCENT: "dfsa_st_collective_agent_percentvolume",
        COLLECTIVE_AGENT_VALUE: "dfsa_st_collective_agent_expectedvalueusd",
        COLLECTIVE_PRINCIPAL: "dfsa_st_collective_principal",
        COLLECTIVE_PRINCIPAL_PERCENT: "dfsa_st_collective_principal_percentvolume",
        COLLECTIVE_PRINCIPAL_VALUE: "dfsa_st_collective_principal_expectedvalueusd",
        COLLECTIVE_OVERVIEW: "cr5f7_salestrading_pleaseprovideanoverviewoftheexp",

        // Conditional Fields - Other
        OTHER_AGENT: "dfsa_st_other_agent",
        OTHER_AGENT_PERCENT: "dfsa_st_other_agent_percentvolume",
        OTHER_AGENT_VALUE: "dfsa_st_other_agent_expectedvalueusd",
        OTHER_PRINCIPAL: "dfsa_st_other_principal",
        OTHER_OVERVIEW: "cr5f7_salestrading_pleaseprovideanoverview"
    };

    // Option Set Values
    const VALUES = {
        // Boolean Yes/No
        YES: 1,
        NO: 0,

        // Yes/No/NA Option Sets
        OPTIONSET_YES: 356960000,
        OPTIONSET_NO: 356960001,
        OPTIONSET_NA: 356960002,

        // Frequency Values
        FREQ_DAILY: 356960000,
        FREQ_WEEKLY: 356960001,
        FREQ_MONTHLY: 356960002,
        FREQ_QUARTERLY: 356960003,
        FREQ_NA: 356960004,
        FREQ_OTHER: 356960005,

        // Investment Type Values
        EXCHANGE_TRADED_SECURITIES: 356960000,
        EXCHANGE_TRADED_DERIVATIVES: 356960001,
        OTC_INSTRUMENTS: 356960002,
        RESTRICTED_SPECULATIVE: 356960003,
        COLLECTIVE_INVESTMENT: 356960004,
        OTHER: 356960005
    };

    // Section Names
    const SECTIONS = {
        EXCHANGE_TRADED_SECURITIES: "Exchange_traded_securities",
        EXCHANGE_TRADED_DERIVATIVES: "Exchange_traded_derivatives",
        OTC_INSTRUMENTS: "Over_the_Counter_instruments",
        RESTRICTED_SPECULATIVE: "Restricted_Speculative_Investments",
        COLLECTIVE_INVESTMENT: "Collective_Investment_Funds",
        OTHER: "Other"
    };

    // Form context reference
    var _formContext = null;

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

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

    function setSectionVisible(sectionName, isVisible) {
        var tabs = _formContext.ui.tabs;
        if (tabs) {
            tabs.forEach(function (tab) {
                var sections = tab.sections;
                if (sections) {
                    sections.forEach(function (section) {
                        if (section.getName() === sectionName) {
                            section.setVisible(isVisible);
                        }
                    });
                }
            });
        }
    }

    function getFieldValue(fieldName) {
        var attribute = _formContext.getAttribute(fieldName);
        return attribute ? attribute.getValue() : null;
    }

    function multiSelectContains(fieldName, value) {
        var selectedValues = getFieldValue(fieldName);
        if (selectedValues && Array.isArray(selectedValues)) {
            return selectedValues.indexOf(value) !== -1;
        }
        return false;
    }

    // ========================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ========================================

    /**
     * Rule 1: Publish Investment Research
     * - Yes (1): Show confirm policies
     */
    function handlePublishResearch() {
        var value = getFieldValue(FIELDS.PUBLISH_INVEST_RESEARCH);
        var isYes = value == VALUES.YES;
        setFieldVisible(FIELDS.CONFIRM_POLICIES, isYes);
    }

    /**
     * Rule 2: Aggregate Orders
     * - Yes (1): Show confirm aggregation
     */
    function handleAggregateOrders() {
        var value = getFieldValue(FIELDS.AGGREGATE_ORDERS);
        var isYes = value == VALUES.YES;
        setFieldVisible(FIELDS.CONFIRM_AGGREGATION, isYes);
    }

    /**
     * Rule 3: Margin Finance
     * - Yes (1): Show 7 margin finance fields
     */
    function handleMarginFinance() {
        var value = getFieldValue(FIELDS.MARGIN_FINANCE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.MARGIN_CONFIRM, isYes);
        setFieldVisible(FIELDS.MARGIN_COLLATERAL, isYes);
        setFieldVisible(FIELDS.MARGIN_CRITERIA, isYes);
        setFieldVisible(FIELDS.MARGIN_INTEREST, isYes);
        setFieldVisible(FIELDS.MARGIN_SHORTFALLS, isYes);
        setFieldVisible(FIELDS.MARGIN_PERSONNEL, isYes);
        setFieldVisible(FIELDS.MARGIN_REVIEW_DATE, isYes);
    }

    /**
     * Rule 4: Valuation Methodologies
     * - No (356960001): Show explanation Q5
     */
    function handleValuationMethodologies() {
        var value = getFieldValue(FIELDS.VALUATION_METHODOLOGIES);
        var isNo = value == VALUES.OPTIONSET_NO;
        setFieldVisible(FIELDS.EXPLAIN_Q5, isNo);
    }

    /**
     * Rule 5: Appropriate Controls
     * - No (356960001): Show explanation Q7
     */
    function handleAppropriateControls() {
        var value = getFieldValue(FIELDS.APPROPRIATE_CONTROLS);
        var isNo = value == VALUES.OPTIONSET_NO;
        setFieldVisible(FIELDS.EXPLAIN_Q7, isNo);
    }

    /**
     * Rule 6: Controls In Place
     * - No (356960001): Show explanation Q21
     */
    function handleControlsInPlace() {
        var value = getFieldValue(FIELDS.CONTROLS_IN_PLACE);
        var isNo = value == VALUES.OPTIONSET_NO;
        setFieldVisible(FIELDS.EXPLAIN_Q21, isNo);
    }

    /**
     * Rule 7: Use Established Systems
     * - No (0): Show explanation Q19
     */
    function handleEstablishedSystems() {
        var value = getFieldValue(FIELDS.USE_ESTABLISHED_SYSTEMS);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q19, isNo);
    }

    /**
     * Rule 8: Systems and Controls
     * - No (0): Show explanation Q31
     */
    function handleSystemsControls() {
        var value = getFieldValue(FIELDS.SYSTEMS_CONTROLS);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q31, isNo);
    }

    /**
     * Rule 9: Frequency Trading Book
     * - Weekly/Monthly/Quarterly: Show frequency explanation
     * - N/A or Other: Show explanation Q2
     */
    function handleFrequencyTradingBook() {
        var value = getFieldValue(FIELDS.FREQUENCY_TRADING_BOOK);

        setFieldVisible(FIELDS.EXPLAIN_FREQUENCY, false);
        setFieldVisible(FIELDS.EXPLAIN_Q2, false);

        if (value == VALUES.FREQ_WEEKLY || value == VALUES.FREQ_MONTHLY || value == VALUES.FREQ_QUARTERLY) {
            setFieldVisible(FIELDS.EXPLAIN_FREQUENCY, true);
        } else if (value == VALUES.FREQ_NA || value == VALUES.FREQ_OTHER) {
            setFieldVisible(FIELDS.EXPLAIN_Q2, true);
        }
    }

    /**
     * Rule 10: Trade Monitoring - Processes In Place
     * - No (0): Show explanation Q15
     */
    function handleProcessesInPlace() {
        var value = getFieldValue(FIELDS.PROCESSES_IN_PLACE);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q15, isNo);
    }

    /**
     * Rule 11: Trade Monitoring - Documented Order Exec
     * - No (0): Show explanation Q27
     */
    function handleDocumentedOrderExec() {
        var value = getFieldValue(FIELDS.DOCUMENTED_ORDER_EXEC);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q27, isNo);
    }

    /**
     * Rule 12: Trade Monitoring - Documented Process
     * - No (0): Show explanation QQ
     */
    function handleDocumentedProcess() {
        var value = getFieldValue(FIELDS.DOCUMENTED_PROCESS);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_QQ, isNo);
    }

    /**
     * Rule 13: Trade Monitoring - Review Escalate Error
     * - No (0): Show explanation Q17
     */
    function handleReviewEscalateError() {
        var value = getFieldValue(FIELDS.REVIEW_ESCALATE_ERROR);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q17, isNo);
    }

    /**
     * Rule 14: Trade Monitoring - Monitor Settlement
     * - No (0): Show explanation Q11
     */
    function handleMonitorSettlement() {
        var value = getFieldValue(FIELDS.MONITOR_SETTLEMENT);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q11, isNo);
    }

    /**
     * Rule 15: Trade Monitoring - Procedures Escalate
     * - No (0): Show explanation Q13
     */
    function handleProceduresEscalate() {
        var value = getFieldValue(FIELDS.PROCEDURES_ESCALATE);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q13, isNo);
    }

    /**
     * Rule 16: Trade Monitoring - Controls Identify
     * - No (0): Show explanation Q29
     */
    function handleControlsIdentify() {
        var value = getFieldValue(FIELDS.CONTROLS_IDENTIFY);
        var isNo = value == VALUES.NO;
        setFieldVisible(FIELDS.EXPLAIN_Q29, isNo);
    }

    /**
     * Rule 17: Investment Sections - Exchange Traded Securities
     */
    function handleExchangeTradedSecurities() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.EXCHANGE_TRADED_SECURITIES);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.EXCHANGE_TRADED_SECURITIES);

        setSectionVisible(SECTIONS.EXCHANGE_TRADED_SECURITIES, agentSelected || principalSelected);
        setFieldVisible(FIELDS.SECURITIES_AGENT, agentSelected);
        setFieldVisible(FIELDS.SECURITIES_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.SECURITIES_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.SECURITIES_PRINCIPAL, principalSelected);
        setFieldVisible(FIELDS.SECURITIES_PRINCIPAL_PERCENT, principalSelected);
        setFieldVisible(FIELDS.SECURITIES_PRINCIPAL_VALUE, principalSelected);
        setFieldVisible(FIELDS.SECURITIES_EXCHANGES, agentSelected || principalSelected);
    }

    /**
     * Rule 18: Investment Sections - Exchange Traded Derivatives
     */
    function handleExchangeTradedDerivatives() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.EXCHANGE_TRADED_DERIVATIVES);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.EXCHANGE_TRADED_DERIVATIVES);

        setSectionVisible(SECTIONS.EXCHANGE_TRADED_DERIVATIVES, agentSelected || principalSelected);
        setFieldVisible(FIELDS.DERIVATIVES_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.DERIVATIVES_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.DERIVATIVES_PRINCIPAL_PERCENT, principalSelected);
        setFieldVisible(FIELDS.DERIVATIVES_PRINCIPAL_VALUE, principalSelected);
        setFieldVisible(FIELDS.DERIVATIVES_EXCHANGES, agentSelected || principalSelected);
    }

    /**
     * Rule 19: Investment Sections - OTC Instruments
     */
    function handleOTCInstruments() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.OTC_INSTRUMENTS);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.OTC_INSTRUMENTS);

        setSectionVisible(SECTIONS.OTC_INSTRUMENTS, agentSelected || principalSelected);
        setFieldVisible(FIELDS.OTC_AGENT, agentSelected);
        setFieldVisible(FIELDS.OTC_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.OTC_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.OTC_PRINCIPAL, principalSelected);
        setFieldVisible(FIELDS.OTC_PRINCIPAL_PERCENT, principalSelected);
        setFieldVisible(FIELDS.OTC_PRINCIPAL_VALUE, principalSelected);
        setFieldVisible(FIELDS.OTC_EXCHANGES, agentSelected || principalSelected);
    }

    /**
     * Rule 20: Investment Sections - Restricted Speculative
     */
    function handleRestrictedSpeculative() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.RESTRICTED_SPECULATIVE);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.RESTRICTED_SPECULATIVE);

        setSectionVisible(SECTIONS.RESTRICTED_SPECULATIVE, agentSelected || principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_AGENT, agentSelected);
        setFieldVisible(FIELDS.RESTRICTED_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.RESTRICTED_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.RESTRICTED_PRINCIPAL, principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_PRINCIPAL_PERCENT, principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_PRINCIPAL_VALUE, principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_OVERVIEW, agentSelected || principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_COB_RULES, agentSelected || principalSelected);
        setFieldVisible(FIELDS.RESTRICTED_FILE, agentSelected || principalSelected);
    }

    /**
     * Rule 21: Investment Sections - Collective Investment
     */
    function handleCollectiveInvestment() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.COLLECTIVE_INVESTMENT);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.COLLECTIVE_INVESTMENT);

        setSectionVisible(SECTIONS.COLLECTIVE_INVESTMENT, agentSelected || principalSelected);
        setFieldVisible(FIELDS.COLLECTIVE_AGENT, agentSelected);
        setFieldVisible(FIELDS.COLLECTIVE_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.COLLECTIVE_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.COLLECTIVE_PRINCIPAL, principalSelected);
        setFieldVisible(FIELDS.COLLECTIVE_PRINCIPAL_PERCENT, principalSelected);
        setFieldVisible(FIELDS.COLLECTIVE_PRINCIPAL_VALUE, principalSelected);
        setFieldVisible(FIELDS.COLLECTIVE_OVERVIEW, agentSelected || principalSelected);
    }

    /**
     * Rule 22: Investment Sections - Other
     */
    function handleOtherInvestments() {
        var agentSelected = multiSelectContains(FIELDS.INVESTMENTS_AGENT, VALUES.OTHER);
        var principalSelected = multiSelectContains(FIELDS.INVESTMENTS_PRINCIPAL, VALUES.OTHER);

        setSectionVisible(SECTIONS.OTHER, agentSelected || principalSelected);
        setFieldVisible(FIELDS.OTHER_AGENT, agentSelected);
        setFieldVisible(FIELDS.OTHER_AGENT_PERCENT, agentSelected);
        setFieldVisible(FIELDS.OTHER_AGENT_VALUE, agentSelected);
        setFieldVisible(FIELDS.OTHER_PRINCIPAL, principalSelected);
        setFieldVisible(FIELDS.OTHER_OVERVIEW, agentSelected || principalSelected);
    }

    /**
     * Combined handler for all investment sections
     */
    function handleAllInvestmentSections() {
        handleExchangeTradedSecurities();
        handleExchangeTradedDerivatives();
        handleOTCInstruments();
        handleRestrictedSpeculative();
        handleCollectiveInvestment();
        handleOtherInvestments();
    }

    // ========================================
    // INITIALIZATION FUNCTIONS
    // ========================================

    function hideAllConditionalFields() {
        // Publish/Aggregate
        setFieldVisible(FIELDS.CONFIRM_POLICIES, false);
        setFieldVisible(FIELDS.CONFIRM_AGGREGATION, false);

        // Margin Finance
        setFieldVisible(FIELDS.MARGIN_CONFIRM, false);
        setFieldVisible(FIELDS.MARGIN_COLLATERAL, false);
        setFieldVisible(FIELDS.MARGIN_CRITERIA, false);
        setFieldVisible(FIELDS.MARGIN_INTEREST, false);
        setFieldVisible(FIELDS.MARGIN_SHORTFALLS, false);
        setFieldVisible(FIELDS.MARGIN_PERSONNEL, false);
        setFieldVisible(FIELDS.MARGIN_REVIEW_DATE, false);

        // Explanation Fields
        setFieldVisible(FIELDS.EXPLAIN_Q5, false);
        setFieldVisible(FIELDS.EXPLAIN_Q7, false);
        setFieldVisible(FIELDS.EXPLAIN_Q21, false);
        setFieldVisible(FIELDS.EXPLAIN_Q19, false);
        setFieldVisible(FIELDS.EXPLAIN_Q31, false);
        setFieldVisible(FIELDS.EXPLAIN_Q15, false);
        setFieldVisible(FIELDS.EXPLAIN_Q27, false);
        setFieldVisible(FIELDS.EXPLAIN_QQ, false);
        setFieldVisible(FIELDS.EXPLAIN_Q17, false);
        setFieldVisible(FIELDS.EXPLAIN_Q11, false);
        setFieldVisible(FIELDS.EXPLAIN_Q13, false);
        setFieldVisible(FIELDS.EXPLAIN_Q29, false);
        setFieldVisible(FIELDS.EXPLAIN_Q2, false);
        setFieldVisible(FIELDS.EXPLAIN_FREQUENCY, false);

        // Investment Sections - hide all
        setSectionVisible(SECTIONS.EXCHANGE_TRADED_SECURITIES, false);
        setSectionVisible(SECTIONS.EXCHANGE_TRADED_DERIVATIVES, false);
        setSectionVisible(SECTIONS.OTC_INSTRUMENTS, false);
        setSectionVisible(SECTIONS.RESTRICTED_SPECULATIVE, false);
        setSectionVisible(SECTIONS.COLLECTIVE_INVESTMENT, false);
        setSectionVisible(SECTIONS.OTHER, false);
    }

    function registerEventHandlers() {
        var fieldHandlerMap = {
            [FIELDS.PUBLISH_INVEST_RESEARCH]: handlePublishResearch,
            [FIELDS.AGGREGATE_ORDERS]: handleAggregateOrders,
            [FIELDS.MARGIN_FINANCE]: handleMarginFinance,
            [FIELDS.VALUATION_METHODOLOGIES]: handleValuationMethodologies,
            [FIELDS.APPROPRIATE_CONTROLS]: handleAppropriateControls,
            [FIELDS.CONTROLS_IN_PLACE]: handleControlsInPlace,
            [FIELDS.USE_ESTABLISHED_SYSTEMS]: handleEstablishedSystems,
            [FIELDS.SYSTEMS_CONTROLS]: handleSystemsControls,
            [FIELDS.FREQUENCY_TRADING_BOOK]: handleFrequencyTradingBook,
            [FIELDS.PROCESSES_IN_PLACE]: handleProcessesInPlace,
            [FIELDS.DOCUMENTED_ORDER_EXEC]: handleDocumentedOrderExec,
            [FIELDS.DOCUMENTED_PROCESS]: handleDocumentedProcess,
            [FIELDS.REVIEW_ESCALATE_ERROR]: handleReviewEscalateError,
            [FIELDS.MONITOR_SETTLEMENT]: handleMonitorSettlement,
            [FIELDS.PROCEDURES_ESCALATE]: handleProceduresEscalate,
            [FIELDS.CONTROLS_IDENTIFY]: handleControlsIdentify,
            [FIELDS.INVESTMENTS_AGENT]: handleAllInvestmentSections,
            [FIELDS.INVESTMENTS_PRINCIPAL]: handleAllInvestmentSections
        };

        Object.keys(fieldHandlerMap).forEach(function (fieldName) {
            var attribute = _formContext.getAttribute(fieldName);
            if (attribute) {
                attribute.addOnChange(fieldHandlerMap[fieldName]);
            }
        });
    }

    function evaluateAllVisibility() {
        handlePublishResearch();
        handleAggregateOrders();
        handleMarginFinance();
        handleValuationMethodologies();
        handleAppropriateControls();
        handleControlsInPlace();
        handleEstablishedSystems();
        handleSystemsControls();
        handleFrequencyTradingBook();
        handleProcessesInPlace();
        handleDocumentedOrderExec();
        handleDocumentedProcess();
        handleReviewEscalateError();
        handleMonitorSettlement();
        handleProceduresEscalate();
        handleControlsIdentify();
        handleAllInvestmentSections();
    }

    // ========================================
    // PUBLIC API
    // ========================================

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        console.log("SalesTradingFormHandler: Initializing...");

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("SalesTradingFormHandler: Initialization complete.");
    }

    return {
        onLoad: onLoad,
        handlePublishResearch: handlePublishResearch,
        handleAggregateOrders: handleAggregateOrders,
        handleMarginFinance: handleMarginFinance,
        handleValuationMethodologies: handleValuationMethodologies,
        handleAppropriateControls: handleAppropriateControls,
        handleControlsInPlace: handleControlsInPlace,
        handleEstablishedSystems: handleEstablishedSystems,
        handleSystemsControls: handleSystemsControls,
        handleFrequencyTradingBook: handleFrequencyTradingBook,
        handleAllInvestmentSections: handleAllInvestmentSections
    };
})();

