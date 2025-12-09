/**
 * PortalFormHandler.js
 * 
 * Main entry point for Power Pages (Portal) forms.
 * Integrates the RulesEngine with PowerPagesAdapter to handle all show/hide logic.
 * 
 * Usage in Power Pages:
 * Include this script in your portal page and call PortalFormHandler.initialize()
 * 
 * @module main/PortalFormHandler
 */

var PortalFormHandler = (function () {
    'use strict';

    // Configuration
    const DEBUG_MODE = false;

    // Active instances
    let rulesEngine = null;
    let adapter = null;
    let currentFormId = null;

    /**
     * Logs debug messages
     */
    function log(...args) {
        if (DEBUG_MODE) {
            console.log('[PortalFormHandler]', ...args);
        }
    }

    /**
     * Initializes the rules engine
     */
    function initializeRulesEngine() {
        if (!rulesEngine) {
            rulesEngine = RulesEngine.create({ debug: DEBUG_MODE });

            // Register all form configurations
            if (typeof FormConfigurations !== 'undefined') {
                Object.keys(FormConfigurations).forEach(formId => {
                    rulesEngine.registerForm(formId, FormConfigurations[formId]);
                });
            }

            // Register shared rules
            if (typeof SharedRules !== 'undefined') {
                rulesEngine.registerSharedRules(SharedRules);
            }

            log('RulesEngine initialized');
        }
        return rulesEngine;
    }

    /**
     * Detects the current form from the page context
     * 
     * @returns {string|null} Form identifier
     */
    function detectCurrentForm() {
        // Try to get form ID from various sources

        // 1. Check for data attribute on form
        const $form = $('form[data-form-id]');
        if ($form.length > 0) {
            return $form.attr('data-form-id');
        }

        // 2. Check for entity form metadata
        if (typeof entityFormMetadata !== 'undefined' && entityFormMetadata.formId) {
            return entityFormMetadata.formId;
        }

        // 3. Check URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const formParam = urlParams.get('formId') || urlParams.get('form');
        if (formParam) {
            return formParam;
        }

        // 4. Check page data
        if (typeof pageData !== 'undefined' && pageData.formId) {
            return pageData.formId;
        }

        // 5. Try to detect from form class or ID
        const formElement = document.querySelector('form[id]');
        if (formElement) {
            return formElement.id;
        }

        log('Could not detect form ID');
        return null;
    }

    /**
     * Gets all trigger fields from the form configuration
     * 
     * @param {string} formId - Form identifier
     * @returns {Array<string>} Array of field names
     */
    function getTriggerFields(formId) {
        if (!FormConfigurations || !FormConfigurations[formId]) {
            return [];
        }

        const config = FormConfigurations[formId];
        const fields = new Set();

        config.rules.forEach(rule => {
            if (rule.trigger && rule.trigger.field) {
                if (Array.isArray(rule.trigger.field)) {
                    rule.trigger.field.forEach(f => fields.add(f));
                } else if (rule.trigger.field !== '*') {
                    fields.add(rule.trigger.field);
                }
            }

            // Collect from conditions
            collectConditionFields(rule.condition, fields);
        });

        return Array.from(fields);
    }

    /**
     * Recursively collects field names from conditions
     */
    function collectConditionFields(condition, fields) {
        if (!condition) return;

        if (condition.field) {
            fields.add(condition.field);
        }

        if (condition.conditions) {
            condition.conditions.forEach(c => collectConditionFields(c, fields));
        }

        if (condition.condition) {
            collectConditionFields(condition.condition, fields);
        }
    }

    /**
     * Evaluates and applies all rules
     * 
     * @param {string} eventType - Event type
     * @param {string} [triggerField] - Triggering field
     */
    function evaluateAndApplyRules(eventType, triggerField) {
        if (!adapter || !rulesEngine || !currentFormId) {
            log('Not initialized');
            return;
        }

        try {
            const fieldValues = adapter.getAllFieldValues();
            const actions = rulesEngine.evaluateRules(currentFormId, fieldValues, eventType, triggerField);

            log('Evaluated rules, applying', actions.length, 'actions');

            adapter.executeActions(actions);
        } catch (error) {
            console.error('[PortalFormHandler] Error evaluating rules:', error);
        }
    }

    /**
     * Initializes the form handler
     * Call this on document ready
     * 
     * @param {Object} [options] - Initialization options
     * @param {string} [options.formId] - Form identifier (auto-detected if not provided)
     * @param {string} [options.formSelector='form'] - jQuery selector for the form
     * @param {Object} [options.fieldMapping={}] - Custom field ID mappings
     */
    function initialize(options) {
        const settings = Object.assign({
            formId: null,
            formSelector: 'form',
            fieldMapping: {}
        }, options || {});

        log('Initializing with options:', settings);

        // Wait for jQuery if not available
        if (typeof jQuery === 'undefined') {
            console.error('[PortalFormHandler] jQuery is required');
            return;
        }

        $(document).ready(function() {
            try {
                // Create adapter
                adapter = PowerPagesAdapter.create({
                    formSelector: settings.formSelector,
                    fieldMapping: settings.fieldMapping,
                    debug: DEBUG_MODE
                });

                // Initialize rules engine
                initializeRulesEngine();

                // Determine form ID
                currentFormId = settings.formId || detectCurrentForm();
                
                if (!currentFormId) {
                    log('No form ID found, cannot proceed');
                    return;
                }

                log('Processing form:', currentFormId);

                // Apply initial visibility
                evaluateAndApplyRules('onload', null);

                // Set up change handlers
                const triggerFields = getTriggerFields(currentFormId);
                log('Setting up change handlers for', triggerFields.length, 'fields');

                triggerFields.forEach(fieldName => {
                    adapter.addOnChange(fieldName, function() {
                        log('Field changed:', fieldName);
                        evaluateAndApplyRules('onchange', fieldName);
                    });
                });

                log('Initialization complete');

            } catch (error) {
                console.error('[PortalFormHandler] Error during initialization:', error);
            }
        });
    }

    /**
     * Initializes for a multi-step form
     * Handles step navigation and per-step visibility
     * 
     * @param {Object} options - Configuration options
     */
    function initializeMultiStep(options) {
        const settings = Object.assign({
            formId: null,
            stepSelector: '.form-step',
            activeStepClass: 'active',
            nextButtonSelector: '.next-step',
            prevButtonSelector: '.prev-step'
        }, options || {});

        initialize({
            formId: settings.formId
        });

        // Handle step navigation
        $(document).on('click', settings.nextButtonSelector + ', ' + settings.prevButtonSelector, function() {
            // Re-evaluate visibility after step change
            setTimeout(function() {
                evaluateAndApplyRules('onload', null);
            }, 100);
        });
    }

    /**
     * Manually refreshes all visibility states
     */
    function refreshVisibility() {
        evaluateAndApplyRules('onload', null);
    }

    /**
     * Gets current visibility states (for debugging)
     * 
     * @returns {Object} Visibility states
     */
    function getVisibilityStates() {
        if (!adapter || !rulesEngine || !currentFormId) {
            return null;
        }

        const fieldValues = adapter.getAllFieldValues();
        return rulesEngine.getVisibilityStates(currentFormId, fieldValues);
    }

    /**
     * Registers a form configuration at runtime
     * 
     * @param {string} formId - Form identifier
     * @param {Object} config - Form configuration
     */
    function registerFormConfig(formId, config) {
        if (typeof FormConfigurations === 'undefined') {
            window.FormConfigurations = {};
        }
        FormConfigurations[formId] = config;

        if (rulesEngine) {
            rulesEngine.registerForm(formId, config);
        }

        log('Registered form:', formId);
    }

    /**
     * Sets the debug mode
     * 
     * @param {boolean} enabled - Enable debug mode
     */
    function setDebugMode(enabled) {
        DEBUG_MODE = enabled;
    }

    // Public API
    return {
        initialize: initialize,
        initializeMultiStep: initializeMultiStep,
        refreshVisibility: refreshVisibility,
        getVisibilityStates: getVisibilityStates,
        registerFormConfig: registerFormConfig,
        setDebugMode: setDebugMode
    };
})();

// Make available globally
if (typeof window !== 'undefined') {
    window.PortalFormHandler = PortalFormHandler;
}

