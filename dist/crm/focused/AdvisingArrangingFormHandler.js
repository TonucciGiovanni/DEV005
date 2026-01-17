/**
 * AdvisingArrangingFormHandler.js
 * CRM Web Resource for General Requirements Form - Step 2.4 Advising & Arranging
 * 
 * This handler implements show/hide logic for the Advising & Arranging focused questions.
 * Attach to: General Requirements Form (cr5f7_aborequestforservices)
 * Event: OnLoad - AdvisingArrangingFormHandler.onLoad
 */

var AdvisingArrangingFormHandler = (function () {
    "use strict";

    // ========================================
    // FIELD CONSTANTS
    // ========================================

    const FIELDS = {
        // Trigger Fields - Yes/No
        REVIEW_TABLE: "cr5f7_pleasereviewthetablebelowandticktherelevan",
        STRUCTURED_PRODUCTS: "cr5f7_structuredproducts",
        MARKET_PRODUCTS_BY_OTHERS: "cr5f7_willyoumarketproductsdevelopedbyotherprovid",
        DEVELOP_OWN_PRODUCTS: "cr5f7_willyoudevelopyourownproductstomarkettocl",
        MARKET_CREDIT_FUNDS: "cr5f7_willtheapplicantfirmmarketcreditfunds",
        ADDITIONAL_COMMENTS: "dfsa_aa_doyouhaveanyadditionalcommentstomakeon",
        INTEND_TO_PREPARE: "cr5f7_doestheapplicantfirmintendtoprepareand",
        ONLINE_INVESTMENT_PLATFORMS: "cr5f7_onlineinvestmentplatforms",
        MARKET_GROUP_FUNDS: "cr5f7_willtheapplicantfirmmarketgroupfunds",

        // Trigger Fields - Multi-Select
        PRODUCTS_WILL_BE_PROVIDE: "dfsa_aa_whichofthefollowingproductswillbeprovide",
        FUNDS_WILL_MARKET: "dfsa_pleaseselectthefundsyouwillmarket",
        ADVISING_ON_FINANCIAL: "dfsa_aa_advisingonfinancialproducts",
        ARRANGING_DEALS: "dfsa_aa_arrangingdealsininvestments",
        WHO_WILL_DEVELOP: "dfsa_aa_whowilldevelopproductsthatwillbeoffered",
        CORPORATE_FINANCE_SELECT: "dfsa_aa_pleaseselectwhichofthefollowingcorporate",
        PLATFORM_INCLUDES: "dfsa_aa_doestheplatformincludeanyofthefollowing",

        // Conditional Fields - Review Table
        EXPLAIN_OTHER_SERVICES: "cr5f7_pleaseprovideanexplanationofotherservices",

        // Conditional Fields - Structured Products
        FURTHER_DETAILS_ORIGINATION: "cr5f7_pleaseprovidefurtherdetailsinrelationtoorig",
        CONFIRM_APPLICANT_FIRM: "dfsa_aa_pleaseticktoconfirmthattheapplicantfirm",
        PROPOSED_ACTIVITIES_MEET: "dfsa_aa_theproposedactivitiesmeetthedfsasdefini2",
        SUITABILITY_ASSESSMENTS: "dfsa_appropriatesuitabilityassessmentsandduedilige",
        STAFF_RELEVANT_KNOWLEDGE: "dfsa_aa_thestaffwillhavetherelevantknowledgeand",

        // Conditional Fields - Develop Own Products
        MARKET_GROUP_FUNDS_Q: "cr5f7_willtheapplicantfirmmarketgroupfunds",
        FUNDS_SELECT: "dfsa_pleaseselectthefundsyouwillmarket",
        PROSPECTUS_INCLUDES: "dfsa_aa_pleaseensurethatthefundsprospectusinclud",
        SUPPORTING_DOC: "dfsa_pleaseuploadsupportingdocument",

        // Conditional Fields - Additional Comments
        ADDITIONAL_COMMENTS_TEXT: "cr5f7_pleasenotebelowandbeginbyquotingthequestio",

        // Conditional Fields - Intend to Prepare
        CONFIRM_APPLICANT_HAS_P: "dfsa_aa_pleaseticktoconfirmthattheapplicanthasp",

        // Conditional Fields - Products Multi-Select
        PLEASE_SPECIFY: "dfsa_aa_pleasespecify",

        // Conditional Fields - Funds Multi-Select
        FOREIGN_FUNDS_COMPLY: "dfsa_aa_hemarketedforeignfundscomplywiththedfsa",
        CROSSBORDER_REQUIREMENTS: "dfsa_aa_crossborderrequirementsinrespectofthemar",

        // Conditional Fields - Advising/Arranging Multi-Select
        WHO_WILL_DEVELOP_Q: "dfsa_aa_whowilldevelopproductsthatwillbeoffered",
        CORPORATE_FINANCE_SELECT_Q: "dfsa_aa_pleaseselectwhichofthefollowingcorporate",
        EXPLAIN_ADVISING: "dfsa_ana_explanation_advisingonfinancialproducts",
        EXPLAIN_ARRANGING: "dfsa_ana_explanation_arrangingdealsininvestments",

        // Conditional Fields - Who Will Develop
        DEVELOPED_IN_HOUSE: "dfsa_productsdevelopedinhousepleasedescribethe",
        CONFIRM_PRODUCT_IN_HOUSE: "dfsa_pleaseticktoconfirmaproductserviceselection",
        DEVELOPED_BY_OTHERS: "dfsa_aa_productsservicesdevelopedbyothersplease",
        CONFIRM_PRODUCT_BY_OTHERS: "dfsa_pleaseticktoconfirmaproductservice",
        CORPORATE_FINANCE_ACTIVITIES: "cr5f7_corporatefinanceactivities",

        // Conditional Fields - Corporate Finance
        EXPLAIN_OTHER_CORPORATE: "dfsa_aa_provideanexplanationoftheothercoporatefi",

        // Conditional Fields - Online Investment Platforms
        CONFIRM_APPLICANT_ONLY_OFFER: "dfsa_aa_pleaseconfirmthattheapplicantwillonlyoff",
        PLATFORM_INCLUDES_Q: "dfsa_aa_doestheplatformincludeanyofthefollowing",
        CONFIRM_ONLINE_PLATFORM: "dfsa_aa_pleaseconfirmthattheonlineinvestmentpla",
        TRADING_HOURS: "cr5f7_pleasestatebelowthetradinghoursofthep",
        PLATFORM_PRODUCT_INCLUSIONS: "cr5f7_platformproductinclusions",
        PROVIDE_EXPLANATION: "cr5f7_provideanexplanation"
    };

    // Option Set Values
    const VALUES = {
        // Boolean Yes/No
        YES: 1,
        NO: 0,

        // Review Table
        BOTH_SIDES: 612320002,

        // Products Will Be Provided
        PRODUCTS_OTHER: 612320005,

        // Funds Will Market
        FOREIGN_FUNDS: 612320000,

        // Advising/Arranging
        OVER_THE_COUNTER: 356960000,
        INVESTMENTS_OTHER_PRODUCTS: 356960001,
        CORPORATE_FINANCE: 356960002,
        OTHER: 356960003,

        // Who Will Develop
        DEVELOPED_IN_HOUSE: 612320000,
        DEVELOPED_BY_OTHERS: 612320001,

        // Corporate Finance Select
        CORP_OTHER: 612320003,

        // Platform Includes
        PLATFORM_OTHER: 612320004
    };

    // Section Names
    const SECTIONS = {
        LONG_TERM_INSURANCE: "Long_Term_Insurance",
        STRUCTURED_PRODUCTS: "Structured_Products",
        UNITS: "Units"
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
     * Sets visibility for a section
     */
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

    /**
     * Sets visibility for a subgrid
     */
    function setSubgridVisible(subgridName, isVisible) {
        var control = _formContext.getControl(subgridName);
        if (control && typeof control.setVisible === 'function') {
            control.setVisible(isVisible);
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
     * Checks if a multi-select has any selection from a list of values
     */
    function multiSelectContainsAny(fieldName, values) {
        var selectedValues = getFieldValue(fieldName);
        if (selectedValues && Array.isArray(selectedValues)) {
            return values.some(function(value) {
                return selectedValues.indexOf(value) !== -1;
            });
        }
        return false;
    }

    // ========================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ========================================

    /**
     * Rule 1: Review Table - Other Services
     * - 612320002 (Both sides): Show explanation
     */
    function handleReviewTable() {
        var value = getFieldValue(FIELDS.REVIEW_TABLE);
        var isBothSides = value == VALUES.BOTH_SIDES;

        setFieldVisible(FIELDS.EXPLAIN_OTHER_SERVICES, isBothSides);
    }

    /**
     * Rule 2: Structured Products
     * - Yes (1): Show origination details, confirm; Hide market by others related fields
     * - No (0): Hide origination details; Show market by others question
     */
    function handleStructuredProducts() {
        var value = getFieldValue(FIELDS.STRUCTURED_PRODUCTS);
        var isYes = value == VALUES.YES;

        if (isYes) {
            setFieldVisible(FIELDS.FURTHER_DETAILS_ORIGINATION, true);
            setFieldVisible(FIELDS.CONFIRM_APPLICANT_FIRM, true);
            setFieldVisible(FIELDS.MARKET_PRODUCTS_BY_OTHERS, false);
            setFieldVisible(FIELDS.PROPOSED_ACTIVITIES_MEET, false);
            setFieldVisible(FIELDS.SUITABILITY_ASSESSMENTS, false);
            setFieldVisible(FIELDS.STAFF_RELEVANT_KNOWLEDGE, false);
        } else {
            setFieldVisible(FIELDS.FURTHER_DETAILS_ORIGINATION, false);
            setFieldVisible(FIELDS.CONFIRM_APPLICANT_FIRM, false);
            setFieldVisible(FIELDS.MARKET_PRODUCTS_BY_OTHERS, true);
            // Trigger the market by others handler
            handleMarketProductsByOthers();
        }
    }

    /**
     * Rule 3: Market Products By Others
     * - Yes (1): Show 3 confirmation fields
     * - No (0): Hide them
     */
    function handleMarketProductsByOthers() {
        var value = getFieldValue(FIELDS.MARKET_PRODUCTS_BY_OTHERS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.PROPOSED_ACTIVITIES_MEET, isYes);
        setFieldVisible(FIELDS.SUITABILITY_ASSESSMENTS, isYes);
        setFieldVisible(FIELDS.STAFF_RELEVANT_KNOWLEDGE, isYes);
    }

    /**
     * Rule 4: Develop Own Products
     * - Yes (1): Show group funds, funds select, credit funds, subgrid, etc.
     * - No (0): Hide them
     */
    function handleDevelopOwnProducts() {
        var value = getFieldValue(FIELDS.DEVELOP_OWN_PRODUCTS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.MARKET_GROUP_FUNDS_Q, isYes);
        setFieldVisible(FIELDS.FUNDS_SELECT, isYes);
        setFieldVisible(FIELDS.MARKET_CREDIT_FUNDS, isYes);
        setSubgridVisible("Subgrid_new_1", isYes);
        setFieldVisible(FIELDS.SUPPORTING_DOC, isYes);

        if (isYes) {
            // Also evaluate credit funds handler
            handleMarketCreditFunds();
        } else {
            setFieldVisible(FIELDS.PROSPECTUS_INCLUDES, false);
        }
    }

    /**
     * Rule 5: Market Credit Funds
     * - Yes (1): Show prospectus field
     * - No (0): Hide it
     */
    function handleMarketCreditFunds() {
        var value = getFieldValue(FIELDS.MARKET_CREDIT_FUNDS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.PROSPECTUS_INCLUDES, isYes);
    }

    /**
     * Rule 6: Additional Comments
     * - Yes (1): Show comments text field
     * - No (0): Hide it
     */
    function handleAdditionalComments() {
        var value = getFieldValue(FIELDS.ADDITIONAL_COMMENTS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.ADDITIONAL_COMMENTS_TEXT, isYes);
    }

    /**
     * Rule 7: Intend to Prepare
     * - Yes (1): Show confirmation field
     * - No (0): Hide it
     */
    function handleIntendToPrepare() {
        var value = getFieldValue(FIELDS.INTEND_TO_PREPARE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.CONFIRM_APPLICANT_HAS_P, isYes);
    }

    /**
     * Rule 8: Products Will Be Provided (Multi-Select)
     * - If Other (612320005) selected: Show please specify
     */
    function handleProductsWillBeProvided() {
        var hasOther = multiSelectContains(FIELDS.PRODUCTS_WILL_BE_PROVIDE, VALUES.PRODUCTS_OTHER);

        setFieldVisible(FIELDS.PLEASE_SPECIFY, hasOther);
    }

    /**
     * Rule 9: Funds Will Market (Multi-Select)
     * - If Foreign Funds (612320000) selected: Show 2 compliance fields
     */
    function handleFundsWillMarket() {
        var hasForeignFunds = multiSelectContains(FIELDS.FUNDS_WILL_MARKET, VALUES.FOREIGN_FUNDS);

        setFieldVisible(FIELDS.FOREIGN_FUNDS_COMPLY, hasForeignFunds);
        setFieldVisible(FIELDS.CROSSBORDER_REQUIREMENTS, hasForeignFunds);
    }

    /**
     * Rule 10: Advising on Financial Products (Multi-Select)
     * - If Investments into other products (356960001): Show who will develop
     * - If Corporate finance (356960002): Show corporate finance select
     * - If Other (356960003): Show explanation
     */
    function handleAdvisingOnFinancial() {
        var hasInvestments = multiSelectContains(FIELDS.ADVISING_ON_FINANCIAL, VALUES.INVESTMENTS_OTHER_PRODUCTS);
        var hasCorporateFinance = multiSelectContains(FIELDS.ADVISING_ON_FINANCIAL, VALUES.CORPORATE_FINANCE);
        var hasOther = multiSelectContains(FIELDS.ADVISING_ON_FINANCIAL, VALUES.OTHER);

        // Also check Arranging Deals for investments into other products
        var hasInvestmentsArranging = multiSelectContains(FIELDS.ARRANGING_DEALS, VALUES.INVESTMENTS_OTHER_PRODUCTS);
        var hasCorporateArranging = multiSelectContains(FIELDS.ARRANGING_DEALS, VALUES.CORPORATE_FINANCE);

        setFieldVisible(FIELDS.WHO_WILL_DEVELOP_Q, hasInvestments || hasInvestmentsArranging);
        setFieldVisible(FIELDS.CORPORATE_FINANCE_SELECT_Q, hasCorporateFinance || hasCorporateArranging);
        setFieldVisible(FIELDS.EXPLAIN_ADVISING, hasOther);

        // If showing who will develop, evaluate it
        if (hasInvestments || hasInvestmentsArranging) {
            handleWhoWillDevelop();
        } else {
            // Hide all dependent fields
            setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, false);
            setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, false);
            setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, false);
        }

        // If showing corporate finance select, evaluate it
        if (hasCorporateFinance || hasCorporateArranging) {
            handleCorporateFinanceSelect();
        } else {
            setFieldVisible(FIELDS.EXPLAIN_OTHER_CORPORATE, false);
        }
    }

    /**
     * Rule 11: Arranging Deals in Investments (Multi-Select)
     * - If Other (356960003): Show explanation
     * Note: Investments and Corporate Finance are handled together with Advising
     */
    function handleArrangingDeals() {
        var hasOther = multiSelectContains(FIELDS.ARRANGING_DEALS, VALUES.OTHER);

        setFieldVisible(FIELDS.EXPLAIN_ARRANGING, hasOther);

        // Re-evaluate combined logic
        handleAdvisingOnFinancial();
    }

    /**
     * Rule 12: Who Will Develop Products (Multi-Select)
     * - If Developed in house (612320000): Show in-house fields
     * - If Developed by others (612320001): Show by-others fields
     * - If both: Show all
     */
    function handleWhoWillDevelop() {
        var hasInHouse = multiSelectContains(FIELDS.WHO_WILL_DEVELOP, VALUES.DEVELOPED_IN_HOUSE);
        var hasByOthers = multiSelectContains(FIELDS.WHO_WILL_DEVELOP, VALUES.DEVELOPED_BY_OTHERS);

        if (hasInHouse && hasByOthers) {
            // Both selected - show all
            setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, true);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, true);
            setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, true);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, true);
            setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, true);
        } else if (hasInHouse) {
            setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, true);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, true);
            setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, false);
            setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, false);
        } else if (hasByOthers) {
            setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, false);
            setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, true);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, true);
            setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, true);
        } else {
            // Neither selected - hide all
            setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, false);
            setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, false);
            setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, false);
            setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, false);
        }
    }

    /**
     * Rule 13: Corporate Finance Select (Multi-Select)
     * - If Other (612320003): Show explanation
     */
    function handleCorporateFinanceSelect() {
        var hasOther = multiSelectContains(FIELDS.CORPORATE_FINANCE_SELECT, VALUES.CORP_OTHER);

        setFieldVisible(FIELDS.EXPLAIN_OTHER_CORPORATE, hasOther);
    }

    /**
     * Rule 14: Online Investment Platforms
     * - Yes (1): Show platform-related fields
     * - No (0): Hide them
     */
    function handleOnlineInvestmentPlatforms() {
        var value = getFieldValue(FIELDS.ONLINE_INVESTMENT_PLATFORMS);
        var isYes = value == VALUES.YES;

        if (isYes) {
            setFieldVisible(FIELDS.CONFIRM_APPLICANT_ONLY_OFFER, true);
            setFieldVisible(FIELDS.PLATFORM_INCLUDES_Q, true);
            setFieldVisible(FIELDS.CONFIRM_ONLINE_PLATFORM, true);
            setFieldVisible(FIELDS.TRADING_HOURS, true);
            // Evaluate platform includes
            handlePlatformIncludes();
        } else {
            setFieldVisible(FIELDS.CONFIRM_APPLICANT_ONLY_OFFER, false);
            setFieldVisible(FIELDS.PLATFORM_INCLUDES_Q, false);
            setFieldVisible(FIELDS.PLATFORM_PRODUCT_INCLUSIONS, false);
            setFieldVisible(FIELDS.PROVIDE_EXPLANATION, false);
            setFieldVisible(FIELDS.CONFIRM_ONLINE_PLATFORM, false);
            setFieldVisible(FIELDS.TRADING_HOURS, false);
        }
    }

    /**
     * Rule 15: Platform Includes (Multi-Select)
     * - If Other (612320004): Show platform product inclusions and explanation
     * - If any of 612320000-612320003: Show explanation only
     */
    function handlePlatformIncludes() {
        var hasOther = multiSelectContains(FIELDS.PLATFORM_INCLUDES, VALUES.PLATFORM_OTHER);
        var hasAnyOption = multiSelectContainsAny(FIELDS.PLATFORM_INCLUDES, [612320000, 612320001, 612320002, 612320003]);

        if (hasOther) {
            setFieldVisible(FIELDS.PLATFORM_PRODUCT_INCLUSIONS, true);
            setFieldVisible(FIELDS.PROVIDE_EXPLANATION, true);
        } else if (hasAnyOption) {
            setFieldVisible(FIELDS.PLATFORM_PRODUCT_INCLUSIONS, false);
            setFieldVisible(FIELDS.PROVIDE_EXPLANATION, true);
        } else {
            setFieldVisible(FIELDS.PLATFORM_PRODUCT_INCLUSIONS, false);
            setFieldVisible(FIELDS.PROVIDE_EXPLANATION, false);
        }
    }

    // ========================================
    // INITIALIZATION FUNCTIONS
    // ========================================

    /**
     * Hides all conditional fields on load
     */
    function hideAllConditionalFields() {
        // Review Table
        setFieldVisible(FIELDS.EXPLAIN_OTHER_SERVICES, false);

        // Structured Products related
        setFieldVisible(FIELDS.FURTHER_DETAILS_ORIGINATION, false);
        setFieldVisible(FIELDS.CONFIRM_APPLICANT_FIRM, false);
        setFieldVisible(FIELDS.PROPOSED_ACTIVITIES_MEET, false);
        setFieldVisible(FIELDS.SUITABILITY_ASSESSMENTS, false);
        setFieldVisible(FIELDS.STAFF_RELEVANT_KNOWLEDGE, false);

        // Develop Own Products related
        setFieldVisible(FIELDS.MARKET_GROUP_FUNDS_Q, false);
        setFieldVisible(FIELDS.FUNDS_SELECT, false);
        setFieldVisible(FIELDS.MARKET_CREDIT_FUNDS, false);
        setSubgridVisible("Subgrid_new_1", false);
        setFieldVisible(FIELDS.PROSPECTUS_INCLUDES, false);
        setFieldVisible(FIELDS.SUPPORTING_DOC, false);

        // Additional Comments
        setFieldVisible(FIELDS.ADDITIONAL_COMMENTS_TEXT, false);

        // Intend to Prepare
        setFieldVisible(FIELDS.CONFIRM_APPLICANT_HAS_P, false);

        // Products Multi-Select
        setFieldVisible(FIELDS.PLEASE_SPECIFY, false);

        // Funds Multi-Select
        setFieldVisible(FIELDS.FOREIGN_FUNDS_COMPLY, false);
        setFieldVisible(FIELDS.CROSSBORDER_REQUIREMENTS, false);

        // Advising/Arranging Multi-Select
        setFieldVisible(FIELDS.WHO_WILL_DEVELOP_Q, false);
        setFieldVisible(FIELDS.CORPORATE_FINANCE_SELECT_Q, false);
        setFieldVisible(FIELDS.EXPLAIN_ADVISING, false);
        setFieldVisible(FIELDS.EXPLAIN_ARRANGING, false);

        // Who Will Develop
        setFieldVisible(FIELDS.DEVELOPED_IN_HOUSE, false);
        setFieldVisible(FIELDS.CONFIRM_PRODUCT_IN_HOUSE, false);
        setFieldVisible(FIELDS.DEVELOPED_BY_OTHERS, false);
        setFieldVisible(FIELDS.CONFIRM_PRODUCT_BY_OTHERS, false);
        setFieldVisible(FIELDS.CORPORATE_FINANCE_ACTIVITIES, false);

        // Corporate Finance
        setFieldVisible(FIELDS.EXPLAIN_OTHER_CORPORATE, false);

        // Online Investment Platforms
        setFieldVisible(FIELDS.CONFIRM_APPLICANT_ONLY_OFFER, false);
        setFieldVisible(FIELDS.PLATFORM_INCLUDES_Q, false);
        setFieldVisible(FIELDS.PLATFORM_PRODUCT_INCLUSIONS, false);
        setFieldVisible(FIELDS.PROVIDE_EXPLANATION, false);
        setFieldVisible(FIELDS.CONFIRM_ONLINE_PLATFORM, false);
        setFieldVisible(FIELDS.TRADING_HOURS, false);
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers() {
        var fieldHandlerMap = {
            [FIELDS.REVIEW_TABLE]: handleReviewTable,
            [FIELDS.STRUCTURED_PRODUCTS]: handleStructuredProducts,
            [FIELDS.MARKET_PRODUCTS_BY_OTHERS]: handleMarketProductsByOthers,
            [FIELDS.DEVELOP_OWN_PRODUCTS]: handleDevelopOwnProducts,
            [FIELDS.MARKET_CREDIT_FUNDS]: handleMarketCreditFunds,
            [FIELDS.ADDITIONAL_COMMENTS]: handleAdditionalComments,
            [FIELDS.INTEND_TO_PREPARE]: handleIntendToPrepare,
            [FIELDS.PRODUCTS_WILL_BE_PROVIDE]: handleProductsWillBeProvided,
            [FIELDS.FUNDS_WILL_MARKET]: handleFundsWillMarket,
            [FIELDS.ADVISING_ON_FINANCIAL]: handleAdvisingOnFinancial,
            [FIELDS.ARRANGING_DEALS]: handleArrangingDeals,
            [FIELDS.WHO_WILL_DEVELOP]: handleWhoWillDevelop,
            [FIELDS.CORPORATE_FINANCE_SELECT]: handleCorporateFinanceSelect,
            [FIELDS.ONLINE_INVESTMENT_PLATFORMS]: handleOnlineInvestmentPlatforms,
            [FIELDS.PLATFORM_INCLUDES]: handlePlatformIncludes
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
        handleReviewTable();
        handleStructuredProducts();
        handleMarketProductsByOthers();
        handleDevelopOwnProducts();
        handleMarketCreditFunds();
        handleAdditionalComments();
        handleIntendToPrepare();
        handleProductsWillBeProvided();
        handleFundsWillMarket();
        handleAdvisingOnFinancial();
        handleArrangingDeals();
        handleWhoWillDevelop();
        handleCorporateFinanceSelect();
        handleOnlineInvestmentPlatforms();
        handlePlatformIncludes();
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

        console.log("AdvisingArrangingFormHandler: Initializing...");

        // Hide all conditional fields first
        hideAllConditionalFields();

        // Register event handlers
        registerEventHandlers();

        // Evaluate current visibility state
        evaluateAllVisibility();

        console.log("AdvisingArrangingFormHandler: Initialization complete.");
    }

    // Expose public methods
    return {
        onLoad: onLoad,
        handleReviewTable: handleReviewTable,
        handleStructuredProducts: handleStructuredProducts,
        handleMarketProductsByOthers: handleMarketProductsByOthers,
        handleDevelopOwnProducts: handleDevelopOwnProducts,
        handleMarketCreditFunds: handleMarketCreditFunds,
        handleAdditionalComments: handleAdditionalComments,
        handleIntendToPrepare: handleIntendToPrepare,
        handleProductsWillBeProvided: handleProductsWillBeProvided,
        handleFundsWillMarket: handleFundsWillMarket,
        handleAdvisingOnFinancial: handleAdvisingOnFinancial,
        handleArrangingDeals: handleArrangingDeals,
        handleWhoWillDevelop: handleWhoWillDevelop,
        handleCorporateFinanceSelect: handleCorporateFinanceSelect,
        handleOnlineInvestmentPlatforms: handleOnlineInvestmentPlatforms,
        handlePlatformIncludes: handlePlatformIncludes
    };
})();

