/**
 * useCalculatorState - Shared state management for calculator and history
 * @module state/useCalculatorState
 */

import { CalculatorController } from '../controllers/CalculatorController.js';

/**
 * Creates and manages shared state for the calculator application
 * @returns {Object} State object with getters and setters
 */
export function useCalculatorState() {
  // Private state variables
  let _input = {
    operation_type: 'sum',
    operand1: null,
    operand2: null
  };

  let _result = null;
  let _history = [];
  let _error = null;

  // State change listeners
  const listeners = new Set();

  /**
   * Notify all listeners of state change
   */
  const notifyListeners = () => {
    listeners.forEach(listener => listener());
  };

  /**
   * Get current input state
   * @returns {Object} Current input
   */
  const getInput = () => ({ ..._input });

  /**
   * Set input state
   * @param {Object} input - New input value
   */
  const setInput = (input) => {
    _input = { ..._input, ...input };
    notifyListeners();
  };

  /**
   * Get current result
   * @returns {Object|null} Current result or null
   */
  const getResult = () => _result;

  /**
   * Set result state
   * @param {Object|null} result - New result value
   */
  const setResult = (result) => {
    _result = result;
    notifyListeners();
  };

  /**
   * Get operation history
   * @returns {Array} Operation history array
   */
  const getHistory = () => [..._history];

  /**
   * Set history state
   * @param {Array} history - New history array
   */
  const setHistory = (history) => {
    _history = [...history];
    notifyListeners();
  };

  /**
   * Get current error
   * @returns {Object|null} Current error or null
   */
  const getError = () => _error;

  /**
   * Set error state
   * @param {Object|null} error - New error value
   */
  const setError = (error) => {
    _error = error;
    notifyListeners();
  };

  /**
   * Clear error state
   */
  const clearError = () => {
    _error = null;
    notifyListeners();
  };

  /**
   * Execute an operation with current input
   * @returns {Promise<void>}
   */
  const executeOperation = async () => {
    clearError();
    
    const response = await CalculatorController.performOperation(_input);
    
    if (response.error) {
      setError(response.error);
      setResult(null);
    } else {
      setResult(response.result);
      // Refresh history after operation
      const historyResponse = await CalculatorController.getOperationHistory();
      setHistory(historyResponse);
    }
  };

  /**
   * Load history from localStorage
   * @returns {Promise<void>}
   */
  const loadHistory = async () => {
    const historyResponse = await CalculatorController.getOperationHistory();
    setHistory(historyResponse);
  };

  /**
   * Clear all history
   * @returns {Promise<void>}
   */
  const clearHistory = async () => {
    await CalculatorController.clearOperationHistory();
    setHistory([]);
  };

  /**
   * Subscribe to state changes
   * @param {Function} listener - Callback function
   * @returns {Function} Unsubscribe function
   */
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  // Initialize history on creation
  loadHistory();

  return {
    // Getters
    input: getInput(),
    result: getResult(),
    history: getHistory(),
    error: getError(),
    // Methods that return live values
    getInput,
    setInput,
    getResult,
    setResult,
    getHistory,
    setHistory,
    getError,
    setError,
    clearError,
    executeOperation,
    loadHistory,
    clearHistory,
    subscribe
  };
}

// Create a singleton instance for shared state across components
let sharedState = null;

/**
 * Get the shared calculator state instance
 * @returns {Object} Shared state object
 */
export function getSharedState() {
  if (!sharedState) {
    sharedState = useCalculatorState();
  }
  return sharedState;
}
