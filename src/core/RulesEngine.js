/**
 * RulesEngine.js
 * 
 * Platform-agnostic rules engine for evaluating show/hide logic.
 * Processes form configurations and determines visibility states.
 * 
 * @module core/RulesEngine
 */

const RulesEngine = (function () {
    'use strict';

    // Import ConditionEvaluator (handles both browser and Node.js)
    const Evaluator = typeof ConditionEvaluator !== 'undefined' 
        ? ConditionEvaluator 
        : require('./ConditionEvaluator');

    /**
     * Action types supported by the engine
     */
    const ACTION_TYPES = {
        SET_FIELD_VISIBLE: 'setFieldVisible',
        SET_SECTION_VISIBLE: 'setSectionVisible',
        SET_TAB_VISIBLE: 'setTabVisible',
        SET_FIELD_REQUIRED: 'setFieldRequired',
        SET_FIELD_DISABLED: 'setFieldDisabled',
        SET_FIELD_VALUE: 'setFieldValue',
        SET_FIELD_LABEL: 'setFieldLabel',
        SHOW_NOTIFICATION: 'showNotification',
        HIDE_NOTIFICATION: 'hideNotification',
        CUSTOM: 'custom'
    };

    /**
     * Event types for triggers
     */
    const EVENT_TYPES = {
        ON_LOAD: 'onload',
        ON_CHANGE: 'onchange',
        ON_SAVE: 'onsave',
        ON_TAB_CHANGE: 'ontabchange'
    };

    /**
     * Creates a new RulesEngine instance
     * 
     * @param {Object} config - Engine configuration
     * @param {boolean} [config.debug=false] - Enable debug logging
     * @param {boolean} [config.cacheResults=true] - Cache evaluation results
     * @returns {Object} RulesEngine instance
     */
    function create(config) {
        const settings = Object.assign({
            debug: false,
            cacheResults: true
        }, config || {});

        // Form configurations loaded into the engine
        const formConfigs = {};
        
        // Shared rules that can be referenced across forms
        const sharedRules = {};
        
        // Cache for evaluation results (optional)
        let resultCache = {};

        /**
         * Logs debug messages when debug mode is enabled
         * @param {...*} args - Arguments to log
         */
        function log(...args) {
            if (settings.debug) {
                console.log('[RulesEngine]', ...args);
            }
        }

        /**
         * Registers a form configuration
         * 
         * @param {string} formId - Unique form identifier
         * @param {Object} formConfig - Form configuration object
         */
        function registerForm(formId, formConfig) {
            if (!formConfig || !formConfig.rules) {
                console.error('Invalid form configuration: missing rules array');
                return;
            }
            
            formConfigs[formId] = {
                ...formConfig,
                rules: formConfig.rules.map(rule => processRule(rule))
            };
            
            log('Registered form:', formId, 'with', formConfig.rules.length, 'rules');
        }

        /**
         * Registers shared rules that can be referenced by ID
         * 
         * @param {Object} rules - Map of rule ID to rule definition
         */
        function registerSharedRules(rules) {
            Object.assign(sharedRules, rules);
            log('Registered', Object.keys(rules).length, 'shared rules');
        }

        /**
         * Processes a rule definition, resolving references to shared rules
         * 
         * @param {Object} rule - Rule definition
         * @returns {Object} Processed rule
         */
        function processRule(rule) {
            // If rule is a reference to a shared rule
            if (rule.ref && sharedRules[rule.ref]) {
                return {
                    ...sharedRules[rule.ref],
                    ...rule, // Allow overrides
                    ref: undefined // Remove ref after resolution
                };
            }
            return rule;
        }

        /**
         * Gets all rules for a specific form that match the given event
         * 
         * @param {string} formId - Form identifier
         * @param {string} eventType - Event type (onload, onchange, etc.)
         * @param {string} [triggerField] - Field that triggered the event (for onchange)
         * @returns {Array} Matching rules
         */
        function getRulesForEvent(formId, eventType, triggerField) {
            const formConfig = formConfigs[formId];
            if (!formConfig) {
                log('Form not registered:', formId);
                return [];
            }

            return formConfig.rules.filter(rule => {
                const trigger = rule.trigger || {};
                const events = trigger.events || [EVENT_TYPES.ON_LOAD, EVENT_TYPES.ON_CHANGE];
                
                // Check if event type matches
                if (!events.includes(eventType)) {
                    return false;
                }
                
                // For onchange, check if trigger field matches
                if (eventType === EVENT_TYPES.ON_CHANGE && triggerField) {
                    const triggerFields = Array.isArray(trigger.field) 
                        ? trigger.field 
                        : [trigger.field];
                    
                    if (!triggerFields.includes(triggerField) && trigger.field !== '*') {
                        return false;
                    }
                }
                
                return true;
            });
        }

        /**
         * Evaluates all rules for a form and returns the actions to execute
         * 
         * @param {string} formId - Form identifier
         * @param {Object} fieldValues - Current field values
         * @param {string} eventType - Event type
         * @param {string} [triggerField] - Triggering field
         * @returns {Array} Actions to execute
         */
        function evaluateRules(formId, fieldValues, eventType, triggerField) {
            const rules = getRulesForEvent(formId, eventType, triggerField);
            const actions = [];
            
            log('Evaluating', rules.length, 'rules for', formId, eventType, triggerField || '');

            rules.forEach(rule => {
                try {
                    const conditionResult = Evaluator.evaluate(rule.condition, fieldValues);
                    
                    log('Rule:', rule.id, 'Condition result:', conditionResult);

                    if (conditionResult) {
                        // Condition is true - execute primary actions
                        if (rule.actions) {
                            actions.push(...rule.actions.map(action => ({
                                ...action,
                                ruleId: rule.id,
                                conditionMet: true
                            })));
                        }
                    } else {
                        // Condition is false - execute else actions if defined
                        if (rule.elseActions) {
                            actions.push(...rule.elseActions.map(action => ({
                                ...action,
                                ruleId: rule.id,
                                conditionMet: false
                            })));
                        } else if (rule.actions) {
                            // Auto-generate inverse visibility actions
                            const inverseActions = rule.actions
                                .filter(a => a.type.includes('Visible'))
                                .map(action => ({
                                    ...action,
                                    visible: !action.visible,
                                    ruleId: rule.id,
                                    conditionMet: false,
                                    isInverse: true
                                }));
                            actions.push(...inverseActions);
                        }
                    }
                } catch (error) {
                    console.error('Error evaluating rule:', rule.id, error);
                }
            });

            return consolidateActions(actions);
        }

        /**
         * Consolidates multiple actions on the same target
         * Later actions take precedence (last-write-wins)
         * 
         * @param {Array} actions - Array of actions
         * @returns {Array} Consolidated actions
         */
        function consolidateActions(actions) {
            const actionMap = {};
            
            actions.forEach(action => {
                const key = `${action.type}:${action.target}`;
                actionMap[key] = action;
            });
            
            return Object.values(actionMap);
        }

        /**
         * Gets the visibility state for all elements based on rules
         * Returns a structured object with fields, sections, and tabs
         * 
         * @param {string} formId - Form identifier
         * @param {Object} fieldValues - Current field values
         * @returns {Object} Visibility states
         */
        function getVisibilityStates(formId, fieldValues) {
            const actions = evaluateRules(formId, fieldValues, EVENT_TYPES.ON_LOAD, null);
            
            const states = {
                fields: {},
                sections: {},
                tabs: {}
            };

            actions.forEach(action => {
                switch (action.type) {
                    case ACTION_TYPES.SET_FIELD_VISIBLE:
                        states.fields[action.target] = {
                            visible: action.visible,
                            ruleId: action.ruleId
                        };
                        break;
                    case ACTION_TYPES.SET_SECTION_VISIBLE:
                        states.sections[action.target] = {
                            visible: action.visible,
                            ruleId: action.ruleId
                        };
                        break;
                    case ACTION_TYPES.SET_TAB_VISIBLE:
                        states.tabs[action.target] = {
                            visible: action.visible,
                            ruleId: action.ruleId
                        };
                        break;
                }
            });

            return states;
        }

        /**
         * Validates a form configuration
         * 
         * @param {Object} formConfig - Form configuration to validate
         * @returns {Object} Validation result with isValid flag and errors array
         */
        function validateConfig(formConfig) {
            const errors = [];

            if (!formConfig) {
                errors.push('Configuration is null or undefined');
                return { isValid: false, errors };
            }

            if (!formConfig.formId) {
                errors.push('Missing required property: formId');
            }

            if (!Array.isArray(formConfig.rules)) {
                errors.push('Missing or invalid rules array');
                return { isValid: false, errors };
            }

            formConfig.rules.forEach((rule, index) => {
                if (!rule.id) {
                    errors.push(`Rule at index ${index} missing required property: id`);
                }
                
                if (!rule.condition && !rule.ref) {
                    errors.push(`Rule "${rule.id || index}" missing condition`);
                }
                
                if (!rule.actions && !rule.ref) {
                    errors.push(`Rule "${rule.id || index}" missing actions array`);
                }

                if (rule.actions) {
                    rule.actions.forEach((action, actionIndex) => {
                        if (!action.type) {
                            errors.push(`Rule "${rule.id}" action ${actionIndex} missing type`);
                        }
                        if (!action.target && action.type !== ACTION_TYPES.SHOW_NOTIFICATION) {
                            errors.push(`Rule "${rule.id}" action ${actionIndex} missing target`);
                        }
                    });
                }
            });

            return {
                isValid: errors.length === 0,
                errors
            };
        }

        /**
         * Clears the result cache
         */
        function clearCache() {
            resultCache = {};
            log('Cache cleared');
        }

        /**
         * Gets registered form IDs
         * @returns {Array} Array of form IDs
         */
        function getRegisteredForms() {
            return Object.keys(formConfigs);
        }

        /**
         * Gets form configuration by ID
         * @param {string} formId - Form identifier
         * @returns {Object} Form configuration
         */
        function getFormConfig(formId) {
            return formConfigs[formId];
        }

        // Return public API
        return {
            registerForm,
            registerSharedRules,
            getRulesForEvent,
            evaluateRules,
            getVisibilityStates,
            validateConfig,
            clearCache,
            getRegisteredForms,
            getFormConfig,
            ACTION_TYPES,
            EVENT_TYPES
        };
    }

    // Static factory method
    return {
        create: create,
        ACTION_TYPES: ACTION_TYPES,
        EVENT_TYPES: EVENT_TYPES
    };
})();

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RulesEngine;
}
if (typeof window !== 'undefined') {
    window.RulesEngine = RulesEngine;
}

