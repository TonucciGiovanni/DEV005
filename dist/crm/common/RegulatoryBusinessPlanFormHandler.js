/**
 * Regulatory Business Plan Form Handler (Step 3.1)
 * CRM Web Resource for General Requirements Form - 3.1 Regulatory Business Plan
 * 
 * OnLoad Function: RegulatoryBusinessPlanFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_rbp_willtheapplicantfirmundertakeanyunregula (Yes) → Show percentage, unregulated activities
 * 2. dfsa_willtheexternaladvisorsconsultantsbehiredas (Yes) → Show referral fees question
 * 3. dfsa_willtheapplicantfirmpayreferralfeestothe (Yes) → Show typical percentage
 * 4. dfsa_willanylicensedfunctionneoutsourced (Yes) → Show Licensed Function subgrid
 * 5. dfsa_willanykeyservicesbeoutsourcedorprovidedby (Yes) → Show Key Services subgrid
 * 6. Q4 OR Q5 = Yes → Show outsourcing overview
 * 7. dfsa_rbp_inpreparingtheregulatorybusinessplanhav (No) → Show explanation
 * 8. Client/Non-Client Staff Remuneration includes 356960001 (Commission) → Show remuneration description, Hide confirm
 * 9. dfsa_rbp_howwillclientfacingstaffberemunerated includes 356960006 (Other) → Show client specify
 * 10. dfsa_rbp_howwillnonclientfacingstaffberemunerate includes 356960006 (Other) → Show non-client specify
 * 11. dfsa_rbp_unregulatedactivities includes 356960003 (Other) → Show please specify
 * 12. dfsa_rbp_unregulatedactivities includes 612320001 (Telephone Marketing) → Show confirm
 */

var RegulatoryBusinessPlanFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: Unregulated Activities
        UNREGULATED_TRIGGER: "dfsa_rbp_willtheapplicantfirmundertakeanyunregula",
        UNREGULATED_PERCENTAGE: "dfsa_rbp_whatpercentageoftimewillbespentunderta",
        UNREGULATED_ACTIVITIES: "dfsa_rbp_unregulatedactivities",
        UNREGULATED_SPECIFY: "dfsa_rbp_pleasespecify",
        TELEPHONE_CONFIRM: "cr5f7_pleaseconfirmthattheapplicantwillobtainprio",
        
        // Rule 2-3: External Advisors and Referral Fees
        EXTERNAL_ADVISORS: "dfsa_willtheexternaladvisorsconsultantsbehiredas",
        PAY_REFERRAL_FEES: "dfsa_willtheapplicantfirmpayreferralfeestothe",
        REFERRAL_PERCENTAGE: "dfsa_whatisthetypicalpercentageofadvisoryreferr",
        
        // Rules 4-6: Outsourcing
        LICENSED_OUTSOURCED: "dfsa_willanylicensedfunctionneoutsourced",
        KEY_SERVICES_OUTSOURCED: "dfsa_willanykeyservicesbeoutsourcedorprovidedby",
        OUTSOURCING_OVERVIEW: "dfsa_pleaseprovideoverviewofoutsourcingarrangement",
        
        // Rule 7: Business Plan Notes
        BUSINESS_PLAN_NOTES: "dfsa_rbp_inpreparingtheregulatorybusinessplanhav",
        NOTES_EXPLANATION: "dfsa_rbp_pleaseprovideanexplanationofwhyournotes",
        
        // Rules 8-10: Staff Remuneration
        CLIENT_STAFF_REMUNERATION: "dfsa_rbp_howwillclientfacingstaffberemunerated",
        NON_CLIENT_STAFF_REMUNERATION: "dfsa_rbp_howwillnonclientfacingstaffberemunerate",
        REMUNERATION_DESCRIPTION: "dfsa_describehowyouwillensurethatremunerationpol",
        REMUNERATION_CONFIRM: "dfsa_pleaseticktoconfirmthattheapplicantfirmhas",
        CLIENT_STAFF_SPECIFY: "dfsa_rbb_pleasespecifyhowwillclientfacingstaffbe",
        NON_CLIENT_STAFF_SPECIFY: "dfsa_rbp_pleasespecifyhowwillnonclientfacingstaf",
        
        // Cross-step fields (will be included but may need cross-step data)
        FIRM_CONFIRMS_RBP: "dfsa_rbp_theapplicantfirmconfirmsthatithasareg",
        UPLOAD_RBP: "dfsa_rbp_pleaseprovideuploadacopyoftheregulatory"
    };

    // Subgrids
    var SUBGRIDS = {
        LICENSED_FUNCTION: "RBP_O_Licensed_Function_table",
        KEY_SERVICES: "RBP_O_OutsourAced_key_services_table"
    };

    // Option Set Values
    var VALUES = {
        // Unregulated Activities
        UNREGULATED_OTHER: 356960003,
        TELEPHONE_MARKETING: 612320001,
        
        // Staff Remuneration
        COMMISSION: 356960001,
        OTHER: 356960006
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
     * Rule 1: Unregulated Activities Master
     * Yes → Show percentage and activities fields
     */
    function handleUnregulatedActivities() {
        var value = getFieldValue(FIELDS.UNREGULATED_TRIGGER);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.UNREGULATED_PERCENTAGE, show);
        setFieldVisible(FIELDS.UNREGULATED_ACTIVITIES, show);
        
        if (show) {
            // Evaluate dependent rules
            handleUnregulatedActivitiesSelection();
        } else {
            // Hide all dependent fields
            setFieldVisible(FIELDS.UNREGULATED_SPECIFY, false);
            setFieldVisible(FIELDS.TELEPHONE_CONFIRM, false);
        }
    }

    /**
     * Rules 11-12: Unregulated Activities Selection
     * Other (356960003) → Show specify
     * Telephone Marketing (612320001) → Show confirm
     */
    function handleUnregulatedActivitiesSelection() {
        var showSpecify = multiSelectContains(FIELDS.UNREGULATED_ACTIVITIES, VALUES.UNREGULATED_OTHER);
        var showTelephone = multiSelectContains(FIELDS.UNREGULATED_ACTIVITIES, VALUES.TELEPHONE_MARKETING);
        
        setFieldVisible(FIELDS.UNREGULATED_SPECIFY, showSpecify);
        setFieldVisible(FIELDS.TELEPHONE_CONFIRM, showTelephone);
    }

    /**
     * Rule 2: External Advisors
     * Yes → Show referral fees question
     */
    function handleExternalAdvisors() {
        var value = getFieldValue(FIELDS.EXTERNAL_ADVISORS);
        var show = isYes(value);
        
        setFieldVisible(FIELDS.PAY_REFERRAL_FEES, show);
        
        if (show) {
            handleReferralFees();
        } else {
            setFieldVisible(FIELDS.REFERRAL_PERCENTAGE, false);
        }
    }

    /**
     * Rule 3: Referral Fees
     * Yes → Show typical percentage
     */
    function handleReferralFees() {
        var value = getFieldValue(FIELDS.PAY_REFERRAL_FEES);
        setFieldVisible(FIELDS.REFERRAL_PERCENTAGE, isYes(value));
    }

    /**
     * Rule 4: Licensed Function Outsourced
     * Yes → Show Licensed Function subgrid
     */
    function handleLicensedOutsourced() {
        var value = getFieldValue(FIELDS.LICENSED_OUTSOURCED);
        setSubgridVisible(SUBGRIDS.LICENSED_FUNCTION, isYes(value));
        
        // Also update outsourcing overview
        handleOutsourcingOverview();
    }

    /**
     * Rule 5: Key Services Outsourced
     * Yes → Show Key Services subgrid
     */
    function handleKeyServicesOutsourced() {
        var value = getFieldValue(FIELDS.KEY_SERVICES_OUTSOURCED);
        setSubgridVisible(SUBGRIDS.KEY_SERVICES, isYes(value));
        
        // Also update outsourcing overview
        handleOutsourcingOverview();
    }

    /**
     * Rule 6: Outsourcing Overview
     * If either Licensed OR Key Services = Yes → Show overview
     */
    function handleOutsourcingOverview() {
        var licensedYes = isYes(getFieldValue(FIELDS.LICENSED_OUTSOURCED));
        var keyServicesYes = isYes(getFieldValue(FIELDS.KEY_SERVICES_OUTSOURCED));
        
        setFieldVisible(FIELDS.OUTSOURCING_OVERVIEW, licensedYes || keyServicesYes);
    }

    /**
     * Rule 7: Business Plan Notes
     * No → Show explanation
     */
    function handleBusinessPlanNotes() {
        var value = getFieldValue(FIELDS.BUSINESS_PLAN_NOTES);
        setFieldVisible(FIELDS.NOTES_EXPLANATION, isNo(value));
    }

    /**
     * Rules 8-10: Staff Remuneration
     * If Commission (356960001) in either → Show description, Hide confirm
     * If Other (356960006) in client → Show client specify
     * If Other (356960006) in non-client → Show non-client specify
     */
    function handleStaffRemuneration() {
        var clientCommission = multiSelectContains(FIELDS.CLIENT_STAFF_REMUNERATION, VALUES.COMMISSION);
        var nonClientCommission = multiSelectContains(FIELDS.NON_CLIENT_STAFF_REMUNERATION, VALUES.COMMISSION);
        var hasCommission = clientCommission || nonClientCommission;
        
        // Commission logic
        setFieldVisible(FIELDS.REMUNERATION_DESCRIPTION, hasCommission);
        setFieldVisible(FIELDS.REMUNERATION_CONFIRM, !hasCommission);
        
        // Other logic for client staff
        var clientOther = multiSelectContains(FIELDS.CLIENT_STAFF_REMUNERATION, VALUES.OTHER);
        setFieldVisible(FIELDS.CLIENT_STAFF_SPECIFY, clientOther);
        
        // Other logic for non-client staff
        var nonClientOther = multiSelectContains(FIELDS.NON_CLIENT_STAFF_REMUNERATION, VALUES.OTHER);
        setFieldVisible(FIELDS.NON_CLIENT_STAFF_SPECIFY, nonClientOther);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Rule 1 - Unregulated
        setFieldVisible(FIELDS.UNREGULATED_PERCENTAGE, false);
        setFieldVisible(FIELDS.UNREGULATED_ACTIVITIES, false);
        setFieldVisible(FIELDS.UNREGULATED_SPECIFY, false);
        setFieldVisible(FIELDS.TELEPHONE_CONFIRM, false);
        
        // Rules 2-3 - External Advisors
        setFieldVisible(FIELDS.PAY_REFERRAL_FEES, false);
        setFieldVisible(FIELDS.REFERRAL_PERCENTAGE, false);
        
        // Rules 4-6 - Outsourcing
        setSubgridVisible(SUBGRIDS.LICENSED_FUNCTION, false);
        setSubgridVisible(SUBGRIDS.KEY_SERVICES, false);
        setFieldVisible(FIELDS.OUTSOURCING_OVERVIEW, false);
        
        // Rule 7 - Notes
        setFieldVisible(FIELDS.NOTES_EXPLANATION, false);
        
        // Rules 8-10 - Staff Remuneration
        setFieldVisible(FIELDS.REMUNERATION_DESCRIPTION, false);
        setFieldVisible(FIELDS.CLIENT_STAFF_SPECIFY, false);
        setFieldVisible(FIELDS.NON_CLIENT_STAFF_SPECIFY, false);
        // Show confirm by default (hidden when commission selected)
        setFieldVisible(FIELDS.REMUNERATION_CONFIRM, true);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.UNREGULATED_TRIGGER, handler: handleUnregulatedActivities },
            { field: FIELDS.UNREGULATED_ACTIVITIES, handler: handleUnregulatedActivitiesSelection },
            { field: FIELDS.EXTERNAL_ADVISORS, handler: handleExternalAdvisors },
            { field: FIELDS.PAY_REFERRAL_FEES, handler: handleReferralFees },
            { field: FIELDS.LICENSED_OUTSOURCED, handler: handleLicensedOutsourced },
            { field: FIELDS.KEY_SERVICES_OUTSOURCED, handler: handleKeyServicesOutsourced },
            { field: FIELDS.BUSINESS_PLAN_NOTES, handler: handleBusinessPlanNotes },
            { field: FIELDS.CLIENT_STAFF_REMUNERATION, handler: handleStaffRemuneration },
            { field: FIELDS.NON_CLIENT_STAFF_REMUNERATION, handler: handleStaffRemuneration }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleUnregulatedActivities();
        handleExternalAdvisors();
        handleLicensedOutsourced();
        handleKeyServicesOutsourced();
        handleBusinessPlanNotes();
        handleStaffRemuneration();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("RegulatoryBusinessPlanFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleUnregulatedActivities: handleUnregulatedActivities,
        handleUnregulatedActivitiesSelection: handleUnregulatedActivitiesSelection,
        handleExternalAdvisors: handleExternalAdvisors,
        handleReferralFees: handleReferralFees,
        handleLicensedOutsourced: handleLicensedOutsourced,
        handleKeyServicesOutsourced: handleKeyServicesOutsourced,
        handleOutsourcingOverview: handleOutsourcingOverview,
        handleBusinessPlanNotes: handleBusinessPlanNotes,
        handleStaffRemuneration: handleStaffRemuneration,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

