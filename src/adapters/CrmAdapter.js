/**
 * CrmAdapter.js
 * 
 * Dynamics 365 CRM (Model-Driven App) adapter.
 * Wraps the formContext API to provide a consistent interface for the rules engine.
 * 
 * This adapter handles all CRM-specific UI operations:
 * - Field visibility, requirement levels, and disabled states
 * - Section and tab visibility
 * - Event handling (OnLoad, OnChange, OnSave)
 * - Field value retrieval with proper type handling
 * 
 * @module adapters/CrmAdapter
 */

var CrmAdapter = (function () {
    'use strict';

    /**
     * Field types in CRM
     */
    const FIELD_TYPES = {
        STRING: 'string',
        MEMO: 'memo',
        INTEGER: 'integer',
        DOUBLE: 'double',
        DECIMAL: 'decimal',
        MONEY: 'money',
        BOOLEAN: 'boolean',
        DATETIME: 'datetime',
        LOOKUP: 'lookup',
        OPTIONSET: 'optionset',
        MULTISELECTOPTIONSET: 'multiselectoptionset',
        FILE: 'file',
        IMAGE: 'image'
    };

    /**
     * Requirement levels
     */
    const REQUIREMENT_LEVELS = {
        NONE: 'none',
        REQUIRED: 'required',
        RECOMMENDED: 'recommended'
    };

    /**
     * Creates a new CrmAdapter instance
     * 
     * @param {Object} executionContext - The form execution context from CRM
     * @param {Object} [options] - Adapter options
     * @param {boolean} [options.debug=false] - Enable debug logging
     * @param {boolean} [options.throwOnMissing=false] - Throw errors for missing fields
     * @returns {Object} CrmAdapter instance
     */
    function create(executionContext, options) {
        const settings = Object.assign({
            debug: false,
            throwOnMissing: false
        }, options || {});

        let formContext = null;

        // Get formContext from execution context
        if (executionContext && executionContext.getFormContext) {
            formContext = executionContext.getFormContext();
        } else if (executionContext && executionContext.getAttribute) {
            // Already a formContext
            formContext = executionContext;
        }

        if (!formContext) {
            throw new Error('CrmAdapter: Unable to get formContext from execution context');
        }

        /**
         * Logs debug messages
         */
        function log(...args) {
            if (settings.debug) {
                console.log('[CrmAdapter]', ...args);
            }
        }

        /**
         * Handles missing field/control errors
         */
        function handleMissing(type, name) {
            const message = `${type} not found: ${name}`;
            log('Warning:', message);
            if (settings.throwOnMissing) {
                throw new Error(message);
            }
            return null;
        }

        // ==========================================
        // FIELD OPERATIONS
        // ==========================================

        /**
         * Gets a field attribute by name
         * 
         * @param {string} fieldName - Logical name of the field
         * @returns {Object|null} CRM attribute or null
         */
        function getAttribute(fieldName) {
            const attr = formContext.getAttribute(fieldName);
            if (!attr) {
                return handleMissing('Attribute', fieldName);
            }
            return attr;
        }

        /**
         * Gets a field control by name
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {number} [controlIndex=0] - Index if multiple controls exist
         * @returns {Object|null} CRM control or null
         */
        function getControl(fieldName, controlIndex) {
            const attr = getAttribute(fieldName);
            if (!attr) return null;

            const controls = attr.controls.get();
            if (controls.length === 0) {
                return handleMissing('Control', fieldName);
            }

            return controls[controlIndex || 0];
        }

        /**
         * Gets the value of a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @returns {*} Field value (type depends on field type)
         */
        function getFieldValue(fieldName) {
            const attr = getAttribute(fieldName);
            if (!attr) return null;

            const value = attr.getValue();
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
         * @returns {Object} Map of all field names to values
         */
        function getAllFieldValues() {
            const values = {};
            formContext.data.entity.attributes.forEach(attr => {
                values[attr.getName()] = attr.getValue();
            });
            return values;
        }

        /**
         * Sets the value of a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {*} value - Value to set
         * @param {boolean} [fireOnChange=false] - Whether to fire OnChange event
         */
        function setFieldValue(fieldName, value, fireOnChange) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            attr.setValue(value);
            log('setFieldValue:', fieldName, '=', value);

            if (fireOnChange) {
                attr.fireOnChange();
            }
        }

        /**
         * Sets the visibility of a field (all its controls)
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {boolean} visible - Visibility state
         */
        function setFieldVisible(fieldName, visible) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            attr.controls.forEach(control => {
                control.setVisible(visible);
            });
            log('setFieldVisible:', fieldName, '=', visible);
        }

        /**
         * Sets the disabled state of a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {boolean} disabled - Disabled state
         */
        function setFieldDisabled(fieldName, disabled) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            attr.controls.forEach(control => {
                control.setDisabled(disabled);
            });
            log('setFieldDisabled:', fieldName, '=', disabled);
        }

        /**
         * Sets the requirement level of a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {string} level - Requirement level (none, required, recommended)
         */
        function setFieldRequired(fieldName, level) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            const requirementLevel = typeof level === 'boolean'
                ? (level ? REQUIREMENT_LEVELS.REQUIRED : REQUIREMENT_LEVELS.NONE)
                : level;

            attr.setRequiredLevel(requirementLevel);
            log('setFieldRequired:', fieldName, '=', requirementLevel);
        }

        /**
         * Sets the label of a field control
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {string} label - New label text
         */
        function setFieldLabel(fieldName, label) {
            const control = getControl(fieldName);
            if (!control) return;

            control.setLabel(label);
            log('setFieldLabel:', fieldName, '=', label);
        }

        /**
         * Focuses on a field
         * 
         * @param {string} fieldName - Logical name of the field
         */
        function focusField(fieldName) {
            const control = getControl(fieldName);
            if (!control) return;

            control.setFocus();
        }

        // ==========================================
        // SECTION OPERATIONS
        // ==========================================

        /**
         * Gets a section by name
         * 
         * @param {string} sectionName - Name of the section
         * @param {string} [tabName] - Name of the tab (optional, searches all tabs if not provided)
         * @returns {Object|null} CRM section or null
         */
        function getSection(sectionName, tabName) {
            let section = null;

            if (tabName) {
                const tab = formContext.ui.tabs.get(tabName);
                if (tab) {
                    section = tab.sections.get(sectionName);
                }
            } else {
                // Search all tabs
                formContext.ui.tabs.forEach(tab => {
                    if (!section) {
                        const found = tab.sections.get(sectionName);
                        if (found) section = found;
                    }
                });
            }

            if (!section) {
                return handleMissing('Section', sectionName);
            }

            return section;
        }

        /**
         * Sets the visibility of a section
         * 
         * @param {string} sectionName - Name of the section
         * @param {boolean} visible - Visibility state
         * @param {string} [tabName] - Tab name (optional)
         */
        function setSectionVisible(sectionName, visible, tabName) {
            const section = getSection(sectionName, tabName);
            if (!section) return;

            section.setVisible(visible);
            log('setSectionVisible:', sectionName, '=', visible);
        }

        /**
         * Sets the label of a section
         * 
         * @param {string} sectionName - Name of the section
         * @param {string} label - New label text
         * @param {string} [tabName] - Tab name (optional)
         */
        function setSectionLabel(sectionName, label, tabName) {
            const section = getSection(sectionName, tabName);
            if (!section) return;

            section.setLabel(label);
            log('setSectionLabel:', sectionName, '=', label);
        }

        // ==========================================
        // TAB OPERATIONS
        // ==========================================

        /**
         * Gets a tab by name
         * 
         * @param {string} tabName - Name of the tab
         * @returns {Object|null} CRM tab or null
         */
        function getTab(tabName) {
            const tab = formContext.ui.tabs.get(tabName);
            if (!tab) {
                return handleMissing('Tab', tabName);
            }
            return tab;
        }

        /**
         * Sets the visibility of a tab
         * 
         * @param {string} tabName - Name of the tab
         * @param {boolean} visible - Visibility state
         */
        function setTabVisible(tabName, visible) {
            const tab = getTab(tabName);
            if (!tab) return;

            tab.setVisible(visible);
            log('setTabVisible:', tabName, '=', visible);
        }

        /**
         * Sets the display state of a tab (expanded/collapsed)
         * 
         * @param {string} tabName - Name of the tab
         * @param {string} state - 'expanded' or 'collapsed'
         */
        function setTabDisplayState(tabName, state) {
            const tab = getTab(tabName);
            if (!tab) return;

            tab.setDisplayState(state);
            log('setTabDisplayState:', tabName, '=', state);
        }

        /**
         * Sets the label of a tab
         * 
         * @param {string} tabName - Name of the tab
         * @param {string} label - New label text
         */
        function setTabLabel(tabName, label) {
            const tab = getTab(tabName);
            if (!tab) return;

            tab.setLabel(label);
            log('setTabLabel:', tabName, '=', label);
        }

        /**
         * Sets focus to a tab
         * 
         * @param {string} tabName - Name of the tab
         */
        function focusTab(tabName) {
            const tab = getTab(tabName);
            if (!tab) return;

            tab.setFocus();
        }

        // ==========================================
        // NOTIFICATION OPERATIONS
        // ==========================================

        /**
         * Shows a form-level notification
         * 
         * @param {string} message - Notification message
         * @param {string} level - 'ERROR', 'WARNING', or 'INFO'
         * @param {string} uniqueId - Unique identifier for the notification
         */
        function showFormNotification(message, level, uniqueId) {
            formContext.ui.setFormNotification(message, level, uniqueId);
            log('showFormNotification:', uniqueId, level, message);
        }

        /**
         * Clears a form-level notification
         * 
         * @param {string} uniqueId - Unique identifier of the notification to clear
         */
        function clearFormNotification(uniqueId) {
            formContext.ui.clearFormNotification(uniqueId);
            log('clearFormNotification:', uniqueId);
        }

        /**
         * Shows a field-level notification
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {string} message - Notification message
         * @param {string} uniqueId - Unique identifier
         */
        function showFieldNotification(fieldName, message, uniqueId) {
            const control = getControl(fieldName);
            if (!control) return;

            control.setNotification(message, uniqueId);
            log('showFieldNotification:', fieldName, uniqueId, message);
        }

        /**
         * Clears a field-level notification
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {string} uniqueId - Unique identifier
         */
        function clearFieldNotification(fieldName, uniqueId) {
            const control = getControl(fieldName);
            if (!control) return;

            control.clearNotification(uniqueId);
            log('clearFieldNotification:', fieldName, uniqueId);
        }

        // ==========================================
        // EVENT HANDLING
        // ==========================================

        /**
         * Attaches an OnChange handler to a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {Function} handler - Event handler function
         */
        function addOnChange(fieldName, handler) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            attr.addOnChange(handler);
            log('addOnChange:', fieldName);
        }

        /**
         * Removes an OnChange handler from a field
         * 
         * @param {string} fieldName - Logical name of the field
         * @param {Function} handler - Event handler function to remove
         */
        function removeOnChange(fieldName, handler) {
            const attr = getAttribute(fieldName);
            if (!attr) return;

            attr.removeOnChange(handler);
            log('removeOnChange:', fieldName);
        }

        /**
         * Attaches OnChange handlers to multiple fields
         * 
         * @param {Array<string>} fieldNames - Array of field names
         * @param {Function} handler - Event handler function
         */
        function addOnChangeMultiple(fieldNames, handler) {
            fieldNames.forEach(fieldName => {
                addOnChange(fieldName, handler);
            });
        }

        /**
         * Attaches an OnSave handler
         * 
         * @param {Function} handler - Event handler function
         */
        function addOnSave(handler) {
            formContext.data.entity.addOnSave(handler);
            log('addOnSave: handler attached');
        }

        /**
         * Removes an OnSave handler
         * 
         * @param {Function} handler - Event handler function
         */
        function removeOnSave(handler) {
            formContext.data.entity.removeOnSave(handler);
            log('removeOnSave: handler removed');
        }

        // ==========================================
        // UTILITY FUNCTIONS
        // ==========================================

        /**
         * Gets the form type (Create, Update, ReadOnly, etc.)
         * 
         * @returns {number} Form type value
         */
        function getFormType() {
            return formContext.ui.getFormType();
        }

        /**
         * Checks if the form is in create mode
         * 
         * @returns {boolean} True if create mode
         */
        function isCreateMode() {
            return getFormType() === 1;
        }

        /**
         * Checks if the form is in update mode
         * 
         * @returns {boolean} True if update mode
         */
        function isUpdateMode() {
            return getFormType() === 2;
        }

        /**
         * Gets the entity name
         * 
         * @returns {string} Entity logical name
         */
        function getEntityName() {
            return formContext.data.entity.getEntityName();
        }

        /**
         * Gets the record ID
         * 
         * @returns {string} Record GUID
         */
        function getRecordId() {
            return formContext.data.entity.getId();
        }

        /**
         * Gets the current user ID
         * 
         * @returns {string} User GUID
         */
        function getCurrentUserId() {
            return Xrm.Utility.getGlobalContext().userSettings.userId;
        }

        /**
         * Gets the underlying formContext for advanced operations
         * 
         * @returns {Object} CRM formContext
         */
        function getFormContext() {
            return formContext;
        }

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
                    setSectionVisible(action.target, action.visible, action.tab);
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
                    setFieldValue(action.target, action.value, action.fireOnChange);
                    break;
                case 'setFieldLabel':
                    setFieldLabel(action.target, action.label);
                    break;
                case 'showNotification':
                    showFormNotification(action.message, action.level || 'INFO', action.notificationId);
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
            // Field operations
            getFieldValue,
            getFieldValues,
            getAllFieldValues,
            setFieldValue,
            setFieldVisible,
            setFieldDisabled,
            setFieldRequired,
            setFieldLabel,
            focusField,

            // Section operations
            setSectionVisible,
            setSectionLabel,

            // Tab operations
            setTabVisible,
            setTabDisplayState,
            setTabLabel,
            focusTab,

            // Notification operations
            showFormNotification,
            clearFormNotification,
            showFieldNotification,
            clearFieldNotification,

            // Event handling
            addOnChange,
            removeOnChange,
            addOnChangeMultiple,
            addOnSave,
            removeOnSave,

            // Utility
            getFormType,
            isCreateMode,
            isUpdateMode,
            getEntityName,
            getRecordId,
            getCurrentUserId,
            getFormContext,

            // Action execution
            executeAction,
            executeActions,

            // Constants
            FIELD_TYPES,
            REQUIREMENT_LEVELS
        };
    }

    // Return factory function
    return {
        create: create,
        FIELD_TYPES: FIELD_TYPES,
        REQUIREMENT_LEVELS: REQUIREMENT_LEVELS
    };
})();

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CrmAdapter;
}
if (typeof window !== 'undefined') {
    window.CrmAdapter = CrmAdapter;
}

