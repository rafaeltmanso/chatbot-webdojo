Cypress.Commands.add('openChatBot', () => {
  // 1. Configure viewport
  cy.viewport(1280, 720)
  // 2. Visit the page
  cy.visit('/')
  // 3. Find and click the ChatBot button
  cy.get('[aria-label="Open Chat"]').should('be.visible').click()
  // 4. Checkpoint: Verify that the ChatBot header is visible with the text "sensei"
  cy.get('.rcb-chat-header span')
    .should('be.visible')
    .and('have.text', 'Sensei')
})

Cypress.Commands.add('verifyMessage', (expectedMessage, timeout = 4000) => {
  cy.contains('.rcb-bot-message', expectedMessage, {
    timeout: timeout,
  }).should('be.visible')
})

Cypress.Commands.add('selectOption', (option) => {
  // Find the div with class rcb-options that contains the option text and click it
  cy.contains('.rcb-options', option).click()
})

Cypress.Commands.add('sendMessage', (message) => {
  // 1. Type the message in the input field
  cy.get('textarea[placeholder^="Escreva sua mensagem"]').type(message)
  // 2. Click the send button
  cy.get('.rcb-send-button').click()
})
