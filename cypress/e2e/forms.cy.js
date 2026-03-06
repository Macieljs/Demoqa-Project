import FormsPage from "../support/pages/FormsPage";
import { fa, faker } from '@faker-js/faker';

describe('Preenchendo formulário em demoqa', () => {

    beforeEach(() => {
        FormsPage.visit();
    });

    it('O formulário deve ser submetido com sucesso', () => {
        // Gerando a massa de dados antes dos testes
        const sex = faker.person.sexType()
        const firstName = faker.person.firstName(sex)
        const lastName = faker.person.lastName()
        const email = faker.internet.email({ firstName, lastName })
        const number = faker.string.numeric(10);
        const subject = (['Maths', 'English', 'Computer Science'])
        const hobbies = (['Sports', 'Reading', 'Music'])
        const currentAddress = faker.location.streetAddress();
        const state = 'Haryana'
        const city = 'Karnal'


        FormsPage.fillFirstName(firstName)
        FormsPage.fillLastName(lastName)
        FormsPage.fillEmail(email)
        FormsPage.clickbyGenre(sex)
        FormsPage.fillMobileNumber(number)
        FormsPage.fillSubjects(subject)
        FormsPage.clickHobbies(hobbies)
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg')
        FormsPage.fillAddress(currentAddress)
        FormsPage.selectStateAndCity(state, city)
        FormsPage.clickSubmitButton()
        FormsPage.checkSubmitForm()

    })


    it('Deve ser possível fechar o modal para inserir um novo formulário', () => {
        // Pré requisito estar preenchido
        const sex = faker.person.sexType()
        const firstName = faker.person.firstName(sex)
        const lastName = faker.person.lastName()
        const email = faker.internet.email({ firstName, lastName })
        const number = faker.string.numeric(10);
        const subject = (['Maths', 'English', 'Computer Science'])
        const hobbies = (['Sports', 'Reading', 'Music'])
        const currentAddress = faker.location.streetAddress();
        const state = 'Haryana'
        const city = 'Karnal'

        FormsPage.fillFirstName(firstName)
        FormsPage.fillLastName(lastName)
        FormsPage.fillEmail(email)
        FormsPage.clickbyGenre(sex)
        FormsPage.fillMobileNumber(number)
        FormsPage.fillSubjects(subject)
        FormsPage.clickHobbies(hobbies)
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg')
        FormsPage.fillAddress(currentAddress)
        FormsPage.selectStateAndCity(state, city)
        FormsPage.clickSubmitButton()
        FormsPage.checkSubmitForm()
        FormsPage.checkCloseModal()


    })
    it('Não deve submeter sem os campos obrigatórios preenchidos', () => {
        // Gerando a massa de dados antes dos testes

        const subject = (['Maths', 'English', 'Computer Science'])
        const hobbies = (['Sports', 'Reading', 'Music'])
        const currentAddress = faker.location.streetAddress();
        const state = 'Haryana'
        const city = 'Karnal'

        FormsPage.fillSubjects(subject)
        FormsPage.clickHobbies(hobbies)
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg')
        FormsPage.fillAddress(currentAddress)
        FormsPage.selectStateAndCity(state, city)
        FormsPage.clickSubmitButton()

        FormsPage.checkNotSubmit()


    })
})


