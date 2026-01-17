/**
 * Clients Form Handler (Step 3.2)
 * CRM Web Resource for General Requirements Form - 3.2 Clients
 * 
 * OnLoad Function: ClientsFormHandler.onLoad
 * 
 * Show/Hide Rules:
 * 1. dfsa_areanyoftheproposedclientspoliticallyexpose (Yes) → Show dfsa_pleaseprovidedetailedoverview
 * 2. dfsa_co_arethereassignedclientssourcedfromarela (Yes) → Show dfsa_co_pleaseprovidefurtherdetailsincludingname
 * 3. dfsa_areanyoftheproposedclientsfromjurisdictions (Yes) → Show dfsa_providedetailsforclientsfromhighriskjurisdi
 * 4. dfsa_co_doestheapplicantfirmexpecttomaintaino (Yes) → Show dfsa_pleaseprovidefurtherdetailsincludingnamenat
 * 5. dfsa_doestheapplicantfirmexpecttoconductbu (Yes) → Show dfsa_providedetailsforpoliticallyexposedpersonsif
 * 6. dfsa_2cq_arethereassignedclientssourcedfromar (Yes) → Show dfsa_2cq_pleaseprovidefurtherdetailsincludingna
 * 7. dfsa_co_howistheapplicantfirmchargingitsclients includes 356960006 (Other) → Show dfsa_co_pleasespecify
 * 8. dfsa_co_howistheapplicantfirmchargingitsclients has any selection → Show dfsa_pleaseprovidemoreinformationoneachofthecha
 */

var ClientsFormHandler = (function() {
    "use strict";

    // =====================================================
    // FIELD CONSTANTS
    // =====================================================
    var FIELDS = {
        // Rule 1: PEP Clients
        PEP_TRIGGER: "dfsa_areanyoftheproposedclientspoliticallyexpose",
        PEP_DETAILS: "dfsa_pleaseprovidedetailedoverview",
        
        // Rule 2: Assigned Clients from Related Entity
        ASSIGNED_RELATED_TRIGGER: "dfsa_co_arethereassignedclientssourcedfromarela",
        ASSIGNED_RELATED_DETAILS: "dfsa_co_pleaseprovidefurtherdetailsincludingname",
        
        // Rule 3: High-Risk Jurisdictions
        HIGH_RISK_TRIGGER: "dfsa_areanyoftheproposedclientsfromjurisdictions",
        HIGH_RISK_DETAILS: "dfsa_providedetailsforclientsfromhighriskjurisdi",
        
        // Rule 4: Omnibus Accounts
        OMNIBUS_TRIGGER: "dfsa_co_doestheapplicantfirmexpecttomaintaino",
        OMNIBUS_DETAILS: "dfsa_pleaseprovidefurtherdetailsincludingnamenat",
        
        // Rule 5: Conduct Business with PEPs
        PEP_BUSINESS_TRIGGER: "dfsa_doestheapplicantfirmexpecttoconductbu",
        PEP_BUSINESS_DETAILS: "dfsa_providedetailsforpoliticallyexposedpersonsif",
        
        // Rule 6: Assigned Clients (2cq variant - may not exist)
        ASSIGNED_2CQ_TRIGGER: "dfsa_2cq_arethereassignedclientssourcedfromar",
        ASSIGNED_2CQ_DETAILS: "dfsa_2cq_pleaseprovidefurtherdetailsincludingna",
        
        // Rules 7-8: Charging Clients (Multi-select)
        CHARGING_TRIGGER: "dfsa_co_howistheapplicantfirmchargingitsclients",
        CHARGING_SPECIFY: "dfsa_co_pleasespecify",
        CHARGING_INFO: "dfsa_pleaseprovidemoreinformationoneachofthecha"
    };

    // Option Set Values
    var VALUES = {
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

    function multiSelectHasAny(fieldName) {
        var value = getFieldValue(fieldName);
        if (value && Array.isArray(value)) {
            return value.length > 0;
        }
        if (value && typeof value === 'string') {
            return value.trim().length > 0;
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
     * Rule 1: PEP Clients
     * Yes → Show detailed overview
     */
    function handlePEPClients() {
        var value = getFieldValue(FIELDS.PEP_TRIGGER);
        setFieldVisible(FIELDS.PEP_DETAILS, isYes(value));
    }

    /**
     * Rule 2: Assigned Clients from Related Entity
     * Yes → Show details
     */
    function handleAssignedRelated() {
        var value = getFieldValue(FIELDS.ASSIGNED_RELATED_TRIGGER);
        setFieldVisible(FIELDS.ASSIGNED_RELATED_DETAILS, isYes(value));
    }

    /**
     * Rule 3: High-Risk Jurisdictions
     * Yes → Show details
     */
    function handleHighRisk() {
        var value = getFieldValue(FIELDS.HIGH_RISK_TRIGGER);
        setFieldVisible(FIELDS.HIGH_RISK_DETAILS, isYes(value));
    }

    /**
     * Rule 4: Omnibus Accounts
     * Yes → Show details
     */
    function handleOmnibus() {
        var value = getFieldValue(FIELDS.OMNIBUS_TRIGGER);
        setFieldVisible(FIELDS.OMNIBUS_DETAILS, isYes(value));
    }

    /**
     * Rule 5: Conduct Business with PEPs
     * Yes → Show details
     */
    function handlePEPBusiness() {
        var value = getFieldValue(FIELDS.PEP_BUSINESS_TRIGGER);
        setFieldVisible(FIELDS.PEP_BUSINESS_DETAILS, isYes(value));
    }

    /**
     * Rule 6: Assigned Clients (2cq variant)
     * Yes → Show details
     */
    function handleAssigned2CQ() {
        var value = getFieldValue(FIELDS.ASSIGNED_2CQ_TRIGGER);
        setFieldVisible(FIELDS.ASSIGNED_2CQ_DETAILS, isYes(value));
    }

    /**
     * Rules 7-8: Charging Clients
     * Other (356960006) → Show specify
     * Any selection → Show more information
     */
    function handleCharging() {
        // Rule 7: Other selected
        var showSpecify = multiSelectContains(FIELDS.CHARGING_TRIGGER, VALUES.OTHER);
        setFieldVisible(FIELDS.CHARGING_SPECIFY, showSpecify);
        
        // Rule 8: Any selection
        var showInfo = multiSelectHasAny(FIELDS.CHARGING_TRIGGER);
        setFieldVisible(FIELDS.CHARGING_INFO, showInfo);
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        setFieldVisible(FIELDS.PEP_DETAILS, false);
        setFieldVisible(FIELDS.ASSIGNED_RELATED_DETAILS, false);
        setFieldVisible(FIELDS.HIGH_RISK_DETAILS, false);
        setFieldVisible(FIELDS.OMNIBUS_DETAILS, false);
        setFieldVisible(FIELDS.PEP_BUSINESS_DETAILS, false);
        setFieldVisible(FIELDS.ASSIGNED_2CQ_DETAILS, false);
        setFieldVisible(FIELDS.CHARGING_SPECIFY, false);
        setFieldVisible(FIELDS.CHARGING_INFO, false);
    }

    function registerEventHandlers() {
        var handlers = [
            { field: FIELDS.PEP_TRIGGER, handler: handlePEPClients },
            { field: FIELDS.ASSIGNED_RELATED_TRIGGER, handler: handleAssignedRelated },
            { field: FIELDS.HIGH_RISK_TRIGGER, handler: handleHighRisk },
            { field: FIELDS.OMNIBUS_TRIGGER, handler: handleOmnibus },
            { field: FIELDS.PEP_BUSINESS_TRIGGER, handler: handlePEPBusiness },
            { field: FIELDS.ASSIGNED_2CQ_TRIGGER, handler: handleAssigned2CQ },
            { field: FIELDS.CHARGING_TRIGGER, handler: handleCharging }
        ];

        handlers.forEach(function(item) {
            var attribute = _formContext.getAttribute(item.field);
            if (attribute) {
                attribute.addOnChange(item.handler);
            }
        });
    }

    function evaluateAllVisibility() {
        handlePEPClients();
        handleAssignedRelated();
        handleHighRisk();
        handleOmnibus();
        handlePEPBusiness();
        handleAssigned2CQ();
        handleCharging();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("ClientsFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        handlePEPClients: handlePEPClients,
        handleAssignedRelated: handleAssignedRelated,
        handleHighRisk: handleHighRisk,
        handleOmnibus: handleOmnibus,
        handlePEPBusiness: handlePEPBusiness,
        handleAssigned2CQ: handleAssigned2CQ,
        handleCharging: handleCharging,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

