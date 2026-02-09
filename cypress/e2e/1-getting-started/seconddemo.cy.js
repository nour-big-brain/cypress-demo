describe('Demo 2', () => {
  it('navigates to aliasing', () => {
    cy.visit('https://example.cypress.io/commands/aliasing')
    cy.url().should('include', 'aliasing')
    cy.contains('Get Comment').click
  })
})
