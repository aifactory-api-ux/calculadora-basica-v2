/**
 * ErrorMessage - Displays validation or runtime errors
 * @module components/ErrorMessage
 */

/**
 * Renders an error message component
 * @param {Object} props - Component props
 * @param {Object|null} props.error - Error object with message and field properties
 * @returns {string} HTML string for the error message
 */
export function ErrorMessage({ error }) {
  // If no error, return empty string (hide component)
  if (!error || typeof error !== 'object') {
    return '';
  }

  // Validate error object structure
  const message = error.message;
  const field = error.field;

  // If no message, return empty
  if (!message || typeof message !== 'string') {
    return '';
  }

  // Build error display HTML
  let html = '<div class="error-message" role="alert" aria-live="polite">';
  html += '<span class="error-icon" aria-hidden="true">⚠</span>';
  html += '<span class="error-text">';
  html += message;
  
  // Add field information if available
  if (field && typeof field === 'string') {
    html += ' <span class="error-field">(' + field + ')</span>';
  }
  
  html += '</span>';
  html += '</div>';

  return html;
}

/**
 * Creates and appends an ErrorMessage component to a DOM element
 * @param {HTMLElement} container - Container element to render into
 * @param {Object|null} error - Error object to display
 */
export function renderErrorMessage(container, error) {
  if (!container || !(container instanceof HTMLElement)) {
    console.error('ErrorMessage: Invalid container element provided');
    return;
  }

  const html = ErrorMessage({ error });
  container.innerHTML = html;

  // Update container visibility based on error presence
  if (error && error.message) {
    container.style.display = 'block';
  } else {
    container.style.display = 'none';
  }
}
