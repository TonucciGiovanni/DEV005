/**
 * IslamicEndorsementFormHandler.js
 * CRM Web Resource for General Requirements Form - Step 2.3 Islamic Endorsement
 * 
 * This handler implements show/hide logic for the Islamic Endorsement focused questions.
 * Attach to: General Requirements Form (cr5f7_aborequestforservices)
 * Event: OnLoad - IslamicEndorsementFormHandler.onLoad
 */

var IslamicEndorsementFormHandler = (function () {
    "use strict";

    // ========================================
    // FIELD CONSTANTS
    // ========================================

    const FIELDS = {
        // Trigger Fields
        TYPE_OF_ENDORSEMENT: "dfsa_ie_whattypeofislamicendorsementisrequired",
        HAS_EXPERIENCE: "dfsa_ie_doesthefirmorgrouphaveexperienceofcondu",
        CONSULTANCY_PROVIDE_SSB: "dfsa_ie_willaconsultancyprovideashariasupervisor",
        DOCUMENTED_ASSESSMENT: "dfsa_ie_hasadocumentedassessmentbeenundertakent",
        CONFIRM_NO_MEMBER_CONFLICT: "dfsa_ie_pleaseconfirmthatnomemberofthesharia",
        CONFIRM_POLICY_MANUAL: "dfsa_ie_pleaseconfirmthatatthepointo",
        OTHER_MGMT_INFO: "dfsa_ie_willanyothermanagementinformationbecollec",
        SSB_INVOLVEMENT: "dfsa_ie_willtheshariasupervisoryboardhaveanyi",
        SSB_INVOLVEMENT_WHERE: "dfsa_ie_pleaseselectwheretheshariasupervisory",
        WRITTEN_MARKETING_POLICIES: "dfsa_ie_willwrittenpoliciesproceduresensuremar",
        SSB_APPROVED_SHARIA: "dfsa_ie_hasthessbapprovedtheshariaaspectsoft",
        COMPLIANCE_INDIVIDUAL: "dfsa_ie_pleaseconfirmthereisacomplianceindividu",
        SPECIFIC_SECTORS: "dfsa_ie_pleaseselectifanyofthespecificsectorsli",

        // Conditional Fields - Type of Endorsement
        CONSTITUTIONAL_DOCS: "dfsa_ie_constitutionaldocumentsstatethattheentire",
        AUDITED_SEPARATELY: "dfsa_ie_islamicfinancialbusinesscanbeauditedsepar",
        RELEVANT_DISCLOSURES: "dfsa_ie_relevantdisclosureswillbemadeifislamicfu",
        SYSTEMS_CONTROLS_SEPARATE: "dfsa_ie_systemsandcontrolswillbeinplacetosepara",

        // Conditional Fields - Experience
        YEARS_EXPERIENCE: "dfsa_ie_howmanyyearsexperiencedoesthefirmorgrou",
        OVERVIEW_EXPERIENCE: "dfsa_ie_pleaseprovideanoverviewofexperience",
        EXPLAIN_NO_EXPERIENCE: "dfsa_ie_pleaseprovideadetailedexplanationofhowis",

        // Conditional Fields - Consultancy/SSB
        CONSULTANCY_DETAILS: "dfsa_ie_pleaseprovidedetailsoftheconsultancy",
        PROPOSED_SHARIA_NAMES: "dfsa_ie_pleaselistthenamesoftheproposedsharia",

        // Conditional Fields - Documented Assessment
        EXPLAIN_WHY_NOT_CONDUCTED: "dfsa_ie_pleaseexplainwhythishasnotbeenconducted",
        EXPLAIN_ASSESSMENT: "dfsa_ie_pleaseprovideadetailedexplanationthatshou",

        // Conditional Fields - Conflict
        EXPLAIN_CONFLICT: "dfsa_ie_34_pleaseprovideadetailedexplanation",

        // Conditional Fields - Other Management Info
        EXPLAIN_OTHER_MGMT_INFO: "dfsa_ie_pleaseprovideanexplanation_willanyotherma",

        // Conditional Fields - SSB Involvement
        DESCRIBE_INVOLVEMENT: "dfsa_ie_pleasedescribehowthisinvolvementwillbema",
        EXPLAIN_OTHER_INVOLVEMENT: "dfsa_ie_pleaseexplain",

        // Conditional Fields - Compliance
        EXPLAIN_WRITTEN_POLICIES: "dfsa_ie_pleaseprovideadetailedexplanation_writtenp",
        EXPLAIN_SSB_NOT_APPROVED: "dfsa_ie_pleasespecify_hasthessbapprovedthesharia",
        EXPLAIN_COMPLIANCE_INDIVIDUAL: "dfsa_ie_pleaseprovideadetailedexplanationoftheev",

        // Conditional Fields - Profit Sharing Section
        PSIA_PRIOR_TO_MANAGING: "dfsa_ie_theauthorisedfirmwillpriortomanagingap",
        PSIA_COB_SECTION: "dfsa_ie_inadditiontomattersreferredtoincobsecti",
        PSIA_COB_REQUIREMENTS: "dfsa_ie_inadditiontotherequirementsofcobsection",
        PSIA_MANAGES: "dfsa_ie_whereanauthorisedfirmmanagesapsiaitsis",
        PSIA_CONTRACT: "dfsa_ie_unlessclearlyexpressedinthecontractbetwee",
        PSIA_FLOWCHART: "dfsa_ie_pleaseattachaflowchartidentifyingtheunder",

        // Conditional Fields - Takaful Insurance Section
        TAKAFUL_CONTRACTS: "dfsa_is_thenatureofthecontractsbetweenthetakeful",
        TAKAFUL_FEES: "dfsa_is_themethodofcalculationofanyffesorshare",
        TAKAFUL_SURPLUSES: "dfsa_is_thebasisonwhichanysurplusesinthetakeful",
        TAKAFUL_FLOWCHART: "dfsa_pleaseattachaflowchartidentifyingtheunderlyi",

        // Conditional Fields - Asset Management Section
        ASSET_INVESTMENT_STRATEGY: "dfsa_theinvestmentstrategyandinvestmentselections",
        ASSET_SYSTEMS_CONTROLS: "dfsa_thefirmwillestablishandmaintainsystemsandc"
    };

    // Option Set Values
    const VALUES = {
        // Type of Islamic Endorsement
        FULL_ISLAMIC_INSTITUTION: 356960000,
        ISLAMIC_WINDOW: 356960001,

        // Boolean Yes/No
        YES: 1,
        NO: 0,

        // Compliance Individual (optionset)
        COMPLIANCE_NO: 356960000,
        COMPLIANCE_YES: 356960001,

        // SSB Involvement Where (multi-select)
        CLIENTS: 612320000,
        PRODUCTS: 612320001,
        DISTRIBUTION: 612320002,
        OTHER: 612320003,

        // Specific Sectors (multi-select)
        PROFIT_SHARING: 612320000,
        TAKAFUL_INSURANCE: 612320001,
        ASSET_MANAGEMENT: 612320002
    };

    // Section Names
    const SECTIONS = {
        TAKAFUL_INSURANCE: "Takaful_Insurance",
        PROFIT_SHARING: "Profit_Sharing_Investment_Accounts",
        ASSET_MANAGEMENT: "Asset_Management"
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
     * Rule 1: Type of Islamic Endorsement
     * - 356960000 (Full Islamic): Show constitutional docs
     * - 356960001 (Islamic Window): Show audited separately, disclosures, systems/controls
     */
    function handleTypeOfEndorsement() {
        var value = getFieldValue(FIELDS.TYPE_OF_ENDORSEMENT);

        // Hide all conditional fields first
        setFieldVisible(FIELDS.CONSTITUTIONAL_DOCS, false);
        setFieldVisible(FIELDS.AUDITED_SEPARATELY, false);
        setFieldVisible(FIELDS.RELEVANT_DISCLOSURES, false);
        setFieldVisible(FIELDS.SYSTEMS_CONTROLS_SEPARATE, false);

        if (value == VALUES.FULL_ISLAMIC_INSTITUTION) {
            setFieldVisible(FIELDS.CONSTITUTIONAL_DOCS, true);
        } else if (value == VALUES.ISLAMIC_WINDOW) {
            setFieldVisible(FIELDS.AUDITED_SEPARATELY, true);
            setFieldVisible(FIELDS.RELEVANT_DISCLOSURES, true);
            setFieldVisible(FIELDS.SYSTEMS_CONTROLS_SEPARATE, true);
        }
    }

    /**
     * Rule 2: Experience of Conducting Islamic Financial Business
     * - Yes (1): Show years, overview; Hide explanation
     * - No (0): Hide years, overview; Show explanation
     */
    function handleExperience() {
        var value = getFieldValue(FIELDS.HAS_EXPERIENCE);

        if (value == VALUES.YES) {
            setFieldVisible(FIELDS.YEARS_EXPERIENCE, true);
            setFieldVisible(FIELDS.OVERVIEW_EXPERIENCE, true);
            setFieldVisible(FIELDS.EXPLAIN_NO_EXPERIENCE, false);
        } else {
            setFieldVisible(FIELDS.YEARS_EXPERIENCE, false);
            setFieldVisible(FIELDS.OVERVIEW_EXPERIENCE, false);
            setFieldVisible(FIELDS.EXPLAIN_NO_EXPERIENCE, true);
        }
    }

    /**
     * Rule 3: Will a consultancy provide Sharia Supervisory Board
     * - Yes (1): Show consultancy details, proposed names
     * - No (0): Hide these fields
     */
    function handleConsultancy() {
        var value = getFieldValue(FIELDS.CONSULTANCY_PROVIDE_SSB);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.CONSULTANCY_DETAILS, isYes);
        setFieldVisible(FIELDS.PROPOSED_SHARIA_NAMES, isYes);
    }

    /**
     * Rule 4: Documented Assessment
     * - Yes (1): Show explanation; Hide why not conducted
     * - No (0): Show why not conducted; Hide explanation
     * - Null: Hide both
     */
    function handleDocumentedAssessment() {
        var value = getFieldValue(FIELDS.DOCUMENTED_ASSESSMENT);

        if (value == VALUES.YES) {
            setFieldVisible(FIELDS.EXPLAIN_ASSESSMENT, true);
            setFieldVisible(FIELDS.EXPLAIN_WHY_NOT_CONDUCTED, false);
        } else if (value == VALUES.NO) {
            setFieldVisible(FIELDS.EXPLAIN_ASSESSMENT, false);
            setFieldVisible(FIELDS.EXPLAIN_WHY_NOT_CONDUCTED, true);
        } else {
            setFieldVisible(FIELDS.EXPLAIN_ASSESSMENT, false);
            setFieldVisible(FIELDS.EXPLAIN_WHY_NOT_CONDUCTED, false);
        }
    }

    /**
     * Rule 5: Confirm no member of Sharia board is conflict
     * - Yes (1): Hide explanation
     * - No (0): Show explanation
     */
    function handleMemberConflict() {
        var value = getFieldValue(FIELDS.CONFIRM_NO_MEMBER_CONFLICT);
        var isNo = value == VALUES.NO;

        setFieldVisible(FIELDS.EXPLAIN_CONFLICT, isNo);
    }

    /**
     * Rule 6: Confirm policy manual at point of licensing
     * - Yes (1): Hide explanation (next row)
     * - No (0): Show explanation
     * Note: Need to identify the actual "next row" field
     */
    function handlePolicyManual() {
        // This rule references "next row" which is ambiguous
        // Implement if specific field is identified
        // For now, this is a placeholder
    }

    /**
     * Rule 7: Other Management Information
     * - Yes (1): Show explanation field
     * - No (0): Hide explanation field
     */
    function handleOtherManagementInfo() {
        var value = getFieldValue(FIELDS.OTHER_MGMT_INFO);
        var isYes = value == VALUES.YES;

        setFieldVisible(FIELDS.EXPLAIN_OTHER_MGMT_INFO, isYes);
    }

    /**
     * Rule 8: SSB Involvement
     * - Yes (1): Show involvement dropdown
     *   - If Clients/Products/Distribution selected: Show describe field
     *   - If Other selected: Show explain field
     * - No (0): Hide all related fields
     */
    function handleSSBInvolvement() {
        var isYes = getFieldValue(FIELDS.SSB_INVOLVEMENT) == VALUES.YES;

        if (!isYes) {
            setFieldVisible(FIELDS.SSB_INVOLVEMENT_WHERE, false);
            setFieldVisible(FIELDS.DESCRIBE_INVOLVEMENT, false);
            setFieldVisible(FIELDS.EXPLAIN_OTHER_INVOLVEMENT, false);
            return;
        }

        // Show the dropdown
        setFieldVisible(FIELDS.SSB_INVOLVEMENT_WHERE, true);

        // Check multi-select values
        var hasClientProductsDist = multiSelectContains(FIELDS.SSB_INVOLVEMENT_WHERE, VALUES.CLIENTS) ||
                                    multiSelectContains(FIELDS.SSB_INVOLVEMENT_WHERE, VALUES.PRODUCTS) ||
                                    multiSelectContains(FIELDS.SSB_INVOLVEMENT_WHERE, VALUES.DISTRIBUTION);
        var hasOther = multiSelectContains(FIELDS.SSB_INVOLVEMENT_WHERE, VALUES.OTHER);

        setFieldVisible(FIELDS.DESCRIBE_INVOLVEMENT, hasClientProductsDist);
        setFieldVisible(FIELDS.EXPLAIN_OTHER_INVOLVEMENT, hasOther);
    }

    /**
     * Rule 9: Written Marketing Policies
     * - Yes (1): Hide explanation
     * - No (0): Show explanation
     */
    function handleWrittenMarketingPolicies() {
        var value = getFieldValue(FIELDS.WRITTEN_MARKETING_POLICIES);
        var isNo = value == VALUES.NO;

        setFieldVisible(FIELDS.EXPLAIN_WRITTEN_POLICIES, isNo);
    }

    /**
     * Rule 10: SSB Approved Sharia Aspects
     * - Yes (1): Hide explanation
     * - No (0): Show explanation
     */
    function handleSSBApproved() {
        var value = getFieldValue(FIELDS.SSB_APPROVED_SHARIA);
        var isNo = value == VALUES.NO;

        setFieldVisible(FIELDS.EXPLAIN_SSB_NOT_APPROVED, isNo);
    }

    /**
     * Rule 11: Compliance Individual
     * - Yes (356960001): Show explanation
     * - No (356960000): Hide explanation
     */
    function handleComplianceIndividual() {
        var value = getFieldValue(FIELDS.COMPLIANCE_INDIVIDUAL);
        // Note: In frontend logic, Yes is index 0 (show), which is unusual
        // Based on console output: 356960000 = No, 356960001 = Yes
        // Frontend: _0 prop checked shows field - this suggests "No" shows the field
        var isNo = value == VALUES.COMPLIANCE_NO;

        setFieldVisible(FIELDS.EXPLAIN_COMPLIANCE_INDIVIDUAL, isNo);
    }

    /**
     * Rule 12: Specific Sectors - Takaful Insurance
     * - If 612320001 selected: Show Takaful section and related fields
     */
    function handleTakafulInsurance() {
        var isSelected = multiSelectContains(FIELDS.SPECIFIC_SECTORS, VALUES.TAKAFUL_INSURANCE);

        setSectionVisible(SECTIONS.TAKAFUL_INSURANCE, isSelected);
        setFieldVisible(FIELDS.TAKAFUL_CONTRACTS, isSelected);
        setFieldVisible(FIELDS.TAKAFUL_FEES, isSelected);
        setFieldVisible(FIELDS.TAKAFUL_SURPLUSES, isSelected);
        setFieldVisible(FIELDS.TAKAFUL_FLOWCHART, isSelected);
    }

    /**
     * Rule 13: Specific Sectors - Profit Sharing
     * - If 612320000 selected: Show Profit Sharing section and related fields
     */
    function handleProfitSharing() {
        var isSelected = multiSelectContains(FIELDS.SPECIFIC_SECTORS, VALUES.PROFIT_SHARING);

        setSectionVisible(SECTIONS.PROFIT_SHARING, isSelected);
        setFieldVisible(FIELDS.PSIA_PRIOR_TO_MANAGING, isSelected);
        setFieldVisible(FIELDS.PSIA_COB_SECTION, isSelected);
        setFieldVisible(FIELDS.PSIA_COB_REQUIREMENTS, isSelected);
        setFieldVisible(FIELDS.PSIA_MANAGES, isSelected);
        setFieldVisible(FIELDS.PSIA_CONTRACT, isSelected);
        setFieldVisible(FIELDS.PSIA_FLOWCHART, isSelected);
    }

    /**
     * Rule 14: Specific Sectors - Asset Management
     * - If 612320002 selected: Show Asset Management section and related fields
     */
    function handleAssetManagement() {
        var isSelected = multiSelectContains(FIELDS.SPECIFIC_SECTORS, VALUES.ASSET_MANAGEMENT);

        setSectionVisible(SECTIONS.ASSET_MANAGEMENT, isSelected);
        setFieldVisible(FIELDS.ASSET_INVESTMENT_STRATEGY, isSelected);
        setFieldVisible(FIELDS.ASSET_SYSTEMS_CONTROLS, isSelected);
    }

    // ========================================
    // INITIALIZATION FUNCTIONS
    // ========================================

    /**
     * Hides all conditional fields on load
     */
    function hideAllConditionalFields() {
        // Type of Endorsement fields
        setFieldVisible(FIELDS.CONSTITUTIONAL_DOCS, false);
        setFieldVisible(FIELDS.AUDITED_SEPARATELY, false);
        setFieldVisible(FIELDS.RELEVANT_DISCLOSURES, false);
        setFieldVisible(FIELDS.SYSTEMS_CONTROLS_SEPARATE, false);

        // Experience fields
        setFieldVisible(FIELDS.YEARS_EXPERIENCE, false);
        setFieldVisible(FIELDS.OVERVIEW_EXPERIENCE, false);
        setFieldVisible(FIELDS.EXPLAIN_NO_EXPERIENCE, false);

        // Consultancy fields
        setFieldVisible(FIELDS.CONSULTANCY_DETAILS, false);
        setFieldVisible(FIELDS.PROPOSED_SHARIA_NAMES, false);

        // Documented Assessment fields
        setFieldVisible(FIELDS.EXPLAIN_WHY_NOT_CONDUCTED, false);
        setFieldVisible(FIELDS.EXPLAIN_ASSESSMENT, false);

        // Conflict field
        setFieldVisible(FIELDS.EXPLAIN_CONFLICT, false);

        // Other Management Info
        setFieldVisible(FIELDS.EXPLAIN_OTHER_MGMT_INFO, false);

        // SSB Involvement fields
        setFieldVisible(FIELDS.SSB_INVOLVEMENT_WHERE, false);
        setFieldVisible(FIELDS.DESCRIBE_INVOLVEMENT, false);
        setFieldVisible(FIELDS.EXPLAIN_OTHER_INVOLVEMENT, false);

        // Compliance fields
        setFieldVisible(FIELDS.EXPLAIN_WRITTEN_POLICIES, false);
        setFieldVisible(FIELDS.EXPLAIN_SSB_NOT_APPROVED, false);
        setFieldVisible(FIELDS.EXPLAIN_COMPLIANCE_INDIVIDUAL, false);

        // Takaful Insurance section fields
        setSectionVisible(SECTIONS.TAKAFUL_INSURANCE, false);
        setFieldVisible(FIELDS.TAKAFUL_CONTRACTS, false);
        setFieldVisible(FIELDS.TAKAFUL_FEES, false);
        setFieldVisible(FIELDS.TAKAFUL_SURPLUSES, false);
        setFieldVisible(FIELDS.TAKAFUL_FLOWCHART, false);

        // Profit Sharing section fields
        setSectionVisible(SECTIONS.PROFIT_SHARING, false);
        setFieldVisible(FIELDS.PSIA_PRIOR_TO_MANAGING, false);
        setFieldVisible(FIELDS.PSIA_COB_SECTION, false);
        setFieldVisible(FIELDS.PSIA_COB_REQUIREMENTS, false);
        setFieldVisible(FIELDS.PSIA_MANAGES, false);
        setFieldVisible(FIELDS.PSIA_CONTRACT, false);
        setFieldVisible(FIELDS.PSIA_FLOWCHART, false);

        // Asset Management section fields
        setSectionVisible(SECTIONS.ASSET_MANAGEMENT, false);
        setFieldVisible(FIELDS.ASSET_INVESTMENT_STRATEGY, false);
        setFieldVisible(FIELDS.ASSET_SYSTEMS_CONTROLS, false);
    }

    /**
     * Registers all onChange event handlers
     */
    function registerEventHandlers() {
        var fieldHandlerMap = {
            [FIELDS.TYPE_OF_ENDORSEMENT]: handleTypeOfEndorsement,
            [FIELDS.HAS_EXPERIENCE]: handleExperience,
            [FIELDS.CONSULTANCY_PROVIDE_SSB]: handleConsultancy,
            [FIELDS.DOCUMENTED_ASSESSMENT]: handleDocumentedAssessment,
            [FIELDS.CONFIRM_NO_MEMBER_CONFLICT]: handleMemberConflict,
            [FIELDS.CONFIRM_POLICY_MANUAL]: handlePolicyManual,
            [FIELDS.OTHER_MGMT_INFO]: handleOtherManagementInfo,
            [FIELDS.SSB_INVOLVEMENT]: handleSSBInvolvement,
            [FIELDS.SSB_INVOLVEMENT_WHERE]: handleSSBInvolvement,
            [FIELDS.WRITTEN_MARKETING_POLICIES]: handleWrittenMarketingPolicies,
            [FIELDS.SSB_APPROVED_SHARIA]: handleSSBApproved,
            [FIELDS.COMPLIANCE_INDIVIDUAL]: handleComplianceIndividual,
            [FIELDS.SPECIFIC_SECTORS]: function() {
                handleTakafulInsurance();
                handleProfitSharing();
                handleAssetManagement();
            }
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
        handleTypeOfEndorsement();
        handleExperience();
        handleConsultancy();
        handleDocumentedAssessment();
        handleMemberConflict();
        handlePolicyManual();
        handleOtherManagementInfo();
        handleSSBInvolvement();
        handleWrittenMarketingPolicies();
        handleSSBApproved();
        handleComplianceIndividual();
        handleTakafulInsurance();
        handleProfitSharing();
        handleAssetManagement();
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

        console.log("IslamicEndorsementFormHandler: Initializing...");

        // Hide all conditional fields first
        hideAllConditionalFields();

        // Register event handlers
        registerEventHandlers();

        // Evaluate current visibility state
        evaluateAllVisibility();

        console.log("IslamicEndorsementFormHandler: Initialization complete.");
    }

    // Expose public methods
    return {
        onLoad: onLoad,
        handleTypeOfEndorsement: handleTypeOfEndorsement,
        handleExperience: handleExperience,
        handleConsultancy: handleConsultancy,
        handleDocumentedAssessment: handleDocumentedAssessment,
        handleMemberConflict: handleMemberConflict,
        handleOtherManagementInfo: handleOtherManagementInfo,
        handleSSBInvolvement: handleSSBInvolvement,
        handleWrittenMarketingPolicies: handleWrittenMarketingPolicies,
        handleSSBApproved: handleSSBApproved,
        handleComplianceIndividual: handleComplianceIndividual,
        handleTakafulInsurance: handleTakafulInsurance,
        handleProfitSharing: handleProfitSharing,
        handleAssetManagement: handleAssetManagement
    };
})();

