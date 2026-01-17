/**
 * GR Clients 2.2 Subgrid Form Handler (Step 3.2)
 * CRM Web Resource for GR_Clients_2.2 subgrid
 * 
 * This script handles complex show/hide logic based on expected sources of clients.
 */

var GRClients22FormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        EXPECTED_SOURCES: "dfsa_expectedsourcesofclients",
        ARE_REASSIGNED_CLIENTS: "dfsa_2cq_arethereassignedclientssourcedfromar",
        
        // Conditional fields (Group A - Reassignments)
        CONFIRM_ONBOARDING: "dfsa_ca_pleaseconfirmthatonboardingofclientstrans",
        PROVIDE_FURTHER_DETAILS: "dfsa_2cq_pleaseprovidefurtherdetailsincludingna",
        
        // Conditional field (Group B - Referrals/Intermediaries/Marketing)
        CLIENTS_FROM_REFERRALS: "dfsa_2cq_clientsobtainedfromreferralsintermedi"
    };

    // Option Set Values for Expected Sources
    var SOURCE_VALUES = {
        // Group A - Show reassignment fields
        INTERNAL_REASSIGNMENTS: 356960002,
        REASSIGNMENTS_FROM_ANOTHER_ENTITY: 356960003,
        
        // Group B - Show referrals field
        REFERRALS: 356960004,
        FROM_INTERMEDIARIES: 356960005,
        NEW_CLIENTS_FROM_MARKETING: 356960006
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[GRClients22FormHandler] " + message);
        }
    }

    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        return attr ? attr.getValue() : null;
    }

    function setFieldVisible(formContext, fieldName, isVisible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.controls.forEach(function(control) {
                control.setVisible(isVisible);
            });
            log("Set " + fieldName + " visible: " + isVisible);
        } else {
            log("WARNING: Field not found: " + fieldName);
        }
    }

    function isYes(value) {
        return value === true || value === 1 || value === "1";
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Main handler for client sources visibility logic
     */
    function handleExpectedSourcesVisibility(executionContext) {
        var formContext = executionContext.getFormContext();
        
        var expectedSources = getFieldValue(formContext, FIELDS.EXPECTED_SOURCES);
        var areReassignedClients = getFieldValue(formContext, FIELDS.ARE_REASSIGNED_CLIENTS);
        
        log("Expected Sources: " + expectedSources);
        log("Are Reassigned Clients: " + areReassignedClients);
        
        // Check if Group A (Reassignments)
        var isGroupA = (expectedSources === SOURCE_VALUES.INTERNAL_REASSIGNMENTS || 
                        expectedSources === SOURCE_VALUES.REASSIGNMENTS_FROM_ANOTHER_ENTITY);
        
        // Check if Group B (Referrals/Intermediaries/Marketing)
        var isGroupB = (expectedSources === SOURCE_VALUES.REFERRALS || 
                        expectedSources === SOURCE_VALUES.FROM_INTERMEDIARIES || 
                        expectedSources === SOURCE_VALUES.NEW_CLIENTS_FROM_MARKETING);
        
        if (isGroupA) {
            // Show reassignment fields
            setFieldVisible(formContext, FIELDS.CONFIRM_ONBOARDING, true);
            setFieldVisible(formContext, FIELDS.ARE_REASSIGNED_CLIENTS, true);
            setFieldVisible(formContext, FIELDS.CLIENTS_FROM_REFERRALS, false);
            
            // Nested logic: Show further details if "Yes" selected
            var showFurtherDetails = isYes(areReassignedClients);
            setFieldVisible(formContext, FIELDS.PROVIDE_FURTHER_DETAILS, showFurtherDetails);
            
        } else if (isGroupB) {
            // Show referrals field
            setFieldVisible(formContext, FIELDS.CONFIRM_ONBOARDING, false);
            setFieldVisible(formContext, FIELDS.ARE_REASSIGNED_CLIENTS, false);
            setFieldVisible(formContext, FIELDS.PROVIDE_FURTHER_DETAILS, false);
            setFieldVisible(formContext, FIELDS.CLIENTS_FROM_REFERRALS, true);
            
        } else {
            // Hide all conditional fields
            setFieldVisible(formContext, FIELDS.CONFIRM_ONBOARDING, false);
            setFieldVisible(formContext, FIELDS.ARE_REASSIGNED_CLIENTS, false);
            setFieldVisible(formContext, FIELDS.PROVIDE_FURTHER_DETAILS, false);
            setFieldVisible(formContext, FIELDS.CLIENTS_FROM_REFERRALS, false);
        }
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.CONFIRM_ONBOARDING, false);
        setFieldVisible(formContext, FIELDS.ARE_REASSIGNED_CLIENTS, false);
        setFieldVisible(formContext, FIELDS.PROVIDE_FURTHER_DETAILS, false);
        setFieldVisible(formContext, FIELDS.CLIENTS_FROM_REFERRALS, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var triggerFields = [
            FIELDS.EXPECTED_SOURCES,
            FIELDS.ARE_REASSIGNED_CLIENTS
        ];

        triggerFields.forEach(function(fieldName) {
            var attr = formContext.getAttribute(fieldName);
            if (attr) {
                attr.addOnChange(handleExpectedSourcesVisibility);
                log("Registered handler for: " + fieldName);
            } else {
                log("WARNING: Field not found: " + fieldName);
            }
        });
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleExpectedSourcesVisibility(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - GR Clients 2.2 (3.2)");

        var formContext = executionContext.getFormContext();

        hideAllConditionalFields(formContext);
        registerEventHandlers(formContext);
        evaluateVisibility(executionContext);

        log("Form OnLoad completed.");
    }

    // ============================================
    // PUBLIC API
    // ============================================

    return {
        onLoad: onLoad,
        handleExpectedSourcesVisibility: handleExpectedSourcesVisibility
    };

})();

