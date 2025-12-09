/**
 * analyze-logic.js
 * 
 * Analyzes extracted Power Pages JavaScript and generates field mappings.
 * Parses jQuery selectors and show/hide patterns to create documentation.
 * 
 * Usage:
 *   node tools/analyze-logic.js
 *   node tools/analyze-logic.js --file extracted/operational-readiness-form_new-steps.json
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
let inputFile = null;

args.forEach((arg, i) => {
    if (arg === '--file' && args[i + 1]) {
        inputFile = args[i + 1];
    }
});

// Paths
const ROOT_DIR = path.join(__dirname, '..');
const EXTRACTED_DIR = path.join(ROOT_DIR, 'extracted');

/**
 * Pattern matchers for Power Pages jQuery patterns
 */
const PATTERNS = {
    // jQuery selector for input with name attribute (Portal pattern)
    inputNameSelector: /\$\s*\(\s*["']input\[name=['"]?([^'""\]]+)['"]?\]['"]?\s*\)/g,
    
    // jQuery ID selector
    idSelector: /\$\s*\(\s*["']#([^"']+)["']\s*\)/g,
    
    // jQuery show/hide/toggle
    showHide: /\.\s*(show|hide|toggle)\s*\(/g,
    
    // jQuery .val() calls
    valCall: /\.val\s*\(\s*\)/g,
    
    // jQuery .change() event
    changeEvent: /\.\s*(change|on\s*\(\s*["']change["'])/g,
    
    // Comparison operators
    comparison: /===?\s*["']?([^"'\s\)&|]+)["']?/g,
    
    // tr:has selector (Portal pattern for rows)
    trHasSelector: /\$\s*\(\s*["']tr:has\(#([^)]+)\)["']\)/g,
    
    // .next("tr") pattern
    nextTr: /\.next\s*\(\s*["']tr["']\s*\)/g,
    
    // .closest() pattern
    closestSelector: /\.closest\s*\(\s*["']([^"']+)["']\s*\)/g,
    
    // Variable assignments
    constLet: /(?:const|let|var)\s+\$?(\w+)\s*=/g,
    
    // Object mappings (e.g., waiverMapping)
    objectMapping: /(?:const|let|var)\s+(\w+)\s*=\s*\{([^}]+)\}/g,
    
    // Dataverse field name pattern in selectors
    dataverseFieldInSelector: /\$([a-z][a-z0-9_]*(?:_[a-z0-9]+)*)/gi
};

/**
 * Extracts Dataverse field logical names from Portal selectors
 */
function extractFieldNames(code) {
    const fields = new Set();
    
    // Extract from input[name='...'] selectors
    // These typically end with the Dataverse field name
    const inputMatches = code.matchAll(/input\[name=['"][^'"]*\$([a-z][a-z0-9_]+)['"\]]/gi);
    for (const match of inputMatches) {
        fields.add(match[1].toLowerCase());
    }
    
    // Extract from #fieldname selectors
    const idMatches = code.matchAll(/#([a-z][a-z0-9_]+)/gi);
    for (const match of idMatches) {
        // Filter out common non-field IDs
        const id = match[1].toLowerCase();
        if (!id.startsWith('ctl') && !id.startsWith('content') && !id.startsWith('webform')) {
            fields.add(id);
        }
    }
    
    // Extract from tr:has(#fieldname) patterns
    const trMatches = code.matchAll(/tr:has\(#([a-z][a-z0-9_]+)\)/gi);
    for (const match of trMatches) {
        fields.add(match[1].toLowerCase());
    }
    
    return Array.from(fields);
}

/**
 * Extracts show/hide operations from code
 */
function extractShowHideOperations(code) {
    const operations = [];
    const lines = code.split('\n');
    
    lines.forEach((line, lineNum) => {
        // Look for .show() or .hide() calls
        if (line.includes('.show(') || line.includes('.hide(') || line.includes('.toggle(')) {
            // Try to extract the selector
            const selectorMatch = line.match(/\$\s*\(\s*["']([^"']+)["']\s*\)/);
            const varMatch = line.match(/\$(\w+)\.(show|hide|toggle)/);
            
            let target = null;
            let operation = null;
            
            if (line.includes('.show(')) operation = 'show';
            else if (line.includes('.hide(')) operation = 'hide';
            else if (line.includes('.toggle(')) operation = 'toggle';
            
            if (selectorMatch) {
                target = selectorMatch[1];
            } else if (varMatch) {
                target = `$${varMatch[1]} (variable)`;
            }
            
            if (target && operation) {
                operations.push({
                    line: lineNum + 1,
                    operation,
                    target,
                    code: line.trim()
                });
            }
        }
    });
    
    return operations;
}

/**
 * Extracts event handlers from code
 */
function extractEventHandlers(code) {
    const handlers = [];
    
    // Look for .change() handlers
    const changeMatches = code.matchAll(/\$\s*\(\s*["']([^"']+)["']\s*\)\s*\.\s*change\s*\(\s*function/g);
    for (const match of changeMatches) {
        handlers.push({
            event: 'change',
            selector: match[1],
            type: 'jQuery .change()'
        });
    }
    
    // Look for .on('change') handlers
    const onChangeMatches = code.matchAll(/\$\s*\(\s*["']([^"']+)["']\s*\)\s*\.\s*on\s*\(\s*["']change["']/g);
    for (const match of onChangeMatches) {
        handlers.push({
            event: 'change',
            selector: match[1],
            type: 'jQuery .on("change")'
        });
    }
    
    return handlers;
}

/**
 * Extracts value mappings (e.g., option set value -> field mappings)
 */
function extractValueMappings(code) {
    const mappings = [];
    
    // Look for object literal mappings
    const objectMatches = code.matchAll(/(?:const|let|var)\s+(\w+)\s*=\s*\{([^}]+)\}/gs);
    for (const match of objectMatches) {
        const varName = match[1];
        const content = match[2];
        
        // Parse the object content
        const entries = [];
        const entryMatches = content.matchAll(/["']?(\d+)["']?\s*:\s*["']([^"']+)["']/g);
        for (const entryMatch of entryMatches) {
            entries.push({
                value: parseInt(entryMatch[1]),
                target: entryMatch[2]
            });
        }
        
        if (entries.length > 0) {
            mappings.push({
                variableName: varName,
                entries
            });
        }
    }
    
    return mappings;
}

/**
 * Analyzes a single step's JavaScript
 */
function analyzeStepCode(stepName, code) {
    if (!code) {
        return {
            stepName,
            hasCode: false
        };
    }
    
    return {
        stepName,
        hasCode: true,
        codeLength: code.length,
        fields: extractFieldNames(code),
        showHideOperations: extractShowHideOperations(code),
        eventHandlers: extractEventHandlers(code),
        valueMappings: extractValueMappings(code),
        rawCode: code
    };
}

/**
 * Generates field mapping documentation
 */
function generateFieldMappingDoc(analysis) {
    let doc = `# Field Mappings: ${analysis.formName}\n\n`;
    doc += `Generated: ${new Date().toISOString()}\n\n`;
    doc += `## Overview\n\n`;
    doc += `- Total Steps: ${analysis.steps.length}\n`;
    doc += `- Steps with JavaScript: ${analysis.steps.filter(s => s.hasCode).length}\n\n`;
    
    // Collect all unique fields
    const allFields = new Set();
    const allOperations = [];
    const allMappings = [];
    
    analysis.steps.forEach(step => {
        if (step.fields) {
            step.fields.forEach(f => allFields.add(f));
        }
        if (step.showHideOperations) {
            step.showHideOperations.forEach(op => {
                allOperations.push({ ...op, step: step.stepName });
            });
        }
        if (step.valueMappings) {
            step.valueMappings.forEach(m => {
                allMappings.push({ ...m, step: step.stepName });
            });
        }
    });
    
    // Fields section
    doc += `## Detected Dataverse Fields\n\n`;
    doc += `| Field Logical Name | Steps Using |\n`;
    doc += `|--------------------|-------------|\n`;
    
    Array.from(allFields).sort().forEach(field => {
        const stepsUsing = analysis.steps
            .filter(s => s.fields && s.fields.includes(field))
            .map(s => s.stepName);
        doc += `| \`${field}\` | ${stepsUsing.join(', ')} |\n`;
    });
    doc += '\n';
    
    // Show/Hide operations
    doc += `## Show/Hide Operations\n\n`;
    if (allOperations.length > 0) {
        doc += `| Step | Operation | Target | Code |\n`;
        doc += `|------|-----------|--------|------|\n`;
        allOperations.forEach(op => {
            const escapedCode = op.code.replace(/\|/g, '\\|').substring(0, 60);
            doc += `| ${op.step} | ${op.operation} | \`${op.target}\` | \`${escapedCode}...\` |\n`;
        });
    } else {
        doc += `No show/hide operations detected.\n`;
    }
    doc += '\n';
    
    // Value mappings
    doc += `## Value Mappings (Option Sets)\n\n`;
    if (allMappings.length > 0) {
        allMappings.forEach(mapping => {
            doc += `### ${mapping.variableName} (${mapping.step})\n\n`;
            doc += `| Option Value | Target Field/Element |\n`;
            doc += `|--------------|---------------------|\n`;
            mapping.entries.forEach(entry => {
                doc += `| ${entry.value} | \`${entry.target}\` |\n`;
            });
            doc += '\n';
        });
    } else {
        doc += `No value mappings detected.\n`;
    }
    doc += '\n';
    
    // Per-step details
    doc += `## Step-by-Step Analysis\n\n`;
    analysis.steps.forEach(step => {
        doc += `### ${step.stepName}\n\n`;
        
        if (!step.hasCode) {
            doc += `*No custom JavaScript in this step.*\n\n`;
            return;
        }
        
        doc += `- Code length: ${step.codeLength} characters\n`;
        doc += `- Fields detected: ${step.fields ? step.fields.length : 0}\n`;
        doc += `- Show/hide operations: ${step.showHideOperations ? step.showHideOperations.length : 0}\n`;
        doc += `- Event handlers: ${step.eventHandlers ? step.eventHandlers.length : 0}\n\n`;
        
        if (step.eventHandlers && step.eventHandlers.length > 0) {
            doc += `**Event Handlers:**\n`;
            step.eventHandlers.forEach(h => {
                doc += `- \`${h.selector}\` → ${h.event} (${h.type})\n`;
            });
            doc += '\n';
        }
        
        if (step.fields && step.fields.length > 0) {
            doc += `**Fields:**\n`;
            step.fields.forEach(f => {
                doc += `- \`${f}\`\n`;
            });
            doc += '\n';
        }
    });
    
    // CRM Translation hints
    doc += `## CRM Translation Reference\n\n`;
    doc += `Use this mapping to convert Portal patterns to CRM formContext API:\n\n`;
    doc += `| Portal Pattern | CRM Equivalent |\n`;
    doc += `|----------------|----------------|\n`;
    doc += `| \`$("#field").show()\` | \`formContext.getControl("field").setVisible(true)\` |\n`;
    doc += `| \`$("#field").hide()\` | \`formContext.getControl("field").setVisible(false)\` |\n`;
    doc += `| \`$("#field").val()\` | \`formContext.getAttribute("field").getValue()\` |\n`;
    doc += `| \`$("#field").change(fn)\` | \`formContext.getAttribute("field").addOnChange(fn)\` |\n`;
    doc += `| \`$("tr:has(#field)").hide()\` | \`formContext.getControl("field").setVisible(false)\` |\n`;
    doc += `| Section visibility | \`formContext.ui.tabs.get("tab").sections.get("section").setVisible(bool)\` |\n`;
    
    return doc;
}

/**
 * Main analysis function
 */
async function analyze() {
    console.log('🔍 Power Pages Logic Analyzer');
    console.log('==============================\n');
    
    // Find input file
    if (!inputFile) {
        // Look for extracted JSON files
        if (!fs.existsSync(EXTRACTED_DIR)) {
            console.error('❌ No extracted directory found. Run extract-portal-logic.js first.');
            process.exit(1);
        }
        
        const files = fs.readdirSync(EXTRACTED_DIR).filter(f => f.endsWith('-steps.json'));
        
        if (files.length === 0) {
            console.error('❌ No extracted step files found in extracted/');
            console.error('   Run: node tools/extract-portal-logic.js');
            process.exit(1);
        }
        
        if (files.length === 1) {
            inputFile = path.join(EXTRACTED_DIR, files[0]);
        } else {
            console.log('Multiple extracted files found:');
            files.forEach((f, i) => console.log(`   ${i + 1}. ${f}`));
            console.log('\nUse --file to specify one, e.g.:');
            console.log(`   node tools/analyze-logic.js --file extracted/${files[0]}`);
            process.exit(0);
        }
    }
    
    // Resolve path
    const resolvedPath = path.isAbsolute(inputFile) ? inputFile : path.join(ROOT_DIR, inputFile);
    
    if (!fs.existsSync(resolvedPath)) {
        console.error(`❌ File not found: ${inputFile}`);
        process.exit(1);
    }
    
    console.log(`📄 Analyzing: ${path.relative(ROOT_DIR, resolvedPath)}\n`);
    
    // Load extracted data
    const extractedData = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
    
    // Analyze each step
    const analysis = {
        formName: extractedData.formName,
        analyzedAt: new Date().toISOString(),
        steps: extractedData.steps.map(step => 
            analyzeStepCode(step.name, step.customJavaScript)
        )
    };
    
    // Print summary
    console.log('📊 Analysis Summary:');
    console.log('====================');
    console.log(`Form: ${analysis.formName}`);
    console.log(`Steps analyzed: ${analysis.steps.length}`);
    
    let totalFields = 0;
    let totalOperations = 0;
    
    analysis.steps.forEach(step => {
        if (step.hasCode) {
            console.log(`\n${step.stepName}:`);
            console.log(`   Fields: ${step.fields.join(', ') || 'none detected'}`);
            console.log(`   Show/Hide ops: ${step.showHideOperations.length}`);
            console.log(`   Event handlers: ${step.eventHandlers.length}`);
            console.log(`   Value mappings: ${step.valueMappings.length}`);
            
            totalFields += step.fields.length;
            totalOperations += step.showHideOperations.length;
        }
    });
    
    console.log(`\nTotals: ${totalFields} fields, ${totalOperations} show/hide operations`);
    
    // Generate and save field mapping document
    const mappingDoc = generateFieldMappingDoc(analysis);
    const mappingPath = path.join(EXTRACTED_DIR, 'opr-field-mappings.md');
    fs.writeFileSync(mappingPath, mappingDoc, 'utf8');
    console.log(`\n✅ Field mappings saved: ${path.relative(ROOT_DIR, mappingPath)}`);
    
    // Save full analysis JSON
    const analysisPath = path.join(EXTRACTED_DIR, 'opr-analysis.json');
    fs.writeFileSync(analysisPath, JSON.stringify(analysis, null, 2), 'utf8');
    console.log(`✅ Full analysis saved: ${path.relative(ROOT_DIR, analysisPath)}`);
    
    console.log('\n✅ Analysis complete!');
    console.log('\nNext steps:');
    console.log('1. Review the field mappings in: extracted/opr-field-mappings.md');
    console.log('2. Run: node tools/generate-crm-script.js');
}

// Run
analyze().catch(error => {
    console.error('\n❌ Analysis failed:', error.message);
    process.exit(1);
});

