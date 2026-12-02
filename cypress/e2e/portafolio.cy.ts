describe('Portafolio de Sharon Huaca', () => {
  it('muestra la portada con el titular principal', () => {
    cy.visit('/');
    cy.contains('h1', 'Ideas que se convierten en').should('be.visible');
  });

  it('agrega una idea nueva a la lista de la bitacora', () => {
    cy.visit('/');
    cy.get('#bitacora input#titulo').scrollIntoView().type('Idea creada con Cypress');
    cy.get('#bitacora input#descripcion').type('Prueba automatica del formulario');
    cy.get('#bitacora button[type="submit"]').click();

    cy.get('#bitacora li.list-group-item').last().should('contain.text', 'Idea creada con Cypress');
  });

  it('el panel privado redirige al acceso si no hay sesion', () => {
    cy.visit('/panel');
    cy.url().should('include', '/acceso');
  });

  it('permite entrar al panel despues de iniciar sesion', () => {
    cy.visit('/acceso');
    cy.get('#nombre').type('Sharon');
    cy.contains('button', 'Entrar al panel').click();

    cy.url().should('include', '/panel');
    cy.contains('Sharon').should('be.visible');
  });

  it('el formulario del muro valida el minimo de palabras del titulo', () => {
    cy.visit('/muro');
    cy.get('#titulo').type('solo dos');
    cy.contains('Escribe al menos 3 palabras').should('be.visible');
  });
});
