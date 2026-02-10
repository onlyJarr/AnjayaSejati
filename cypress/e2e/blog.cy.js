Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win.navigator, 'webdriver', {
    get: () => undefined,
  })
})

describe('Blog Tests', () => {
  
  beforeEach(() => {
    cy.visit('/blog')
  })
    
    it('Hero Section', () => {
      cy.get('#post-1412 div.wd-post-read-more a').click();
      cy.url().should('include', 'https://anjayasejati.com/blog/macam-macam-alat-tulis-kantor/');
    }) 

    it('Article Section', () => {
      cy.get('#post-1218 a.wd-fill').click();
      cy.get('#post-1218 h1.wd-post-title').should('be.visible');
      cy.url().should('include', 'https://anjayasejati.com/blog/perlengkapan-alat-tulis-kantor/');
    })

    it('Fill Form', () => {
         cy.get('#wpcf7-f563-p150-o1 [name="your-name"]').click();
         cy.get('#wpcf7-f563-p150-o1 [name="your-name"]').type('azhar');
         cy.get('#wpcf7-f563-p150-o1 [name="your-email"]').type('azharmaulana52@gmail.com');
         cy.get('#wpcf7-f563-p150-o1 input.has-spinner').click();
         cy.url().should('include', 'https://anjayasejati.com/thank-you-blog-subscribe/');
         
    })
    it('Side Section', () => {
         cy.get('#block-8 a[href="https://anjayasejati.com/blog/category/artikel/"]').click();
         cy.get('#post-1412 a[href="https://anjayasejati.com/blog/category/artikel/"]').should('have.text', 'Artikel');
         cy.url().should('include', 'https://anjayasejati.com/blog/category/artikel/');
         cy.visit('/blog')
         cy.get('#block-8 a[href="https://anjayasejati.com/blog/category/panduan/"]').click();
         cy.get('#post-1412 a[href="https://anjayasejati.com/blog/category/panduan/"]').should('have.text', 'Panduan');
         cy.url().should('include', 'https://anjayasejati.com/blog/category/panduan/');
         cy.visit('/blog')
         
         cy.get('#block-9 a[title="Permalink to Mengenal Macam-Macam Alat Tulis Kantor yang Dibutuhkan Kafe dan Restoran"]').click();
         cy.get('#post-1412 h1.wd-post-title').should('be.visible');
         cy.visit('/blog')
    })
})