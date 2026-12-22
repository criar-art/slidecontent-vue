describe('Home', () => {
  it('renders header, slides and footer', () => {
    cy.visit('/')
    cy.get('header.header').should('exist')
    cy.get('.slide-title').should('have.length.greaterThan', 0)
    cy.get('.footer').should('exist')
  })
})
