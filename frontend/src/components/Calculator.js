/**
 * Calculator - Main calculator UI component
 * @module components/Calculator
 */

import { getSharedState } from '../state/useCalculatorState.js';
import { ErrorMessage } from './ErrorMessage.js';

/**
 * CalculatorUI - Renders and manages the calculator interface
 * Handles user input, operation selection, and result display
 */
export class CalculatorUI {
  /**
   * Creates a new CalculatorUI instance
   * @param {HTMLElement} container - The DOM element to render the calculator into
   */
  constructor(container) {
    this.container = container;
    this.state = getSharedState();
    this.elements = {};
    this.render();
    this.attachEventListeners();
    this.subscribeToStateChanges();
  }

  /**
   * Renders the calculator UI into the container
   */
  render() {
    this.container.innerHTML = `
      <div class="calculator">
        <h1 class="calculator__title">Calculadora Básica</h1>
        <p class="calculator__subtitle">Operaciones: Suma y Resta</p>
        
        <form id="calculator-form" class="calculator__form">
          <div class="calculator__input-group">
            <label for="operand1" class="calculator__label">Primer número</label>
            <input 
              type="number" 
              id="operand1" 
              name="operand1" 
              class="calculator__input" 
              placeholder="Ingrese el primer número"
              step="any"
              required
            />
          </div>

          <div class="calculator__input-group">
            <label for="operand2" class="calculator__label">Segundo número</label>
            <input 
              type="number" 
              id="operand2" 
              name="operand2" 
              class="calculator__input" 
              placeholder="Ingrese el segundo número"
              step="any"
              required
            />
          </div>

          <div class="calculator__input-group">
            <label class="calculator__label">Operación</label>
            <div class="calculator__operation-buttons">
              <button 
                type="button" 
                class="calculator__operation-btn calculator__operation-btn--sum active" 
                data-operation="sum"
                aria-pressed="true"
              >
                + Sumar
              </button>
              <button 
                type="button" 
                class="calculator__operation-btn calculator__operation-btn--subtract" 
                data-operation="subtract"
                aria-pressed="false"
              >
                - Restar
              </button>
            </div>
          </div>

          <button type="submit" class="calculator__submit">
            Calcular
          </button>
        </form>

        <div id="error-container" class="calculator__error"></div>

        <div id="result-container" class="calculator__result"></div>
      </div>
    `;

    // Cache DOM elements
    this.elements.form = this.container.querySelector('#calculator-form');
    this.elements.operand1 = this.container.querySelector('#operand1');
    this.elements.operand2 = this.container.querySelector('#operand2');
    this.elements.operationSum = this.container.querySelector('[data-operation="sum"]');
    this.elements.operationSubtract = this.container.querySelector('[data-operation="subtract"]');
    this.elements.errorContainer = this.container.querySelector('#error-container');
    this.elements.resultContainer = this.container.querySelector('#result-container');

    // Initialize ErrorMessage component
    this.errorComponent = new ErrorMessage(this.elements.errorContainer);
  }

  /**
   * Attaches event listeners to form and buttons
   */
  attachEventListeners() {
    // Form submission
    this.elements.form.addEventListener('submit', async (event) => {
      event.preventDefault();
      await this.handleCalculate();
    });

    // Operation type buttons
    this.elements.operationSum.addEventListener('click', () => {
      this.setOperationType('sum');
    });

    this.elements.operationSubtract.addEventListener('click', () => {
      this.setOperationType('subtract');
    });

    // Clear error on input change
    this.elements.operand1.addEventListener('input', () => {
      this.clearError();
    });

    this.elements.operand2.addEventListener('input', () => {
      this.clearError();
    });
  }

  /**
   * Subscribes to state changes to update UI reactively
   */
  subscribeToStateChanges() {
    this.state.subscribe(() => {
      this.updateResultDisplay();
      this.updateErrorDisplay();
    });
  }

  /**
   * Sets the current operation type and updates UI
   * @param {string} operationType - 'sum' or 'subtract'
   */
  setOperationType(operationType) {
    // Update button visual states
    if (operationType === 'sum') {
      this.elements.operationSum.classList.add('active');
      this.elements.operationSum.setAttribute('aria-pressed', 'true');
      this.elements.operationSubtract.classList.remove('active');
      this.elements.operationSubtract.setAttribute('aria-pressed', 'false');
    } else {
      this.elements.operationSubtract.classList.add('active');
      this.elements.operationSubtract.setAttribute('aria-pressed', 'true');
      this.elements.operationSum.classList.remove('active');
      this.elements.operationSum.setAttribute('aria-pressed', 'false');
    }

    // Update state
    this.state.setInput({ operation_type: operationType });
  }

  /**
   * Handles the calculate button click
   * @returns {Promise<void>}
   */
  async handleCalculate() {
    const operand1 = parseFloat(this.elements.operand1.value);
    const operand2 = parseFloat(this.elements.operand2.value);

    // Determine current operation type
    const operationType = this.elements.operationSum.classList.contains('active') 
      ? 'sum' 
      : 'subtract';

    // Build input object
    const input = {
      operation_type: operationType,
      operand1: isNaN(operand1) ? null : operand1,
      operand2: isNaN(operand2) ? null : operand2
    };

    // Update state with input and execute operation
    this.state.setInput(input);
    await this.state.executeOperation();

    // Update displays
    this.updateResultDisplay();
    this.updateErrorDisplay();
  }

  /**
   * Updates the result display based on current state
   */
  updateResultDisplay() {
    const result = this.state.getResult();
    
    if (result) {
      // Get the formatted result
      const formattedValue = result.result !== undefined 
        ? result.result.toFixed(2) 
        : '0.00';
      
      const operationSymbol = result.operation_type === 'sum' ? '+' : '-';
      const operationLabel = result.operation_type === 'sum' ? 'Suma' : 'Resta';

      this.elements.resultContainer.innerHTML = `
        <div class="result-box">
          <div class="result-box__label">${operationLabel}</div>
          <div class="result-box__operation">
            ${result.operand1} ${operationSymbol} ${result.operand2} =
          </div>
          <div class="result-box__value">${formattedValue}</div>
        </div>
      `;
      this.elements.resultContainer.classList.add('visible');
    } else {
      this.elements.resultContainer.innerHTML = '';
      this.elements.resultContainer.classList.remove('visible');
    }
  }

  /**
   * Updates the error display based on current state
   */
  updateErrorDisplay() {
    const error = this.state.getError();
    
    if (error) {
      this.errorComponent.show(error.message, error.field);
    } else {
      this.errorComponent.hide();
    }
  }

  /**
   * Clears any displayed errors
   */
  clearError() {
    this.state.clearError();
    this.errorComponent.hide();
  }

  /**
   * Destroys the component and removes event listeners
   */
  destroy() {
    this.container.innerHTML = '';
  }
}

// Export Calculator as a named export, aliasing CalculatorUI
export { CalculatorUI as Calculator };
