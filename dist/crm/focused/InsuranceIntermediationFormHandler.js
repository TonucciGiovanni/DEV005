/**
 * InsuranceIntermediationFormHandler.js
 * CRM Web Resource for General Requirements Form - Step 2.5 Insurance Intermediation & Management
 * 
 * This handler implements show/hide logic for the Insurance Intermediation focused questions.
 * Attach to: General Requirements Form (cr5f7_aborequestforservices)
 * Event: OnLoad - InsuranceIntermediationFormHandler.onLoad
 */

var InsuranceIntermediationFormHandler = (function () {
    "use strict";

    // ========================================
    // FIELD CONSTANTS
    // ========================================

    const FIELDS = {
        // Trigger Fields - Yes/No
        ADVISING_ARRANGING_RIGHTS: "dfsa_withrespecttoadvisingonorarrangingrightsun",
        RATIONALE_DOCUMENTED: "dfsa_istheaboverationaleformallydocumentedinyour",
        ELIGIBLE_BANK_IDENTIFIED: "dfsa_haveyouidentifiedaneligiblebankwhereyouwil",
        ARRANGEMENTS_MADE: "dfsa_havearrangementsbeenmadeforproducinganinsur",
        STAFF_RECRUITED: "dfsa_haveappropriatestaffbeenrecruited",
        INSURANCE_AGENCY_AGREEMENTS: "dfsa_willyouenterintoinsuranceagencyagreements",

        // Trigger Fields - Multi-Select
        INTERMEDIATION_CLASSES: "dfsa_pleasetickthosethatapplytostatewhichclasse",
        MANAGEMENT_ACTIVITIES: "dfsa_pleasetickthosethatapplytoshowifyouwillb",
        MANAGEMENT_CLASSES: "dfsa_pleasetickthosethatapplytoclarifywhichclas",

        // Conditional Fields - Intermediation Classes
        FURTHER_DETAILS_INTERMEDIATION: "dfsa_pleaseprovidefurtherdetails",

        // Conditional Fields - Long Term Insurance
        LONG_TERM_DESCRIPTION: "dfsa_pleaseprovideadescriptionoftheirexpertise",

        // Conditional Fields - Holding Insurance Monies
        EXPLAIN_RATIONALE: "dfsa_pleasefullyexplaintherationaleforseekingah",
        EXPLAIN_NOT_DOCUMENTED: "dfsa_pleaseexplainwhyaboverationalefullydocumente",
        BANK_DETAILS: "dfsa_pleaseprovidedetailsofthebankandaccount",
        EXPLAIN_NO_BANK: "dfsa_pleaseexplainwhyaneligiblebankhasnotbeeni",
        AUDITOR_DETAILS: "dfsa_pleaseprovidedetailsoftheauditor",
        EXPLAIN_NO_AUDITOR: "dfsa_pleaseprovideanexplanation",
        RECRUITMENT_OVERVIEW: "dfsa_pleaseprovideanoverviewoftherecruitmentproc",
        EXPLAIN_NO_STAFF: "dfsa_pleaseprovideanexplanationandindicationupon",
        STAFF_TRAINING: "dfsa_pleasebrieflydescribehowstaffwillbetrained",
        SENIOR_MGMT_RESPONSIBILITIES: "dfsa_brieflydescribeseniormanagementsresponsibilit",

        // Conditional Fields - Management Activities
        PRICING_DETAILS: "dfsa_pleaseprovidedetailsoftheproposedpricingact",
        CLAIMS_DETAILS: "dfsa_pleaseprovidedetailsoftheproposedclaimsmana",
        PLACEMENT_DETAILS: "dfsa_pleaseprovidedetailsoftheproposedplacement",
        UNDERWRITING_DETAILS: "dfsa_pleaseprovidedetailsoftheproposeunderwriting",
        ONGOING_SERVICES_DETAILS: "dfsa_pleaseprovidedetailsoftheproposedprovidinga",

        // Conditional Fields - Management Classes
        FURTHER_DETAILS_MANAGEMENT: "dfsa_pleaseprovidefurtherdetailsinsurancemanagemen"
    };

    // Option Set Values
    const VALUES = {
        // Boolean Yes/No
        YES: 1,
        NO: 0,

        // Intermediation/Management Classes - "Other"
        OTHER: 356960002,

        // Management Activities
        PRICING: 356960000,
        CLAIMS_MANAGEMENT: 356960001,
        PLACEMENT: 356960002,
        UNDERWRITING: 356960003,
        ONGOING_SERVICES: 356960004
    };

    // Section Names
    const SECTIONS = {
        INSURANCE_INTERMEDIATION: "Insurance_Intermediation",
        INSURANCE_MANAGEMENT: "Insurance_Management",
        HOLDING_INSURANCE_MONIES: "Holding_Insurance_Monies",
        LONG_TERM_INSURANCE: "Long_Term_Insurance_Endorsement"
    };

    // Subgrid Names
    const SUBGRIDS = {
        INSURANCE_AGENCY: "Insurer_Intermediation_Subgrid1"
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

    // ========================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ========================================

    /**
     * Rule 1: Intermediation Classes - Other
     * - If 356960002 (Other) selected: Show further details
     */
    function handleIntermediationClasses() {
        var hasOther = multiSelectContains(FIELDS.INTERMEDIATION_CLASSES, VALUES.OTHER);

        setFieldVisible(FIELDS.FURTHER_DETAILS_INTERMEDIATION, hasOther);
    }

    /**
     * Rule 2: Advising/Arranging Rights Under
     * - Yes (1): Show description field
     * - No (0): Hide it
     */
    function handleAdvisingArrangingRights() {
        var value = getFieldValue(FIELDS.ADVISING_ARRANGING_RIGHTS);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.LONG_TERM_DESCRIPTION, isYes);
    }

    /**
     * Rule 3: Rationale Documented
     * - Yes (1): Hide explanation
     * - No (0): Show explanation
     */
    function handleRationaleDocumented() {
        var value = getFieldValue(FIELDS.RATIONALE_DOCUMENTED);
        var isNo = value == VALUES.NO;

        setFieldVisible(FIELDS.EXPLAIN_NOT_DOCUMENTED, isNo);
    }

    /**
     * Rule 4: Eligible Bank Identified
     * - Yes (1): Show bank details; Hide explanation
     * - No (0): Hide bank details; Show explanation
     */
    function handleEligibleBankIdentified() {
        var value = getFieldValue(FIELDS.ELIGIBLE_BANK_IDENTIFIED);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.BANK_DETAILS, isYes);
        setFieldVisible(FIELDS.EXPLAIN_NO_BANK, !isYes);
    }

    /**
     * Rule 5: Arrangements Made for Insurance
     * - Yes (1): Show auditor details; Hide explanation
     * - No (0): Hide auditor details; Show explanation
     */
    function handleArrangementsMade() {
        var value = getFieldValue(FIELDS.ARRANGEMENTS_MADE);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.AUDITOR_DETAILS, isYes);
        setFieldVisible(FIELDS.EXPLAIN_NO_AUDITOR, !isYes);
    }

    /**
     * Rule 6: Staff Recruited
     * - Yes (1): Show recruitment overview; Hide explanation
     * - No (0): Hide overview; Show explanation
     */
    function handleStaffRecruited() {
        var value = getFieldValue(FIELDS.STAFF_RECRUITED);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.RECRUITMENT_OVERVIEW, isYes);
        setFieldVisible(FIELDS.EXPLAIN_NO_STAFF, !isYes);
    }

    /**
     * Rule 7: Management Activities (Multi-Select)
     * - Each option shows its corresponding detail field
     */
    function handleManagementActivities() {
        var hasPricing = multiSelectContains(FIELDS.MANAGEMENT_ACTIVITIES, VALUES.PRICING);
        var hasClaims = multiSelectContains(FIELDS.MANAGEMENT_ACTIVITIES, VALUES.CLAIMS_MANAGEMENT);
        var hasPlacement = multiSelectContains(FIELDS.MANAGEMENT_ACTIVITIES, VALUES.PLACEMENT);
        var hasUnderwriting = multiSelectContains(FIELDS.MANAGEMENT_ACTIVITIES, VALUES.UNDERWRITING);
        var hasOngoingServices = multiSelectContains(FIELDS.MANAGEMENT_ACTIVITIES, VALUES.ONGOING_SERVICES);

        setFieldVisible(FIELDS.PRICING_DETAILS, hasPricing);
        setFieldVisible(FIELDS.CLAIMS_DETAILS, hasClaims);
        setFieldVisible(FIELDS.PLACEMENT_DETAILS, hasPlacement);
        setFieldVisible(FIELDS.UNDERWRITING_DETAILS, hasUnderwriting);
        setFieldVisible(FIELDS.ONGOING_SERVICES_DETAILS, hasOngoingServices);
    }

    /**
     * Rule 8: Management Classes - Other
     * - If 356960002 (Other) selected: Show further details
     */
    function handleManagementClasses() {
        var hasOther = multiSelectContains(FIELDS.MANAGEMENT_CLASSES, VALUES.OTHER);

        setFieldVisible(FIELDS.FURTHER_DETAILS_MANAGEMENT, hasOther);
    }

    /**
     * Rule 9: Insurance Agency Agreements
     * - Yes (1): Show Insurance Agency subgrid
     * - No (0): Hide it
     */
    function handleInsuranceAgencyAgreements() {
        var value = getFieldValue(FIELDS.INSURANCE_AGENCY_AGREEMENTS);
        var isYes = value == VALUES.YES;

        setSubgridVisible(SUBGRIDS.INSURANCE_AGENCY, isYes);
    }

    // ========================================
    // INITIALIZATION FUNCTIONS
    // ========================================

    /**
     * Hides all conditional fields on load
     */
    function hideAllConditionalFields() {
        // Intermediation Classes
        setFieldVisible(FIELDS.FURTHER_DETAILS_INTERMEDIATION, false);

        // Long Term Insurance
        setFieldVisible(FIELDS.LONG_TERM_DESCRIPTION, false);

        // Holding Insurance Monies
        setFieldVisible(FIELDS.EXPLAIN_NOT_DOCUMENTED, false);
        setFieldVisible(FIELDS.BANK_DETAILS, false);
        setFieldVisible(FIELDS.EXPLAIN_NO_BANK, false);
        setFieldVisible(FIELDS.AUDITOR_DETAILS, false);
        setFieldVisible(FIELDS.EXPLAIN_NO_AUDITOR, false);
        setFieldVisible(FIELDS.RECRUITMENT_OVERVIEW, false);
        setFieldVisible(FIELDS.EXPLAIN_NO_STAFF, false);

        // Management Activities
        setFieldVisible(FIELDS.PRICING_DETAILS, false);
        setFieldVisible(FIELDS.CLAIMS_DETAILS, false);
        setFieldVisible(FIELDS.PLACEMENT_DETAILS, false);
        setFieldVisible(FIELDS.UNDERWRITING_DETAILS, false);
        setFieldVisible(FIELDS.ONGOING_SERVICES_DETAILS, false);

        // Management Classes
        setFieldVisible(FIELDS.FURTHER_DETAILS_MANAGEMENT, false);

        // Subgrids
        setSubgridVisible(SUBGRIDS.INSURANCE_AGENCY, false);
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers() {
        var fieldHandlerMap = {
            [FIELDS.INTERMEDIATION_CLASSES]: handleIntermediationClasses,
            [FIELDS.ADVISING_ARRANGING_RIGHTS]: handleAdvisingArrangingRights,
            [FIELDS.RATIONALE_DOCUMENTED]: handleRationaleDocumented,
            [FIELDS.ELIGIBLE_BANK_IDENTIFIED]: handleEligibleBankIdentified,
            [FIELDS.ARRANGEMENTS_MADE]: handleArrangementsMade,
            [FIELDS.STAFF_RECRUITED]: handleStaffRecruited,
            [FIELDS.MANAGEMENT_ACTIVITIES]: handleManagementActivities,
            [FIELDS.MANAGEMENT_CLASSES]: handleManagementClasses,
            [FIELDS.INSURANCE_AGENCY_AGREEMENTS]: handleInsuranceAgencyAgreements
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
        handleIntermediationClasses();
        handleAdvisingArrangingRights();
        handleRationaleDocumented();
        handleEligibleBankIdentified();
        handleArrangementsMade();
        handleStaffRecruited();
        handleManagementActivities();
        handleManagementClasses();
        handleInsuranceAgencyAgreements();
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

        console.log("InsuranceIntermediationFormHandler: Initializing...");

        // Hide all conditional fields first
        hideAllConditionalFields();

        // Register event handlers
        registerEventHandlers();

        // Evaluate current visibility state
        evaluateAllVisibility();

        console.log("InsuranceIntermediationFormHandler: Initialization complete.");
    }

    // Expose public methods
    return {
        onLoad: onLoad,
        handleIntermediationClasses: handleIntermediationClasses,
        handleAdvisingArrangingRights: handleAdvisingArrangingRights,
        handleRationaleDocumented: handleRationaleDocumented,
        handleEligibleBankIdentified: handleEligibleBankIdentified,
        handleArrangementsMade: handleArrangementsMade,
        handleStaffRecruited: handleStaffRecruited,
        handleManagementActivities: handleManagementActivities,
        handleManagementClasses: handleManagementClasses,
        handleInsuranceAgencyAgreements: handleInsuranceAgencyAgreements
    };
})();

