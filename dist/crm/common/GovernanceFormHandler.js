/**
 * Governance Form Handler (Step 3.5)
 * CRM Web Resource for General Requirements Form - 3.5 Governance
 * 
 * OnLoad Function: GovernanceFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_doesacharterforthegoverningbodyexist (No/false) → Show dfsa_pleaseprovideadetailedexplanation1
 * 2. dfsa_doesadocumentedandagreedmechanismexisttom (No/false) → Show dfsa_pleaseprovidedetails
 * 3. dfsa_isthereanyothermanagementinformationthatis (Yes/true) → Show dfsa_pleaseprovideinformationontheadditionalrepo
 * 4. dfsa_inthefirst12monthsafterlicensinghowfreque (356960003=Other) → Show dfsa_gov_pleasespecify
 * 5. dfsa_2whenwillthefirstinternalaudittakeplace (356960005=Other) → Show dfsa_pleasespecify
 * 6. dfsa_3whatwillbethefrequencyofinternalaudits (356960005=Other) → Show dfsa__governance_internal_audit_other_frequency
 * 7. dfsa__governa_pleaseticktheboxesbelowtoindicate includes 356960004 (Other) → Show dfsa_pleasespecify2
 */

var GovernanceFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: Charter for Governing Body
        CHARTER_TRIGGER: "dfsa_doesacharterforthegoverningbodyexist",
        CHARTER_EXPLANATION: "dfsa_pleaseprovideadetailedexplanation1",
        
        // Rule 2: Documented Mechanism
        MECHANISM_TRIGGER: "dfsa_doesadocumentedandagreedmechanismexisttom",
        MECHANISM_DETAILS: "dfsa_pleaseprovidedetails",
        
        // Rule 3: Other Management Information
        OTHER_MGMT_INFO_TRIGGER: "dfsa_isthereanyothermanagementinformationthatis",
        OTHER_MGMT_INFO_DETAILS: "dfsa_pleaseprovideinformationontheadditionalrepo",
        
        // Rule 4: First 12 Months Frequency
        FIRST_12_MONTHS_TRIGGER: "dfsa_inthefirst12monthsafterlicensinghowfreque",
        FIRST_12_MONTHS_SPECIFY: "dfsa_gov_pleasespecify",
        
        // Rule 5: First Internal Audit
        FIRST_AUDIT_TRIGGER: "dfsa_2whenwillthefirstinternalaudittakeplace",
        FIRST_AUDIT_SPECIFY: "dfsa_pleasespecify",
        
        // Rule 6: Internal Audit Frequency
        AUDIT_FREQUENCY_TRIGGER: "dfsa_3whatwillbethefrequencyofinternalaudits",
        AUDIT_FREQUENCY_SPECIFY: "dfsa__governance_internal_audit_other_frequency",
        
        // Rule 7: Internal Audit Areas (Multi-select)
        AUDIT_AREAS_TRIGGER: "dfsa__governa_pleaseticktheboxesbelowtoindicate",
        AUDIT_AREAS_SPECIFY: "dfsa_pleasespecify2"
    };

    // Option Set Values
    var VALUES = {
        FIRST_12_MONTHS_OTHER: 356960003,
        FIRST_AUDIT_OTHER: 356960005,
        AUDIT_FREQUENCY_OTHER: 356960005,
        AUDIT_AREAS_OTHER: 356960004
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
     * Rule 1: Charter for Governing Body
     * No → Show explanation
     */
    function handleCharter() {
        var value = getFieldValue(FIELDS.CHARTER_TRIGGER);
        setFieldVisible(FIELDS.CHARTER_EXPLANATION, isNo(value));
    }

    /**
     * Rule 2: Documented Mechanism
     * No → Show details
     */
    function handleMechanism() {
        var value = getFieldValue(FIELDS.MECHANISM_TRIGGER);
        setFieldVisible(FIELDS.MECHANISM_DETAILS, isNo(value));
    }

    /**
     * Rule 3: Other Management Information
     * Yes → Show additional info
     */
    function handleOtherMgmtInfo() {
        var value = getFieldValue(FIELDS.OTHER_MGMT_INFO_TRIGGER);
        setFieldVisible(FIELDS.OTHER_MGMT_INFO_DETAILS, isYes(value));
    }

    /**
     * Rule 4: First 12 Months Frequency
     * 356960003 (Other) → Show specify
     */
    function handleFirst12Months() {
        var value = getFieldValue(FIELDS.FIRST_12_MONTHS_TRIGGER);
        setFieldVisible(FIELDS.FIRST_12_MONTHS_SPECIFY, value === VALUES.FIRST_12_MONTHS_OTHER);
    }

    /**
     * Rule 5: First Internal Audit
     * 356960005 (Other) → Show specify
     */
    function handleFirstAudit() {
        var value = getFieldValue(FIELDS.FIRST_AUDIT_TRIGGER);
        setFieldVisible(FIELDS.FIRST_AUDIT_SPECIFY, value === VALUES.FIRST_AUDIT_OTHER);
    }

    /**
     * Rule 6: Internal Audit Frequency
     * 356960005 (Other) → Show specify
     */
    function handleAuditFrequency() {
        var value = getFieldValue(FIELDS.AUDIT_FREQUENCY_TRIGGER);
        setFieldVisible(FIELDS.AUDIT_FREQUENCY_SPECIFY, value === VALUES.AUDIT_FREQUENCY_OTHER);
    }

    /**
     * Rule 7: Internal Audit Areas (Multi-select)
     * 356960004 (Other) selected → Show specify
     */
    function handleAuditAreas() {
        var show = multiSelectContains(FIELDS.AUDIT_AREAS_TRIGGER, VALUES.AUDIT_AREAS_OTHER);
        setFieldVisible(FIELDS.AUDIT_AREAS_SPECIFY, show);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        setFieldVisible(FIELDS.CHARTER_EXPLANATION, false);
        setFieldVisible(FIELDS.MECHANISM_DETAILS, false);
        setFieldVisible(FIELDS.OTHER_MGMT_INFO_DETAILS, false);
        setFieldVisible(FIELDS.FIRST_12_MONTHS_SPECIFY, false);
        setFieldVisible(FIELDS.FIRST_AUDIT_SPECIFY, false);
        setFieldVisible(FIELDS.AUDIT_FREQUENCY_SPECIFY, false);
        setFieldVisible(FIELDS.AUDIT_AREAS_SPECIFY, false);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.CHARTER_TRIGGER, handler: handleCharter },
            { field: FIELDS.MECHANISM_TRIGGER, handler: handleMechanism },
            { field: FIELDS.OTHER_MGMT_INFO_TRIGGER, handler: handleOtherMgmtInfo },
            { field: FIELDS.FIRST_12_MONTHS_TRIGGER, handler: handleFirst12Months },
            { field: FIELDS.FIRST_AUDIT_TRIGGER, handler: handleFirstAudit },
            { field: FIELDS.AUDIT_FREQUENCY_TRIGGER, handler: handleAuditFrequency },
            { field: FIELDS.AUDIT_AREAS_TRIGGER, handler: handleAuditAreas }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleCharter();
        handleMechanism();
        handleOtherMgmtInfo();
        handleFirst12Months();
        handleFirstAudit();
        handleAuditFrequency();
        handleAuditAreas();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("GovernanceFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleCharter: handleCharter,
        handleMechanism: handleMechanism,
        handleOtherMgmtInfo: handleOtherMgmtInfo,
        handleFirst12Months: handleFirst12Months,
        handleFirstAudit: handleFirstAudit,
        handleAuditFrequency: handleAuditFrequency,
        handleAuditAreas: handleAuditAreas,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

