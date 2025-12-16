# 📦 Chatbot Package Tracking - Cypress E2E Testing

![Cypress](https://img.shields.io/badge/Cypress-14.1.0-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Testing](https://img.shields.io/badge/Testing-E2E-00C853?style=for-the-badge&logo=checkmarx&logoColor=white)

> **Automated End-to-End Testing Suite** for a chatbot application that handles package tracking queries using Brazilian postal service tracking codes.

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running Tests](#-running-tests)
- [Test Scenarios](#-test-scenarios)
- [Custom Commands](#-custom-commands)
- [Test Data](#-test-data)
- [Credits](#-credits)
- [Author](#-author)
- [License](#-license)

---

## 🎯 About

This project provides a comprehensive **Cypress E2E testing suite** for validating a chatbot application designed to query package tracking information. The chatbot interacts with users in Portuguese, guiding them through the process of checking their package delivery status using Brazilian postal tracking codes.

The test suite ensures that:
- ✅ The chatbot correctly processes tracking codes
- ✅ Appropriate status messages are displayed based on package state
- ✅ Error handling works for invalid tracking codes
- ✅ User interaction flows function as expected

---

## ✨ Features

- **Comprehensive Test Coverage**: Multiple scenarios covering delivered, in-transit, and error states
- **Custom Cypress Commands**: Reusable commands for chatbot interactions
- **Data-Driven Testing**: Parameterized tests using scenario arrays
- **Responsive Testing**: Configurable viewport settings
- **Clear Test Documentation**: Well-structured test data and expected outcomes
- **Portuguese Language Support**: Tests validate Portuguese chatbot messages

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Cypress** | 14.1.0 | End-to-end testing framework |
| **JavaScript** | ES6+ | Test scripting language |
| **Node.js** | 18+ | Runtime environment |

---

## 📁 Project Structure

```
Chatbot/
├── cypress/
│   ├── e2e/
│   │   └── tracking.cy.js          # Main test suite
│   ├── fixtures/
│   │   └── example.json            # Test fixtures
│   ├── screenshots/                # Test screenshots (auto-generated)
│   └── support/
│       ├── commands.js             # Custom Cypress commands
│       └── e2e.js                  # Support file configuration
├── cypress.config.js               # Cypress configuration
├── package.json                    # Project dependencies
├── TestData.md                     # Test data documentation
└── README.md                       # This file
```

---

## 📦 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

---

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify Cypress installation**
   ```bash
   npx cypress verify
   ```

---

## 🧪 Running Tests

### Interactive Mode (Cypress Test Runner)

Open the Cypress Test Runner with a graphical interface:

```bash
npx cypress open
```

Then select **E2E Testing** and choose the browser you want to use.

### Headless Mode (Command Line)

Run all tests in headless mode:

```bash
npx cypress run
```

Run a specific test file:

```bash
npx cypress run --spec "cypress/e2e/tracking.cy.js"
```

### Configuration

The application under test should be running on `http://localhost:3000` (configured in `cypress.config.js`).

---

## 🎭 Test Scenarios

The test suite covers the following scenarios:

### ✅ Successful Package Tracking

| Scenario | Tracking Code | Expected Result |
|----------|---------------|-----------------|
| **Delivered Package** | `PD123456785BR` | "Sua encomenda já foi entregue com sucesso" |
| **Package in Transit** | `BR987654321BR` | "A sua encomenda já foi despachada e está a caminho" |
| **Out for Delivery** | `QW112233445BR` | "Sua encomenda está em rota de entrega" |

### ❌ Error Handling

| Scenario | Tracking Code | Expected Result |
|----------|---------------|-----------------|
| **Invalid Tracking Code** | `AB123456789XY` | "Hmm... Não encontrei uma encomenda com os dados informados." |

---

## 🔧 Custom Commands

This project includes custom Cypress commands to simplify test writing:

### `cy.openChatBot()`
Opens the chatbot interface and verifies it's ready for interaction.

```javascript
cy.openChatBot()
```

### `cy.verifyMessage(expectedMessage, timeout)`
Verifies that a specific message appears in the chatbot.

```javascript
cy.verifyMessage('Olá! Tudo bem?', 4000)
```

### `cy.selectOption(option)`
Selects a button option from the chatbot interface.

```javascript
cy.selectOption('Sim, por favor!')
```

### `cy.sendMessage(message)`
Types and sends a message in the chatbot input field.

```javascript
cy.sendMessage('PD123456785BR')
```

---

## 📊 Test Data

All test data and expected outputs are documented in [`TestData.md`](./TestData.md). This includes:

- Valid tracking codes with their expected status messages
- Invalid tracking codes for error handling validation
- Complete conversation flows for each scenario

---

## 🙏 Credits


Test Suite Development - 
  [**Rafael Manso**](https://github.com/rafaeltmanso)


Chatbot Application created by [**Fernando Papito**](https://github.com/papitodev)
