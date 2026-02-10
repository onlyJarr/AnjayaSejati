Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win.navigator, 'webdriver', {
    get: () => undefined,
  })
})

describe('detail blog page Tests ', () => {
  
  beforeEach(() => {
    cy.visit('blog/perlengkapan-alat-tulis-kantor/')
  })
    
    it('Hero Section', () => {
      cy.get('#post-1218 h1.wd-post-title').should('be.visible');
      cy.get('#post-1218 img.size-post-thumbnail').should('be.visible');
    }) 
    it('Download Panduan Section', () => {
      cy.get('#post-1218 a.btn-color-primary span.wd-btn-text').click();
      cy.url().should('include', 'https://anjayasejati.com/download-panduan-1/');
    })
    it('WhatsApp Section', () => {
      cy.get('#post-1218 > div > div.elementor-element.elementor-element-7766223d.e-flex.e-con-boxed.e-con.e-parent > div > div.elementor-element.elementor-element-167c1998.e-con-full.wd-col-content-md-sm.wd-col-content-sm.e-flex.e-con.e-child > div.elementor-element.elementor-element-84329b6.e-con-full.e-flex.e-con.e-child > div.elementor-element.elementor-element-06b478a.e-con-full.e-flex.e-con.e-child > div > div > div > a')
        .should('have.attr', 'href')
        .and('include', 'api.whatsapp.com/send/?phone=6285763673990');
    })
    it('Newer/Older Posts', () => {
      cy.get('#post-1218 span.wd-entities-title').click();
      cy.get('#post-1412 h1.wd-post-title').should('be.visible');
    })
    it('Other Posts', () => {
      cy.get('#post-1412 h3.wd-post-title a').click();
      cy.get('#post-1412 h1.wd-post-title').should('be.visible');
    })
    it('Subscribe BLog', () => {
      cy.get('#wpcf7-f563-p1218-o1 [name="your-name"]').type('azhar');
      cy.get('#wpcf7-f563-p1218-o1 [name="your-email"]').type('azharmaulana52@gmail.com');
      cy.get('#wpcf7-f563-p1218-o1 input.has-spinner').click();
      cy.get('#main-content h1.woodmart-title-container').should('be.visible');
      cy.url().should('include', 'https://anjayasejati.com/thank-you-blog-subscribe/');
    })
    it('Side Section', () => {
         cy.get('#block-8 a[href="https://anjayasejati.com/blog/category/artikel/"]').click();
         cy.get('#post-1218 a[href="https://anjayasejati.com/blog/category/artikel/"]').should('have.text', 'Artikel');
         cy.get('#block-8 a[href="https://anjayasejati.com/blog/category/panduan/"]').click();
         cy.get('#post-1412 a[href="https://anjayasejati.com/blog/category/panduan/"]').should('be.visible');
         cy.get('#block-9 a[title="Permalink to Panduan Lengkap Memilih Perlengkapan Alat Tulis Kantor Berkualitas untuk Bisnis Anda"]').click();
         cy.get('#post-1218 h1.wd-post-title').should('be.visible');
    })

})