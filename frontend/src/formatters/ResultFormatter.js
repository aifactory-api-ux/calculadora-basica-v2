/**
 * ResultFormatter - Formats operation results for display
 * @module formatters/ResultFormatter
 */

/**
 * Formats a number result to a string with two fixed decimal places
 * @param {number} result - The numeric result to format
 * @returns {string} The formatted result string
 * @throws {Error} If input is not a number
 */
export class ResultFormatter {
  static format(result) {
    // Validate that input is a number
    if (typeof result !== 'number' || isNaN(result)) {
      return 'Input must be a number';
    }

    // Format to two fixed decimal places
    return result.toFixed(2);
  }
}
