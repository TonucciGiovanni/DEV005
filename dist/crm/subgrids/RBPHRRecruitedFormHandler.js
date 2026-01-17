/**
 * RBP HR Recruited Subgrid Form Handler (Step 3.1)
 * CRM Web Resource for RBP_HR_Recruited subgrid
 * 
 * This script handles complex nested show/hide logic for HR recruitment fields.
 */

var RBPHRRecruitedFormHandler = (function() {
    "use strict";

    // ============================================
    // FIELD CONSTANTS
    // ============================================

    var FIELDS = {
        // Trigger fields
        HOW_WHERE_RECRUITED: "dfsa_howwherewillstaffberecruitedfrom",
        EXTERNAL_ADVISORS_HIRED: "dfsa_hr_willtheexternaladvisorsconsultantsbehire",
        PAY_REFERRAL_FEES: "dfsa_hr_willtheapplicantfirmpayreferralfeestoth",
        TYPICAL_PERCENTAGE: "dfsa_hr_whatisthetypicalpercentageofadvisoryrefe",
        APPLY_MONETARY_CAP: "dfsa_hr_willtheapplicantfirmapplyanymonetarycap",
        
        // Conditional field
        CAP_PERCENTAGE_AMOUNT: "dfsa_hr_dfsa_pleaseprovidethecappercentageamount"
    };

    // Option Set Values
    var VALUES = {
        // External recruitment option
        EXTERNAL: 356960004,
        
        // Yes for boolean/two-option fields
        YES: true,
        
        // Percentage values that trigger monetary cap question
        PERCENTAGE_HIGH: [356960002, 356960003, 356960004]
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    function log(message) {
        if (typeof console !== "undefined") {
            console.log("[RBPHRRecruitedFormHandler] " + message);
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
        return value === true || value === 1 || value === "1" || value === VALUES.YES;
    }

    // ============================================
    // HANDLER FUNCTIONS
    // ============================================

    /**
     * Main handler for all HR recruitment visibility logic
     * Handles nested cascading visibility based on multiple field values
     */
    function handleHRRecruitmentVisibility(executionContext) {
        var formContext = executionContext.getFormContext();
        
        var howWhereRecruited = getFieldValue(formContext, FIELDS.HOW_WHERE_RECRUITED);
        var externalAdvisorsHired = getFieldValue(formContext, FIELDS.EXTERNAL_ADVISORS_HIRED);
        var payReferralFees = getFieldValue(formContext, FIELDS.PAY_REFERRAL_FEES);
        var typicalPercentage = getFieldValue(formContext, FIELDS.TYPICAL_PERCENTAGE);
        var applyMonetaryCap = getFieldValue(formContext, FIELDS.APPLY_MONETARY_CAP);
        
        log("How/Where Recruited: " + howWhereRecruited);
        log("External Advisors Hired: " + externalAdvisorsHired);
        log("Pay Referral Fees: " + payReferralFees);
        log("Typical Percentage: " + typicalPercentage);
        log("Apply Monetary Cap: " + applyMonetaryCap);
        
        // Level 1: Check if External recruitment (356960004)
        var isExternal = (howWhereRecruited === VALUES.EXTERNAL);
        
        if (!isExternal) {
            // Hide all nested fields if not External
            setFieldVisible(formContext, FIELDS.EXTERNAL_ADVISORS_HIRED, false);
            setFieldVisible(formContext, FIELDS.PAY_REFERRAL_FEES, false);
            setFieldVisible(formContext, FIELDS.TYPICAL_PERCENTAGE, false);
            setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, false);
            setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
            return;
        }
        
        // Level 1 passed - Show external advisors question
        setFieldVisible(formContext, FIELDS.EXTERNAL_ADVISORS_HIRED, true);
        
        // Level 2: Check if External Advisors Hired = Yes
        if (!isYes(externalAdvisorsHired)) {
            setFieldVisible(formContext, FIELDS.PAY_REFERRAL_FEES, false);
            setFieldVisible(formContext, FIELDS.TYPICAL_PERCENTAGE, false);
            setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, false);
            setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
            return;
        }
        
        // Level 2 passed - Show pay referral fees question
        setFieldVisible(formContext, FIELDS.PAY_REFERRAL_FEES, true);
        
        // Level 3: Check if Pay Referral Fees = Yes
        if (!isYes(payReferralFees)) {
            setFieldVisible(formContext, FIELDS.TYPICAL_PERCENTAGE, false);
            setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, false);
            setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
            return;
        }
        
        // Level 3 passed - Show typical percentage question
        setFieldVisible(formContext, FIELDS.TYPICAL_PERCENTAGE, true);
        
        // Level 4: Check if Typical Percentage is high (356960002, 356960003, or 356960004)
        var isHighPercentage = VALUES.PERCENTAGE_HIGH.indexOf(typicalPercentage) !== -1;
        
        if (!isHighPercentage) {
            setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, false);
            setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
            return;
        }
        
        // Level 4 passed - Show apply monetary cap question
        setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, true);
        
        // Level 5: Check if Apply Monetary Cap = Yes
        if (!isYes(applyMonetaryCap)) {
            setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
            return;
        }
        
        // Level 5 passed - Show cap percentage amount field
        setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, true);
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    function hideAllConditionalFields(formContext) {
        log("Hiding all conditional fields initially...");
        
        setFieldVisible(formContext, FIELDS.EXTERNAL_ADVISORS_HIRED, false);
        setFieldVisible(formContext, FIELDS.PAY_REFERRAL_FEES, false);
        setFieldVisible(formContext, FIELDS.TYPICAL_PERCENTAGE, false);
        setFieldVisible(formContext, FIELDS.APPLY_MONETARY_CAP, false);
        setFieldVisible(formContext, FIELDS.CAP_PERCENTAGE_AMOUNT, false);
    }

    function registerEventHandlers(formContext) {
        log("Registering onChange event handlers...");

        var triggerFields = [
            FIELDS.HOW_WHERE_RECRUITED,
            FIELDS.EXTERNAL_ADVISORS_HIRED,
            FIELDS.PAY_REFERRAL_FEES,
            FIELDS.TYPICAL_PERCENTAGE,
            FIELDS.APPLY_MONETARY_CAP
        ];

        triggerFields.forEach(function(fieldName) {
            var attr = formContext.getAttribute(fieldName);
            if (attr) {
                attr.addOnChange(handleHRRecruitmentVisibility);
                log("Registered handler for: " + fieldName);
            } else {
                log("WARNING: Field not found: " + fieldName);
            }
        });
    }

    function evaluateVisibility(executionContext) {
        log("Evaluating visibility rules...");
        handleHRRecruitmentVisibility(executionContext);
    }

    function onLoad(executionContext) {
        log("Form OnLoad - RBP HR Recruited (3.1)");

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
        handleHRRecruitmentVisibility: handleHRRecruitmentVisibility
    };

})();

