/**
 * OperationHistory - Manages operation history in localStorage
 * @module history/OperationHistory
 */

// Get history key from environment or use default
const HISTORY_KEY = typeof process !== 'undefined' && process.env?.HISTORY_KEY 
  ? process.env.HISTORY_KEY 
  : 'operation_history';

/**
 * OperationHistory class for managing operation history in localStorage
 */
export class OperationHistory {
  /**
   * Get all operations from localStorage
   * @returns {Array} Array of OperationResult objects
   */
  static getAll() {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (!stored) {
        return [];
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error reading operation history:', error);
      return [];
    }
  }

  /**
   * Add a new operation to history
   * @param {Object} operation - OperationResult to add
   */
  static add(operation) {
    try {
      const history = this.getAll();
      history.unshift(operation); // Add to beginning (most recent first)
      
      // Keep only last 50 operations to avoid localStorage overflow
      const trimmedHistory = history.slice(0, 50);
      
      localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmedHistory));
    } catch (error) {
      console.error('Error saving operation to history:', error);
    }
  }

  /**
   * Clear all operation history from localStorage
   */
  static clear() {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      console.error('Error clearing operation history:', error);
    }
  }

  /**
   * Get the count of operations in history
   * @returns {number} Number of operations
   */
  static count() {
    return this.getAll().length;
  }
}
