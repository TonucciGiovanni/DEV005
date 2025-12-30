/**
 * CRM Web Resource: Authorised Individual - Step 3.1 Fit and Proper Logic
 * Form: Authorised Individual Main Form
 * Entity: dfsa_authorised_individual
 * Step: 3.1 Fit and Proper
 * 
 * This step has multiple Yes/No questions where selecting "Yes" shows a 
 * corresponding "Please provide a detailed explanation" field.
 * 
 * DEPLOYMENT:
 * 1. Upload this file as a Web Resource in CRM
 * 2. Add to the Authorised Individual form
 * 3. Configure Form OnLoad event: FitAndProperHandler.onLoad
 * 4. Pass execution context as first parameter
 */

var FitAndProperHandler = window.FitAndProperHandler || {};

(function() {
    "use strict";

    // ============================================================
    // CONFIGURATION
    // ============================================================
    
    var YES_VALUE = 1;  // Yes option value for Two Options field
    var NO_VALUE = 0;   // No option value for Two Options field

    // ============================================================
    // FIELD MAPPINGS - Trigger Question -> Explanation Field
    // ============================================================
    
    // Array of question/explanation pairs for Regulatory Disclosures section
    var REGULATORY_DISCLOSURE_MAPPINGS = [
        {
            question: "dfsa_beenconvictedorfoundguiltybyanycourtofcom",
            explanation: "dfsa_pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenthesubjectofdisciplinaryproceduresbyag",
            explanation: "cr5f7_q123pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_contravenedanyprovisionoffinancialservicesle",
            explanation: "cr5f7_q125pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenrefusedorrestrictedtherighttocarryona",
            explanation: "cr5f7_q127pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beendismissedorrequestedtoresignfromanyoff",
            explanation: "cr5f7_q129pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenconcernedwiththemanagementofabodycorpo",
            explanation: "cr5f7_q131pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenthesubjectofanadversefindinginacivil",
            explanation: "cr5f7_q133pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenthesubjectanadversefindingoranagreeds",
            explanation: "cr5f7_q135pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenthesubjectofanorderofdisqualificationa",
            explanation: "cr5f7_q137pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenadirectororconcernedinthemanagementof",
            explanation: "cr5f7_q139pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenapartnerorconcernedinthemanagementofa",
            explanation: "cr5f7_q141pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beenthesubjectofacomplaintinconnectionwith",
            explanation: "cr5f7_q143pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_beencensureddisciplinedcriticisedbyorbeen",
            explanation: "cr5f7_q145pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_receivedawarningwhetherpublicorprivatetha",
            explanation: "cr5f7_q147pleaseprovideadetailedexplanation"
        }
    ];
    
    // Array of question/explanation pairs for Legal Disclosures section
    var LEGAL_DISCLOSURE_MAPPINGS = [
        {
            question: "dfsa_thesubjectofanycriminalinvestigation",
            explanation: "cr5f7_q149pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_thesubjectofanyproceedingsrelatingtoanycri",
            explanation: "cr5f7_q151pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_apartytoanycivilproceeding",
            explanation: "cr5f7_q153pleaseprovideadetailedexplanation"
        },
        {
            question: "dfsa_thesubjectofanyinvestigationreviewordiscip",
            explanation: "cr5f7_q155pleaseprovideadetailedexplanation"
        }
    ];
    
    // Other Relevant Information section
    var OTHER_INFO_MAPPING = {
        question: "dfsa_isthereanyotherinformationthatthecandidate",
        explanation: "cr5f7_q157pleaseprovideadetailedexplanation",
        fileUpload: "dfsa_pleaseuploadanysupportingdocuments"
    };
    
    // Combine all mappings
    var ALL_MAPPINGS = REGULATORY_DISCLOSURE_MAPPINGS.concat(LEGAL_DISCLOSURE_MAPPINGS);

    // ============================================================
    // UTILITY FUNCTIONS
    // ============================================================
    
    var DEBUG = true;
    
    function log(message, data) {
        if (DEBUG && console && console.log) {
            if (data !== undefined) {
                console.log("[FitAndProper] " + message, data);
            } else {
                console.log("[FitAndProper] " + message);
            }
        }
    }
    
    function getFieldValue(formContext, fieldName) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            return attribute.getValue();
        }
        log("Field not found: " + fieldName);
        return null;
    }
    
    function setControlVisible(formContext, controlName, isVisible) {
        var control = formContext.getControl(controlName);
        if (control) {
            control.setVisible(isVisible);
            log("Set " + controlName + " visible: " + isVisible);
        } else {
            log("Control not found: " + controlName);
        }
    }
    
    function setFieldRequired(formContext, fieldName, isRequired) {
        var attribute = formContext.getAttribute(fieldName);
        if (attribute) {
            attribute.setRequiredLevel(isRequired ? "required" : "none");
            log("Set " + fieldName + " required: " + isRequired);
        }
    }

    // ============================================================
    // SHOW/HIDE LOGIC HANDLERS
    // ============================================================

    /**
     * Generic handler for Yes/No questions that show/hide explanation fields
     * Creates a handler function for a specific mapping
     */
    function createQuestionHandler(mapping) {
        return function(executionContext) {
            var formContext = executionContext.getFormContext();
            var value = getFieldValue(formContext, mapping.question);
            
            log("Question " + mapping.question + " changed to:", value);
            
            var isYes = (value === YES_VALUE || value === true);
            
            // Show/hide the explanation field
            setControlVisible(formContext, mapping.explanation, isYes);
            
            // Make explanation required when shown
            setFieldRequired(formContext, mapping.explanation, isYes);
        };
    }

    /**
     * Handler for "Other Relevant Information" question
     * Shows both explanation field and file upload when Yes is selected
     */
    function handleOtherInfoChange(executionContext) {
        var formContext = executionContext.getFormContext();
        var value = getFieldValue(formContext, OTHER_INFO_MAPPING.question);
        
        log("Other relevant info question changed to:", value);
        
        var isYes = (value === YES_VALUE || value === true);
        
        // Show/hide the explanation field
        setControlVisible(formContext, OTHER_INFO_MAPPING.explanation, isYes);
        setFieldRequired(formContext, OTHER_INFO_MAPPING.explanation, isYes);
        
        // Show/hide the file upload field
        setControlVisible(formContext, OTHER_INFO_MAPPING.fileUpload, isYes);
    }

    // ============================================================
    // INITIALIZATION
    // ============================================================

    /**
     * Set initial visibility state based on current field values
     */
    function setInitialVisibility(formContext) {
        log("Setting initial visibility for Step 3.1...");
        
        var mockContext = {
            getFormContext: function() { return formContext; }
        };
        
        // Hide all explanation fields initially
        ALL_MAPPINGS.forEach(function(mapping) {
            setControlVisible(formContext, mapping.explanation, false);
        });
        
        // Hide other info explanation and file upload
        setControlVisible(formContext, OTHER_INFO_MAPPING.explanation, false);
        setControlVisible(formContext, OTHER_INFO_MAPPING.fileUpload, false);
        
        // Evaluate current values for all questions
        ALL_MAPPINGS.forEach(function(mapping) {
            var handler = createQuestionHandler(mapping);
            handler(mockContext);
        });
        
        // Evaluate other info question
        handleOtherInfoChange(mockContext);
        
        log("Initial visibility set complete.");
    }

    /**
     * Register onChange event handlers
     */
    function registerEventHandlers(formContext) {
        log("Registering event handlers for Step 3.1...");
        
        // Register handlers for all Yes/No questions
        ALL_MAPPINGS.forEach(function(mapping) {
            var attribute = formContext.getAttribute(mapping.question);
            if (attribute) {
                var handler = createQuestionHandler(mapping);
                attribute.addOnChange(handler);
                log("Registered handler for: " + mapping.question);
            } else {
                log("WARNING: Field not found: " + mapping.question);
            }
        });
        
        // Register handler for other info question
        var otherInfoAttr = formContext.getAttribute(OTHER_INFO_MAPPING.question);
        if (otherInfoAttr) {
            otherInfoAttr.addOnChange(handleOtherInfoChange);
            log("Registered handler for: " + OTHER_INFO_MAPPING.question);
        } else {
            log("WARNING: Field not found: " + OTHER_INFO_MAPPING.question);
        }
        
        log("Event handlers registered.");
    }

    // ============================================================
    // PUBLIC API
    // ============================================================

    /**
     * Form OnLoad Handler
     */
    FitAndProperHandler.onLoad = function(executionContext) {
        log("=== Step 3.1 Fit and Proper Form OnLoad ===");
        
        var formContext = executionContext.getFormContext();
        
        registerEventHandlers(formContext);
        setInitialVisibility(formContext);
        
        log("=== OnLoad Complete ===");
    };

    // Expose handlers for testing
    FitAndProperHandler.handleOtherInfoChange = handleOtherInfoChange;
    FitAndProperHandler.createQuestionHandler = createQuestionHandler;

})();

