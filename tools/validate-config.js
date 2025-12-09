/**
 * validate-config.js
 * 
 * Validates all form configurations for correctness.
 * Checks for common errors, missing fields, and consistency.
 * 
 * Usage:
 *   node tools/validate-config.js
 *   node tools/validate-config.js --form account
 */

const fs = require('fs');
const path = require('path');

// Paths
const ROOT_DIR = path.join(__dirname, '..');
const CONFIG_DIR = path.join(ROOT_DIR, 'src', 'config');
const FORMS_DIR = path.join(CONFIG_DIR, 'forms');

// Parse arguments
const args = process.argv.slice(2);
let targetForm = null;

args.forEach((arg, i) => {
    if (arg === '--form' && args[i + 1]) {
        targetForm = args[i + 1];
    }
});

// Valid operators
const VALID_OPERATORS = [
    'equals', 'notEquals', 'contains', 'notContains',
    'startsWith', 'endsWith', 'in', 'notIn',
    'greaterThan', 'greaterThanOrEqual', 'lessThan', 'lessThanOrEqual',
    'isEmpty', 'isNotEmpty', 'isTrue', 'isFalse',
    'matchesRegex', 'dateBefore', 'dateAfter', 'dateBetween'
];

// Valid action types
const VALID_ACTION_TYPES = [
    'setFieldVisible', 'setSectionVisible', 'setTabVisible',
    'setFieldRequired', 'setFieldDisabled', 'setFieldValue',
    'setFieldLabel', 'showNotification', 'hideNotification', 'custom'
];

// Valid event types
const VALID_EVENTS = ['onload', 'onchange', 'onsave', 'ontabchange'];

// Validation results
const results = {
    total: 0,
    passed: 0,
    failed: 0,
    warnings: 0,
    errors: []
};

/**
 * Logs an error
 */
function logError(formId, ruleId, message) {
    results.errors.push({ formId, ruleId, message, type: 'error' });
    results.failed++;
}

/**
 * Logs a warning
 */
function logWarning(formId, ruleId, message) {
    results.errors.push({ formId, ruleId, message, type: 'warning' });
    results.warnings++;
}

/**
 * Validates a condition object
 */
function validateCondition(condition, formId, ruleId, depth = 0) {
    if (!condition) {
        logError(formId, ruleId, 'Condition is missing');
        return false;
    }

    // Prevent infinite recursion
    if (depth > 10) {
        logError(formId, ruleId, 'Condition nesting too deep (max 10)');
        return false;
    }

    // Check for logical operators
    if (condition.type === 'and' || condition.type === 'or') {
        if (!Array.isArray(condition.conditions)) {
            logError(formId, ruleId, `${condition.type.toUpperCase()} condition requires 'conditions' array`);
            return false;
        }
        if (condition.conditions.length === 0) {
            logWarning(formId, ruleId, `${condition.type.toUpperCase()} condition has empty 'conditions' array`);
        }
        return condition.conditions.every(c => validateCondition(c, formId, ruleId, depth + 1));
    }

    if (condition.type === 'not') {
        if (!condition.condition) {
            logError(formId, ruleId, "NOT condition requires 'condition' object");
            return false;
        }
        return validateCondition(condition.condition, formId, ruleId, depth + 1);
    }

    // Simple condition
    if (!condition.field) {
        logError(formId, ruleId, "Condition missing required 'field' property");
        return false;
    }

    const operator = condition.operator || 'equals';
    if (!VALID_OPERATORS.includes(operator)) {
        logError(formId, ruleId, `Invalid operator '${operator}'. Valid: ${VALID_OPERATORS.join(', ')}`);
        return false;
    }

    // Operators that don't need a value
    const noValueOperators = ['isEmpty', 'isNotEmpty', 'isTrue', 'isFalse'];
    if (!noValueOperators.includes(operator) && condition.value === undefined) {
        logWarning(formId, ruleId, `Condition for '${condition.field}' with operator '${operator}' has no value`);
    }

    // Check for array operators
    if (['in', 'notIn'].includes(operator) && !Array.isArray(condition.value)) {
        logError(formId, ruleId, `Operator '${operator}' requires array value`);
        return false;
    }

    return true;
}

/**
 * Validates an action object
 */
function validateAction(action, formId, ruleId, index) {
    if (!action.type) {
        logError(formId, ruleId, `Action ${index} missing required 'type' property`);
        return false;
    }

    if (!VALID_ACTION_TYPES.includes(action.type)) {
        logError(formId, ruleId, `Action ${index} has invalid type '${action.type}'`);
        return false;
    }

    // Actions that require a target
    const targetRequired = ['setFieldVisible', 'setSectionVisible', 'setTabVisible',
        'setFieldRequired', 'setFieldDisabled', 'setFieldValue', 'setFieldLabel'];
    
    if (targetRequired.includes(action.type) && !action.target) {
        logError(formId, ruleId, `Action ${index} (${action.type}) missing required 'target' property`);
        return false;
    }

    // Visibility actions need visible property
    if (action.type.includes('Visible') && action.visible === undefined) {
        logWarning(formId, ruleId, `Action ${index} (${action.type}) missing 'visible' property`);
    }

    // Notification actions need message
    if (action.type === 'showNotification' && !action.message) {
        logError(formId, ruleId, `Action ${index} (showNotification) missing 'message' property`);
        return false;
    }

    // Notification actions need ID
    if (['showNotification', 'hideNotification'].includes(action.type) && !action.notificationId) {
        logWarning(formId, ruleId, `Action ${index} (${action.type}) should have 'notificationId' for tracking`);
    }

    return true;
}

/**
 * Validates a rule object
 */
function validateRule(rule, formId) {
    let valid = true;

    if (!rule.id) {
        logError(formId, '(unknown)', 'Rule missing required "id" property');
        return false;
    }

    const ruleId = rule.id;

    // Check for description (warning only)
    if (!rule.description) {
        logWarning(formId, ruleId, 'Rule has no description');
    }

    // Validate trigger
    if (rule.trigger) {
        if (rule.trigger.events) {
            rule.trigger.events.forEach(event => {
                if (!VALID_EVENTS.includes(event)) {
                    logError(formId, ruleId, `Invalid event type '${event}'. Valid: ${VALID_EVENTS.join(', ')}`);
                    valid = false;
                }
            });
        }
    } else {
        logWarning(formId, ruleId, 'Rule has no trigger defined');
    }

    // Validate condition
    if (!rule.ref && !validateCondition(rule.condition, formId, ruleId)) {
        valid = false;
    }

    // Validate actions
    if (!rule.ref) {
        if (!rule.actions || !Array.isArray(rule.actions)) {
            logError(formId, ruleId, 'Rule missing "actions" array');
            valid = false;
        } else {
            rule.actions.forEach((action, i) => {
                if (!validateAction(action, formId, ruleId, i)) {
                    valid = false;
                }
            });
        }

        // Validate elseActions if present
        if (rule.elseActions && Array.isArray(rule.elseActions)) {
            rule.elseActions.forEach((action, i) => {
                if (!validateAction(action, formId, ruleId, `else-${i}`)) {
                    valid = false;
                }
            });
        }
    }

    return valid;
}

/**
 * Validates a form configuration
 */
function validateFormConfig(config, fileName) {
    console.log(`\n📋 Validating: ${fileName}`);
    
    results.total++;
    let valid = true;
    const formId = config.formId || fileName;

    // Check required properties
    if (!config.formId) {
        logError(formId, null, 'Configuration missing "formId" property');
        valid = false;
    }

    if (!config.entityName) {
        logWarning(formId, null, 'Configuration missing "entityName" property');
    }

    if (!config.rules || !Array.isArray(config.rules)) {
        logError(formId, null, 'Configuration missing "rules" array');
        valid = false;
    } else {
        // Check for duplicate rule IDs
        const ruleIds = new Set();
        config.rules.forEach(rule => {
            if (rule.id) {
                if (ruleIds.has(rule.id)) {
                    logError(formId, rule.id, 'Duplicate rule ID');
                    valid = false;
                }
                ruleIds.add(rule.id);
            }

            if (!validateRule(rule, formId)) {
                valid = false;
            }
        });
    }

    if (valid) {
        results.passed++;
        console.log(`  ✓ Valid (${config.rules ? config.rules.length : 0} rules)`);
    } else {
        console.log(`  ✗ Invalid`);
    }

    return valid;
}

/**
 * Main validation function
 */
function validate() {
    console.log('🔍 Configuration Validator');
    console.log('==========================');

    if (!fs.existsSync(FORMS_DIR)) {
        console.error(`\n❌ Forms directory not found: ${FORMS_DIR}`);
        process.exit(1);
    }

    const files = fs.readdirSync(FORMS_DIR).filter(f => f.endsWith('.json'));

    if (files.length === 0) {
        console.log('\n⚠ No configuration files found');
        return;
    }

    files.forEach(file => {
        // Skip if targeting specific form
        if (targetForm && !file.includes(targetForm)) {
            return;
        }

        const filePath = path.join(FORMS_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');
        
        try {
            const config = JSON.parse(content);
            validateFormConfig(config, file);
        } catch (e) {
            console.log(`\n📋 Validating: ${file}`);
            console.log(`  ✗ JSON Parse Error: ${e.message}`);
            results.total++;
            results.failed++;
        }
    });

    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('📊 VALIDATION SUMMARY');
    console.log('='.repeat(50));
    console.log(`Total:    ${results.total}`);
    console.log(`Passed:   ${results.passed}`);
    console.log(`Failed:   ${results.failed}`);
    console.log(`Warnings: ${results.warnings}`);

    // Print errors and warnings
    if (results.errors.length > 0) {
        console.log('\n📝 DETAILS:');
        
        const errors = results.errors.filter(e => e.type === 'error');
        const warnings = results.errors.filter(e => e.type === 'warning');

        if (errors.length > 0) {
            console.log('\n❌ Errors:');
            errors.forEach(e => {
                const location = e.ruleId ? `${e.formId}/${e.ruleId}` : e.formId;
                console.log(`  - [${location}] ${e.message}`);
            });
        }

        if (warnings.length > 0) {
            console.log('\n⚠ Warnings:');
            warnings.forEach(e => {
                const location = e.ruleId ? `${e.formId}/${e.ruleId}` : e.formId;
                console.log(`  - [${location}] ${e.message}`);
            });
        }
    }

    // Exit code
    if (results.failed > 0) {
        process.exit(1);
    }
}

// Run
validate();

