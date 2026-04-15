/**
 * CalculatorController - Orchestrates validation, calculation, formatting, and state updates
 * @module controllers/CalculatorController
 */

import { OperationValidator } from '../validators/OperationValidator.js';
import { OperationLogic } from '../logic/OperationLogic.js';
import { ResultFormatter } from '../formatters/ResultFormatter.js';
import { OperationHistory } from '../history/OperationHistory.js';
import { uuidv4 } from '../utils/uuid.js';

/**
 * CalculatorController handles the orchestration of validation, logic, formatting,
 * and persistence for calculator operations
 */
export class CalculatorController {
  /**
   * Performs a calculator operation: validates input, calculates result, formats,
   * persists to history, and returns the result or error
   * @param {Object} input - The operation input
   * @param {string} input.operation_type - Type of operation: 'sum' or 'subtract'
   * @param {number} input.operand1 - First operand
   * @param {number} input.operand2 - Second operand
   * @returns {Promise<{result: Object}|{error: Object}>} - Result or ValidationError
   */
  static async performOperation(input) {
    // Step 1: Validate input
    const validationError = OperationValidator.validate(input);
    
    if (validationError) {
      return { error: validationError };
    }

    try {
      // Step 2: Perform the calculation
      const rawResult = OperationLogic.calculate(input);

      // Step 3: Format the result
      const formattedResult = ResultFormatter.format(rawResult);

      if (formattedResult.error) {
        return {
          error: {
            message: formattedResult.error,
            field: 'result'
          }
        };
      }

      // Step 4: Create operation result object
      const operationResult = {
        operation_id: uuidv4(),
        operation_type: input.operation_type,
        operand1: input.operand1,
        operand2: input.operand2,
        result: rawResult,
        created_at: new Date().toISOString()
      };

      // Step 5: Persist to history (localStorage)
      OperationHistory.add(operationResult);

      return { result: operationResult };

    } catch (error) {
      return {
        error: {
          message: error.message || 'An unexpected error occurred',
          field: 'operation'
        }
      };
    }
  }

  /**
   * Retrieves all operation history from localStorage
   * @returns {Promise<Object[]>} - Array of OperationResult objects
   */
  static async getOperationHistory() {
    return OperationHistory.getAll();
  }

  /**
   * Clears all operation history from localStorage
   * @returns {Promise<void>}
   */
  static async clearOperationHistory() {
    OperationHistory.clear();
  }
}
