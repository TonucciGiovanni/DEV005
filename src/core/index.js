/**
 * Core Module Index
 * 
 * Exports all core functionality for the show/hide rules engine.
 * Platform-agnostic - contains no UI dependencies.
 * 
 * @module core
 */

const ConditionEvaluator = require('./ConditionEvaluator');
const RulesEngine = require('./RulesEngine');

module.exports = {
    ConditionEvaluator,
    RulesEngine
};

