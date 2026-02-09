Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win.navigator, 'webdriver', {
    get: () => undefined,
  })
})

describe('Homepage Tests', () => {
  
  beforeEach(() => {
    cy.visit('/tentang-kami/')
  })
    it('Hero Section', () => {
      cy.get('#main-content h1.woodmart-title-container').should('be.visible');
      cy.get('#main-content div.elementor-element-0870e03 h3.elementor-icon-box-title span').should('be.visible');
      cy.get('#main-content div.elementor-element-fa55134 h3.elementor-icon-box-title span').should('be.visible');
      cy.get('#main-content div.elementor-element-74f6583 h3.elementor-icon-box-title span').should('be.visible');
      cy.get('#main-content div.elementor-element-3509f6c h3.elementor-icon-box-title span').should('be.visible');
      cy.get('#main-content div.elementor-element-67d8dae h3.elementor-icon-box-title span').should('be.visible');
      cy.get('#main-content div.elementor-element-adccdce span').should('be.visible');
      cy.get('#main-content div.elementor-element-c96638e h2.woodmart-title-container').should('be.visible');
    })
    it('Location', () => {
      cy.get('#main-content a.btn-color-primary span.wd-btn-text')
        .parent() // naik ke element <a>
        .should('have.attr', 'href')
        .and('include', 'https://maps.app.goo.gl/yEHcscKXdSmFaTsG7');
    })    
    it('Carousel', () => {
            // Simpan selector ke alias
      cy.get('[id^="carousel-"]').as('carousel');
      
      cy.get('@carousel').find('li[aria-label="Go to slide 1"] span').click();
      cy.get('@carousel').find('div[data-swiper-slide-index="0"]').should('have.class', 'wd-slide-visible');
      cy.get('@carousel').find('li[aria-label="Go to slide 2"] span').click();
            
    })    

    it('Artikel', () => {
      cy.get('#post-1412 div.wd-post-read-more a').click();
      cy.url().should('include', 'https://anjayasejati.com/blog/macam-macam-alat-tulis-kantor/');
      cy.get('#post-1412 h1.wd-post-title').should('be.visible');
    }) 
    
    it('More Info', () => {
      cy.get('#main-content div.container-seo-konten').scrollIntoView();
      cy.get('#main-content div.container-seo-konten').should('be.visible'); 
      cy.get('#main-content a.btn-shape-.btn-size-default span.wd-btn-text').click();
      cy.get('#main-content div.elementor-element-c15bccd h2.elementor-heading-title').should('be.visible');
    }) 

})