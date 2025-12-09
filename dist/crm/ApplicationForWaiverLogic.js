/**
 * ApplicationForWaiverLogic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic for Application for Waiver
 * Entity: cr5f7_applicationforawaiver
 * 
 * Source: Power Pages "Application_for_Waiver_Form"
 * Generated: 2025-12-07
 * 
 * Tabs on this form:
 *   - Application Guidelines (0.1)
 *   - Requestor Information (0.2)
 *   - Requirement (1.1)
 *   - Specific details (1.2)
 *   - Declaration (2.1)
 *   - Fees (2.2)
 */

var ApplicationForWaiverHandler = (function() {
    "use strict";
    
    var DEBUG = false;
    
    function log() {
        if (DEBUG) {
            console.log.apply(console, ["[WaiverForm]"].concat(Array.prototype.slice.call(arguments)));
        }
    }
    
    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            return attr.getValue();
        }
        log("Warning: Field not found:", fieldName);
        return null;
    }
    
    function setFieldVisible(formContext, fieldName, visible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.controls.forEach(function(control) {
                control.setVisible(visible);
            });
            log("setFieldVisible:", fieldName, "=", visible);
        } else {
            log("Warning: Field not found:", fieldName);
        }
    }
    
    function setFieldRequired(formContext, fieldName, required) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.setRequiredLevel(required ? "required" : "none");
            log("setFieldRequired:", fieldName, "=", required);
        }
    }
    
    function setSectionVisible(formContext, tabName, sectionName, visible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(visible);
                log("setSectionVisible:", tabName + "/" + sectionName, "=", visible);
            }
        }
    }
    
    function addOnChange(formContext, fieldName, handler) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.addOnChange(handler);
            log("addOnChange:", fieldName);
        }
    }
    
    // ============================================
    // FIELD CONFIGURATION
    // ============================================
    
    var FIELDS = {
        // Tab: 1.1 Requirement - Main trigger fields
        mainReason: "cr5f7_whatisthemainreasonforthisapplication",
        desiredOutcome: "cr5f7_whatisthedesiredoutcomeofthisapplicati",
        applyingForWaiver: "dfsa_aw_areyouapplyingforoneofthebelowwaivers",
        whichStandardWaiver: "dfsa_aw_whichstandardwaiverareyouapplyingfor",
        lightModification: "dfsa_whatsortoflightmodificationyouarelookingfo",
        
        // Waiver description fields (shown based on waiver selection)
        waiverDesc_pinrules: "dfsa_aw_desc_pinrules432to434rule624andc",
        waiverDesc_genrule752: "dfsa_aw_desc_genrule752",
        waiverDesc_genrule752aml: "dfsa_aw_desc_genrule752andamlrule11213",
        waiverDesc1_genrule752aml: "dfsa_aw_desc1_genrule752andamlrule11213",
        waiverDesc_pibrule362: "dfsa_aw_desc_pibrule362",
        waiverDesc_cirrule1321: "dfsa_aw_desc_cirrule1321",
        
        // Tab: 1.2 Specific Details
        contentForNotice: "cr5f7_areyoucontentforthewaivermodificationnotice",
        reasonsNotPublish: "cr5f7_pleasestateyourreasonswhyweshouldnotpublis",
        otherInformation: "dfsa_isthereanyotherinformationyouwouldliketos",
        sinceLastApproved: "cr5f7_2a_rsincethedfsalastapprovedandissueda",
        provideDetailsBelow: "cr5f7_providedetailsbelow",
        
        // Tab: 2.1 Declaration
        uploadNonElectronic: "cr5f7_pleasecheckifyouwanttouploadanonelectroni",
        signature: "cr5f7_signature",
        uploadSignature: "dfsa_uploadthesign"
    };
    
    // Waiver value mapping: optionset value -> description field to show
    var WAIVER_MAPPING = {
        356960000: FIELDS.waiverDesc_pinrules,      // PIN Rules
        356960001: FIELDS.waiverDesc_genrule752,    // GEN Rule 7.5.2
        356960002: FIELDS.waiverDesc_genrule752aml, // GEN Rule 7.5.2 and AML
        356960003: FIELDS.waiverDesc1_genrule752aml,// GEN Rule 7.5.2 and AML (alt)
        356960004: FIELDS.waiverDesc_pibrule362,    // PIB Rule 3.6.2
        356960005: FIELDS.waiverDesc_cirrule1321    // CIR Rule 13.2.1
    };
    
    // All waiver description fields (for hiding all at once)
    var ALL_WAIVER_DESC_FIELDS = [
        FIELDS.waiverDesc_pinrules,
        FIELDS.waiverDesc_genrule752,
        FIELDS.waiverDesc_genrule752aml,
        FIELDS.waiverDesc1_genrule752aml,
        FIELDS.waiverDesc_pibrule362,
        FIELDS.waiverDesc_cirrule1321
    ];
    
    // ============================================
    // RULE HANDLERS - TAB 1.1 REQUIREMENT
    // ============================================
    
    /**
     * Main Reason Change Handler
     * 
     * Portal Logic Analysis:
     * - $mainReasonNextRow = row containing "desired outcome" field
     * - $desiredOutcomeNextRow = row AFTER "desired outcome" (another field)
     * - $waiverQuestionNextRow = row containing waiver-related fields
     * 
     * When Option 0 or 1 (first two options):
     *   - SHOW desired outcome field
     *   - HIDE everything else (waiver questions, light modification, descriptions)
     *   - Force waiver question to "No"
     * 
     * When Option 2 (third option):
     *   - HIDE desired outcome field
     *   - SHOW "Are you applying for waivers?" question
     *   - Force waiver question to "No" (fresh start)
     *   - Let waiver change handler control the rest
     */
    function handleMainReasonChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var mainReasonValue = getFieldValue(formContext, FIELDS.mainReason);
        
        log("Main reason changed:", mainReasonValue);
        log("Main reason type:", typeof mainReasonValue);
        
        // CRM Optionset Values (verified):
        // 612320000 = "To renew an existing waiver/modification" (Portal _0)
        // 612320001 = "To amend an existing waiver/modification" (Portal _1)
        // 612320002 = "To apply for a new waiver/modification" (Portal _2)
        
        var isRenewOrAmend = (mainReasonValue === 612320000 || mainReasonValue === 612320001);
        var isApplyForNew = (mainReasonValue === 612320002);
        
        if (isRenewOrAmend) {
            log("Renew/Amend selected - showing desired outcome path");
            
            // Show desired outcome field
            setFieldVisible(formContext, FIELDS.desiredOutcome, true);
            
            // ALSO show light modification field for Renew/Amend
            setFieldVisible(formContext, FIELDS.lightModification, true);
            
            // Hide waiver-related fields
            setFieldVisible(formContext, FIELDS.applyingForWaiver, false);
            setFieldVisible(formContext, FIELDS.whichStandardWaiver, false);
            
            // Hide all waiver descriptions
            hideAllWaiverDescriptions(formContext);
            
            // Force waiver question to "No" (356960001)
            var waiverAttr = formContext.getAttribute(FIELDS.applyingForWaiver);
            if (waiverAttr && waiverAttr.getValue() !== 356960001) {
                waiverAttr.setValue(356960001);
                log("Forced waiver question to No");
            }
            
        } else if (isApplyForNew) {
            log("Apply for New selected - showing waiver question path");
            
            // Hide desired outcome
            setFieldVisible(formContext, FIELDS.desiredOutcome, false);
            
            // Show "Are you applying for waivers?" question
            setFieldVisible(formContext, FIELDS.applyingForWaiver, true);
            
            // Force waiver question to "No" initially (fresh start)
            var waiverAttr = formContext.getAttribute(FIELDS.applyingForWaiver);
            if (waiverAttr) {
                // Only reset if we're changing TO option 3
                // waiverAttr.setValue(356960001);
                // Actually, let's evaluate current state instead of forcing
            }
            
            // Let the waiver change handler set the rest
            handleApplyingForWaiverChange(executionContext);
            
        } else {
            log("No selection - hiding all dependent fields");
            
            // No selection yet - hide all dependent fields
            setFieldVisible(formContext, FIELDS.desiredOutcome, false);
            setFieldVisible(formContext, FIELDS.applyingForWaiver, false);
            setFieldVisible(formContext, FIELDS.whichStandardWaiver, false);
            setFieldVisible(formContext, FIELDS.lightModification, false);
            hideAllWaiverDescriptions(formContext);
        }
    }
    
    /**
     * Applying for Waiver Change Handler
     * 
     * Portal Logic:
     * - "Yes" (option 0 / 356960000):
     *     - SHOW standard waiver selector
     *     - HIDE light modification field
     *     - Show selected waiver description (via toggleWaiverDisplay)
     * 
     * - "No" (option 1 / 356960001):
     *     - HIDE standard waiver selector  
     *     - SHOW light modification field
     *     - HIDE all waiver descriptions
     */
    function handleApplyingForWaiverChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var applyingValue = getFieldValue(formContext, FIELDS.applyingForWaiver);
        
        log("Applying for waiver changed:", applyingValue);
        
        // "Yes" = 356960000, "No" = 356960001
        if (applyingValue === 356960000) {
            log("Waiver = Yes - showing standard waiver options");
            
            // Show standard waiver selector
            setFieldVisible(formContext, FIELDS.whichStandardWaiver, true);
            
            // HIDE light modification field (important!)
            setFieldVisible(formContext, FIELDS.lightModification, false);
            
            // Show the selected waiver description
            handleWaiverTypeChange(executionContext);
            
        } else if (applyingValue === 356960001) {
            log("Waiver = No - showing light modification path");
            
            // Hide standard waiver selector
            setFieldVisible(formContext, FIELDS.whichStandardWaiver, false);
            
            // SHOW light modification field (important!)
            setFieldVisible(formContext, FIELDS.lightModification, true);
            
            // Hide all waiver descriptions
            hideAllWaiverDescriptions(formContext);
            
        } else {
            log("Waiver = null - hiding related fields");
            
            // No selection
            setFieldVisible(formContext, FIELDS.whichStandardWaiver, false);
            setFieldVisible(formContext, FIELDS.lightModification, false);
            hideAllWaiverDescriptions(formContext);
        }
    }
    
    /**
     * Which Standard Waiver Change Handler
     * 
     * Portal Logic (toggleWaiverDisplay):
     * - Hide ALL waiver description fields first
     * - Show ONLY the one matching the selected waiver type
     */
    function handleWaiverTypeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var waiverTypeValue = getFieldValue(formContext, FIELDS.whichStandardWaiver);
        
        log("Waiver type changed:", waiverTypeValue);
        
        // Hide all waiver descriptions first
        hideAllWaiverDescriptions(formContext);
        
        // Show the matching description field (if selection made)
        if (waiverTypeValue !== null && WAIVER_MAPPING[waiverTypeValue]) {
            var fieldToShow = WAIVER_MAPPING[waiverTypeValue];
            log("Showing waiver description:", fieldToShow);
            setFieldVisible(formContext, fieldToShow, true);
        }
    }
    
    /**
     * Helper: Hide all waiver description fields
     */
    function hideAllWaiverDescriptions(formContext) {
        log("Hiding all waiver descriptions");
        ALL_WAIVER_DESC_FIELDS.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, false);
        });
    }
    
    // ============================================
    // RULE HANDLERS - TAB 1.2 SPECIFIC DETAILS
    // ============================================
    
    /**
     * Content for Notice Change Handler
     * 
     * Logic:
     * - Yes (true): Show reasons field
     * - No (false): Hide reasons field
     */
    function handleContentForNoticeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.contentForNotice);
        
        log("Content for notice changed:", value);
        
        // If Yes (true), show the reasons field
        setFieldVisible(formContext, FIELDS.reasonsNotPublish, value === true);
    }
    
    /**
     * Other Information Change Handler
     * 
     * Logic:
     * - No (false): Hide additional fields
     * - Yes (true): Show additional fields
     */
    function handleOtherInformationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.otherInformation);
        
        log("Other information changed:", value);
        
        // Note: In Portal it was inverted (No = hide). In CRM, Yes = show
        // Adjust based on your actual requirement
        // setFieldVisible(formContext, "related_field", value === true);
    }
    
    /**
     * Since Last Approved (Q26) Change Handler
     * 
     * Logic:
     * - Yes (true): Show Q27 (provideDetailsBelow)
     * - No (false): Hide Q27
     */
    function handleSinceLastApprovedChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.sinceLastApproved);
        
        log("Since last approved changed:", value);
        
        setFieldVisible(formContext, FIELDS.provideDetailsBelow, value === true);
    }
    
    // ============================================
    // RULE HANDLERS - TAB 2.1 DECLARATION
    // ============================================
    
    /**
     * Upload Non-Electronic Signature Change Handler
     * 
     * Logic:
     * - No (false): Show signature field, hide upload
     * - Yes (true): Show upload field
     */
    function handleUploadNonElectronicChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, FIELDS.uploadNonElectronic);
        
        log("Upload non-electronic changed:", value);
        
        if (value === false) {
            // No - show signature, hide upload
            setFieldVisible(formContext, FIELDS.signature, true);
            setFieldVisible(formContext, FIELDS.uploadSignature, false);
        } else if (value === true) {
            // Yes - show upload
            setFieldVisible(formContext, FIELDS.signature, true); // Keep visible or hide based on requirement
            setFieldVisible(formContext, FIELDS.uploadSignature, true);
        }
    }
    
    // ============================================
    // MAIN EVENT HANDLERS
    // ============================================
    
    /**
     * Form OnLoad Handler
     * 
     * Portal initialization sequence:
     * 1. Hide all controlled fields by default
     * 2. Register change handlers
     * 3. Call change handlers to set correct state based on current values
     */
    function onLoad(executionContext) {
        log("========================================");
        log("ApplicationForWaiverHandler.onLoad");
        log("========================================");
        
        var formContext = executionContext.getFormContext();
        
        // =============================================
        // STEP 1: Set initial hidden state (like Portal)
        // =============================================
        log("Setting initial hidden state...");
        
        // Tab 1.1 - Hide all controlled fields initially
        setFieldVisible(formContext, FIELDS.desiredOutcome, false);
        setFieldVisible(formContext, FIELDS.applyingForWaiver, false);
        setFieldVisible(formContext, FIELDS.whichStandardWaiver, false);
        setFieldVisible(formContext, FIELDS.lightModification, false);
        hideAllWaiverDescriptions(formContext);
        
        // =============================================
        // STEP 2: Register OnChange handlers
        // =============================================
        log("Registering OnChange handlers...");
        
        // Tab 1.1 Requirement
        addOnChange(formContext, FIELDS.mainReason, handleMainReasonChange);
        addOnChange(formContext, FIELDS.applyingForWaiver, handleApplyingForWaiverChange);
        addOnChange(formContext, FIELDS.whichStandardWaiver, handleWaiverTypeChange);
        
        // Tab 1.2 Specific Details
        addOnChange(formContext, FIELDS.contentForNotice, handleContentForNoticeChange);
        addOnChange(formContext, FIELDS.otherInformation, handleOtherInformationChange);
        addOnChange(formContext, FIELDS.sinceLastApproved, handleSinceLastApprovedChange);
        
        // Tab 2.1 Declaration
        addOnChange(formContext, FIELDS.uploadNonElectronic, handleUploadNonElectronicChange);
        
        // =============================================
        // STEP 3: Evaluate initial state based on current values
        // =============================================
        log("Evaluating initial visibility based on current values...");
        
        // Tab 1.1 - Main flow (this cascades to waiver logic)
        handleMainReasonChange(executionContext);
        
        // Tab 1.2
        handleContentForNoticeChange(executionContext);
        handleOtherInformationChange(executionContext);
        handleSinceLastApprovedChange(executionContext);
        
        // Tab 2.1
        handleUploadNonElectronicChange(executionContext);
        
        log("onLoad complete");
    }
    
    /**
     * Form OnSave Handler (optional)
     */
    function onSave(executionContext) {
        log("onSave triggered");
    }
    
    /**
     * Enable debug mode
     */
    function setDebugMode(enabled) {
        DEBUG = enabled;
        console.log("[WaiverForm] Debug mode:", enabled ? "ENABLED" : "DISABLED");
    }
    
    // ============================================
    // PUBLIC API
    // ============================================
    
    return {
        onLoad: onLoad,
        onSave: onSave,
        setDebugMode: setDebugMode,
        
        // Expose handlers for testing
        handleMainReasonChange: handleMainReasonChange,
        handleApplyingForWaiverChange: handleApplyingForWaiverChange,
        handleWaiverTypeChange: handleWaiverTypeChange,
        handleContentForNoticeChange: handleContentForNoticeChange,
        handleSinceLastApprovedChange: handleSinceLastApprovedChange,
        handleUploadNonElectronicChange: handleUploadNonElectronicChange
    };
    
})();

/*
 * ============================================
 * DEPLOYMENT INSTRUCTIONS
 * ============================================
 * 
 * 1. Upload as Web Resource:
 *    - Name: new_/scripts/ApplicationForWaiverLogic.js
 *    - Type: Script (JScript)
 * 
 * 2. Add to Form Libraries:
 *    - Open "Application for Waiver" form
 *    - Add ApplicationForWaiverLogic.js to form libraries
 * 
 * 3. Configure OnLoad Event:
 *    - Function: ApplicationForWaiverHandler.onLoad
 *    - Pass execution context: ✓ Checked
 * 
 * 4. Test with debug mode:
 *    - Console: ApplicationForWaiverHandler.setDebugMode(true)
 * 
 * 5. Save and Publish form
 * 
 * ============================================
 * RULES IMPLEMENTED
 * ============================================
 * 
 * TAB 1.1 Requirement:
 * - Main reason selection controls downstream visibility
 * - Waiver Yes/No controls standard waiver selector
 * - Standard waiver selection shows corresponding description
 * 
 * TAB 1.2 Specific Details:
 * - Content for notice Yes -> Show reasons field
 * - Since last approved Yes -> Show details field
 * 
 * TAB 2.1 Declaration:
 * - Upload non-electronic Yes -> Show upload field
 */

