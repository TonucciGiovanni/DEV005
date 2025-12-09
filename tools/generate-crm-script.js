/**
 * generate-crm-script.js
 * 
 * Generates CRM Web Resource JavaScript from analyzed Portal logic.
 * Creates formContext-based show/hide handlers.
 * 
 * Usage:
 *   node tools/generate-crm-script.js
 *   node tools/generate-crm-script.js --analysis extracted/opr-analysis.json
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
let analysisFile = null;

args.forEach((arg, i) => {
    if (arg === '--analysis' && args[i + 1]) {
        analysisFile = args[i + 1];
    }
});

// Paths
const ROOT_DIR = path.join(__dirname, '..');
const EXTRACTED_DIR = path.join(ROOT_DIR, 'extracted');
const DIST_DIR = path.join(ROOT_DIR, 'dist', 'crm');

/**
 * Generates the CRM handler JavaScript code
 */
function generateCrmHandler(analysis) {
    const formName = analysis.formName.replace(/[^a-zA-Z0-9]/g, '');
    const handlerName = `${formName}Handler`;
    
    // Collect all unique fields that need event handlers
    const triggerFields = new Set();
    const targetFields = new Set();
    const valueMappings = [];
    
    analysis.steps.forEach(step => {
        if (step.hasCode) {
            // Add fields that have event handlers
            if (step.eventHandlers) {
                step.eventHandlers.forEach(handler => {
                    // Extract field name from selector
                    const fieldMatch = handler.selector.match(/#([a-z][a-z0-9_]+)/i);
                    if (fieldMatch) {
                        triggerFields.add(fieldMatch[1].toLowerCase());
                    }
                    // Also check for input[name=...] patterns
                    const inputMatch = handler.selector.match(/\$([a-z][a-z0-9_]+)/i);
                    if (inputMatch) {
                        triggerFields.add(inputMatch[1].toLowerCase());
                    }
                });
            }
            
            // Add fields from show/hide operations
            if (step.showHideOperations) {
                step.showHideOperations.forEach(op => {
                    const fieldMatch = op.target.match(/#?([a-z][a-z0-9_]+)/i);
                    if (fieldMatch && !fieldMatch[1].startsWith('ctl')) {
                        targetFields.add(fieldMatch[1].toLowerCase());
                    }
                });
            }
            
            // Collect value mappings
            if (step.valueMappings) {
                step.valueMappings.forEach(mapping => {
                    valueMappings.push({
                        step: step.stepName,
                        ...mapping
                    });
                });
            }
            
            // Add all detected fields
            if (step.fields) {
                step.fields.forEach(f => {
                    if (!f.startsWith('ctl') && !f.startsWith('content')) {
                        targetFields.add(f.toLowerCase());
                    }
                });
            }
        }
    });
    
    // Generate the JavaScript code
    let code = `/**
 * ${formName}Logic.js
 * 
 * Dynamics 365 CRM Show/Hide Logic for ${analysis.formName}
 * 
 * Generated: ${new Date().toISOString()}
 * Source: Power Pages Multi-step Form
 * 
 * IMPORTANT: This is a generated starting point. Review and adjust as needed.
 * 
 * To use:
 * 1. Upload as Web Resource in CRM
 * 2. Add to form libraries
 * 3. Set OnLoad event: ${handlerName}.onLoad
 * 4. Pass execution context as first parameter
 */

var ${handlerName} = (function() {
    "use strict";
    
    // Debug mode - set to true for console logging
    var DEBUG = false;
    
    function log() {
        if (DEBUG) {
            console.log.apply(console, ["[${handlerName}]"].concat(Array.prototype.slice.call(arguments)));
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
    
`;

    // Add value mappings as constants
    if (valueMappings.length > 0) {
        valueMappings.forEach(mapping => {
            code += `    /**\n`;
            code += `     * Value mapping from ${mapping.step}\n`;
            code += `     * Maps option set values to target fields\n`;
            code += `     */\n`;
            code += `    var ${mapping.variableName} = {\n`;
            mapping.entries.forEach((entry, i) => {
                const comma = i < mapping.entries.length - 1 ? ',' : '';
                code += `        ${entry.value}: "${entry.target}"${comma}\n`;
            });
            code += `    };\n\n`;
        });
    }
    
    code += `    // ============================================
    // SHOW/HIDE HANDLER FUNCTIONS
    // ============================================
    
`;

    // Generate handler functions for each step with code
    analysis.steps.forEach(step => {
        if (step.hasCode && step.eventHandlers && step.eventHandlers.length > 0) {
            const funcName = `handle${step.stepName.replace(/[^a-zA-Z0-9]/g, '')}`;
            
            code += `    /**
     * Handler for ${step.stepName}
     * Original trigger fields: ${step.eventHandlers.map(h => h.selector).join(', ')}
     */
    function ${funcName}(executionContext) {
        var formContext = executionContext.getFormContext();
        
        // TODO: Implement the logic from this Portal step
        // Original fields detected: ${step.fields.join(', ')}
        // Show/hide operations: ${step.showHideOperations.length}
        
`;
            
            // Add comments showing original operations
            if (step.showHideOperations.length > 0) {
                code += `        /*\n`;
                code += `         * Original show/hide operations:\n`;
                step.showHideOperations.forEach(op => {
                    code += `         * - ${op.operation}: ${op.target}\n`;
                });
                code += `         */\n\n`;
            }
            
            // Generate skeleton code for each event handler
            step.eventHandlers.forEach(handler => {
                const fieldMatch = handler.selector.match(/#?([a-z][a-z0-9_]+)/i);
                if (fieldMatch) {
                    const fieldName = fieldMatch[1].toLowerCase();
                    code += `        // Value check for: ${fieldName}\n`;
                    code += `        var ${fieldName}Value = getFieldValue(formContext, "${fieldName}");\n`;
                    code += `        log("${fieldName} =", ${fieldName}Value);\n\n`;
                }
            });
            
            // Add placeholder for visibility logic
            code += `        // TODO: Add your visibility logic here\n`;
            code += `        // Example:\n`;
            code += `        // if (fieldValue === 123456) {\n`;
            code += `        //     setFieldVisible(formContext, "target_field", true);\n`;
            code += `        // } else {\n`;
            code += `        //     setFieldVisible(formContext, "target_field", false);\n`;
            code += `        // }\n`;
            
            code += `    }\n\n`;
        }
    });

    // Generate main onLoad function
    code += `    // ============================================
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
`;

    // Add OnChange wiring for each trigger field
    const handlerFuncs = analysis.steps
        .filter(s => s.hasCode && s.eventHandlers && s.eventHandlers.length > 0)
        .map(s => `handle${s.stepName.replace(/[^a-zA-Z0-9]/g, '')}`);
    
    triggerFields.forEach(field => {
        code += `        addOnChange(formContext, "${field}", function(ctx) {\n`;
        // Call all relevant handlers
        handlerFuncs.forEach(func => {
            code += `            ${func}(ctx);\n`;
        });
        code += `        });\n`;
    });

    code += `
        // Evaluate initial state
        log("Evaluating initial visibility state");
`;

    // Call all handlers on load
    handlerFuncs.forEach(func => {
        code += `        ${func}(executionContext);\n`;
    });

    code += `        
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
`;

    // Add field reference comment at the end
    code += `\n/*\n`;
    code += ` * ============================================\n`;
    code += ` * FIELD REFERENCE\n`;
    code += ` * ============================================\n`;
    code += ` * \n`;
    code += ` * Trigger Fields (detected from event handlers):\n`;
    triggerFields.forEach(f => {
        code += ` *   - ${f}\n`;
    });
    code += ` * \n`;
    code += ` * Target Fields (detected from show/hide operations):\n`;
    targetFields.forEach(f => {
        code += ` *   - ${f}\n`;
    });
    code += ` * \n`;
    code += ` * CRM Form Tabs (update these to match your form):\n`;
    code += ` *   - 0.1 Application Guidelines\n`;
    code += ` *   - 0.2 DIFC Disclosure\n`;
    code += ` *   - 0.3 Applicant Details\n`;
    code += ` *   - 1.1 Conditions\n`;
    code += ` *   - 1.2 Declarations\n`;
    code += ` */\n`;

    return {
        code,
        handlerName,
        triggerFields: Array.from(triggerFields),
        targetFields: Array.from(targetFields)
    };
}

/**
 * Main generation function
 */
async function generate() {
    console.log('🔧 CRM Script Generator');
    console.log('=======================\n');
    
    // Find analysis file
    if (!analysisFile) {
        const defaultPath = path.join(EXTRACTED_DIR, 'opr-analysis.json');
        if (fs.existsSync(defaultPath)) {
            analysisFile = defaultPath;
        } else {
            console.error('❌ No analysis file found.');
            console.error('   Run: node tools/analyze-logic.js first');
            console.error('   Or specify: --analysis path/to/analysis.json');
            process.exit(1);
        }
    }
    
    const resolvedPath = path.isAbsolute(analysisFile) ? analysisFile : path.join(ROOT_DIR, analysisFile);
    
    if (!fs.existsSync(resolvedPath)) {
        console.error(`❌ File not found: ${analysisFile}`);
        process.exit(1);
    }
    
    console.log(`📄 Loading analysis: ${path.relative(ROOT_DIR, resolvedPath)}\n`);
    
    // Load analysis
    const analysis = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
    
    // Generate CRM handler
    console.log('⚙️ Generating CRM handler...');
    const result = generateCrmHandler(analysis);
    
    // Ensure output directory exists
    if (!fs.existsSync(DIST_DIR)) {
        fs.mkdirSync(DIST_DIR, { recursive: true });
    }
    
    // Save the generated code
    const outputPath = path.join(DIST_DIR, 'OprFormMaterialLogic.js');
    fs.writeFileSync(outputPath, result.code, 'utf8');
    console.log(`✅ Generated: ${path.relative(ROOT_DIR, outputPath)}`);
    
    // Print summary
    console.log('\n📊 Generation Summary:');
    console.log('======================');
    console.log(`Handler name: ${result.handlerName}`);
    console.log(`Trigger fields: ${result.triggerFields.length}`);
    result.triggerFields.forEach(f => console.log(`   - ${f}`));
    console.log(`Target fields: ${result.targetFields.length}`);
    result.targetFields.forEach(f => console.log(`   - ${f}`));
    
    console.log('\n✅ Generation complete!');
    console.log('\n📝 Next Steps:');
    console.log('1. Review the generated code: dist/crm/OprFormMaterialLogic.js');
    console.log('2. Complete the TODO sections with actual logic from Portal');
    console.log('3. Test in CRM development environment');
    console.log('4. See DEPLOYMENT_GUIDE.md for deployment instructions');
}

// Run
generate().catch(error => {
    console.error('\n❌ Generation failed:', error.message);
    console.error(error.stack);
    process.exit(1);
});

