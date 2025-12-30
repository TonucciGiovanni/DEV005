/**
 * ApplicationForWaiverLogic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic for Application for a Waiver Form
 * 
 * Entity: cr5f7_applicationforawaiver
 * Source: Power Pages Multi-step Form "Application_for_Waiver_Form"
 * 
 * To use:
 * 1. Upload as Web Resource in CRM
 * 2. Add to form libraries
 * 3. Set OnLoad event: ApplicationForWaiverHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var ApplicationForWaiverHandler = (function() {
    "use strict";
    
    // Debug mode - set to true for console logging
    var DEBUG = false;
    
    function log() {
        if (DEBUG) {
            console.log.apply(console, ["[ApplicationForWaiverHandler]"].concat(Array.prototype.slice.call(arguments)));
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
        log("Field not found:", fieldName);
        return null;
    }
    
    function setFieldValue(formContext, fieldName, value) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.setValue(value);
            attr.fireOnChange();
        }
    }
    
    function setFieldVisible(formContext, fieldName, visible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.controls.forEach(function(control) {
                control.setVisible(visible);
            });
            log("setFieldVisible:", fieldName, "=", visible);
        } else {
            log("Field not found for visibility:", fieldName);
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
    
    function setFieldRequired(formContext, fieldName, required) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.setRequiredLevel(required ? "required" : "none");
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
    // VALUE MAPPINGS
    // ============================================
    
    /**
     * Standard Waiver Type mapping
     * Maps option set values to corresponding description fields
     */
    var waiverTypeMapping = {
        356960000: "dfsa_aw_desc_pinrules432to434rule624andc",
        356960001: "dfsa_aw_desc_genrule752",
        356960002: "dfsa_aw_desc_genrule752andamlrule11213",
        356960003: "dfsa_aw_desc1_genrule752andamlrule11213",
        356960004: "dfsa_aw_desc_articles111",
        356960005: "dfsa_aw_desc_cirrule1321"
    };
    
    // ============================================
    // STEP 1.1 REQUIREMENT HANDLERS
    // ============================================
    
    /**
     * Main Reason for Application logic
     * Trigger: cr5f7_whatisthemainreasonforthisapplication
     * 
     * Portal Logic Analysis:
     * - $mainReasonNextRow = row after main reason = desired outcome field
     * - $desiredOutcomeNextRow = row after desired outcome = full explanation field
     * - $waiverQuestionNextRow = row after waiver question = standard waiver selector
     * 
     * Option 1 or 2 (_0 or _1): 
     *   - Show $mainReasonNextRow (desired outcome)
     *   - Hide $desiredOutcomeNextRow (full explanation)
     *   - Hide $waiverQuestionNextRow (waiver selector row)
     *   - Hide standard waiver selector
     *   - Force "No" on waiver question
     * 
     * Option 3 (_2 - "To apply for a new waiver/modification"):
     *   - SHOW desired outcome (keep visible)
     *   - SHOW full explanation
     *   - SHOW "Are you applying for waiver" question
     *   - Force "No" on waiver question (fresh start)
     */
    function handleMainReasonChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var mainReason = getFieldValue(formContext, "cr5f7_whatisthemainreasonforthisapplication");
        
        log("Main reason value:", mainReason);
        
        // Option values from CRM (verified from screenshot):
        // 612320000 = To renew an existing waiver/modification (Option 1)
        // 612320001 = To amend an existing waiver/modification (Option 2)
        // 612320002 = To apply for a new waiver/modification (Option 3)
        var isOption1Or2 = (mainReason === 612320000 || mainReason === 612320001);
        var isOption3 = (mainReason === 612320002);
        
        if (isOption1Or2) {
            // Show desired outcome field
            setFieldVisible(formContext, "cr5f7_whatisthedesiredoutcomeofthisapplicati", true);
            
            // Show the notice number selection (for renew/amend existing waiver)
            setFieldVisible(formContext, "dfsa_pleaseselectthenoticenumberofthewaivermodi", true);
            
            // dfsa_pleaseprovideafullandclearexplanationofwhy is ALWAYS visible (no hide/show)
            
            // Hide waiver question and related fields
            setFieldVisible(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers", false);
            setFieldVisible(formContext, "dfsa_aw_whichstandardwaiverareyouapplyingfor", false);
            
            // Hide light modification (shown only when waiver=No in Option 3)
            setFieldVisible(formContext, "dfsa_whatsortoflightmodificationyouarelookingfo", false);
            
            // Hide all waiver description fields
            hideAllWaiverDescriptions(formContext);
            
            // Force "No" on the waiver question (356960001 = No)
            setFieldValue(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers", 356960001);
            
        } else if (isOption3) {
            // Keep desired outcome field VISIBLE (per user requirement)
            setFieldVisible(formContext, "cr5f7_whatisthedesiredoutcomeofthisapplicati", true);
            
            // Hide the notice number selection (not needed for new waiver)
            setFieldVisible(formContext, "dfsa_pleaseselectthenoticenumberofthewaivermodi", false);
            
            // dfsa_pleaseprovideafullandclearexplanationofwhy is ALWAYS visible (no hide/show)
            
            // Show "Are you applying for waiver" question
            setFieldVisible(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers", true);
            
            // Force "No" initially (fresh start each time Option 3 is selected)
            // 356960001 = No
            setFieldValue(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers", 356960001);
            
            // Trigger the waiver change handler to set proper visibility
            handleApplyingForWaiverChange(executionContext);
        } else {
            // No selection - hide the notice number field
            setFieldVisible(formContext, "dfsa_pleaseselectthenoticenumberofthewaivermodi", false);
        }
    }
    
    /**
     * Are you applying for one of the below waivers? logic
     * Trigger: dfsa_aw_areyouapplyingforoneofthebelowwaivers
     * Field Type: Picklist (OptionSet) - NOT Boolean
     * 
     * Portal Logic Analysis:
     * When Yes (_0 is checked):
     *   - Show $waiverQuestionNextRow
     *   - Show standard waiver selector
     *   - Hide row after dfsa_aw_desc_cirrule1321
     *   - Hide light modification field
     *   - Call toggleWaiverDisplay() to show selected description
     * 
     * When No (_1 is checked):
     *   - Hide $waiverQuestionNextRow
     *   - Hide standard waiver selector
     *   - Show row after dfsa_aw_desc_cirrule1321
     *   - Show light modification field
     *   - Hide all waiver descriptions
     */
    function handleApplyingForWaiverChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var applyingForWaiver = getFieldValue(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers");
        
        log("Applying for waiver (Picklist value):", applyingForWaiver);
        
        // Option values from CRM (verified from console):
        // 356960000 = Yes
        // 356960001 = No
        var isYes = (applyingForWaiver === 356960000);
        
        if (isYes) {
            // Yes - show waiver selector
            setFieldVisible(formContext, "dfsa_aw_whichstandardwaiverareyouapplyingfor", true);
            
            // Hide light modification field
            setFieldVisible(formContext, "dfsa_whatsortoflightmodificationyouarelookingfo", false);
            
            // Trigger waiver type selection to show appropriate description
            handleWaiverTypeChange(executionContext);
            
        } else {
            // No - hide waiver selector
            setFieldVisible(formContext, "dfsa_aw_whichstandardwaiverareyouapplyingfor", false);
            
            // Show light modification field
            setFieldVisible(formContext, "dfsa_whatsortoflightmodificationyouarelookingfo", true);
            
            // Hide all waiver description fields
            hideAllWaiverDescriptions(formContext);
        }
    }
    
    /**
     * Which standard waiver are you applying for? logic
     * Trigger: dfsa_aw_whichstandardwaiverareyouapplyingfor
     * 
     * Shows the corresponding description field based on selection
     */
    function handleWaiverTypeChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var waiverType = getFieldValue(formContext, "dfsa_aw_whichstandardwaiverareyouapplyingfor");
        
        log("Waiver type selected:", waiverType);
        
        // Hide all waiver description fields first
        hideAllWaiverDescriptions(formContext);
        
        // Show the matching description field
        if (waiverType !== null && waiverTypeMapping[waiverType]) {
            setFieldVisible(formContext, waiverTypeMapping[waiverType], true);
        }
    }
    
    /**
     * Hides all waiver description fields
     */
    function hideAllWaiverDescriptions(formContext) {
        Object.keys(waiverTypeMapping).forEach(function(key) {
            setFieldVisible(formContext, waiverTypeMapping[key], false);
        });
    }
    
    // ============================================
    // STEP 1.2 SPECIFIC DETAILS HANDLERS
    // ============================================
    
    /**
     * Content for waiver/modification notice logic
     * Trigger: cr5f7_areyoucontentforthewaivermodificationnotice
     * 
     * No (false): Show reasons field
     * Yes (true): Hide reasons field
     */
    function handleWaiverNoticeContentChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var isContent = getFieldValue(formContext, "cr5f7_areyoucontentforthewaivermodificationnotice");
        
        log("Content for waiver notice:", isContent);
        
        // If "No" (not content), show the reasons field
        // Field: cr5f7_pleasestateyourreasonswhyweshouldnotpublis
        setFieldVisible(formContext, "cr5f7_pleasestateyourreasonswhyweshouldnotpublis", isContent === false);
    }
    
    /**
     * Is there any other information? logic
     * Trigger: dfsa_isthereanyotherinformationyouwouldliketos
     * 
     * Portal Logic: Shows/hides the NEXT TWO rows (not just one!)
     * Yes (true): Show both additional info fields
     * No (false): Hide both additional info fields
     */
    function handleOtherInformationChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var hasOtherInfo = getFieldValue(formContext, "dfsa_isthereanyotherinformationyouwouldliketos");
        
        log("Has other information:", hasOtherInfo);
        
        // Show/hide TWO fields (text area and file upload)
        // Row 1: Text field for additional information
        setFieldVisible(formContext, "cr5f7_pleaseaddtextandifrequireduploaddocuments", hasOtherInfo === true);
        
        // Row 2: File upload for supporting documents (if applicable)
        // TODO: Verify this field name - it may be a file/attachment field
        // setFieldVisible(formContext, "SECOND_FIELD_NAME_HERE", hasOtherInfo === true);
    }
    
    /**
     * Q26 - Since DFSA last approved logic (shows Q27)
     * Trigger: cr5f7_2a_rsincethedfsalastapprovedandissueda
     * 
     * Yes (true/1): Show Q27 (provide details)
     * No: Hide Q27
     */
    function handleQ26Change(executionContext) {
        var formContext = executionContext.getFormContext();
        var q26Value = getFieldValue(formContext, "cr5f7_2a_rsincethedfsalastapprovedandissueda");
        
        log("Q26 value:", q26Value);
        
        // Show Q27 if Yes
        setFieldVisible(formContext, "dfsa_providedetailsbelow", q26Value === true);
    }
    
    // ============================================
    // STEP 1.3 ADDITIONAL INFORMATION HANDLERS
    // ============================================
    
    /**
     * Step 1.3 uses a GENERIC PATTERN for Yes/No boolean fields:
     * - All textarea rows are hidden by default
     * - When a Yes/No radio is changed to "Yes", show the corresponding textarea
     * - When changed to "No", hide the textarea and optionally clear it
     * 
     * Identified field pairs:
     * 1. cr5f7_1a_rsincethedfsalastapprovedandissuedth → cr5f7_1pleaseprovideafullandclearexplanationo
     * 2. cr5f7_isthereanyprecedentwherethedfsahasprevious → cr5f7_notice
     */
    
    /**
     * 3-1A_R: Since the DFSA last approved... (Boolean)
     * Shows: 3-1 Please provide a full and clear explanation
     */
    function handle31AChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, "cr5f7_1a_rsincethedfsalastapprovedandissuedth");
        
        log("3-1A_R value:", value);
        setFieldVisible(formContext, "cr5f7_1pleaseprovideafullandclearexplanationo", value === true);
    }
    
    /**
     * Is there any precedent where the DFSA has previously... (Boolean)
     * Shows: Please provide details of the precedent
     */
    function handlePrecedentChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, "cr5f7_isthereanyprecedentwherethedfsahasprevious");
        
        log("Precedent value:", value);
        setFieldVisible(formContext, "cr5f7_notice", value === true);
    }
    
    // ============================================
    // STEP 2.1 DECLARATION HANDLERS
    // ============================================
    
    /**
     * Upload electronic signature option logic
     * Trigger: cr5f7_pleasecheckifyouwanttouploadanonelectroni
     * 
     * Portal Logic:
     * No (false/0): Show previous row (signature field), hide next row (upload)
     * Yes (true/1): Show next row (upload field)
     * 
     * Fields identified:
     * - cr5f7_signature (Memo) - Electronic signature field (previous row)
     * - dfsa_uploadthesign (Virtual/File) - Upload signature file (next row)
     */
    function handleSignatureOptionChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var uploadOption = getFieldValue(formContext, "cr5f7_pleasecheckifyouwanttouploadanonelectroni");
        
        log("Upload signature option:", uploadOption);
        
        // Two Option field values:
        // getValue() returns: true or 1 = Yes, false or 0 = No
        // 
        // Portal Logic:
        // No (0/false): Show signature (prevRow), hide upload (nextRow)
        // Yes (1/true): Keep signature visible, show upload (nextRow)
        
        // Handle both boolean (true/false) and integer (1/0) values
        var isYes = (uploadOption === true || uploadOption === 1);
        
        log("isYes:", isYes);
        
        if (isYes) {
            // Yes - user wants to upload a non-electronic signature
            // Show upload field, signature field STAYS VISIBLE (per portal code)
            setFieldVisible(formContext, "dfsa_uploadthesign", true);
            // Note: cr5f7_signature is NOT hidden (commented out in portal code)
            log("YES selected - Showing upload signature field (signature stays visible)");
        } else {
            // No (false/0) or null - user wants electronic signature (default)
            // Show signature field, hide upload field
            setFieldVisible(formContext, "cr5f7_signature", true);
            setFieldVisible(formContext, "dfsa_uploadthesign", false);
            log("NO selected - Showing electronic signature field, hiding upload");
        }
    }
    
    // ============================================
    // MAIN EVENT HANDLERS
    // ============================================
    
    /**
     * Form OnLoad handler
     */
    function onLoad(executionContext) {
        log("onLoad triggered");
        
        var formContext = executionContext.getFormContext();
        
        // ========================================
        // STEP 1.1 - Requirement
        // ========================================
        
        // Main reason change handler
        addOnChange(formContext, "cr5f7_whatisthemainreasonforthisapplication", handleMainReasonChange);
        
        // Applying for waiver change handler
        addOnChange(formContext, "dfsa_aw_areyouapplyingforoneofthebelowwaivers", handleApplyingForWaiverChange);
        
        // Waiver type selection change handler
        addOnChange(formContext, "dfsa_aw_whichstandardwaiverareyouapplyingfor", handleWaiverTypeChange);
        
        // ========================================
        // STEP 1.2 - Specific Details
        // ========================================
        
        // Waiver notice content change handler
        addOnChange(formContext, "cr5f7_areyoucontentforthewaivermodificationnotice", handleWaiverNoticeContentChange);
        
        // Other information change handler
        addOnChange(formContext, "dfsa_isthereanyotherinformationyouwouldliketos", handleOtherInformationChange);
        
        // Q26 change handler (shows Q27)
        addOnChange(formContext, "cr5f7_2a_rsincethedfsalastapprovedandissueda", handleQ26Change);
        
        // ========================================
        // STEP 1.3 - Additional Information
        // ========================================
        
        // 3-1A_R change handler
        addOnChange(formContext, "cr5f7_1a_rsincethedfsalastapprovedandissuedth", handle31AChange);
        
        // Precedent change handler
        addOnChange(formContext, "cr5f7_isthereanyprecedentwherethedfsahasprevious", handlePrecedentChange);
        
        // ========================================
        // STEP 2.1 - Declaration
        // ========================================
        
        // Signature option change handler
        addOnChange(formContext, "cr5f7_pleasecheckifyouwanttouploadanonelectroni", handleSignatureOptionChange);
        
        // ========================================
        // Evaluate initial state
        // ========================================
        log("Evaluating initial visibility state");
        
        // Step 1.1
        handleMainReasonChange(executionContext);
        handleApplyingForWaiverChange(executionContext);
        handleWaiverTypeChange(executionContext);
        
        // Step 1.2
        handleWaiverNoticeContentChange(executionContext);
        handleOtherInformationChange(executionContext);
        handleQ26Change(executionContext);
        
        // Step 1.3
        handle31AChange(executionContext);
        handlePrecedentChange(executionContext);
        
        // Step 2.1
        handleSignatureOptionChange(executionContext);
        
        log("onLoad complete");
    }
    
    /**
     * Form OnSave handler (optional)
     */
    function onSave(executionContext) {
        log("onSave triggered");
    }
    
    function setDebugMode(enabled) {
        DEBUG = enabled;
        log("Debug mode:", enabled ? "enabled" : "disabled");
    }
    
    // ============================================
    // PUBLIC API
    // ============================================
    
    return {
        onLoad: onLoad,
        onSave: onSave,
        setDebugMode: setDebugMode,
        
        // Expose individual handlers for testing
        // Step 1.1
        handleMainReasonChange: handleMainReasonChange,
        handleApplyingForWaiverChange: handleApplyingForWaiverChange,
        handleWaiverTypeChange: handleWaiverTypeChange,
        // Step 1.2
        handleWaiverNoticeContentChange: handleWaiverNoticeContentChange,
        handleOtherInformationChange: handleOtherInformationChange,
        handleQ26Change: handleQ26Change,
        // Step 1.3
        handle31AChange: handle31AChange,
        handlePrecedentChange: handlePrecedentChange,
        // Step 2.1
        handleSignatureOptionChange: handleSignatureOptionChange,
        
        // Expose utilities
        getFieldValue: getFieldValue,
        setFieldVisible: setFieldVisible,
        setFieldRequired: setFieldRequired
    };
    
})();

/*
 * ============================================
 * FIELD REFERENCE (Verified against Dataverse)
 * ============================================
 * 
 * STEP 1.1 REQUIREMENT:
 * 
 * Trigger: cr5f7_whatisthemainreasonforthisapplication (Picklist - Main reason)
 *   Option 1 or 2 (Renew/Amend existing):
 *     → SHOW: cr5f7_whatisthedesiredoutcomeofthisapplicati (String)
 *     → SHOW: dfsa_pleaseselectthenoticenumberofthewaivermodi (Notice number lookup)
 *     → HIDE: dfsa_aw_areyouapplyingforoneofthebelowwaivers
 *     → HIDE: dfsa_aw_whichstandardwaiverareyouapplyingfor
 *     → HIDE: dfsa_whatsortoflightmodificationyouarelookingfo
 *     → HIDE: All waiver descriptions
 *   Option 3 (New waiver):
 *     → SHOW: cr5f7_whatisthedesiredoutcomeofthisapplicati
 *     → HIDE: dfsa_pleaseselectthenoticenumberofthewaivermodi (Notice number lookup)
 *     → SHOW: dfsa_aw_areyouapplyingforoneofthebelowwaivers
 * 
 *   ALWAYS VISIBLE (no conditional logic):
 *     - dfsa_pleaseprovideafullandclearexplanationofwhy (String)
 * 
 * Trigger: dfsa_aw_areyouapplyingforoneofthebelowwaivers (Picklist - NOT Boolean!)
 *   Yes:
 *     → SHOW: dfsa_aw_whichstandardwaiverareyouapplyingfor
 *     → HIDE: dfsa_whatsortoflightmodificationyouarelookingfo
 *     → Show matching waiver description
 *   No:
 *     → HIDE: dfsa_aw_whichstandardwaiverareyouapplyingfor
 *     → SHOW: dfsa_whatsortoflightmodificationyouarelookingfo
 *     → HIDE: All waiver descriptions
 * 
 * Trigger: dfsa_aw_whichstandardwaiverareyouapplyingfor (Picklist - Waiver type)
 *   → 6 description fields (see mapping below)
 * 
 * STEP 1.2 SPECIFIC DETAILS:
 * - cr5f7_areyoucontentforthewaivermodificationnotice (Boolean)
 *   → cr5f7_pleasestateyourreasonswhyweshouldnotpublis (String)
 * - dfsa_isthereanyotherinformationyouwouldliketos (Boolean)
 *   → cr5f7_pleaseaddtextandifrequireduploaddocuments (Memo)
 *   → [SECOND FIELD - verify in form designer]
 * - cr5f7_2a_rsincethedfsalastapprovedandissueda (Boolean - Q26)
 *   → dfsa_providedetailsbelow (Memo - Q27)
 * 
 * STEP 1.3 ADDITIONAL INFORMATION:
 * - cr5f7_1a_rsincethedfsalastapprovedandissuedth (Boolean - 3-1A_R)
 *   → cr5f7_1pleaseprovideafullandclearexplanationo (String)
 * - cr5f7_isthereanyprecedentwherethedfsahasprevious (Boolean)
 *   → cr5f7_notice (String - precedent details)
 * 
 * STEP 2.1 DECLARATION:
 * - cr5f7_pleasecheckifyouwanttouploadanonelectroni (Boolean)
 *   → cr5f7_signature (Memo - electronic signature)
 *   → cr5f7_uploadsignaturefile (File - upload signature)
 * 
 * WAIVER DESCRIPTION FIELDS (all Picklist type):
 * - dfsa_aw_desc_pinrules432to434rule624andc (PIN Rules 4.3.2-4.3.4)
 * - dfsa_aw_desc_genrule752 (GEN Rule 7.5.2)
 * - dfsa_aw_desc_genrule752andamlrule11213 (GEN Rule + AML Rule)
 * - dfsa_aw_desc1_genrule752andamlrule11213 (GEN Rule + AML Rule alt)
 * - dfsa_aw_desc_articles111 (Articles 11(1))
 * - dfsa_aw_desc_cirrule1321 (CIR Rule 13.2.1)
 * 
 * WAIVER TYPE OPTION VALUES MAPPING:
 * - 356960000 → dfsa_aw_desc_pinrules432to434rule624andc
 * - 356960001 → dfsa_aw_desc_genrule752
 * - 356960002 → dfsa_aw_desc_genrule752andamlrule11213
 * - 356960003 → dfsa_aw_desc1_genrule752andamlrule11213
 * - 356960004 → dfsa_aw_desc_articles111
 * - 356960005 → dfsa_aw_desc_cirrule1321
 */
