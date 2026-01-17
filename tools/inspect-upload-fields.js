// ============================================
// AIPRF Upload Section Inspector
// Copy and paste this entire code into CRM browser console (F12)
// ============================================

(function() {
    console.log("=== AIPRF Upload Section Inspector ===\n");
    
    var formContext = Xrm.Page || window.parent.Xrm.Page;
    if (!formContext) {
        console.error("❌ Could not access formContext. Make sure you're on a CRM form.");
        return;
    }
    
    var results = {
        sectionFound: false,
        sectionName: null,
        sectionLabel: null,
        fields: [],
        allSections: []
    };
    
    // Get all sections
    try {
        var tabs = formContext.ui.tabs;
        console.log("📋 Found " + tabs.getLength() + " tab(s)\n");
        
        for (var i = 0; i < tabs.getLength(); i++) {
            var tab = tabs.get(i);
            var sections = tab.sections;
            console.log("Tab " + i + " has " + sections.getLength() + " section(s)");
            
            for (var j = 0; j < sections.getLength(); j++) {
                try {
                    var section = sections.get(j);
                    var sectionName = section.getName();
                    var sectionLabel = section.getLabel();
                    var isVisible = section.getVisible();
                    
                    results.allSections.push({
                        tab: i,
                        index: j,
                        name: sectionName,
                        label: sectionLabel,
                        visible: isVisible
                    });
                    
                    console.log("  Section " + j + ":");
                    console.log("    Name: '" + sectionName + "'");
                    console.log("    Label: '" + sectionLabel + "'");
                    console.log("    Visible: " + isVisible);
                    
                    // Check if this is the upload section
                    if (sectionName === "please_upload_any_relevant" || 
                        (sectionLabel && sectionLabel.toLowerCase().indexOf("disclosure") !== -1)) {
                        results.sectionFound = true;
                        results.sectionName = sectionName;
                        results.sectionLabel = sectionLabel;
                        console.log("    ✓ THIS IS THE UPLOAD SECTION!");
                    }
                    
                    // Get all fields in this section
                    var controls = section.controls;
                    if (controls && controls.getLength) {
                        console.log("    Fields in section: " + controls.getLength());
                        for (var k = 0; k < controls.getLength(); k++) {
                            try {
                                var control = controls.get(k);
                                var controlName = control.getName();
                                var controlLabel = control.getLabel();
                                var controlType = control.getControlType();
                                
                                console.log("      Field " + k + ":");
                                console.log("        Name: " + controlName);
                                console.log("        Label: " + controlLabel);
                                console.log("        Type: " + controlType);
                                
                                if (sectionName === "please_upload_any_relevant" || 
                                    (sectionLabel && sectionLabel.toLowerCase().indexOf("disclosure") !== -1)) {
                                    results.fields.push({
                                        name: controlName,
                                        label: controlLabel,
                                        type: controlType
                                    });
                                }
                            } catch (e) {
                                console.log("      Field " + k + ": Error - " + e.message);
                            }
                        }
                    }
                    console.log("");
                } catch (e) {
                    console.log("  Section " + j + ": Error - " + e.message);
                }
            }
        }
        
        // Check specific upload fields we know about
        console.log("\n=== Checking Known Upload Fields ===");
        var knownFields = [
            "dfsa_aiprf_fpq_documents1",
            "dfsa_aiprf_fpq_document2",
            "dfsa_aiprf_fpq_document3",
            "dfsa_aiprf_fpq_document4",
            "dfsa_aiprf_fpq_document5",
            "dfsa_aiprf_fpq_document6"
        ];
        
        knownFields.forEach(function(fieldName) {
            try {
                var attr = formContext.getAttribute(fieldName);
                if (attr) {
                    var controls = attr.controls;
                    var isVisible = controls && controls.getLength() > 0 ? controls.get(0).getVisible() : "N/A";
                    console.log("✓ " + fieldName + " - Found, Visible: " + isVisible);
                } else {
                    console.log("✗ " + fieldName + " - Not found");
                }
            } catch (e) {
                console.log("✗ " + fieldName + " - Error: " + e.message);
            }
        });
        
        // Summary
        console.log("\n=== SUMMARY ===");
        console.log("Section Found: " + results.sectionFound);
        if (results.sectionFound) {
            console.log("Section Name: " + results.sectionName);
            console.log("Section Label: " + results.sectionLabel);
            console.log("Fields in Section: " + results.fields.length);
            results.fields.forEach(function(f) {
                console.log("  - " + f.name + " (" + f.label + ")");
            });
        } else {
            console.log("⚠ Upload section not found by name or label");
            console.log("All sections found:");
            results.allSections.forEach(function(s) {
                console.log("  Tab " + s.tab + ", Section " + s.index + ": '" + s.name + "' (Label: '" + s.label + "')");
            });
        }
        
        // Output JSON for easy copying
        console.log("\n=== JSON OUTPUT (Copy this) ===");
        console.log(JSON.stringify(results, null, 2));
        
    } catch (e) {
        console.error("❌ Error: " + e.message);
        console.error(e.stack);
    }
})();
