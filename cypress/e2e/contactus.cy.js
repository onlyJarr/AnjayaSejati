Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win.navigator, 'webdriver', {
    get: () => undefined,
  })
})

describe('Homepage Tests', () => {
  
  beforeEach(() => {
    cy.visit('/kontak')
  })

  it('Form Section', () => {
    cy.get('#wpcf7-f445-p148-o1 [name="your-name"]').type('Azhar');
    cy.get('#wpcf7-f445-p148-o1 [name="your-email"]').type('Azharmaulana52@gmail.com');
    cy.get('[name="phone"]').type('87885682790');
    cy.get('#wpcf7-f445-p148-o1 [name="message"]').type('QATest');
    cy.get('#main-content div.elementor-element-f143efc').click();
    cy.get('#wpcf7-f445-p148-o1 input.has-spinner').click();
    cy.url().should('include', 'https://anjayasejati.com/thank-you-contact-form/');
    cy.get('#main-content h1.woodmart-title-container').should('be.visible');
    
  })  
  
    it('More Info', () => {
    cy.get('#main-content span.wd-btn-text').click();
    cy.get('#main-content div.elementor-element-5054222 h2.elementor-heading-title').should('be.visible');
    })  
})