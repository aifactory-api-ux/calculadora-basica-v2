# DEVELOPMENT PLAN: Calculadora Basica v2

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Frontend (Vanilla JS, HTML5, CSS3):**
  - UI for entering two numbers and selecting sum or subtract
  - Displays result immediately after calculation
  - Handles input validation and error display
- **No Backend:** All logic is client-side (static app)
- **No Operation History:** Per explicit scope, no persistence or history features

**Models & APIs:**
- **OperationInput:** `{ operation_type: 'sum'|'subtract', operand1: number, operand2: number }`
- **OperationResult:** `{ operation_type: 'sum'|'subtract', operand1: number, operand2: number, result: number }`
- **ValidationError:** `{ message: string, field: string }`
- **APIs (as JS functions):**
  - `performOperation(input: OperationInput) => { result: OperationResult } | { error: ValidationError }`

**Folder Structure:**
```
frontend/
├── src/
│   ├── main.js
│   ├── components/
│   │   ├── Calculator.js
│   │   └── ErrorMessage.js
│   ├── controllers/
│   │   └── CalculatorController.js
│   ├── validators/
│   │   └── OperationValidator.js
│   ├── logic/
│   │   └── OperationLogic.js
│   ├── formatters/
│   │   └── ResultFormatter.js
│   └── state/
│       └── useCalculatorState.js
├── styles/
│   └── main.css
├── index.html
├── Dockerfile
```
**Root:**
- .gitignore
- .env.example
- README.md
- run.sh

**Note:** No backend, no shared/ or backend/ folders, no docker-compose.yml.

---

## 2. ACCEPTANCE CRITERIA

1. The user can enter two numbers (integer or decimal) and select either sum or subtract; only these two operations are available.
2. The result of the operation is displayed immediately after calculation, with correct precision for decimals.
3. If the user enters invalid input (non-numeric or empty), a clear error message is shown and no calculation is performed.
4. The UI is functional and basic, with clear fields for input, operation selection, result display, and error messages.
5. The application is fully static, runs in any modern browser, and can be deployed to GitHub Pages with no server-side code.
6. **UX Clarification:** Is a UI-specialized/polished visual finish required, or is a functional/basic UI enough?  
   _Assumption: Functional/basic UI is sufficient, as no premium UX is requested in the requirements or architecture docs._

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-fe (frontend_developer)

---

## 3. EXECUTABLE ITEMS

### ITEM 1: Foundation — shared types, interfaces, config, and utilities
**Goal:** Create all shared code and configuration that other items will import, including data models, validation contracts, and utility functions.
**Files to create:**
- frontend/src/validators/OperationValidator.js (create) — Validates OperationInput, returns ValidationError or null
- frontend/src/logic/OperationLogic.js (create) — Performs sum or subtraction
- frontend/src/formatters/ResultFormatter.js (create) — Formats result for display (e.g., fixed decimals)
**Dependencies:** None
**Validation:** Each file exports the required class/function per SPEC.md; can be imported and used in isolation.
**Role:** role-fe (frontend_developer)

---

### ITEM 2: State Management & Controller
**Goal:** Implement shared state management and the controller that orchestrates validation, calculation, formatting, and result/error state.
**Files to create:**
- frontend/src/state/useCalculatorState.js (create) — Manages input, result, error state, and exposes performOperation
- frontend/src/controllers/CalculatorController.js (create) — Orchestrates validation, logic, formatting, and state updates
**Dependencies:** ITEM 1
**Validation:** State updates correctly on input, operation, and error; controller methods call validators/logic/formatters as per contract.
**Role:** role-fe (frontend_developer)

---

### ITEM 3: UI Components
**Goal:** Implement all UI components for calculator input, result display, and error messages.
**Files to create:**
- frontend/src/components/Calculator.js (create) — Renders calculator form, handles user input, triggers calculation
- frontend/src/components/ErrorMessage.js (create) — Displays validation or runtime errors
**Dependencies:** ITEM 1, ITEM 2
**Validation:** Components render correctly, accept props as per SPEC.md, and interact with state/controller as required.
**Role:** role-fe (frontend_developer)

---

### ITEM 4: Application Entry Point & Styling
**Goal:** Implement the main application entry point, HTML, and CSS for layout and basic styling.
**Files to create:**
- frontend/src/main.js (create) — Initializes app, renders Calculator component, wires up state
- frontend/index.html (create) — Loads main.js and main.css, contains root element for app
- frontend/styles/main.css (create) — Styles for calculator, error messages, and layout
**Dependencies:** ITEM 1, ITEM 2, ITEM 3
**Validation:** App loads in browser, UI is functional and styled, all scripts/styles load without errors.
**Role:** role-fe (frontend_developer)

---

### ITEM 5: Infrastructure & Documentation
**Goal:** Provide all infrastructure, environment, and documentation files for local development and deployment.
**Files to create:**
- .gitignore (create) — Exclude node_modules, .env, build artifacts, OS files
- .env.example (create) — Template for environment variables (for extensibility)
- README.md (create) — Project overview, setup, and usage instructions
- frontend/Dockerfile (create) — Multi-stage build for static frontend (serves with nginx or http-server)
- run.sh (create) — Startup script for local development (e.g., serve with Python or Node)
**Dependencies:** ITEM 1, ITEM 2, ITEM 3, ITEM 4
**Validation:** `run.sh` starts a local server, app is accessible in browser, README instructions are accurate.
**Role:** role-devops (devops_support)

---