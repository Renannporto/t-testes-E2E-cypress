describe('Testes da Agenda de Contatos EBAC', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve incluir um novo contato', () => {
        cy.get('input[placeholder="Nome"]').type('Maria Silva')
        cy.get('input[placeholder="E-mail"]').type('maria@teste.com')
        cy.get('input[placeholder="Telefone"]').type('11999999999')
        cy.contains('button', 'Adicionar').click()

        // Verifica se o contato foi adicionado
        cy.contains('Maria Silva').should('exist')
        cy.contains('maria@teste.com').should('exist')
    })

    it("Deve alterar a informação da lista", () => {
        cy.get(":nth-child(2) > .sc-gueYoa > .edit").click(); // Clicar no botão de editar do segundo item da lista
        cy.get('input[type="text"]').clear().type("Renan Porto"); // Limpar e preencher o campo de nome
        cy.get('input[type="email"]').clear().type("renann@ebac.com.br"); // Limpar e Preencher o campo de e-mail
        cy.get('input[type="tel"]').clear().type("12345678910"); // Limpar e Preencher o campo de telefone
        cy.get(".alterar").click(); // Clicar no botão de salvar (ou qualquer botão que finalize a edição)
    });


    it('Deve remover um contato', () => {
        cy.get(":nth-child(2) > .sc-gueYoa > .delete").click(); // Clicar no botão de remover o contato da lista
    })
})
