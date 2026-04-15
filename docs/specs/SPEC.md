# SPEC.md

## 1. TECHNOLOGY STACK

- **Frontend**
  - HTML5
  - CSS3
  - JavaScript ES6+ (Vanilla, no frameworks)
- **Version Control & Deployment**
  - Git (latest)
  - GitHub (latest)
  - GitHub Pages (for static deployment)
- **Browser Storage**
  - LocalStorage (Web Storage API)

## 2. DATA CONTRACTS

### JavaScript Data Models

#### OperationInput

```js
/**
 * @typedef {Object} OperationInput
 * @property {'sum'|'subtract'} operation_type - Type of operation: 'sum' or 'subtract'
 * @property {number} operand1 - First operand
 * @property {number} operand2 - Second operand
 */
```

#### OperationResult

```js
/**
 * @typedef {Object} OperationResult
 * @property {string} operation_id - Unique identifier (UUID v4)
 * @property {'sum'|'subtract'} operation_type - Type of operation
 * @property {number} operand1 - First operand
 * @property {number} operand2 - Second operand
 * @property {number} result - Result of the operation
 * @property {string} created_at - ISO 8601 timestamp
 */
```

#### ValidationError

```js
/**
 * @typedef {Object} ValidationError
 * @property {string} message - Error message
 * @property {string} field - Field name that failed validation
 */
```

#### OperationHistory

```js
/**
 * @typedef {OperationResult[]} OperationHistory
 */
```

## 3. API ENDPOINTS

> **Note:** As this is a static frontend-only application, all "API endpoints" are implemented as JavaScript functions/modules. The following contract defines the function signatures and expected input/output schemas.

### 3.1. performOperation

- **Description:** Validates input, performs sum or subtraction, formats result, persists to localStorage, and returns formatted result.
- **Signature:** `performOperation(input: OperationInput) => Promise<{ result: OperationResult } | { error: ValidationError }>`
- **Request Body Schema:** `OperationInput`
- **Response Schema:** `{ result: OperationResult }` on success, `{ error: ValidationError }` on failure

### 3.2. getOperationHistory

- **Description:** Retrieves the full operation history from localStorage.
- **Signature:** `getOperationHistory() => Promise<OperationHistory>`
- **Request Body Schema:** _None_
- **Response Schema:** `OperationHistory` (array of `OperationResult`)

### 3.3. clearOperationHistory

- **Description:** Clears all operation history from localStorage.
- **Signature:** `clearOperationHistory() => Promise<void>`
- **Request Body Schema:** _None_
- **Response Schema:** _None_

## 4. FILE STRUCTURE

```
/
├── .gitignore                # Git ignore file for node_modules, build artifacts, etc.
├── .env.example              # Template for environment variables (for future extensibility)
├── README.md                 # Project documentation and usage instructions
├── index.html                # Main HTML entry point
├── src/
│   ├── main.js               # Entry point JavaScript, initializes app
│   ├── components/
│   │   ├── Calculator.js     # Calculator UI component (input, buttons, result)
│   │   ├── History.js        # Operation history display component
│   │   └── ErrorMessage.js   # Error message display component
│   ├── controllers/
│   │   └── CalculatorController.js # Handles user input, orchestrates validation, logic, formatting, and history
│   ├── validators/
│   │   └── OperationValidator.js   # Validates input data
│   ├── logic/
│   │   └── OperationLogic.js       # Performs sum/subtraction
│   ├── formatters/
│   │   └── ResultFormatter.js      # Formats operation result for display
│   ├── history/
│   │   └── OperationHistory.js     # Handles history storage/retrieval/clear in localStorage
│   ├── utils/
│   │   └── uuid.js                 # UUID v4 generator for operation_id
│   └── state/
│       └── useCalculatorState.js   # Shared state management for calculator and history
├── styles/
│   └── main.css              # Main stylesheet for the application
├── run.sh                    # Startup script for local development (optional, e.g., serve)
```

### FILE DESCRIPTIONS

- `.gitignore`: Excludes `node_modules`, `.env`, build artifacts, and OS files.
- `.env.example`: Template for environment variables (currently not used, but included for extensibility).
- `README.md`: Project overview, setup, and usage instructions.
- `index.html`: Loads `/src/main.js` and `/styles/main.css`.
- `src/main.js`: App entry point; renders Calculator and History components, initializes state.
- `src/components/Calculator.js`: Renders calculator form, handles user input, triggers calculation.
- `src/components/History.js`: Displays operation history.
- `src/components/ErrorMessage.js`: Displays validation or runtime errors.
- `src/controllers/CalculatorController.js`: Orchestrates validation, logic, formatting, and history update.
- `src/validators/OperationValidator.js`: Validates operation input (type, required, number).
- `src/logic/OperationLogic.js`: Performs sum or subtraction.
- `src/formatters/ResultFormatter.js`: Formats result for display (e.g., fixed decimals).
- `src/history/OperationHistory.js`: Manages localStorage for operation history.
- `src/utils/uuid.js`: Generates UUID v4 for operation_id.
- `src/state/useCalculatorState.js`: Manages shared state (current input, result, history, error).
- `styles/main.css`: Styles for calculator, history, and error messages.
- `run.sh`: Optional script to serve the app locally (e.g., using `python3 -m http.server`).

## 5. ENVIRONMENT VARIABLES

| Name            | Type   | Description                                 | Example Value      |
|-----------------|--------|---------------------------------------------|-------------------|
| PUBLIC_URL      | string | Base public URL for static assets (optional, for GitHub Pages) | `/calculadora-v2/` |
| HISTORY_KEY     | string | Key used in localStorage for operation history | `operation_history` |

**.env.example**
```
PUBLIC_URL=/calculadora-v2/
HISTORY_KEY=operation_history
```

## 6. IMPORT CONTRACTS

### src/main.js

```js
import { Calculator } from './components/Calculator.js'
import { History } from './components/History.js'
import { useCalculatorState } from './state/useCalculatorState.js'
```

### src/components/Calculator.js

```js
import { useCalculatorState } from '../state/useCalculatorState.js'
import { CalculatorController } from '../controllers/CalculatorController.js'
import { ErrorMessage } from './ErrorMessage.js'
```

### src/components/History.js

```js
import { useCalculatorState } from '../state/useCalculatorState.js'
```

### src/components/ErrorMessage.js

```js
// Exports ErrorMessage(props)
```

### src/controllers/CalculatorController.js

```js
import { OperationValidator } from '../validators/OperationValidator.js'
import { OperationLogic } from '../logic/OperationLogic.js'
import { ResultFormatter } from '../formatters/ResultFormatter.js'
import { OperationHistory } from '../history/OperationHistory.js'
import { uuidv4 } from '../utils/uuid.js'
export class CalculatorController { ... }
```

### src/validators/OperationValidator.js

```js
export class OperationValidator {
  static validate(input: OperationInput): ValidationError | null
}
```

### src/logic/OperationLogic.js

```js
export class OperationLogic {
  static calculate(input: OperationInput): number
}
```

### src/formatters/ResultFormatter.js

```js
export class ResultFormatter {
  static format(result: number): string
}
```

### src/history/OperationHistory.js

```js
export class OperationHistory {
  static add(operation: OperationResult): void
  static getAll(): OperationHistory
  static clear(): void
}
```

### src/utils/uuid.js

```js
export function uuidv4(): string
```

### src/state/useCalculatorState.js

```js
export function useCalculatorState() → {
  input: OperationInput,
  setInput: (input: OperationInput) => void,
  result: OperationResult | null,
  setResult: (result: OperationResult | null) => void,
  history: OperationHistory,
  setHistory: (history: OperationHistory) => void,
  error: ValidationError | null,
  setError: (error: ValidationError | null) => void,
  performOperation: (input: OperationInput) => Promise<void>,
  clearHistory: () => void
}
```

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitive

#### useCalculatorState()

```js
useCalculatorState() → {
  input,           // OperationInput
  setInput,        // (OperationInput) => void
  result,          // OperationResult | null
  setResult,       // (OperationResult | null) => void
  history,         // OperationHistory
  setHistory,      // (OperationHistory) => void
  error,           // ValidationError | null
  setError,        // (ValidationError | null) => void
  performOperation,// (OperationInput) => Promise<void>
  clearHistory     // () => void
}
```

### Reusable Components

#### Calculator

```js
Calculator props: {
  input: OperationInput,
  onInputChange: (input: OperationInput) => void,
  onSubmit: (input: OperationInput) => void,
  loading: boolean,
  error: ValidationError | null
}
```

#### History

```js
History props: {
  history: OperationHistory,
  onClear: () => void
}
```

#### ErrorMessage

```js
ErrorMessage props: {
  error: ValidationError | null
}
```

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.js` (JavaScript ES6+)
- **No TypeScript or JSX/TSX files.**
- **Entry point:** `/src/main.js` (as referenced in `<script src="/src/main.js"></script>` in `index.html`)
- **All source files use `.js` extension.**
- **Stylesheets use `.css` extension.**
- **No backend or server-side code.**
- **All files are plain JavaScript modules (ES6 import/export).**