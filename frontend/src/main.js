/**
 * Main Entry Point - Initializes the Calculator Application
 * @module main
 */

import { Calculator } from './components/Calculator.js';
import { History } from './components/History.js';
import { useCalculatorState } from './state/useCalculatorState.js';

/**
 * Initialize the application
 * Sets up the Calculator and History components
 */
function initializeApp() {
  // Get the calculator container
  const calculatorContainer = document.getElementById('calculator-root');
  
  if (!calculatorContainer) {
    console.error('Calculator root element not found in DOM');
    return;
  }

  // Get the history container
  const historyContainer = document.getElementById('history-root');

  // Initialize the shared state
  const state = useCalculatorState();

  // Create and render the Calculator component
  const calculator = new Calculator(calculatorContainer);

  // Create and render the History component (if container exists)
  if (historyContainer) {
    const history = new History(historyContainer);
  }

  // Add global error handler for uncaught errors
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
  });

  // Add handler for unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

