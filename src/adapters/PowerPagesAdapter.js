/**
 * PowerPagesAdapter.js
 * 
 * Power Pages (Portal) adapter.
 * Wraps jQuery/DOM operations to provide a consistent interface for the rules engine.
 * 
 * This adapter handles all Portal-specific UI operations using jQuery selectors
 * and the Power Pages field naming conventions.
 * 
 * Field ID patterns in Power Pages:
 * - Standard fields: #fieldname, #fieldname_name (lookup display)
 * - OptionSet: #fieldname (select element)
 * - Multi-select: #fieldname (multiple checkboxes with name attribute)
 * - DateTime: #fieldname (with additional _datepicker elements)
 * - Lookup: #fieldname, #fieldname_name, #fieldname_entityname
 * 
 * @module adapters/PowerPagesAdapter
 */

var PowerPagesAdapter = (function () {
    'use strict';

    /**
     * Common field container selectors in Power Pages
     */
    const CONTAINER_SELECTORS = {
        FIELD_CONTROL: '.control',
        FIELD_CONTAINER: '.form-group',
        INFO_LABEL: '.info',
        REQUIRED_INDICATOR: '.required',
        VALIDATION_MESSAGE: '.validator'
    };

    /**
     * Creates a new PowerPagesAdapter instance
     * 
     * @param {Object} [options] - Adapter options
     * @param {string} [options.formSelector='form'] - CSS selector for the form
     * @param {boolean} [options.debug=false] - Enable debug logging
     * @param {boolean} [options.useAnimation=true] - Use jQuery animations for show/hide
     * @param {number} [options.animationDuration=200] - Animation duration in ms
     * @param {Object} [options.fieldMapping={}] - Custom field ID mappings
     * @returns {Object} PowerPagesAdapter instance
     */
    function create(options) {
        const settings = Object.assign({
            formSelector: 'form',
            debug: false,
            useAnimation: true,
            animationDuration: 200,
            fieldMapping: {}
        }, options || {});

        // Ensure jQuery is available
        if (typeof jQuery === 'undefined' && typeof $ === 'undefined') {
            throw new Error('PowerPagesAdapter: jQuery is required');
        }

        const $ = jQuery || window.$;
        const $form = $(settings.formSelector);

        /**
         * Logs debug messages
         */
        function log(...args) {
            if (settings.debug) {
                console.log('[PowerPagesAdapter]', ...args);
            }
        }

        /**
         * Gets the actual field ID, accounting for custom mappings
         * 
         * @param {string} fieldName - Logical field name
         * @returns {string} Actual field ID
         */
        function getFieldId(fieldName) {
            return settings.fieldMapping[fieldName] || fieldName;
        }

        /**
         * Gets the field element(s) by name
         * Handles various Power Pages field types
         * 
         * @param {string} fieldName - Field name
         * @returns {jQuery} jQuery selection
         */
        function getFieldElement(fieldName) {
            const fieldId = getFieldId(fieldName);
            
            // Try various selector patterns
            let $field = $(`#${fieldId}`);
            
            if ($field.length === 0) {
                // Try with underscore prefix (common in Portal)
                $field = $(`#${fieldId.replace(/^_/, '')}`);
            }
            
            if ($field.length === 0) {
                // Try as name attribute (for checkboxes/radios)
                $field = $(`[name="${fieldId}"]`);
            }

            return $field;
        }

        /**
         * Gets the container element for a field
         * This is typically the .form-group or tr element that wraps the field
         * 
         * @param {string} fieldName - Field name
         * @returns {jQuery} jQuery selection of container
         */
        function getFieldContainer(fieldName) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('Field not found:', fieldName);
                return $();
            }

            // Try to find the containing form-group or table row
            let $container = $field.closest('.form-group');
            
            if ($container.length === 0) {
                $container = $field.closest('tr');
            }
            
            if ($container.length === 0) {
                $container = $field.closest('.control');
            }
            
            if ($container.length === 0) {
                // Fallback to parent element
                $container = $field.parent();
            }

            return $container;
        }

        // ==========================================
        // FIELD VALUE OPERATIONS
        // ==========================================

        /**
         * Gets the value of a field
         * Handles different field types appropriately
         * 
         * @param {string} fieldName - Field name
         * @returns {*} Field value
         */
        function getFieldValue(fieldName) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('getFieldValue - field not found:', fieldName);
                return null;
            }

            let value = null;

            // Handle different input types
            if ($field.is(':checkbox')) {
                // Single checkbox - return boolean
                if ($field.length === 1) {
                    value = $field.is(':checked');
                } else {
                    // Multiple checkboxes (multi-select) - return array of checked values
                    value = $field.filter(':checked').map(function() {
                        return $(this).val();
                    }).get();
                }
            } else if ($field.is(':radio')) {
                // Radio buttons - return selected value
                value = $(`[name="${$field.attr('name')}"]:checked`).val();
                // Convert to number if it looks like a number (OptionSet values)
                if (value && !isNaN(value)) {
                    value = parseInt(value, 10);
                }
            } else if ($field.is('select')) {
                // Select dropdown
                value = $field.val();
                // Convert to number for OptionSet
                if (value && !isNaN(value)) {
                    value = parseInt(value, 10);
                }
            } else {
                // Standard input
                value = $field.val();
                
                // Handle empty strings as null
                if (value === '') {
                    value = null;
                }
            }

            log('getFieldValue:', fieldName, '=', value);
            return value;
        }

        /**
         * Gets multiple field values as an object
         * 
         * @param {Array<string>} fieldNames - Array of field names
         * @returns {Object} Map of field names to values
         */
        function getFieldValues(fieldNames) {
            const values = {};
            fieldNames.forEach(name => {
                values[name] = getFieldValue(name);
            });
            return values;
        }

        /**
         * Gets all field values from the form
         * 
         * @returns {Object} Map of field names to values
         */
        function getAllFieldValues() {
            const values = {};
            
            $form.find('input, select, textarea').each(function() {
                const $el = $(this);
                const name = $el.attr('id') || $el.attr('name');
                
                if (name && !name.includes('__')) { // Skip hidden/system fields
                    values[name] = getFieldValue(name);
                }
            });
            
            return values;
        }

        /**
         * Sets the value of a field
         * 
         * @param {string} fieldName - Field name
         * @param {*} value - Value to set
         * @param {boolean} [triggerChange=false] - Whether to trigger change event
         */
        function setFieldValue(fieldName, value, triggerChange) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('setFieldValue - field not found:', fieldName);
                return;
            }

            if ($field.is(':checkbox')) {
                if ($field.length === 1) {
                    $field.prop('checked', !!value);
                } else {
                    // Multi-select checkboxes
                    const values = Array.isArray(value) ? value : [value];
                    $field.each(function() {
                        $(this).prop('checked', values.includes($(this).val()));
                    });
                }
            } else if ($field.is(':radio')) {
                $(`[name="${$field.attr('name')}"][value="${value}"]`).prop('checked', true);
            } else {
                $field.val(value);
            }

            log('setFieldValue:', fieldName, '=', value);

            if (triggerChange) {
                $field.trigger('change');
            }
        }

        // ==========================================
        // VISIBILITY OPERATIONS
        // ==========================================

        /**
         * Sets the visibility of a field (and its container)
         * 
         * @param {string} fieldName - Field name
         * @param {boolean} visible - Visibility state
         */
        function setFieldVisible(fieldName, visible) {
            const $container = getFieldContainer(fieldName);
            
            if ($container.length === 0) {
                log('setFieldVisible - container not found:', fieldName);
                return;
            }

            if (settings.useAnimation) {
                if (visible) {
                    $container.slideDown(settings.animationDuration);
                } else {
                    $container.slideUp(settings.animationDuration);
                }
            } else {
                if (visible) {
                    $container.show();
                } else {
                    $container.hide();
                }
            }

            log('setFieldVisible:', fieldName, '=', visible);
        }

        /**
         * Sets the visibility of a section
         * Sections are typically identified by data attributes or CSS classes
         * 
         * @param {string} sectionName - Section identifier
         * @param {boolean} visible - Visibility state
         */
        function setSectionVisible(sectionName, visible) {
            // Try various selector patterns for sections
            let $section = $(`[data-section="${sectionName}"]`);
            
            if ($section.length === 0) {
                $section = $(`#${sectionName}`);
            }
            
            if ($section.length === 0) {
                $section = $(`.section-${sectionName}`);
            }
            
            if ($section.length === 0) {
                $section = $(`fieldset[data-name="${sectionName}"]`);
            }

            if ($section.length === 0) {
                log('setSectionVisible - section not found:', sectionName);
                return;
            }

            if (settings.useAnimation) {
                if (visible) {
                    $section.slideDown(settings.animationDuration);
                } else {
                    $section.slideUp(settings.animationDuration);
                }
            } else {
                $section.toggle(visible);
            }

            log('setSectionVisible:', sectionName, '=', visible);
        }

        /**
         * Sets the visibility of a tab
         * In Power Pages, tabs are typically navigation elements
         * 
         * @param {string} tabName - Tab identifier
         * @param {boolean} visible - Visibility state
         */
        function setTabVisible(tabName, visible) {
            // Try various selector patterns for tabs
            let $tab = $(`[data-tab="${tabName}"]`);
            
            if ($tab.length === 0) {
                $tab = $(`#tab_${tabName}`);
            }
            
            if ($tab.length === 0) {
                $tab = $(`.tab-${tabName}`);
            }
            
            if ($tab.length === 0) {
                $tab = $(`li[data-name="${tabName}"]`);
            }

            // Also find the tab content
            let $tabContent = $(`[data-tab-content="${tabName}"]`);
            
            if ($tabContent.length === 0) {
                $tabContent = $(`#tabcontent_${tabName}`);
            }

            if ($tab.length === 0 && $tabContent.length === 0) {
                log('setTabVisible - tab not found:', tabName);
                return;
            }

            $tab.toggle(visible);
            $tabContent.toggle(visible);

            log('setTabVisible:', tabName, '=', visible);
        }

        // ==========================================
        // FIELD STATE OPERATIONS
        // ==========================================

        /**
         * Sets the disabled state of a field
         * 
         * @param {string} fieldName - Field name
         * @param {boolean} disabled - Disabled state
         */
        function setFieldDisabled(fieldName, disabled) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('setFieldDisabled - field not found:', fieldName);
                return;
            }

            $field.prop('disabled', disabled);
            
            // Also add/remove disabled class for styling
            if (disabled) {
                $field.addClass('disabled');
            } else {
                $field.removeClass('disabled');
            }

            log('setFieldDisabled:', fieldName, '=', disabled);
        }

        /**
         * Sets the required state of a field
         * Updates validation attributes and visual indicators
         * 
         * @param {string} fieldName - Field name
         * @param {boolean} required - Required state
         */
        function setFieldRequired(fieldName, required) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('setFieldRequired - field not found:', fieldName);
                return;
            }

            $field.prop('required', required);
            $field.attr('aria-required', required ? 'true' : 'false');

            // Update required indicator
            const $container = getFieldContainer(fieldName);
            const $requiredIndicator = $container.find('.required, .required-indicator, .field-required');
            
            if (required) {
                if ($requiredIndicator.length === 0) {
                    // Add required indicator if it doesn't exist
                    $container.find('label').first().append('<span class="required"> *</span>');
                }
                $requiredIndicator.show();
                $field.addClass('required');
            } else {
                $requiredIndicator.hide();
                $field.removeClass('required');
            }

            // Update validation rules if using jQuery Validate
            if ($.validator && $form.data('validator')) {
                const rules = {};
                rules[fieldName] = { required: required };
                $field.rules('add', rules[fieldName]);
            }

            log('setFieldRequired:', fieldName, '=', required);
        }

        /**
         * Sets the label text of a field
         * 
         * @param {string} fieldName - Field name
         * @param {string} label - New label text
         */
        function setFieldLabel(fieldName, label) {
            const $container = getFieldContainer(fieldName);
            const $label = $container.find('label').first();
            
            if ($label.length === 0) {
                log('setFieldLabel - label not found:', fieldName);
                return;
            }

            // Preserve required indicator if present
            const $required = $label.find('.required');
            $label.text(label);
            if ($required.length > 0) {
                $label.append($required);
            }

            log('setFieldLabel:', fieldName, '=', label);
        }

        /**
         * Sets focus on a field
         * 
         * @param {string} fieldName - Field name
         */
        function focusField(fieldName) {
            const $field = getFieldElement(fieldName);
            if ($field.length > 0) {
                $field.focus();
            }
        }

        // ==========================================
        // NOTIFICATION OPERATIONS
        // ==========================================

        /**
         * Shows a form-level notification
         * 
         * @param {string} message - Notification message
         * @param {string} level - 'error', 'warning', 'info', or 'success'
         * @param {string} uniqueId - Unique identifier
         */
        function showFormNotification(message, level, uniqueId) {
            // Remove existing notification with same ID
            clearFormNotification(uniqueId);

            const alertClass = {
                error: 'alert-danger',
                warning: 'alert-warning',
                info: 'alert-info',
                success: 'alert-success'
            }[level.toLowerCase()] || 'alert-info';

            const $notification = $(`
                <div class="alert ${alertClass}" data-notification-id="${uniqueId}" role="alert">
                    <button type="button" class="close" data-dismiss="alert" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                    ${message}
                </div>
            `);

            // Insert at top of form
            $form.prepend($notification);

            if (settings.useAnimation) {
                $notification.hide().slideDown(settings.animationDuration);
            }

            log('showFormNotification:', uniqueId, level, message);
        }

        /**
         * Clears a form-level notification
         * 
         * @param {string} uniqueId - Unique identifier
         */
        function clearFormNotification(uniqueId) {
            const $notification = $(`[data-notification-id="${uniqueId}"]`);
            
            if ($notification.length > 0) {
                if (settings.useAnimation) {
                    $notification.slideUp(settings.animationDuration, function() {
                        $(this).remove();
                    });
                } else {
                    $notification.remove();
                }
            }

            log('clearFormNotification:', uniqueId);
        }

        /**
         * Shows a field-level validation message
         * 
         * @param {string} fieldName - Field name
         * @param {string} message - Error message
         * @param {string} uniqueId - Unique identifier
         */
        function showFieldNotification(fieldName, message, uniqueId) {
            const $container = getFieldContainer(fieldName);
            clearFieldNotification(fieldName, uniqueId);

            const $validation = $(`<span class="field-validation-error" data-valmsg-id="${uniqueId}">${message}</span>`);
            $container.append($validation);
            
            getFieldElement(fieldName).addClass('input-validation-error');

            log('showFieldNotification:', fieldName, uniqueId, message);
        }

        /**
         * Clears a field-level validation message
         * 
         * @param {string} fieldName - Field name
         * @param {string} uniqueId - Unique identifier
         */
        function clearFieldNotification(fieldName, uniqueId) {
            const $container = getFieldContainer(fieldName);
            $container.find(`[data-valmsg-id="${uniqueId}"]`).remove();
            
            // Only remove error class if no other validation messages
            if ($container.find('.field-validation-error').length === 0) {
                getFieldElement(fieldName).removeClass('input-validation-error');
            }

            log('clearFieldNotification:', fieldName, uniqueId);
        }

        // ==========================================
        // EVENT HANDLING
        // ==========================================

        /**
         * Attaches a change handler to a field
         * 
         * @param {string} fieldName - Field name
         * @param {Function} handler - Event handler
         */
        function addOnChange(fieldName, handler) {
            const $field = getFieldElement(fieldName);
            
            if ($field.length === 0) {
                log('addOnChange - field not found:', fieldName);
                return;
            }

            $field.on('change', handler);
            log('addOnChange:', fieldName);
        }

        /**
         * Removes a change handler from a field
         * 
         * @param {string} fieldName - Field name
         * @param {Function} handler - Event handler
         */
        function removeOnChange(fieldName, handler) {
            const $field = getFieldElement(fieldName);
            $field.off('change', handler);
            log('removeOnChange:', fieldName);
        }

        /**
         * Attaches change handlers to multiple fields
         * 
         * @param {Array<string>} fieldNames - Array of field names
         * @param {Function} handler - Event handler
         */
        function addOnChangeMultiple(fieldNames, handler) {
            fieldNames.forEach(name => addOnChange(name, handler));
        }

        /**
         * Attaches a form submit handler
         * 
         * @param {Function} handler - Event handler
         */
        function addOnSubmit(handler) {
            $form.on('submit', handler);
            log('addOnSubmit: handler attached');
        }

        /**
         * Document ready handler
         * 
         * @param {Function} handler - Ready handler
         */
        function onReady(handler) {
            $(document).ready(handler);
        }

        // ==========================================
        // ACTION EXECUTION
        // ==========================================

        /**
         * Executes an action based on action configuration
         * Used by RulesEngine to apply actions
         * 
         * @param {Object} action - Action configuration
         */
        function executeAction(action) {
            switch (action.type) {
                case 'setFieldVisible':
                    setFieldVisible(action.target, action.visible);
                    break;
                case 'setSectionVisible':
                    setSectionVisible(action.target, action.visible);
                    break;
                case 'setTabVisible':
                    setTabVisible(action.target, action.visible);
                    break;
                case 'setFieldRequired':
                    setFieldRequired(action.target, action.required);
                    break;
                case 'setFieldDisabled':
                    setFieldDisabled(action.target, action.disabled);
                    break;
                case 'setFieldValue':
                    setFieldValue(action.target, action.value, action.triggerChange);
                    break;
                case 'setFieldLabel':
                    setFieldLabel(action.target, action.label);
                    break;
                case 'showNotification':
                    showFormNotification(action.message, action.level || 'info', action.notificationId);
                    break;
                case 'hideNotification':
                    clearFormNotification(action.notificationId);
                    break;
                default:
                    log('Unknown action type:', action.type);
            }
        }

        /**
         * Executes multiple actions
         * 
         * @param {Array} actions - Array of action configurations
         */
        function executeActions(actions) {
            actions.forEach(action => executeAction(action));
        }

        // Return public API
        return {
            // Field value operations
            getFieldValue,
            getFieldValues,
            getAllFieldValues,
            setFieldValue,

            // Visibility operations
            setFieldVisible,
            setSectionVisible,
            setTabVisible,

            // Field state operations
            setFieldDisabled,
            setFieldRequired,
            setFieldLabel,
            focusField,

            // Notification operations
            showFormNotification,
            clearFormNotification,
            showFieldNotification,
            clearFieldNotification,

            // Event handling
            addOnChange,
            removeOnChange,
            addOnChangeMultiple,
            addOnSubmit,
            onReady,

            // Action execution
            executeAction,
            executeActions,

            // Utility
            getFieldElement,
            getFieldContainer,
            getFieldId
        };
    }

    // Return factory function
    return {
        create: create,
        CONTAINER_SELECTORS: CONTAINER_SELECTORS
    };
})();

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PowerPagesAdapter;
}
if (typeof window !== 'undefined') {
    window.PowerPagesAdapter = PowerPagesAdapter;
}

