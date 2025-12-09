/**
 * CrmFormHandler.js
 * 
 * Main entry point for Dynamics 365 CRM forms.
 * Integrates the RulesEngine with CrmAdapter to handle all show/hide logic.
 * 
 * This file should be uploaded as a Web Resource and attached to forms.
 * 
 * Usage in CRM Form Event Handlers:
 * - OnLoad: CrmFormHandler.onLoad(executionContext)
 * - OnChange: CrmFormHandler.onFieldChange(executionContext)
 * - OnSave: CrmFormHandler.onSave(executionContext)
 * 
 * @module main/CrmFormHandler
 */

var CrmFormHandler = (function () {
    'use strict';

    // Configuration: Enable debug mode for development
    const DEBUG_MODE = false;

    // Cache for form configurations (prevents reloading)
    let configCache = {};

    // Active rules engine instance
    let rulesEngine = null;

    // Active adapter instance
    let adapter = null;

    /**
     * Logs debug messages when debug mode is enabled
     */
    function log(...args) {
        if (DEBUG_MODE) {
            console.log('[CrmFormHandler]', ...args);
        }
    }

    /**
     * Initializes the rules engine with all registered configurations
     */
    function initializeRulesEngine() {
        if (!rulesEngine) {
            rulesEngine = RulesEngine.create({ debug: DEBUG_MODE });
            
            // Register all form configurations
            Object.keys(FormConfigurations).forEach(formId => {
                const config = FormConfigurations[formId];
                rulesEngine.registerForm(formId, config);
            });

            // Register shared rules if available
            if (typeof SharedRules !== 'undefined') {
                rulesEngine.registerSharedRules(SharedRules);
            }

            log('RulesEngine initialized with', Object.keys(FormConfigurations).length, 'forms');
        }
        return rulesEngine;
    }

    /**
     * Gets the form identifier based on entity and form name/id
     * 
     * @param {Object} formContext - CRM form context
     * @returns {string} Form identifier for configuration lookup
     */
    function getFormIdentifier(formContext) {
        const entityName = formContext.data.entity.getEntityName();
        const formId = formContext.ui.formSelector.getCurrentItem()?.getId() || 'default';
        
        // Try specific form first, then fall back to entity-level config
        const specificKey = `${entityName}_${formId}`;
        if (FormConfigurations[specificKey]) {
            return specificKey;
        }
        
        // Try entity name only
        if (FormConfigurations[entityName]) {
            return entityName;
        }

        log('No configuration found for:', specificKey, 'or', entityName);
        return null;
    }

    /**
     * Collects all trigger field names from a form configuration
     * 
     * @param {string} formId - Form identifier
     * @returns {Array<string>} Array of field names that trigger rules
     */
    function getTriggerFields(formId) {
        const config = FormConfigurations[formId];
        if (!config || !config.rules) {
            return [];
        }

        const fields = new Set();
        
        config.rules.forEach(rule => {
            if (rule.trigger && rule.trigger.field) {
                if (Array.isArray(rule.trigger.field)) {
                    rule.trigger.field.forEach(f => fields.add(f));
                } else if (rule.trigger.field !== '*') {
                    fields.add(rule.trigger.field);
                }
            }

            // Also collect fields from conditions for auto-wiring
            collectConditionFields(rule.condition, fields);
        });

        return Array.from(fields);
    }

    /**
     * Recursively collects field names from a condition
     * 
     * @param {Object} condition - Condition object
     * @param {Set} fields - Set to collect field names into
     */
    function collectConditionFields(condition, fields) {
        if (!condition) return;

        if (condition.field) {
            fields.add(condition.field);
        }

        if (condition.conditions && Array.isArray(condition.conditions)) {
            condition.conditions.forEach(c => collectConditionFields(c, fields));
        }

        if (condition.condition) {
            collectConditionFields(condition.condition, fields);
        }
    }

    /**
     * Evaluates and applies all rules for the current state
     * 
     * @param {string} formId - Form identifier
     * @param {string} eventType - Event type (onload, onchange, onsave)
     * @param {string} [triggerField] - Field that triggered the change
     */
    function evaluateAndApplyRules(formId, eventType, triggerField) {
        if (!adapter || !rulesEngine) {
            log('Adapter or RulesEngine not initialized');
            return;
        }

        try {
            // Get current field values
            const fieldValues = adapter.getAllFieldValues();
            
            // Evaluate rules
            const actions = rulesEngine.evaluateRules(formId, fieldValues, eventType, triggerField);
            
            log('Evaluated rules, got', actions.length, 'actions');

            // Execute actions
            adapter.executeActions(actions);
        } catch (error) {
            console.error('[CrmFormHandler] Error evaluating rules:', error);
        }
    }

    /**
     * OnLoad event handler
     * Attach this to the form's OnLoad event
     * 
     * @param {Object} executionContext - CRM execution context
     */
    function onLoad(executionContext) {
        log('onLoad triggered');

        try {
            // Create adapter for this form
            adapter = CrmAdapter.create(executionContext, { debug: DEBUG_MODE });
            
            // Initialize rules engine
            initializeRulesEngine();

            // Get form identifier
            const formId = getFormIdentifier(adapter.getFormContext());
            if (!formId) {
                log('No form configuration found, exiting');
                return;
            }

            log('Processing form:', formId);

            // Evaluate initial visibility rules
            evaluateAndApplyRules(formId, 'onload', null);

            // Set up OnChange handlers for trigger fields
            const triggerFields = getTriggerFields(formId);
            log('Setting up OnChange handlers for', triggerFields.length, 'fields');

            triggerFields.forEach(fieldName => {
                adapter.addOnChange(fieldName, function(execContext) {
                    onFieldChange(execContext, fieldName);
                });
            });

        } catch (error) {
            console.error('[CrmFormHandler] Error in onLoad:', error);
        }
    }

    /**
     * OnChange event handler for individual fields
     * Called when a trigger field value changes
     * 
     * @param {Object} executionContext - CRM execution context
     * @param {string} [fieldName] - Name of the field that changed
     */
    function onFieldChange(executionContext, fieldName) {
        log('onFieldChange triggered for:', fieldName);

        try {
            // Use existing adapter or create new one
            if (!adapter) {
                adapter = CrmAdapter.create(executionContext, { debug: DEBUG_MODE });
            }

            // Get the field name if not provided
            if (!fieldName) {
                const eventSource = executionContext.getEventSource();
                if (eventSource && eventSource.getName) {
                    fieldName = eventSource.getName();
                }
            }

            // Get form identifier
            const formId = getFormIdentifier(adapter.getFormContext());
            if (!formId) return;

            // Evaluate rules for this change
            evaluateAndApplyRules(formId, 'onchange', fieldName);

        } catch (error) {
            console.error('[CrmFormHandler] Error in onFieldChange:', error);
        }
    }

    /**
     * OnSave event handler
     * Attach this if you have save-time validation rules
     * 
     * @param {Object} executionContext - CRM execution context
     */
    function onSave(executionContext) {
        log('onSave triggered');

        try {
            if (!adapter) {
                adapter = CrmAdapter.create(executionContext, { debug: DEBUG_MODE });
            }

            const formId = getFormIdentifier(adapter.getFormContext());
            if (!formId) return;

            // Evaluate any save-time rules
            evaluateAndApplyRules(formId, 'onsave', null);

        } catch (error) {
            console.error('[CrmFormHandler] Error in onSave:', error);
        }
    }

    /**
     * Manual refresh of all visibility states
     * Can be called programmatically when needed
     */
    function refreshVisibility() {
        log('Manual visibility refresh requested');

        if (!adapter) {
            log('Adapter not initialized, cannot refresh');
            return;
        }

        const formId = getFormIdentifier(adapter.getFormContext());
        if (formId) {
            evaluateAndApplyRules(formId, 'onload', null);
        }
    }

    /**
     * Manually evaluates and returns visibility states without applying them
     * Useful for debugging
     * 
     * @returns {Object} Visibility states object
     */
    function getVisibilityStates() {
        if (!adapter || !rulesEngine) {
            return null;
        }

        const formId = getFormIdentifier(adapter.getFormContext());
        if (!formId) return null;

        const fieldValues = adapter.getAllFieldValues();
        return rulesEngine.getVisibilityStates(formId, fieldValues);
    }

    /**
     * Registers a custom form configuration at runtime
     * 
     * @param {string} formId - Form identifier
     * @param {Object} config - Form configuration object
     */
    function registerFormConfig(formId, config) {
        if (!FormConfigurations) {
            window.FormConfigurations = {};
        }
        FormConfigurations[formId] = config;
        
        if (rulesEngine) {
            rulesEngine.registerForm(formId, config);
        }
        
        log('Registered form configuration:', formId);
    }

    /**
     * Enables or disables debug mode
     * 
     * @param {boolean} enabled - Debug enabled state
     */
    function setDebugMode(enabled) {
        DEBUG_MODE = enabled;
        if (rulesEngine) {
            rulesEngine = RulesEngine.create({ debug: enabled });
        }
        log('Debug mode:', enabled ? 'enabled' : 'disabled');
    }

    // Public API
    return {
        onLoad: onLoad,
        onFieldChange: onFieldChange,
        onSave: onSave,
        refreshVisibility: refreshVisibility,
        getVisibilityStates: getVisibilityStates,
        registerFormConfig: registerFormConfig,
        setDebugMode: setDebugMode
    };
})();

// Make available globally
if (typeof window !== 'undefined') {
    window.CrmFormHandler = CrmFormHandler;
}

