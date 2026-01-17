/**
 * Final Stages Form Handler (Steps 3.6 Fees, 3.7 Fit & Proper, 3.8 Declaration)
 * CRM Web Resource for General Requirements Form - Final Stages
 * 
 * OnLoad Function: FinalStagesFormHandler.onLoad
 * 
 * =====================================================
 * 3.6 FEES - No show/hide logic
 * =====================================================
 * 
 * =====================================================
 * 3.7 FIT & PROPER - Show/Hide Rules (all Yes/true triggers):
 * =====================================================
 * 1. cr5f7_istheapplicantfirmoranymemberoftheapplica (Yes) → Show cr5f7_2pleaseprovideadetailedexplanationofevent
 * 2. cr5f7_haveanyofthecontrollersshareholdersotherm (Yes) → Show cr5f7_3pleaseprovideadetailedexplanationofevent
 * 3. cr5f7_bbeenthesubjectofdisciplinaryproceduresby (Yes) → Show cr5f7_4pleaseprovideadetailedexplanationofevent
 * 4. cr5f7_ccontravenedanyprovisionoffinancialservices (Yes) → Show cr5f7_5pleaseprovideadetailedexplanationofevent
 * 5. cr5f7_dbeenrefusedorhadarestrictionplacedonthe (Yes) → Show cr5f7_6pleaseprovideadetailedexplanationofevent
 * 6. cr5f7_ebeenthesubjectofanadversefindingoranag (Yes) → Show cr5f7_7pleaseprovideadetailedexplanationofevent
 * 7. cr5f7_fbeencensureddisciplinedcriticisedorthes (Yes) → Show cr5f7_8pleaseprovideadetailedexplanationofevent
 * 8. cr5f7_greceivedawarningwhetherpublicorprivate (Yes) → Show cr5f7_9pleaseprovideadetailedexplanationofevent
 * 9. cr5f7_hwithdrawnorbeenrequestedtowithdrawanap (Yes) → Show cr5f7_pleaseprovideadetailedexplanationoftheevent
 * 10. cr5f7_hastheapplicantfirmoranymemberoftheapplic (Yes) → Show cr5f7_pleasestatethenumberofcomplaintsreceivedand
 * 11. dfsa_isthereanyotherinformationthattheapplicant (Yes) → Show dfsa_pleaseprovideadetailedexplanation
 * 
 * =====================================================
 * 3.8 DECLARATION - Show/Hide Rules:
 * =====================================================
 * 1. cr5f7_pleaseselectthebasisofyourauthoritytosign (612320004=Other) → Show explanation field
 * 2. cr5f7_alternativelypleaseselectyesbelowtouploada (Yes) → Show "Upload Signature" section
 */

var FinalStagesFormHandler = (function() {
    "use strict";

    // =====================================================
    // 3.7 FIT & PROPER - FIELD MAPPINGS
    // =====================================================
    var FIT_PROPER_MAPPINGS = [
        {
            trigger: "cr5f7_istheapplicantfirmoranymemberoftheapplica",
            target: "cr5f7_2pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_haveanyofthecontrollersshareholdersotherm",
            target: "cr5f7_3pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_bbeenthesubjectofdisciplinaryproceduresby",
            target: "cr5f7_4pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_ccontravenedanyprovisionoffinancialservices",
            target: "cr5f7_5pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_dbeenrefusedorhadarestrictionplacedonthe",
            target: "cr5f7_6pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_ebeenthesubjectofanadversefindingoranag",
            target: "cr5f7_7pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_fbeencensureddisciplinedcriticisedorthes",
            target: "cr5f7_8pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_greceivedawarningwhetherpublicorprivate",
            target: "cr5f7_9pleaseprovideadetailedexplanationofevent"
        },
        {
            trigger: "cr5f7_hwithdrawnorbeenrequestedtowithdrawanap",
            target: "cr5f7_pleaseprovideadetailedexplanationoftheevent"
        },
        {
            trigger: "cr5f7_hastheapplicantfirmoranymemberoftheapplic",
            target: "cr5f7_pleasestatethenumberofcomplaintsreceivedand"
        },
        {
            trigger: "dfsa_isthereanyotherinformationthattheapplicant",
            target: "dfsa_pleaseprovideadetailedexplanation"
        }
    ];

    // =====================================================
    // 3.8 DECLARATION - FIELD CONSTANTS
    // =====================================================
    var DECLARATION = {
        // Authority to Sign
        AUTHORITY_TRIGGER: "cr5f7_pleaseselectthebasisofyourauthoritytosign",
        AUTHORITY_OTHER: 612320004,  // "Other"
        
        // Upload Signature
        UPLOAD_TRIGGER: "cr5f7_alternativelypleaseselectyesbelowtouploada",
        UPLOAD_SECTION: "Upload Signature"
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

    function setSectionVisible(sectionName, isVisible) {
        var section = null;
        _formContext.ui.tabs.forEach(function(tab) {
            var s = tab.sections.get(sectionName);
            if (s) {
                section = s;
            }
        });
        
        if (section && typeof section.setVisible === 'function') {
            section.setVisible(isVisible);
        }
    }

    function getFieldValue(fieldName) {
        var attribute = _formContext.getAttribute(fieldName);
        return attribute ? attribute.getValue() : null;
    }

    function isYes(value) {
        return value === true || value === 1 || value == 1;
    }

    // =====================================================
    // 3.7 FIT & PROPER HANDLERS
    // =====================================================

    function handleFitProperField(mapping) {
        var value = getFieldValue(mapping.trigger);
        setFieldVisible(mapping.target, isYes(value));
    }

    function evaluateFitProper() {
        FIT_PROPER_MAPPINGS.forEach(function(mapping) {
            handleFitProperField(mapping);
        });
    }

    // =====================================================
    // 3.8 DECLARATION HANDLERS
    // =====================================================

    /**
     * Authority to Sign - Other
     * When "Other" (612320004) is selected, show explanation field
     * Note: The target field for "Other" explanation needs to be identified
     */
    function handleAuthorityToSign() {
        var value = getFieldValue(DECLARATION.AUTHORITY_TRIGGER);
        // If there's a specific field to show when "Other" is selected, add it here
        // For now, this is a placeholder for future field identification
    }

    /**
     * Upload Signature Section
     * When Yes is selected, show Upload Signature section
     */
    function handleUploadSignature() {
        var value = getFieldValue(DECLARATION.UPLOAD_TRIGGER);
        setSectionVisible(DECLARATION.UPLOAD_SECTION, isYes(value));
    }

    function evaluateDeclaration() {
        handleAuthorityToSign();
        handleUploadSignature();
    }

    // =====================================================
    // INITIALIZATION
    // =====================================================

    function hideAllConditionalFields() {
        // 3.7 Fit & Proper
        FIT_PROPER_MAPPINGS.forEach(function(mapping) {
            setFieldVisible(mapping.target, false);
        });
        
        // 3.8 Declaration
        setSectionVisible(DECLARATION.UPLOAD_SECTION, false);
    }

    function registerEventHandlers() {
        // 3.7 Fit & Proper
        FIT_PROPER_MAPPINGS.forEach(function(mapping) {
            var attribute = _formContext.getAttribute(mapping.trigger);
            if (attribute) {
                attribute.addOnChange(function() {
                    handleFitProperField(mapping);
                });
            }
        });
        
        // 3.8 Declaration
        var authorityAttr = _formContext.getAttribute(DECLARATION.AUTHORITY_TRIGGER);
        if (authorityAttr) {
            authorityAttr.addOnChange(handleAuthorityToSign);
        }
        
        var uploadAttr = _formContext.getAttribute(DECLARATION.UPLOAD_TRIGGER);
        if (uploadAttr) {
            uploadAttr.addOnChange(handleUploadSignature);
        }
    }

    function evaluateAllVisibility() {
        evaluateFitProper();
        evaluateDeclaration();
    }

    function onLoad(executionContext) {
        _formContext = executionContext.getFormContext();

        hideAllConditionalFields();
        registerEventHandlers();
        evaluateAllVisibility();

        console.log("FinalStagesFormHandler loaded successfully");
    }

    // =====================================================
    // PUBLIC API
    // =====================================================
    return {
        onLoad: onLoad,
        evaluateFitProper: evaluateFitProper,
        evaluateDeclaration: evaluateDeclaration,
        evaluateAllVisibility: evaluateAllVisibility
    };

})();

