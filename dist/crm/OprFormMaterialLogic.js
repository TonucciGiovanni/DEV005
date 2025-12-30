/**
 * OperationalReadinessFormNewLogic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic for Operational Readiness Form_New
 * 
 * Generated: 2025-12-18T12:24:37.038Z
 * Source: Power Pages Multi-step Form
 * 
 * IMPORTANT: This is a generated starting point. Review and adjust as needed.
 * 
 * To use:
 * 1. Upload as Web Resource in CRM
 * 2. Add to form libraries
 * 3. Set OnLoad event: OperationalReadinessFormNewHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var OperationalReadinessFormNewHandler = (function() {
    "use strict";
    
    // Debug mode - set to true for console logging
    var DEBUG = false;
    
    function log() {
        if (DEBUG) {
            console.log.apply(console, ["[OperationalReadinessFormNewHandler]"].concat(Array.prototype.slice.call(arguments)));
        }
    }
    
    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    /**
     * Safely gets a field value
     * @param {Object} formContext - The form context
     * @param {string} fieldName - Logical name of the field
     * @returns {*} Field value or null
     */
    function getFieldValue(formContext, fieldName) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            return attr.getValue();
        }
        log("Field not found:", fieldName);
        return null;
    }
    
    /**
     * Sets field visibility (all controls)
     * @param {Object} formContext - The form context
     * @param {string} fieldName - Logical name of the field
     * @param {boolean} visible - Visibility state
     */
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
    
    /**
     * Sets section visibility
     * @param {Object} formContext - The form context
     * @param {string} tabName - Name of the tab containing the section
     * @param {string} sectionName - Name of the section
     * @param {boolean} visible - Visibility state
     */
    function setSectionVisible(formContext, tabName, sectionName, visible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(visible);
                log("setSectionVisible:", tabName + "/" + sectionName, "=", visible);
            } else {
                log("Section not found:", sectionName, "in tab", tabName);
            }
        } else {
            log("Tab not found:", tabName);
        }
    }
    
    /**
     * Sets tab visibility
     * @param {Object} formContext - The form context
     * @param {string} tabName - Name of the tab
     * @param {boolean} visible - Visibility state
     */
    function setTabVisible(formContext, tabName, visible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            tab.setVisible(visible);
            log("setTabVisible:", tabName, "=", visible);
        } else {
            log("Tab not found:", tabName);
        }
    }
    
    /**
     * Sets field requirement level
     * @param {Object} formContext - The form context
     * @param {string} fieldName - Logical name of the field
     * @param {string} level - 'none', 'required', or 'recommended'
     */
    function setFieldRequired(formContext, fieldName, level) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.setRequiredLevel(level);
            log("setFieldRequired:", fieldName, "=", level);
        }
    }
    
    /**
     * Adds OnChange handler to a field
     * @param {Object} formContext - The form context
     * @param {string} fieldName - Logical name of the field
     * @param {Function} handler - Event handler function
     */
    function addOnChange(formContext, fieldName, handler) {
        var attr = formContext.getAttribute(fieldName);
        if (attr) {
            attr.addOnChange(handler);
            log("addOnChange:", fieldName);
        } else {
            log("Cannot add OnChange - field not found:", fieldName);
        }
    }
    
    // ============================================
    // VALUE MAPPINGS (From Portal Logic)
    // ============================================
    
    // ============================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ============================================
    
    /**
     * Handler for 1.2 Declarations - Upload Signature Visibility
     * 
     * Original Portal Logic:
     * When radio button cr5f7_sig_alternativelyisanuploadedfilecontaini = 1 (Yes)
     *   → Show the 'uploadsignature' section
     * Otherwise
     *   → Hide the 'uploadsignature' section
     */
    function handle12Declarations(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // Get the radio button value
        // In CRM, Two Options (boolean) field returns true/false
        // OptionSet would return the numeric value
        var signatureOption = getFieldValue(formContext, "cr5f7_sig_alternativelyisanuploadedfilecontaini");
        log("cr5f7_sig_alternativelyisanuploadedfilecontaini =", signatureOption);

        // Determine if we should show the upload signature field
        // cr5f7_sig_alternativelyisanuploadedfilecontaini is a Boolean field
        // true = Yes (show upload), false = No (hide upload)
        var showUploadSignature = (signatureOption === true);
        
        // Show/Hide the Upload Signature field
        // Field: dfsa_uploadsignature (Upload Signature)
        setFieldVisible(formContext, "dfsa_uploadsignature", showUploadSignature);
        
        log("Upload signature field visible:", showUploadSignature);
    }
    
    // ============================================
    // MAIN EVENT HANDLERS
    // ============================================
    
    /**
     * Form OnLoad handler
     * Attach this to the form's OnLoad event
     * 
     * @param {Object} executionContext - CRM execution context
     */
    function onLoad(executionContext) {
        log("onLoad triggered");
        
        var formContext = executionContext.getFormContext();
        
        // Wire up OnChange handlers
        addOnChange(formContext, "cr5f7_sig_alternativelyisanuploadedfilecontaini", function(ctx) {
            handle12Declarations(ctx);
        });

        // Evaluate initial state
        log("Evaluating initial visibility state");
        handle12Declarations(executionContext);
        
        log("onLoad complete");
    }
    
    /**
     * Form OnSave handler (optional)
     * Attach if you need save-time validation
     */
    function onSave(executionContext) {
        log("onSave triggered");
        // Add save-time logic here if needed
    }
    
    /**
     * Enable/disable debug mode
     * @param {boolean} enabled - Debug state
     */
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
        
        // Expose utility functions for custom use
        getFieldValue: getFieldValue,
        setFieldVisible: setFieldVisible,
        setSectionVisible: setSectionVisible,
        setTabVisible: setTabVisible,
        setFieldRequired: setFieldRequired
    };
    
})();

/*
 * ============================================
 * FIELD REFERENCE
 * ============================================
 * 
 * TRIGGER FIELDS:
 *   - cr5f7_sig_alternativelyisanuploadedfilecontaini
 *     Type: Two Options (Yes/No) or OptionSet
 *     Purpose: Controls visibility of signature upload section
 * 
 * TARGET SECTIONS/FIELDS:
 *   - 'uploadsignature' section (Portal name)
 *     → Update with actual CRM section/field names
 * 
 * OTHER FIELDS FROM FORM (from entity dfsa_oprformmaterial):
 *   - dfsa_opr_pleaseuploadacopyoftheleaseagreement (file upload, from 1.1 Conditions)
 * 
 * CRM FORM TABS (update these to match your actual form tab names):
 *   - 0.1 Application Guidelines  → tab_application_guidelines (example)
 *   - 0.2 DIFC Disclosure         → tab_difc_disclosure
 *   - 0.3 Applicant Details       → tab_applicant_details
 *   - 1.1 Conditions              → tab_conditions
 *   - 1.2 Declarations            → tab_declarations
 * 
 * TO FIND ACTUAL TAB/SECTION NAMES:
 *   1. Open form in CRM Form Designer
 *   2. Click on tab/section
 *   3. Check 'Name' property in properties panel
 *   Or use browser console: Xrm.Page.ui.tabs.get().forEach(t => console.log(t.getName()))
 * 
 * PORTAL LOGIC SUMMARY:
 *   Form Step 1.2 Declarations has one show/hide rule:
 *   - When "Alternatively, is an uploaded file containing..." = Yes (1)
 *   - Show the upload signature section
 *   - Otherwise hide it
 */
