/**
 * UUID Generator - Generates UUID v4 identifiers
 * @module utils/uuid
 */

/**
 * Generates a UUID v4 compliant string
 * @returns {string} UUID v4 string
 */
export function uuidv4() {
  // UUID v4 format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
  // where y is 8, 9, A, or B
  
  const hexChars = '0123456789abcdef';
  
  function randomHex(length) {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += hexChars[Math.floor(Math.random() * 16)];
    }
    return result;
  }
  
  // Generate components
  const timeLow = randomHex(8);
  const timeMid = randomHex(4);
  const timeHiAndVersion = '4' + randomHex(3); // Version 4
  const clockSeqHiAndReserved = (Math.random() < 0.5 ? '8' : '9') + randomHex(1);
  const clockSeqLow = randomHex(2);
  const node = randomHex(12);
  
  // Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
  return `${timeLow}-${timeMid}-${timeHiAndVersion}-${clockSeqHiAndReserved}${clockSeqLow}-${node}`;
}
