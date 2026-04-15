/**
 * OperationLogic - Performs sum or subtraction operations
 * @module logic/OperationLogic
 */

/**
 * Performs an arithmetic operation (sum or subtraction)
 * @param {Object} input - The operation input
 * @param {string} input.operation_type - Type of operation: 'sum' or 'subtract'
 * @param {number} input.operand1 - First operand
 * @param {number} input.operand2 - Second operand
 * @returns {number} The result of the calculation
 * @throws {Error} If operation_type is invalid
 */
export class OperationLogic {
  static calculate(input) {
    const { operation_type, operand1, operand2 } = input;

    if (operation_type === 'sum') {
      return operand1 + operand2;
    }

    if (operation_type === 'subtract') {
      return operand1 - operand2;
    }

    throw new Error('Invalid operation_type');
  }
}
