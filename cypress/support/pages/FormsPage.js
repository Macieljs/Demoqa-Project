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
        cy.get(`input[value="${formattedSex}"]`).click({ force: true });
    }
    fillMobileNumber(number) {
        cy.get('#userNumber').type(number)
    }
    fillSubjects(text) {
        cy.get('.subjects-auto-complete__input-container').type(text)
    }
    clickHobbies(hobbies) {
  hobbies.forEach(hobby => {
    cy.contains('label', hobby).click()
  })
}


}
export default new FormsPage();