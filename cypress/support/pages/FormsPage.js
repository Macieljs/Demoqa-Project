class FormsPage {
    visit() {
        cy.visit("/automation-practice-form")
    }
    fillFirstName(firstName) {
        cy.get('#firstName').type(firstName)
    }
    fillLastName(lastName) {
        cy.get('#lastName').type(lastName)
    }
    fillEmail(email) {
        cy.get('#userEmail').type(email)
    }
    clickbyGenre(sex) {
        const formattedSex = sex.charAt(0).toUpperCase() + sex.slice(1);
        cy.get(`input[value="${formattedSex}"]`).click();
    }
    fillMobileNumber(number) {
        cy.get('#userNumber').type(number)
    }
    setDateOfBirth(date) {
        cy.get('#dateOfBirthInput').clear().type(date)
    }
    fillSubjects(subject) {
        subject.forEach(subject => {
            cy.get('.subjects-auto-complete__input-container').type(subject)
            cy.get('#react-select-2-option-0').contains(subject).click()
        })
    }
    clickHobbies(hobbies) {
        hobbies.forEach(hobby => {
            cy.contains('label', hobby).click()
        })
    }
    uploadPicture(filePath) {
        cy.get('#uploadPicture').selectFile(filePath);
    }
    fillAddress(currentAdress) {
        cy.get('#currentAddress').type(currentAdress)
    }
    selectStateAndCity(state, city) {
        // css-1dimb5e-singleValue  css-1nmdiq5-menu
        cy.get('#react-select-3-input').type(state)
        cy.get('.css-1nmdiq5-menu').contains(state).click()
        cy.get('#react-select-4-input').type(city)
        cy.get('.css-1nmdiq5-menu').contains(city).click()
    }
    clickSubmitButton() {
        cy.get('#submit').click()
    }
    checkSubmitForm() {
        cy.get('#example-modal-sizes-title-lg').should('be.visible').and('contain', 'Thanks for submitting the form')
    }

    checkCloseModal() {
        cy.get('#closeLargeModal').click({ force: true });
        cy.get('.modal').should('not.exist');
        cy.get('#firstName').should('be.empty');
    }

    checkNotSubmit() {
        cy.get('.modal').should('not.exist');
    }




}
export default new FormsPage();