/**
 * Fund Platform Form Handler (Step 2.12)
 * CRM Web Resource for General Requirements Form - 2.12 Fund Platform
 * 
 * OnLoad Function: FundPlatformFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * Master Switch: dfsa_fp_doesthefundmanagerintendtoestablish (Yes) AND dfsa_fp_pleaseacknowledgethefollowingstatement (356960000) → Show all other rows
 * 
 * Dependent Rules (when master = true):
 * 1. dfsa_fp_whatspecialisttypeoffundisthefund includes 356960009 (Other) → Show dfsa_fp_peaseexplain
 * 2. dfsa_fp_whatrangeofservicesisthefundmanager2 (multi-select):
 *    - 356960000 → Show dfsa_fp_pleaseprovidefurtherdetailsonthe
 *    - 356960001 → Show dfsa_fp_pleaseprovidefurtherdetailsontheissuing
 *    - 356960002 → Show dfsa_fp_pleaseprovidefurtherdetailsinrelationtos
 *    - 356960003 → Show dfsa_fp_pleaseprovidefurtherdetailsontheservice
 *    - 356960004 → Show dfsa_fp_pleaseprovidefurtherdetailsontheservicefr
 *    - 356960005 → Show dfsa_fp_pleaseprovidefurtherdetailsontheservicecc
 *    - 356960006 → Show dfsa_fp_pleaseprovidefurtherdetails
 * 3. dfsa_fp_ensurethattheiccmaintainsproceduresandup (356960000) → Show dfsa_fp_pleaseexplainindetailhowthefundmanager
 * 4. dfsa_fp_ensurethattheiccmaintainsproceduresand_2 (356960000) → Show dfsa_fp_pleaseexplainindetailhowthefm
 */

var FundPlatformFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Master Switch Fields
        INTEND_ESTABLISH: "dfsa_fp_doesthefundmanagerintendtoestablish",
        ACKNOWLEDGE_STATEMENT: "dfsa_fp_pleaseacknowledgethefollowingstatement",
        
        // Regulatory Category
        REGULATORY_CATEGORY: "dfsa_fp_whatregulatorycategoryoffundisthefundma",
        
        // Specialist Type (Rule 1)
        SPECIALIST_TYPE: "dfsa_fp_whatspecialisttypeoffundisthefund",
        SPECIALIST_TYPE_EXPLAIN: "dfsa_fp_peaseexplain",
        
        // Range of Services (Rule 2)
        RANGE_OF_SERVICES: "dfsa_fp_whatrangeofservicesisthefundmanager2",
        SERVICE_DETAILS_MANDATE: "dfsa_fp_pleaseprovidefurtherdetailsonthe",           // 356960000
        SERVICE_DETAILS_ISSUING: "dfsa_fp_pleaseprovidefurtherdetailsontheissuing",    // 356960001
        SERVICE_DETAILS_VALUING: "dfsa_fp_pleaseprovidefurtherdetailsinrelationtos",   // 356960002
        SERVICE_DETAILS_ACCOUNT: "dfsa_fp_pleaseprovidefurtherdetailsontheservice",    // 356960003
        SERVICE_DETAILS_FINANCIAL: "dfsa_fp_pleaseprovidefurtherdetailsontheservicefr",// 356960004
        SERVICE_DETAILS_COMPLIANCE: "dfsa_fp_pleaseprovidefurtherdetailsontheservicecc",// 356960005
        SERVICE_DETAILS_OTHER: "dfsa_fp_pleaseprovidefurtherdetails",                  // 356960006
        
        // ICC Maintains Procedures (Rules 3-4)
        FUND_MANAGER_ENSURE: "dfsa_fp_afundmanagerusingafundplatformmustensur",
        ICC_PROCEDURES_1: "dfsa_fp_ensurethattheiccmaintainsproceduresandup",
        ICC_PROCEDURES_2: "dfsa_fp_ensurethattheiccmaintainsproceduresand_2",
        ICC_EXPLAIN_FM: "dfsa_fp_pleaseexplainindetailhowthefundmanager",
        ICC_EXPLAIN_FM_2: "dfsa_fp_pleaseexplainindetailhowthefm",
        
        // Other confirmation fields
        DEMONSTRATE_EXAMPLE: "dfsa_beabletodemonstrateforexamplethroughitsw",
        MAINTAIN_INFRASTRUCTURE: "dfsa_fp_maintainadequateinfrastructuretoprovid",
        NOT_CARRY_ACTIVITY: "dfsa_fp_notcarryonanyactivityinrelationtoafund",
        NOT_PROVIDE_SERVICE: "dfsa_notprovideanyservicetoafundthatisnotani",
        
        // Upload
        UPLOAD_OPTION: "dfsa_fp_pleaseusetheuploadoptionbelowifyouwould"
    };

    // Option Set Values
    var VALUES = {
        I_CONFIRM: 356960000,
        
        // Specialist Type - Other
        SPECIALIST_OTHER: 356960009,
        
        // Range of Services
        SERVICE_MANDATE: 356960000,
        SERVICE_ISSUING: 356960001,
        SERVICE_VALUING: 356960002,
        SERVICE_ACCOUNT: 356960003,
        SERVICE_FINANCIAL: 356960004,
        SERVICE_COMPLIANCE: 356960005,
        SERVICE_OTHER: 356960006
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

    // =====================================================
    // VISIBILITY HANDLERS
    // =====================================================

    /**
     * Check Master Switch conditions
     * Returns true if both conditions are met
     */
    function isMasterSwitchActive() {
        var intendValue = getFieldValue(FIELDS.INTEND_ESTABLISH);
        var acknowledgeValue = getFieldValue(FIELDS.ACKNOWLEDGE_STATEMENT);
        
        return isYes(intendValue) && acknowledgeValue === VALUES.I_CONFIRM;
    }

    /**
     * Rule 1: Specialist Type - Other
     * If 356960009 (Other) selected → Show explain field
     */
    function handleSpecialistType() {
        if (!isMasterSwitchActive()) {
            setFieldVisible(FIELDS.SPECIALIST_TYPE_EXPLAIN, false);
            return;
        }
        
        var showExplain = multiSelectContains(FIELDS.SPECIALIST_TYPE, VALUES.SPECIALIST_OTHER);
        setFieldVisible(FIELDS.SPECIALIST_TYPE_EXPLAIN, showExplain);
    }

    /**
     * Rule 2: Range of Services (Multi-select)
     * Each selected value shows corresponding detail field
     */
    function handleRangeOfServices() {
        if (!isMasterSwitchActive()) {
            setFieldVisible(FIELDS.SERVICE_DETAILS_MANDATE, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_ISSUING, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_VALUING, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_ACCOUNT, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_FINANCIAL, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_COMPLIANCE, false);
            setFieldVisible(FIELDS.SERVICE_DETAILS_OTHER, false);
            return;
        }
        
        // Map service values to their corresponding detail fields
        var serviceMapping = [
            { value: VALUES.SERVICE_MANDATE, field: FIELDS.SERVICE_DETAILS_MANDATE },
            { value: VALUES.SERVICE_ISSUING, field: FIELDS.SERVICE_DETAILS_ISSUING },
            { value: VALUES.SERVICE_VALUING, field: FIELDS.SERVICE_DETAILS_VALUING },
            { value: VALUES.SERVICE_ACCOUNT, field: FIELDS.SERVICE_DETAILS_ACCOUNT },
            { value: VALUES.SERVICE_FINANCIAL, field: FIELDS.SERVICE_DETAILS_FINANCIAL },
            { value: VALUES.SERVICE_COMPLIANCE, field: FIELDS.SERVICE_DETAILS_COMPLIANCE },
            { value: VALUES.SERVICE_OTHER, field: FIELDS.SERVICE_DETAILS_OTHER }
        ];
        
        serviceMapping.forEach(function(item) {
            var show = multiSelectContains(FIELDS.RANGE_OF_SERVICES, item.value);
            setFieldVisible(item.field, show);
        });
    }

    /**
     * Rule 3: ICC Procedures 1
     * If 356960000 (I confirm) → Show explain fund manager field
     */
    function handleICCProcedures1() {
        if (!isMasterSwitchActive()) {
            setFieldVisible(FIELDS.ICC_EXPLAIN_FM, false);
            return;
        }
        
        var value = getFieldValue(FIELDS.ICC_PROCEDURES_1);
        setFieldVisible(FIELDS.ICC_EXPLAIN_FM, value === VALUES.I_CONFIRM);
    }

    /**
     * Rule 4: ICC Procedures 2
     * If 356960000 (I confirm) → Show explain FM 2 field
     */
    function handleICCProcedures2() {
        if (!isMasterSwitchActive()) {
            setFieldVisible(FIELDS.ICC_EXPLAIN_FM_2, false);
            return;
        }
        
        var value = getFieldValue(FIELDS.ICC_PROCEDURES_2);
        setFieldVisible(FIELDS.ICC_EXPLAIN_FM_2, value === VALUES.I_CONFIRM);
    }

    /**
     * Master Switch Handler
     * Controls visibility of all dependent fields
     */
    function handleMasterSwitch() {
        var masterActive = isMasterSwitchActive();
        
        // Show/hide all dependent main fields
        setFieldVisible(FIELDS.REGULATORY_CATEGORY, masterActive);
        setFieldVisible(FIELDS.SPECIALIST_TYPE, masterActive);
        setFieldVisible(FIELDS.RANGE_OF_SERVICES, masterActive);
        setFieldVisible(FIELDS.FUND_MANAGER_ENSURE, masterActive);
        setFieldVisible(FIELDS.ICC_PROCEDURES_1, masterActive);
        setFieldVisible(FIELDS.ICC_PROCEDURES_2, masterActive);
        setFieldVisible(FIELDS.DEMONSTRATE_EXAMPLE, masterActive);
        setFieldVisible(FIELDS.MAINTAIN_INFRASTRUCTURE, masterActive);
        setFieldVisible(FIELDS.NOT_CARRY_ACTIVITY, masterActive);
        setFieldVisible(FIELDS.NOT_PROVIDE_SERVICE, masterActive);
        setFieldVisible(FIELDS.UPLOAD_OPTION, masterActive);
        
        // Evaluate dependent rules
        handleSpecialistType();
        handleRangeOfServices();
        handleICCProcedures1();
        handleICCProcedures2();
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // Main dependent fields
        setFieldVisible(FIELDS.REGULATORY_CATEGORY, false);
        setFieldVisible(FIELDS.SPECIALIST_TYPE, false);
        setFieldVisible(FIELDS.SPECIALIST_TYPE_EXPLAIN, false);
        setFieldVisible(FIELDS.RANGE_OF_SERVICES, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_MANDATE, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_ISSUING, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_VALUING, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_ACCOUNT, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_FINANCIAL, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_COMPLIANCE, false);
        setFieldVisible(FIELDS.SERVICE_DETAILS_OTHER, false);
        setFieldVisible(FIELDS.FUND_MANAGER_ENSURE, false);
        setFieldVisible(FIELDS.ICC_PROCEDURES_1, false);
        setFieldVisible(FIELDS.ICC_PROCEDURES_2, false);
        setFieldVisible(FIELDS.ICC_EXPLAIN_FM, false);
        setFieldVisible(FIELDS.ICC_EXPLAIN_FM_2, false);
        setFieldVisible(FIELDS.DEMONSTRATE_EXAMPLE, false);
        setFieldVisible(FIELDS.MAINTAIN_INFRASTRUCTURE, false);
        setFieldVisible(FIELDS.NOT_CARRY_ACTIVITY, false);
        setFieldVisible(FIELDS.NOT_PROVIDE_SERVICE, false);
        setFieldVisible(FIELDS.UPLOAD_OPTION, false);
    }

    function registerEventHandlers() {
        var handlers = [
            // Master switch triggers
            { field: FIELDS.INTEND_ESTABLISH, handler: handleMasterSwitch },
            { field: FIELDS.ACKNOWLEDGE_STATEMENT, handler: handleMasterSwitch },
            // Dependent triggers
            { field: FIELDS.SPECIALIST_TYPE, handler: handleSpecialistType },
            { field: FIELDS.RANGE_OF_SERVICES, handler: handleRangeOfServices },
            { field: FIELDS.ICC_PROCEDURES_1, handler: handleICCProcedures1 },
            { field: FIELDS.ICC_PROCEDURES_2, handler: handleICCProcedures2 }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handleMasterSwitch();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("FundPlatformFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handleMasterSwitch: handleMasterSwitch,
        handleSpecialistType: handleSpecialistType,
        handleRangeOfServices: handleRangeOfServices,
        handleICCProcedures1: handleICCProcedures1,
        handleICCProcedures2: handleICCProcedures2,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

