describe('Home', () => {
  it('renders the examples and navigates', () => {
    cy.visit('/')
    cy.get('.slide-content').should('have.length.greaterThan', 0)
    cy.get('.slide-content').first().find('.slide-item.actived h1').should('have.text', 'Faith in God')
    cy.get('.slide-content').first().find('.btn.next').click()
    cy.get('.slide-content').first().find('.slide-item.actived img').should('have.attr', 'src', '/assets/motorcycle.jpg')
  })
})
