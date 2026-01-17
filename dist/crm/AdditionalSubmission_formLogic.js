var AdditionalSubmissionForm = (function () {

    // ==========================================
    // SECTION TOGGLE FUNCTIONS (Step 2.x Focused Questions)
    // ==========================================

    function toggleFundManagementSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr21visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_1");
        if (section) section.setVisible(value == 1);
    }

    function toggleRepresentativeOfficeSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_2representativeofficevisibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_3");
        if (section) section.setVisible(value == 1);
    }

    function toggleIslamicEndorsementSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr23visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_4");
        if (section) section.setVisible(value == 1);
    }

    function toggleAdvisingArrangingSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr24visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_5");
        if (section) section.setVisible(value == 1);
    }

    function toggleInsuranceIntermediationSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr25visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_6");
        if (section) section.setVisible(value == 1);
    }

    function toggleAssetManagementSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr26visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_7");
        if (section) section.setVisible(value == 1);
    }

    function toggleSalesAndTradingSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr27visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_8");
        if (section) section.setVisible(value == 1);
    }

    function toggleMoneyServicesSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr210visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_9");
        if (section) section.setVisible(value == 1);
    }

    function toggleInsurancesSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr211visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_10");
        if (section) section.setVisible(value == 1);
    }

    function toggleRetailEndorsementsSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr213visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_11");
        if (section) section.setVisible(value == 1);
    }

    function toggleClientAssetsSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_datasyncgr214visibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_12");
        if (section) section.setVisible(value == 1);
    }

    function toggleFundPlatformSection(executionContext) {
        var formContext = executionContext.getFormContext();
        var attr = formContext.getAttribute("dfsa_21fundplatformvisibility");
        if (!attr) return;
        var value = attr.getValue();
        var section = formContext.ui.tabs.get("tab_8")?.sections.get("tab_8_section_22");
        if (section) section.setVisible(value == 1);
    }

    function toggleFinancialsApplicationField(executionContext) {
        var formContext = executionContext.getFormContext();

        // Controller field (Yes/No)
        var controller = formContext.getAttribute("cr5f7_willtheapplicantbeapplyingforthefinancials");
        if (!controller) return;

        // Target field to show/hide
        var targetCtrl = formContext.getControl("cr5f7_pleaseselectthelegalstatusoftheapplicant");
        if (!targetCtrl) return;

        // Get the Yes/No value (assuming Yes = true/1, No = false/0)
        var value = controller.getValue();

        // Logic: 
        // When Yes (Rep Office) → hide the legal status field
        // When No → show the legal status field (and allow its own logic to continue working)
        if (value === true || value === 1) {
            // Hide the field entirely
            targetCtrl.setVisible(false);
        } else {
            // Show the field so its own logic can take effect again
            targetCtrl.setVisible(true);

            // Re-trigger its own change logic to restore its behavior
            var targetAttr = formContext.getAttribute("cr5f7_pleaseselectthelegalstatusoftheapplicant");
            if (targetAttr && typeof targetAttr.fireOnChange === "function") {
                targetAttr.fireOnChange();
            }
        }
    }

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    /**
     * Safely set field visibility across all controls
     */
    function setFieldVisible(formContext, fieldName, isVisible) {
        var attr = formContext.getAttribute(fieldName);
        if (attr && attr.controls) {
            attr.controls.forEach(function(ctrl) {
                if (ctrl && typeof ctrl.setVisible === 'function') {
                    ctrl.setVisible(isVisible);
                }
            });
        }
    }

    /**
     * Safely set section visibility
     */
    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
            }
        }
    }

    /**
     * Safely set tab visibility
     */
    function setTabVisible(formContext, tabName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            tab.setVisible(isVisible);
        }
    }

    // ==========================================
    // GENERAL SECTOR → SUBSECTOR MAPPING
    // ==========================================

    /**
     * Mapping of General Sector values to allowed Subsector values
     * Based on CRM option set values from console inspection
     */
    var SECTOR_TO_SUBSECTOR_MAP = {
        // Banking (612320000) → Commercial Banking, Credit Provider, Retail banking
        612320000: [612320000, 612320001, 612320002],
        
        // Insurance (612320001) → Reinsurance, Captive Insurance, Insurance Intermediation, Insurance Management
        612320001: [612320003, 612320004, 612320005, 612320006],
        
        // Wealth management (612320002) → Investment Management, Fund Management, Ancillary services, Investment Banking, Private Banking
        612320002: [612320007, 612320008, 612320009, 612320010, 612320011],
        
        // Advisory and arranging (612320003) → Arranger, Financial Advisor, Advisory, Digital Assets
        612320003: [612320012, 612320013, 612320014, 612320015],
        
        // Brokerage (612320004) → Executing Brokers, Platform Brokers, Arranging Brokers
        612320004: [612320016, 612320017, 612320018],
        
        // Financial Technology (FinTech) (612320005) → Crowdfunding, Digital Assets, Money Services
        612320005: [612320019, 612320015, 612320021],
        
        // Credit Rating Agency (612320006) → Credit Rating Agency
        612320006: [612320022],
        
        // Virtual currency/cryptocurrency (612320007) → Virtual currency/cryptocurrency
        612320007: [612320023],
        
        // Crowdfunding (612320008) → Property, Investment, Loan, Reward crowdfunding
        612320008: [612320024, 612320025, 612320026, 612320027],
        
        // Money Services (612320009) → Arranging Money Services, Providing Money Services
        612320009: [612320028, 612320029],
        
        // Regulatory Technology (RegTech) (612320010) → Compliance, Digital onboarding, CDD/KYC, AML/Fin Crime, Risk Management
        612320010: [612320030, 612320031, 612320032, 612320033, 612320034],
        
        // Technology Provider (612320011) → Other
        612320011: [612320035],
        
        // Exchange (612320012) → Other
        612320012: [612320035],
        
        // Other (612320013) → Hide subsector field entirely (empty array signals hide)
        612320013: []
    };

    // Store original subsector options for restoration
    var _originalSubsectorOptions = null;

    /**
     * toggleGeneralSectorSubsector - Handler for General Sector field onChange event
     * Filters the Subsector dropdown options based on the selected General Sector
     * Also controls visibility of "Please Specify" field when "Other" is selected
     * 
     * @param {object} executionContext - The execution context from CRM
     */
    function toggleGeneralSectorSubsector(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // Get the General Sector field
        var generalSectorAttr = formContext.getAttribute("cr5f7_whatgeneralfinancialservicessectorsisthehea");
        if (!generalSectorAttr) {
            console.log("[AdditionalSubmissionForm] General Sector attribute not found");
            return;
        }
        
        var selectedValue = generalSectorAttr.getValue();
        console.log("[AdditionalSubmissionForm] General Sector changed to:", selectedValue);
        
        // Get the Subsector control
        var subsectorCtrl = formContext.getControl("cr5f7_whichsubsectorwithinyourchosenbusinesssect");
        var subsectorAttr = formContext.getAttribute("cr5f7_whichsubsectorwithinyourchosenbusinesssect");
        
        // Get the "Please Specify" field control
        var pleaseSpecifyCtrl = formContext.getControl("dfsa_sd_pleasespecify_whatgeneralfsheadoffice");
        
        // Handle "Please Specify" visibility - show only when "Other" (612320013) is selected
        if (pleaseSpecifyCtrl) {
            var showPleaseSpecify = (selectedValue == 612320013);
            pleaseSpecifyCtrl.setVisible(showPleaseSpecify);
            console.log("[AdditionalSubmissionForm] Please Specify visibility:", showPleaseSpecify);
        }
        
        // Handle Subsector visibility and filtering
        if (!subsectorCtrl || !subsectorAttr) {
            console.log("[AdditionalSubmissionForm] Subsector control/attribute not found");
            return;
        }
        
        // If no selection or "Other" is selected, hide subsector field
        if (selectedValue === null || selectedValue == 612320013) {
            subsectorCtrl.setVisible(false);
            console.log("[AdditionalSubmissionForm] Subsector field hidden (no selection or Other)");
            return;
        }
        
        // Show the subsector field
        subsectorCtrl.setVisible(true);
        
        // Get allowed subsector values for the selected general sector
        var allowedSubsectors = SECTOR_TO_SUBSECTOR_MAP[selectedValue];
        
        if (!allowedSubsectors) {
            console.log("[AdditionalSubmissionForm] No mapping found for sector:", selectedValue);
            return;
        }
        
        console.log("[AdditionalSubmissionForm] Allowed subsectors:", allowedSubsectors);
        
        // Store original options if not already stored
        if (_originalSubsectorOptions === null) {
            _originalSubsectorOptions = subsectorAttr.getOptions();
            console.log("[AdditionalSubmissionForm] Stored", _originalSubsectorOptions.length, "original subsector options");
        }
        
        // Clear current options and add only the allowed ones
        subsectorCtrl.clearOptions();
        
        _originalSubsectorOptions.forEach(function(option) {
            if (allowedSubsectors.indexOf(option.value) !== -1) {
                subsectorCtrl.addOption(option);
                console.log("[AdditionalSubmissionForm] Added subsector option:", option.text, "=", option.value);
            }
        });
        
        // If current subsector value is not in allowed list, clear it
        var currentSubsectorValue = subsectorAttr.getValue();
        if (currentSubsectorValue !== null && allowedSubsectors.indexOf(currentSubsectorValue) === -1) {
            subsectorAttr.setValue(null);
            console.log("[AdditionalSubmissionForm] Cleared invalid subsector selection:", currentSubsectorValue);
        }
    }

    // ==========================================
    // STEP 1.1 - SECTION NAMES (from CRM form)
    // ==========================================

    var SECTIONS_1_1 = {
        TAB_NAME: "GR_Standing_Data_1.1",
        LEGAL_STATUS: "Legal_Status",
        GENERAL_INFORMATION: "General_Information",           // Startup = Yes section
        HEAD_OFFICE_GENERAL: "Head_Office1",                  // Startup = No - General Details
        HEAD_OFFICE_FULL: "Head_office_information",          // Startup = No - Full details
        INFO_ABOUT_HOG: "Information_about_HOG",              // Head Office and Group info
        START_UP_ENTITIES: "Start_up_entities"                // Startup = Yes - Initial Capital
    };

    // ==========================================
    // STARTUP ENTITY FIELD CONSTANTS
    // ==========================================

    // General Information fields (visible when DIFC Entity + Startup = Yes)
    var STARTUP_FIELDS = {
        RISK_BASED_APPROACH: "cr5f7_pleasereadthedfsasriskbasedapproachtostar",
        SD_PROPOSED_NAME: "dfsa_sd_proposedorgivenname",
        SD_PROPOSED_TRADING_NAMES: "dfsa_sd_proposedtradingnames",
        SD_MAIN_CONTACT: "dfsa_sd_mainpointofcontact",
        SD_CONTACT_EMAIL: "dfsa_sd_contactemailaddress",
        SD_CONTACT_TELEPHONE: "dfsa_sd_contacttelephone",
        SD_WEBSITE_ADDRESS: "dfsa_sd_websiteaddress",
        SD_BUILDING: "dfsa_sd_buildingnamenumber",
        SD_STREET: "dfsa_sd_streetname",
        SD_DISTRICT: "dfsa_sd_district",
        SD_CITY: "dfsa_sd_city",
        SD_POSTCODE: "dfsa_sd_postcodepobox"
    };

    /**
     * Helper function to set section visibility
     */
    function setSectionVisible(formContext, tabName, sectionName, isVisible) {
        var tab = formContext.ui.tabs.get(tabName);
        if (tab) {
            var section = tab.sections.get(sectionName);
            if (section) {
                section.setVisible(isVisible);
                console.log("[AdditionalSubmissionForm] Section " + sectionName + " visible:", isVisible);
            }
        }
    }

    /**
     * toggleStartupEntityField - Handler for Startup Entity field onChange event
     * Controls visibility of General Information section and Head Office sections
     * 
     * When Startup = Yes:
     *   - Show General_Information section
     *   - Show Start_up_entities section
     *   - Hide Head_Office1 and Head_office_information sections
     * 
     * When Startup = No:
     *   - Hide General_Information section
     *   - Hide Start_up_entities section
     *   - Show Head_Office1 and Head_office_information sections
     *   - Show Information_about_HOG section
     * 
     * @param {object} executionContext - The execution context from CRM
     */
    function toggleStartupEntityField(executionContext) {
        var formContext = executionContext.getFormContext();

        // Get the Startup Entity field
        var startupAttr = formContext.getAttribute("dfsa_difcentitiesistheapplicantastartupentit");
        if (!startupAttr) {
            console.log("[AdditionalSubmissionForm] Startup Entity attribute not found");
            return;
        }

        var startupValue = startupAttr.getValue();
        console.log("[AdditionalSubmissionForm] Startup Entity changed to:", startupValue);

        // Check if Startup = Yes (true, 1, or Yes option value)
        var isStartupYes = (startupValue === true || startupValue == 1 || startupValue == 356960001);
        var isStartupNo = (startupValue === false || startupValue == 0 || startupValue == 356960000);

        // ==========================================
        // SECTION VISIBILITY
        // ==========================================

        // For DIFC entities:
        // - Startup = Yes → Show General_Information and Start_up_entities, hide Head Office sections
        // - Startup = No → Show Head Office sections and Information about HOG, hide General_Information

        // General Information section (Startup = Yes)
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.GENERAL_INFORMATION, isStartupYes);
        
        // Start Up Entities section (Startup = Yes)
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.START_UP_ENTITIES, isStartupYes);

        // Head Office General Details section - NOT for DIFC entities (only Non-DIFC)
        // Since this handler is called for DIFC entities (Startup question), always hide this section
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_GENERAL, false);

        // Head Office Full section (Startup = No) - show for DIFC when not a startup
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_FULL, isStartupNo);
        
        // Information about HOG (Startup = No)
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.INFO_ABOUT_HOG, isStartupNo);

        // ==========================================
        // FIELD VISIBILITY
        // ==========================================

        // Show/hide General Information fields based on startup selection
        var allStartupFields = [
            STARTUP_FIELDS.RISK_BASED_APPROACH,
            STARTUP_FIELDS.SD_PROPOSED_NAME,
            STARTUP_FIELDS.SD_PROPOSED_TRADING_NAMES,
            STARTUP_FIELDS.SD_MAIN_CONTACT,
            STARTUP_FIELDS.SD_CONTACT_EMAIL,
            STARTUP_FIELDS.SD_CONTACT_TELEPHONE,
            STARTUP_FIELDS.SD_WEBSITE_ADDRESS,
            STARTUP_FIELDS.SD_BUILDING,
            STARTUP_FIELDS.SD_STREET,
            STARTUP_FIELDS.SD_DISTRICT,
            STARTUP_FIELDS.SD_CITY,
            STARTUP_FIELDS.SD_POSTCODE
        ];

        allStartupFields.forEach(function(fieldName) {
            setFieldVisible(formContext, fieldName, isStartupYes);
        });

        console.log("[AdditionalSubmissionForm] Startup = Yes sections/fields visible:", isStartupYes);
        console.log("[AdditionalSubmissionForm] Startup = No sections visible:", isStartupNo);
    }

    // ==========================================
    // LEGAL STATUS FIELD HANDLER
    // ==========================================

    /**
     * toggleLegalStatusField - Handler for Legal Status field onChange event
     * Controls visibility of entity-type specific fields/sections based on selection
     * 
     * Legal Status Options (from Power Pages logic):
     * - Option 0 (356960000): "Entity in DIFC" (DIFC Entity)
     * - Option 1 (356960001): "Non-DIFC Entity"
     * 
     * When DIFC Entity is selected:
     *   - Show Startup Entity question
     *   - Show General Information section (if startup = Yes)
     *   - Show Head Office Info sections (if startup = No)
     * 
     * When Non-DIFC Entity is selected:
     *   - Hide Startup Entity question
     *   - Show Head Office information sections
     *   - Show Regulatory Information sections
     *   - Show Non-DIFC Auditor question
     * 
     * @param {object} executionContext - The execution context from CRM
     */
    function toggleLegalStatusField(executionContext) {
        var formContext = executionContext.getFormContext();

        // Get the Legal Status field
        var legalStatusAttr = formContext.getAttribute("cr5f7_pleaseselectthelegalstatusoftheapplicant");
        if (!legalStatusAttr) {
            console.log("[AdditionalSubmissionForm] Legal Status attribute not found");
            return;
        }

        var selectedValue = legalStatusAttr.getValue();
        console.log("[AdditionalSubmissionForm] Legal Status changed to:", selectedValue);

        // Get the Rep Office question value to determine context
        var repOfficeAttr = formContext.getAttribute("cr5f7_willtheapplicantbeapplyingforthefinancials");
        var isRepOffice = repOfficeAttr ? (repOfficeAttr.getValue() === true || repOfficeAttr.getValue() === 1) : false;

        // If Rep Office = Yes, legal status doesn't apply (field should be hidden)
        if (isRepOffice) {
            console.log("[AdditionalSubmissionForm] Rep Office is Yes, skipping Legal Status logic");
            return;
        }

        // Define option values (from CRM option set)
        // From CRM: "Entity formed in the DIFC" = 612320000, "Non-DIFC entity (branch)" = 612320001
        var DIFC_ENTITY = 612320000;     // "Entity formed in the DIFC"
        var NON_DIFC_ENTITY = 612320001; // "Non-DIFC entity (branch)"

        // ==========================================
        // FIELDS TO CONTROL
        // ==========================================

        // Startup Entity question (only for DIFC entities)
        var STARTUP_QUESTION = "dfsa_difcentitiesistheapplicantastartupentit";
        
        // Risk-based approach field (only for DIFC startups)
        var RISK_BASED_APPROACH = "cr5f7_pleasereadthedfsasriskbasedapproachtostar";

        // Non-DIFC Auditor question
        var NON_DIFC_AUDITOR = "cr5f7_nondifccompanieswillyoubeusingadfsaregi";

        // ==========================================
        // VISIBILITY LOGIC
        // ==========================================

        // Helper to hide all startup fields
        function hideAllStartupFields() {
            var allStartupFields = [
                STARTUP_FIELDS.RISK_BASED_APPROACH,
                STARTUP_FIELDS.SD_PROPOSED_NAME,
                STARTUP_FIELDS.SD_PROPOSED_TRADING_NAMES,
                STARTUP_FIELDS.SD_MAIN_CONTACT,
                STARTUP_FIELDS.SD_CONTACT_EMAIL,
                STARTUP_FIELDS.SD_CONTACT_TELEPHONE,
                STARTUP_FIELDS.SD_WEBSITE_ADDRESS,
                STARTUP_FIELDS.SD_BUILDING,
                STARTUP_FIELDS.SD_STREET,
                STARTUP_FIELDS.SD_DISTRICT,
                STARTUP_FIELDS.SD_CITY,
                STARTUP_FIELDS.SD_POSTCODE
            ];
            allStartupFields.forEach(function(fieldName) {
                setFieldVisible(formContext, fieldName, false);
            });
        }

        if (selectedValue == DIFC_ENTITY) {
            console.log("[AdditionalSubmissionForm] DIFC Entity selected");
            
            // Show Startup Entity question for DIFC entities
            setFieldVisible(formContext, STARTUP_QUESTION, true);
            
            // Hide Non-DIFC specific fields
            setFieldVisible(formContext, NON_DIFC_AUDITOR, false);

            // Trigger startup field handler to evaluate General Information visibility
            toggleStartupEntityField(executionContext);

        } else if (selectedValue == NON_DIFC_ENTITY) {
            console.log("[AdditionalSubmissionForm] Non-DIFC Entity selected");
            
            // Hide Startup Entity question for Non-DIFC entities
            setFieldVisible(formContext, STARTUP_QUESTION, false);
            
            // Hide all startup/General Information fields
            hideAllStartupFields();
            
            // Show Non-DIFC Auditor question
            setFieldVisible(formContext, NON_DIFC_AUDITOR, true);

        } else {
            console.log("[AdditionalSubmissionForm] No Legal Status selected or unknown value:", selectedValue);
            
            // Default: hide conditional fields when no selection
            setFieldVisible(formContext, STARTUP_QUESTION, false);
            hideAllStartupFields();
            setFieldVisible(formContext, NON_DIFC_AUDITOR, false);
        }
    }

    // ==========================================
    // ONLOAD INITIALIZATION
    // ==========================================

    function onLoad(executionContext) {
        var formContext = executionContext.getFormContext();

        // Hide Step 1.1 conditional sections initially
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.GENERAL_INFORMATION, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.START_UP_ENTITIES, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_GENERAL, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.HEAD_OFFICE_FULL, false);
        setSectionVisible(formContext, SECTIONS_1_1.TAB_NAME, SECTIONS_1_1.INFO_ABOUT_HOG, false);

        // Initialize all section visibility (Step 2.x Focused Questions)
        toggleFundManagementSection(executionContext);
        toggleRepresentativeOfficeSection(executionContext);
        toggleIslamicEndorsementSection(executionContext);
        toggleAdvisingArrangingSection(executionContext);
        toggleInsuranceIntermediationSection(executionContext);
        toggleAssetManagementSection(executionContext);
        toggleSalesAndTradingSection(executionContext);
        toggleMoneyServicesSection(executionContext);
        toggleInsurancesSection(executionContext);
        toggleRetailEndorsementsSection(executionContext);
        toggleClientAssetsSection(executionContext);
        toggleFundPlatformSection(executionContext);

        // Initialize Rep Office / Financials Application logic
        toggleFinancialsApplicationField(executionContext);

        // Initialize Legal Status field logic
        toggleLegalStatusField(executionContext);

        // Initialize Startup Entity field logic (General Information section)
        toggleStartupEntityField(executionContext);

        // Initialize General Sector → Subsector filtering
        toggleGeneralSectorSubsector(executionContext);

        // Register all OnChange events
        var mappings = [
            // Step 2.x Section Visibility (controlled by sync fields)
            { name: "dfsa_datasyncgr21visibility", fn: toggleFundManagementSection },
            { name: "dfsa_2representativeofficevisibility", fn: toggleRepresentativeOfficeSection },
            { name: "dfsa_datasyncgr23visibility", fn: toggleIslamicEndorsementSection },
            { name: "dfsa_datasyncgr24visibility", fn: toggleAdvisingArrangingSection },
            { name: "dfsa_datasyncgr25visibility", fn: toggleInsuranceIntermediationSection },
            { name: "dfsa_datasyncgr26visibility", fn: toggleAssetManagementSection },
            { name: "dfsa_datasyncgr27visibility", fn: toggleSalesAndTradingSection },
            { name: "dfsa_datasyncgr210visibility", fn: toggleMoneyServicesSection },
            { name: "dfsa_datasyncgr211visibility", fn: toggleInsurancesSection },
            { name: "dfsa_datasyncgr213visibility", fn: toggleRetailEndorsementsSection },
            { name: "dfsa_datasyncgr214visibility", fn: toggleClientAssetsSection },
            { name: "dfsa_21fundplatformvisibility", fn: toggleFundPlatformSection },
            
            // Step 1.1 Standing Data Logic
            { name: "cr5f7_willtheapplicantbeapplyingforthefinancials", fn: toggleFinancialsApplicationField },
            { name: "cr5f7_pleaseselectthelegalstatusoftheapplicant", fn: toggleLegalStatusField },
            { name: "dfsa_difcentitiesistheapplicantastartupentit", fn: toggleStartupEntityField },
            
            // General Sector → Subsector filtering
            { name: "cr5f7_whatgeneralfinancialservicessectorsisthehea", fn: toggleGeneralSectorSubsector }
        ];

        mappings.forEach(function(m) {
            var attr = formContext.getAttribute(m.name);
            if (attr) {
                attr.addOnChange(m.fn);
            } else {
                console.log("[AdditionalSubmissionForm] Warning: Attribute not found:", m.name);
            }
        });

        console.log("[AdditionalSubmissionForm] OnLoad completed successfully");
    }

    // ==========================================
    // PUBLIC API
    // ==========================================

    return {
        onLoad: onLoad,
        toggleFundManagementSection: toggleFundManagementSection,
        toggleRepresentativeOfficeSection: toggleRepresentativeOfficeSection,
        toggleIslamicEndorsementSection: toggleIslamicEndorsementSection,
        toggleAdvisingArrangingSection: toggleAdvisingArrangingSection,
        toggleInsuranceIntermediationSection: toggleInsuranceIntermediationSection,
        toggleAssetManagementSection: toggleAssetManagementSection,
        toggleSalesAndTradingSection: toggleSalesAndTradingSection,
        toggleMoneyServicesSection: toggleMoneyServicesSection,
        toggleInsurancesSection: toggleInsurancesSection,
        toggleRetailEndorsementsSection: toggleRetailEndorsementsSection,
        toggleClientAssetsSection: toggleClientAssetsSection,
        toggleFundPlatformSection: toggleFundPlatformSection,
        toggleFinancialsApplicationField: toggleFinancialsApplicationField,
        toggleLegalStatusField: toggleLegalStatusField,
        toggleStartupEntityField: toggleStartupEntityField,
        toggleGeneralSectorSubsector: toggleGeneralSectorSubsector
    };

})();
