describe('Package Tracking Chatbot Query', () => {
  const scenarios = [
    {
      title: 'Should indicate that the package was delivered',
      trackingCode: 'PD123456785BR',
      finalMessage: 'Sua encomenda já foi entregue com sucesso',
    },
    {
      title: 'Should indicate that the package is on the way',
      trackingCode: 'BR987654321BR',
      finalMessage: 'A sua encomenda já foi despachada e está a caminho',
    },
    {
      title: 'Should indicate that the package is out for delivery',
      trackingCode: 'QW112233445BR',
      finalMessage: 'Sua encomenda está em rota de entrega',
    },
  ]

  scenarios.forEach((scenario) => {
    it(scenario.title, () => {
      cy.openChatBot()

      cy.verifyMessage(
        'Olá! Tudo bem? Posso te ajudar a consultar o status da sua encomenda?'
      )
      cy.selectOption('Sim, por favor!')

      cy.verifyMessage(
        'Ótimo! Por favor, digite o código de rastreio da sua encomenda:'
      )
      cy.sendMessage(scenario.trackingCode)

      cy.verifyMessage(
        `Confirmando: você informou o código de rastreio ${scenario.trackingCode}. Está tudo certo?`
      )
      cy.selectOption('Sim, está certo!')

      cy.verifyMessage(
        'Perfeito! Estou consultando as informações nos Correios... Só um instante. 📦🔍'
      )

      cy.verifyMessage(scenario.finalMessage, 7000)
    })
  })

  it('Should display error for tracking code not found', () => {
    const nonExistentCode = 'AB123456789XY'

    cy.openChatBot()

    cy.verifyMessage(
      'Olá! Tudo bem? Posso te ajudar a consultar o status da sua encomenda?'
    )
    cy.selectOption('Sim, por favor!')

    cy.verifyMessage(
      'Ótimo! Por favor, digite o código de rastreio da sua encomenda:'
    )
    cy.sendMessage(nonExistentCode)

    cy.verifyMessage(
      `Confirmando: você informou o código de rastreio ${nonExistentCode}. Está tudo certo?`
    )
    cy.selectOption('Sim, está certo!')

    cy.verifyMessage(
      'Perfeito! Estou consultando as informações nos Correios... Só um instante. 📦🔍'
    )

    cy.verifyMessage(
      'Hmm... Não encontrei uma encomenda com os dados informados.',
      7000
    )

    cy.selectOption('Encerrar atendimento')
    cy.verifyMessage(
      'Obrigado por falar comigo! 😊 Se precisar de mais alguma coisa, é só chamar.'
    )
  })
})
