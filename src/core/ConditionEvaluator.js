/**
 * ConditionEvaluator.js
 * 
 * Platform-agnostic condition evaluation engine.
 * Evaluates rule conditions against field values without any UI dependencies.
 * 
 * @module core/ConditionEvaluator
 */

const ConditionEvaluator = (function () {
    'use strict';

    /**
     * Supported comparison operators
     */
    const OPERATORS = {
        EQUALS: 'equals',
        NOT_EQUALS: 'notEquals',
        CONTAINS: 'contains',
        NOT_CONTAINS: 'notContains',
        STARTS_WITH: 'startsWith',
        ENDS_WITH: 'endsWith',
        IN: 'in',
        NOT_IN: 'notIn',
        GREATER_THAN: 'greaterThan',
        GREATER_THAN_OR_EQUAL: 'greaterThanOrEqual',
        LESS_THAN: 'lessThan',
        LESS_THAN_OR_EQUAL: 'lessThanOrEqual',
        IS_EMPTY: 'isEmpty',
        IS_NOT_EMPTY: 'isNotEmpty',
        IS_TRUE: 'isTrue',
        IS_FALSE: 'isFalse',
        MATCHES_REGEX: 'matchesRegex',
        DATE_BEFORE: 'dateBefore',
        DATE_AFTER: 'dateAfter',
        DATE_BETWEEN: 'dateBetween'
    };

    /**
     * Logical operators for combining conditions
     */
    const LOGICAL_OPERATORS = {
        AND: 'and',
        OR: 'or',
        NOT: 'not'
    };

    /**
     * Normalizes a value for comparison
     * Handles null, undefined, and type coercion
     * 
     * @param {*} value - The value to normalize
     * @returns {*} Normalized value
     */
    function normalizeValue(value) {
        if (value === undefined || value === null) {
            return null;
        }
        if (typeof value === 'string') {
            return value.trim();
        }
        return value;
    }

    /**
     * Checks if a value is empty (null, undefined, empty string, empty array)
     * 
     * @param {*} value - The value to check
     * @returns {boolean} True if empty
     */
    function isEmpty(value) {
        if (value === null || value === undefined) {
            return true;
        }
        if (typeof value === 'string' && value.trim() === '') {
            return true;
        }
        if (Array.isArray(value) && value.length === 0) {
            return true;
        }
        return false;
    }

    /**
     * Parses a date value to a Date object
     * 
     * @param {*} value - Date string, timestamp, or Date object
     * @returns {Date|null} Parsed Date or null if invalid
     */
    function parseDate(value) {
        if (value instanceof Date) {
            return value;
        }
        if (typeof value === 'string' || typeof value === 'number') {
            const parsed = new Date(value);
            return isNaN(parsed.getTime()) ? null : parsed;
        }
        return null;
    }

    /**
     * Evaluates a single comparison operation
     * 
     * @param {*} fieldValue - The current field value
     * @param {string} operator - The comparison operator
     * @param {*} compareValue - The value to compare against
     * @returns {boolean} Result of the comparison
     */
    function evaluateOperator(fieldValue, operator, compareValue) {
        const normalizedFieldValue = normalizeValue(fieldValue);
        const normalizedCompareValue = normalizeValue(compareValue);

        switch (operator) {
            case OPERATORS.EQUALS:
                // Handle OptionSet/Choice field comparisons
                if (normalizedFieldValue !== null && typeof normalizedFieldValue === 'object') {
                    // CRM lookup or optionset object format
                    if (normalizedFieldValue.value !== undefined) {
                        return normalizedFieldValue.value === normalizedCompareValue;
                    }
                    if (normalizedFieldValue.id !== undefined) {
                        return normalizedFieldValue.id === normalizedCompareValue;
                    }
                }
                return normalizedFieldValue === normalizedCompareValue;

            case OPERATORS.NOT_EQUALS:
                return !evaluateOperator(fieldValue, OPERATORS.EQUALS, compareValue);

            case OPERATORS.CONTAINS:
                if (typeof normalizedFieldValue !== 'string') {
                    return false;
                }
                return normalizedFieldValue.toLowerCase().includes(
                    String(normalizedCompareValue).toLowerCase()
                );

            case OPERATORS.NOT_CONTAINS:
                return !evaluateOperator(fieldValue, OPERATORS.CONTAINS, compareValue);

            case OPERATORS.STARTS_WITH:
                if (typeof normalizedFieldValue !== 'string') {
                    return false;
                }
                return normalizedFieldValue.toLowerCase().startsWith(
                    String(normalizedCompareValue).toLowerCase()
                );

            case OPERATORS.ENDS_WITH:
                if (typeof normalizedFieldValue !== 'string') {
                    return false;
                }
                return normalizedFieldValue.toLowerCase().endsWith(
                    String(normalizedCompareValue).toLowerCase()
                );

            case OPERATORS.IN:
                if (!Array.isArray(normalizedCompareValue)) {
                    return false;
                }
                // Handle object values (OptionSet)
                const valueToCheck = normalizedFieldValue !== null && 
                    typeof normalizedFieldValue === 'object' && 
                    normalizedFieldValue.value !== undefined
                        ? normalizedFieldValue.value
                        : normalizedFieldValue;
                return normalizedCompareValue.includes(valueToCheck);

            case OPERATORS.NOT_IN:
                return !evaluateOperator(fieldValue, OPERATORS.IN, compareValue);

            case OPERATORS.GREATER_THAN:
                if (normalizedFieldValue === null || normalizedCompareValue === null) {
                    return false;
                }
                return Number(normalizedFieldValue) > Number(normalizedCompareValue);

            case OPERATORS.GREATER_THAN_OR_EQUAL:
                if (normalizedFieldValue === null || normalizedCompareValue === null) {
                    return false;
                }
                return Number(normalizedFieldValue) >= Number(normalizedCompareValue);

            case OPERATORS.LESS_THAN:
                if (normalizedFieldValue === null || normalizedCompareValue === null) {
                    return false;
                }
                return Number(normalizedFieldValue) < Number(normalizedCompareValue);

            case OPERATORS.LESS_THAN_OR_EQUAL:
                if (normalizedFieldValue === null || normalizedCompareValue === null) {
                    return false;
                }
                return Number(normalizedFieldValue) <= Number(normalizedCompareValue);

            case OPERATORS.IS_EMPTY:
                return isEmpty(normalizedFieldValue);

            case OPERATORS.IS_NOT_EMPTY:
                return !isEmpty(normalizedFieldValue);

            case OPERATORS.IS_TRUE:
                return normalizedFieldValue === true || normalizedFieldValue === 1 || normalizedFieldValue === '1';

            case OPERATORS.IS_FALSE:
                return normalizedFieldValue === false || normalizedFieldValue === 0 || normalizedFieldValue === '0';

            case OPERATORS.MATCHES_REGEX:
                if (typeof normalizedFieldValue !== 'string') {
                    return false;
                }
                try {
                    const regex = new RegExp(normalizedCompareValue);
                    return regex.test(normalizedFieldValue);
                } catch (e) {
                    console.error('Invalid regex pattern:', normalizedCompareValue);
                    return false;
                }

            case OPERATORS.DATE_BEFORE:
                const dateFieldBefore = parseDate(normalizedFieldValue);
                const dateCompareBefore = parseDate(normalizedCompareValue);
                if (!dateFieldBefore || !dateCompareBefore) {
                    return false;
                }
                return dateFieldBefore < dateCompareBefore;

            case OPERATORS.DATE_AFTER:
                const dateFieldAfter = parseDate(normalizedFieldValue);
                const dateCompareAfter = parseDate(normalizedCompareValue);
                if (!dateFieldAfter || !dateCompareAfter) {
                    return false;
                }
                return dateFieldAfter > dateCompareAfter;

            case OPERATORS.DATE_BETWEEN:
                if (!Array.isArray(normalizedCompareValue) || normalizedCompareValue.length !== 2) {
                    return false;
                }
                const dateField = parseDate(normalizedFieldValue);
                const dateStart = parseDate(normalizedCompareValue[0]);
                const dateEnd = parseDate(normalizedCompareValue[1]);
                if (!dateField || !dateStart || !dateEnd) {
                    return false;
                }
                return dateField >= dateStart && dateField <= dateEnd;

            default:
                console.warn('Unknown operator:', operator);
                return false;
        }
    }

    /**
     * Evaluates a condition object against a set of field values
     * Supports both simple conditions and complex nested conditions (AND/OR/NOT)
     * 
     * @param {Object} condition - The condition to evaluate
     * @param {Object} fieldValues - Map of field names to their current values
     * @param {Object} [context] - Optional context for advanced scenarios
     * @returns {boolean} Result of condition evaluation
     */
    function evaluate(condition, fieldValues, context) {
        if (!condition) {
            return true; // No condition means always true
        }

        // Handle logical operators (AND, OR, NOT)
        if (condition.type === LOGICAL_OPERATORS.AND) {
            if (!Array.isArray(condition.conditions)) {
                console.error('AND condition requires conditions array');
                return false;
            }
            return condition.conditions.every(c => evaluate(c, fieldValues, context));
        }

        if (condition.type === LOGICAL_OPERATORS.OR) {
            if (!Array.isArray(condition.conditions)) {
                console.error('OR condition requires conditions array');
                return false;
            }
            return condition.conditions.some(c => evaluate(c, fieldValues, context));
        }

        if (condition.type === LOGICAL_OPERATORS.NOT) {
            if (!condition.condition) {
                console.error('NOT condition requires condition object');
                return false;
            }
            return !evaluate(condition.condition, fieldValues, context);
        }

        // Simple condition: { field, operator, value }
        if (!condition.field) {
            console.error('Condition missing required field property');
            return false;
        }

        const fieldValue = fieldValues[condition.field];
        const operator = condition.operator || OPERATORS.EQUALS;
        const compareValue = condition.value;

        return evaluateOperator(fieldValue, operator, compareValue);
    }

    /**
     * Evaluates multiple conditions and returns detailed results
     * Useful for debugging and logging
     * 
     * @param {Array} conditions - Array of condition objects
     * @param {Object} fieldValues - Map of field names to their current values
     * @returns {Array} Array of result objects with condition and result
     */
    function evaluateAll(conditions, fieldValues) {
        return conditions.map(condition => ({
            condition: condition,
            result: evaluate(condition, fieldValues),
            fieldValue: condition.field ? fieldValues[condition.field] : null
        }));
    }

    /**
     * Creates a condition builder for fluent API usage
     * 
     * @returns {Object} Condition builder object
     */
    function createBuilder() {
        const conditions = [];
        let currentField = null;

        const builder = {
            field: function (fieldName) {
                currentField = fieldName;
                return builder;
            },
            equals: function (value) {
                conditions.push({ field: currentField, operator: OPERATORS.EQUALS, value });
                return builder;
            },
            notEquals: function (value) {
                conditions.push({ field: currentField, operator: OPERATORS.NOT_EQUALS, value });
                return builder;
            },
            contains: function (value) {
                conditions.push({ field: currentField, operator: OPERATORS.CONTAINS, value });
                return builder;
            },
            in: function (values) {
                conditions.push({ field: currentField, operator: OPERATORS.IN, value: values });
                return builder;
            },
            isEmpty: function () {
                conditions.push({ field: currentField, operator: OPERATORS.IS_EMPTY });
                return builder;
            },
            isNotEmpty: function () {
                conditions.push({ field: currentField, operator: OPERATORS.IS_NOT_EMPTY });
                return builder;
            },
            greaterThan: function (value) {
                conditions.push({ field: currentField, operator: OPERATORS.GREATER_THAN, value });
                return builder;
            },
            lessThan: function (value) {
                conditions.push({ field: currentField, operator: OPERATORS.LESS_THAN, value });
                return builder;
            },
            and: function () {
                return { type: LOGICAL_OPERATORS.AND, conditions: conditions };
            },
            or: function () {
                return { type: LOGICAL_OPERATORS.OR, conditions: conditions };
            },
            build: function () {
                if (conditions.length === 1) {
                    return conditions[0];
                }
                return { type: LOGICAL_OPERATORS.AND, conditions: conditions };
            }
        };

        return builder;
    }

    // Public API
    return {
        OPERATORS: OPERATORS,
        LOGICAL_OPERATORS: LOGICAL_OPERATORS,
        evaluate: evaluate,
        evaluateAll: evaluateAll,
        evaluateOperator: evaluateOperator,
        createBuilder: createBuilder,
        isEmpty: isEmpty,
        normalizeValue: normalizeValue,
        parseDate: parseDate
    };
})();

// Export for different module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConditionEvaluator;
}
if (typeof window !== 'undefined') {
    window.ConditionEvaluator = ConditionEvaluator;
}

