/**
 * OperationValidator - Validates OperationInput data
 * @module validators/OperationValidator
 */

/**
 * @typedef {Object} ValidationError
 * @property {string} message - Error message
 * @property {string} field - Field name that failed validation
 */

/**
 * Validates an OperationInput object
 * @param {Object} input - The input to validate
 * @param {string} [input.operation_type] - Type of operation: 'sum' or 'subtract'
 * @param {number} [input.operand1] - First operand
 * @param {number} [input.operand2] - Second operand
 * @returns {ValidationError|null} - ValidationError if validation fails, null if valid
 */
export class OperationValidator {
  static validate(input) {
    // Check if input exists
    if (!input || typeof input !== 'object') {
      return {
        message: 'Input is required',
        field: 'input'
      };
    }

    // Validate operation_type
    if (input.operation_type === undefined || input.operation_type === null || input.operation_type === '') {
      return {
        message: 'operation_type is required',
        field: 'operation_type'
      };
    }

    if (typeof input.operation_type !== 'string') {
      return {
        message: 'operation_type must be a string',
        field: 'operation_type'
      };
    }

    const validTypes = ['sum', 'subtract'];
    if (!validTypes.includes(input.operation_type)) {
      return {
        message: "operation_type must be 'sum' or 'subtract'",
        field: 'operation_type'
      };
    }

    // Validate operand1
    if (input.operand1 === undefined || input.operand1 === null) {
      return {
        message: 'operand1 is required',
        field: 'operand1'
      };
    }

    if (typeof input.operand1 !== 'number' || isNaN(input.operand1)) {
      return {
        message: 'operand1 must be a number',
        field: 'operand1'
      };
    }

    // Validate operand2
    if (input.operand2 === undefined || input.operand2 === null) {
      return {
        message: 'operand2 is required',
        field: 'operand2'
      };
    }

    if (typeof input.operand2 !== 'number' || isNaN(input.operand2)) {
      return {
        message: 'operand2 must be a number',
        field: 'operand2'
      };
    }

    // All validations passed
    return null;
  }
}
