/**
 * OprFormMaterialLogic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic for OPR Form Material
 * Entity: dfsa_oprformmaterial
 * 
 * Source: Power Pages "Operational Readiness Form_New"
 * Generated: 2025-12-07
 * 
 * Show/Hide Rules:
 * 1. When "Alternatively is an uploaded file containing..." = Yes
 *    → Show the upload signature section/field
 * 
 * Deployment:
 * 1. Upload as Web Resource
 * 2. Add to form libraries
 * 3. Set OnLoad: OprFormMaterialHandler.onLoad
 * 4. Check "Pass execution context as first parameter"
 */

var OprFormMaterialHandler = (function() {
    "use strict";
    
    // Set to true for console logging during testing
    var DEBUG = false;
    
    /**
     * Debug logging helper
     */
    function log() {
        if (DEBUG) {
            console.log.apply(console, ["[OprFormMaterial]"].concat(Array.prototype.slice.call(arguments)));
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
        log("Warning: Field not found:", fieldName);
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
            log("Warning: Cannot set visibility - field not found:", fieldName);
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
                log("Warning: Section not found:", sectionName, "in tab", tabName);
            }
        } else {
            log("Warning: Tab not found:", tabName);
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
            log("Warning: Tab not found:", tabName);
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
            log("addOnChange registered:", fieldName);
        } else {
            log("Warning: Cannot add OnChange - field not found:", fieldName);
        }
    }
    
    // ============================================
    // FIELD NAME CONFIGURATION
    // ============================================
    
    /**
     * Field names verified from CRM form discovery
     * Form: OPR Form Material (Authorisation Hub)
     * Entity: dfsa_oprformmaterial
     */
    var FIELD_CONFIG = {
        // Trigger field: "Alternatively, is an uploaded file containing..."
        // Type: Boolean (Two Options)
        signatureOptionField: "cr5f7_sig_alternativelyisanuploadedfilecontaini",
        
        // Target field to show/hide: Upload Signature file field
        // Type: File
        uploadSignatureField: "dfsa_uploadsignature",
        
        // Section containing the upload signature (for section-level visibility if needed)
        uploadSignatureTab: "tab_5",           // 1.2 Declarations
        uploadSignatureSection: "tab_5_section_3"  // Signature section
    };
    
    // ============================================
    // SHOW/HIDE RULE HANDLERS
    // ============================================
    
    /**
     * Rule: Upload Signature Visibility
     * 
     * Logic (from Power Pages):
     * - Trigger: cr5f7_sig_alternativelyisanuploadedfilecontaini (Boolean/Two Options)
     * - When TRUE (Yes): Show dfsa_uploadsignature file upload field
     * - When FALSE (No): Hide dfsa_uploadsignature file upload field
     * 
     * Location: Tab "1.2 Declarations" > Section "Signature"
     */
    function handleSignatureUploadVisibility(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // Get the trigger field value (Boolean field)
        var signatureOption = getFieldValue(formContext, FIELD_CONFIG.signatureOptionField);
        
        log("Signature option value:", signatureOption, "Type:", typeof signatureOption);
        
        // Determine visibility - Boolean field returns true/false
        var shouldShow = (signatureOption === true);
        
        // Apply field visibility
        setFieldVisible(formContext, FIELD_CONFIG.uploadSignatureField, shouldShow);
        
        // Optionally also control the section visibility (uncomment if needed)
        // setSectionVisible(formContext, FIELD_CONFIG.uploadSignatureTab, FIELD_CONFIG.uploadSignatureSection, shouldShow);
        
        log("Upload signature visibility:", shouldShow);
    }
    
    // ============================================
    // MAIN EVENT HANDLERS
    // ============================================
    
    /**
     * Form OnLoad handler
     * 
     * Attach to form OnLoad event:
     * - Library: new_/scripts/OprFormMaterialLogic.js
     * - Function: OprFormMaterialHandler.onLoad
     * - Pass execution context: ✓ Checked
     */
    function onLoad(executionContext) {
        log("========================================");
        log("OprFormMaterialHandler.onLoad triggered");
        log("========================================");
        
        var formContext = executionContext.getFormContext();
        
        // Wire up OnChange event handlers
        log("Registering OnChange handlers...");
        addOnChange(formContext, FIELD_CONFIG.signatureOptionField, handleSignatureUploadVisibility);
        
        // Evaluate initial visibility state
        log("Evaluating initial visibility...");
        handleSignatureUploadVisibility(executionContext);
        
        log("onLoad complete");
    }
    
    /**
     * Form OnSave handler (optional)
     * Add if you need save-time validation
     */
    function onSave(executionContext) {
        log("onSave triggered");
        // Add save-time logic here if needed
    }
    
    /**
     * Enable/disable debug mode
     * Run in browser console: OprFormMaterialHandler.setDebugMode(true)
     */
    function setDebugMode(enabled) {
        DEBUG = enabled;
        console.log("[OprFormMaterial] Debug mode:", enabled ? "ENABLED" : "DISABLED");
        if (enabled) {
            console.log("[OprFormMaterial] Field configuration:", FIELD_CONFIG);
        }
    }
    
    /**
     * Lists all fields on the form (for debugging)
     * Run in browser console: OprFormMaterialHandler.listFields()
     */
    function listFields(executionContext) {
        if (!executionContext) {
            console.log("Usage: Call from form context or use Xrm.Page");
            return;
        }
        var formContext = executionContext.getFormContext ? 
            executionContext.getFormContext() : executionContext;
            
        console.log("=== Fields on Form ===");
        formContext.data.entity.attributes.forEach(function(attr) {
            console.log(attr.getName(), "=", attr.getValue());
        });
    }
    
    // ============================================
    // PUBLIC API
    // ============================================
    
    return {
        // Event handlers (attach to form)
        onLoad: onLoad,
        onSave: onSave,
        
        // Debugging tools
        setDebugMode: setDebugMode,
        listFields: listFields,
        
        // Rule handlers (for manual testing)
        handleSignatureUploadVisibility: handleSignatureUploadVisibility,
        
        // Utility functions (for extending)
        utils: {
            getFieldValue: getFieldValue,
            setFieldVisible: setFieldVisible,
            setSectionVisible: setSectionVisible,
            setTabVisible: setTabVisible,
            setFieldRequired: setFieldRequired
        }
    };
    
})();

/*
 * ============================================
 * DEPLOYMENT CHECKLIST
 * ============================================
 * 
 * ✅ 1. Field names verified:
 *       - Trigger: cr5f7_sig_alternativelyisanuploadedfilecontaini (Boolean)
 *       - Target: dfsa_uploadsignature (File)
 *       - Tab: tab_5 (1.2 Declarations)
 *       - Section: tab_5_section_3 (Signature)
 * 
 * □ 2. Upload as Web Resource in CRM (Authorisation Hub solution)
 * □ 3. Add to "OPR Form Material" form libraries
 * □ 4. Configure OnLoad event:
 *       - Function: OprFormMaterialHandler.onLoad
 *       - Pass execution context: ✓
 * □ 5. Optionally set dfsa_uploadsignature to hidden by default in form designer
 * □ 6. Test with debug mode: OprFormMaterialHandler.setDebugMode(true)
 * □ 7. Save and Publish form
 * 
 * TROUBLESHOOTING:
 * - Enable debug: OprFormMaterialHandler.setDebugMode(true)
 * - Check trigger field: Xrm.Page.getAttribute("cr5f7_sig_alternativelyisanuploadedfilecontaini").getValue()
 * - Check target field: Xrm.Page.getControl("dfsa_uploadsignature").getVisible()
 */
