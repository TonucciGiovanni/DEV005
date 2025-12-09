/**
 * migration-helper.js
 * 
 * Helps migrate existing Power Pages jQuery code to the new configuration-driven approach.
 * Analyzes existing JavaScript files and extracts show/hide patterns.
 * 
 * Usage:
 *   node tools/migration-helper.js <source-file>
 *   node tools/migration-helper.js ./legacy/old-portal-code.js
 */

const fs = require('fs');
const path = require('path');

// Parse arguments
const args = process.argv.slice(2);
const sourceFile = args[0];

if (!sourceFile) {
    console.log(`
📦 Power Pages Migration Helper
================================

This tool helps convert existing jQuery-based show/hide code to configuration-driven rules.

Usage:
  node tools/migration-helper.js <source-file>

Example:
  node tools/migration-helper.js ./legacy/old-portal.js

What it does:
  1. Analyzes your existing JavaScript code
  2. Detects show/hide patterns (jQuery .show(), .hide(), .toggle())
  3. Extracts field names and conditions
  4. Generates a starting configuration file

Note: 
  The output will need manual review and refinement.
  Complex logic may not be fully converted automatically.
`);
    process.exit(0);
}

/**
 * Pattern matchers for common jQuery show/hide operations
 */
const PATTERNS = {
    // $("selector").show() / .hide()
    jqueryShowHide: /\$\s*\(\s*["']([^"']+)["']\s*\)\s*\.(show|hide|toggle)\s*\(/g,
    
    // $(selector).css("display", "none/block")
    jqueryCssDisplay: /\$\s*\(\s*["']([^"']+)["']\s*\)\s*\.css\s*\(\s*["']display["']\s*,\s*["'](none|block)["']\s*\)/g,
    
    // .setVisible(true/false) - Power Pages patterns
    setVisible: /\.setVisible\s*\(\s*(true|false)\s*\)/g,
    
    // document.getElementById("field").style.display
    vanillaDisplay: /document\.getElementById\s*\(\s*["']([^"']+)["']\s*\)\.style\.display\s*=\s*["'](none|block)["']/g,
    
    // Event handlers: .change(), .on("change")
    changeHandler: /\$\s*\(\s*["']#?([^"']+)["']\s*\)\s*\.(change|on)\s*\(\s*["']?change?["']?\s*,?\s*function/g,
    
    // .val() calls (to identify trigger fields)
    valueCheck: /\$\s*\(\s*["']#?([^"']+)["']\s*\)\s*\.val\s*\(\s*\)/g,
    
    // Comparisons: == or === followed by value
    comparison: /===?\s*["']?([^"'\s\)]+)["']?/g,
    
    // If statements
    ifStatement: /if\s*\(\s*([^)]+)\s*\)/g
};

/**
 * Extracts field name from jQuery selector
 */
function extractFieldName(selector) {
    // Remove # prefix
    if (selector.startsWith('#')) {
        selector = selector.substring(1);
    }
    // Remove common suffixes
    selector = selector.replace(/_label$/, '').replace(/_value$/, '');
    return selector;
}

/**
 * Analyzes source code and extracts patterns
 */
function analyzeCode(code) {
    const findings = {
        showHideOperations: [],
        changeHandlers: [],
        valueChecks: [],
        conditionals: []
    };

    // Find show/hide operations
    let match;
    
    while ((match = PATTERNS.jqueryShowHide.exec(code)) !== null) {
        findings.showHideOperations.push({
            selector: match[1],
            fieldName: extractFieldName(match[1]),
            operation: match[2],
            position: match.index,
            context: code.substring(Math.max(0, match.index - 100), match.index + match[0].length + 50)
        });
    }

    // Reset regex
    PATTERNS.jqueryCssDisplay.lastIndex = 0;
    while ((match = PATTERNS.jqueryCssDisplay.exec(code)) !== null) {
        findings.showHideOperations.push({
            selector: match[1],
            fieldName: extractFieldName(match[1]),
            operation: match[2] === 'none' ? 'hide' : 'show',
            position: match.index,
            context: code.substring(Math.max(0, match.index - 100), match.index + match[0].length + 50)
        });
    }

    // Find change handlers
    PATTERNS.changeHandler.lastIndex = 0;
    while ((match = PATTERNS.changeHandler.exec(code)) !== null) {
        findings.changeHandlers.push({
            fieldName: extractFieldName(match[1]),
            position: match.index
        });
    }

    // Find value checks
    PATTERNS.valueCheck.lastIndex = 0;
    while ((match = PATTERNS.valueCheck.exec(code)) !== null) {
        findings.valueChecks.push({
            fieldName: extractFieldName(match[1]),
            position: match.index
        });
    }

    return findings;
}

/**
 * Generates a configuration from findings
 */
function generateConfig(findings, fileName) {
    const config = {
        formId: path.basename(fileName, path.extname(fileName)),
        entityName: 'REPLACE_WITH_ENTITY_NAME',
        description: `Migrated from ${fileName}`,
        version: '1.0.0',
        _migrationNotes: [
            'This configuration was auto-generated and needs manual review',
            'Verify all field names match your actual schema',
            'Refine conditions based on the original logic',
            'Test thoroughly before deployment'
        ],
        rules: []
    };

    // Group operations by trigger field
    const rulesByTrigger = new Map();

    findings.showHideOperations.forEach((op, index) => {
        // Try to find associated trigger field
        const nearbyHandlers = findings.changeHandlers.filter(h => 
            Math.abs(h.position - op.position) < 500
        );
        
        const triggerField = nearbyHandlers.length > 0 
            ? nearbyHandlers[0].fieldName 
            : 'UNKNOWN_TRIGGER';

        if (!rulesByTrigger.has(triggerField)) {
            rulesByTrigger.set(triggerField, []);
        }

        rulesByTrigger.get(triggerField).push({
            target: op.fieldName,
            operation: op.operation,
            context: op.context
        });
    });

    // Generate rules
    let ruleIndex = 1;
    rulesByTrigger.forEach((operations, triggerField) => {
        const showOps = operations.filter(o => o.operation === 'show');
        const hideOps = operations.filter(o => o.operation === 'hide');

        // Create rule for show operations
        if (showOps.length > 0) {
            config.rules.push({
                id: `rule_migrated_${ruleIndex++}`,
                description: `[MIGRATED] Show fields when ${triggerField} condition met`,
                _originalContext: showOps[0].context,
                trigger: {
                    field: triggerField,
                    events: ['onload', 'onchange']
                },
                condition: {
                    field: triggerField,
                    operator: 'REPLACE_OPERATOR',
                    value: 'REPLACE_VALUE'
                },
                actions: showOps.map(op => ({
                    type: 'setFieldVisible',
                    target: op.target,
                    visible: true
                }))
            });
        }

        // Create rule for hide operations
        if (hideOps.length > 0) {
            config.rules.push({
                id: `rule_migrated_${ruleIndex++}`,
                description: `[MIGRATED] Hide fields when ${triggerField} condition met`,
                _originalContext: hideOps[0].context,
                trigger: {
                    field: triggerField,
                    events: ['onload', 'onchange']
                },
                condition: {
                    field: triggerField,
                    operator: 'REPLACE_OPERATOR',
                    value: 'REPLACE_VALUE'
                },
                actions: hideOps.map(op => ({
                    type: 'setFieldVisible',
                    target: op.target,
                    visible: false
                }))
            });
        }
    });

    return config;
}

/**
 * Main migration function
 */
function migrate(filePath) {
    console.log('📦 Power Pages Migration Helper');
    console.log('================================\n');

    // Resolve path
    const resolvedPath = path.resolve(filePath);

    if (!fs.existsSync(resolvedPath)) {
        console.error(`❌ File not found: ${resolvedPath}`);
        process.exit(1);
    }

    console.log(`📄 Analyzing: ${resolvedPath}\n`);

    // Read source file
    const code = fs.readFileSync(resolvedPath, 'utf8');
    
    // Analyze
    const findings = analyzeCode(code);

    // Report findings
    console.log('📊 Analysis Results:');
    console.log(`   Show/Hide operations: ${findings.showHideOperations.length}`);
    console.log(`   Change handlers: ${findings.changeHandlers.length}`);
    console.log(`   Value checks: ${findings.valueChecks.length}`);

    if (findings.showHideOperations.length === 0) {
        console.log('\n⚠ No show/hide patterns detected in this file.');
        console.log('  The file may use different patterns or may not contain visibility logic.');
        return;
    }

    // Generate configuration
    const config = generateConfig(findings, filePath);

    // Output path
    const outputFileName = `migrated_${path.basename(filePath, path.extname(filePath))}.json`;
    const outputPath = path.join(__dirname, '..', 'src', 'config', 'forms', outputFileName);

    // Ensure directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write configuration
    fs.writeFileSync(outputPath, JSON.stringify(config, null, 2), 'utf8');

    console.log(`\n✅ Configuration generated: ${outputPath}`);
    console.log(`   Rules created: ${config.rules.length}`);
    
    console.log(`\n📝 Next Steps:`);
    console.log(`   1. Open the generated configuration file`);
    console.log(`   2. Replace REPLACE_WITH_ENTITY_NAME with your entity logical name`);
    console.log(`   3. For each rule:`);
    console.log(`      - Review the _originalContext to understand the logic`);
    console.log(`      - Replace REPLACE_OPERATOR with the correct operator`);
    console.log(`      - Replace REPLACE_VALUE with the expected value`);
    console.log(`      - Verify field names match your Dataverse schema`);
    console.log(`   4. Remove _originalContext and _migrationNotes when done`);
    console.log(`   5. Run validation: node tools/validate-config.js`);
    console.log(`   6. Test thoroughly in development environment`);

    // Also create a detailed analysis report
    const reportPath = path.join(path.dirname(outputPath), `${outputFileName.replace('.json', '')}_analysis.md`);
    
    let report = `# Migration Analysis Report\n\n`;
    report += `Source: ${filePath}\n`;
    report += `Generated: ${new Date().toISOString()}\n\n`;
    report += `## Detected Operations\n\n`;
    
    findings.showHideOperations.forEach((op, i) => {
        report += `### Operation ${i + 1}: ${op.operation}(${op.fieldName})\n\n`;
        report += `**Selector:** \`${op.selector}\`\n\n`;
        report += `**Context:**\n\`\`\`javascript\n${op.context}\n\`\`\`\n\n`;
    });

    report += `## Detected Change Handlers\n\n`;
    findings.changeHandlers.forEach((h, i) => {
        report += `${i + 1}. ${h.fieldName}\n`;
    });

    report += `\n## Detected Value Checks\n\n`;
    findings.valueChecks.forEach((v, i) => {
        report += `${i + 1}. ${v.fieldName}\n`;
    });

    fs.writeFileSync(reportPath, report, 'utf8');
    console.log(`\n📄 Detailed analysis: ${reportPath}`);
}

// Run
migrate(sourceFile);

