import FormsPage from "../support/pages/FormsPage";
import { faker } from '@faker-js/faker';

describe('Preenchendo formulário em demoqa', () => {
    let userData;

    beforeEach(() => {
        const sex = faker.person.sexType();
        const firstName = faker.person.firstName(sex);
        const lastName = faker.person.lastName();

        userData = {
            firstName,
            lastName,
            email: faker.internet.email({ firstName, lastName }),
            sex,
            number: faker.string.numeric(10),
            subject: ['Maths', 'English', 'Computer Science'],
            hobbies: ['Sports', 'Reading', 'Music'],
            currentAddress: faker.location.streetAddress(),
            state: 'Haryana',
            city: 'Karnal'
        };

        FormsPage.visit();
    });

    it('O formulário deve ser submetido com sucesso', () => {
        FormsPage.fillFirstName(userData.firstName);
        FormsPage.fillLastName(userData.lastName);
        FormsPage.fillEmail(userData.email);
        FormsPage.clickbyGenre(userData.sex);
        FormsPage.fillMobileNumber(userData.number);
        FormsPage.fillSubjects(userData.subject);
        FormsPage.clickHobbies(userData.hobbies);
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg');
        FormsPage.fillAddress(userData.currentAddress);
        FormsPage.selectStateAndCity(userData.state, userData.city);
        FormsPage.clickSubmitButton();
        FormsPage.checkSubmitForm();
    });

    it('Deve ser possível fechar o modal para inserir um novo formulário', () => {
        FormsPage.fillFirstName(userData.firstName);
        FormsPage.fillLastName(userData.lastName);
        FormsPage.fillEmail(userData.email);
        FormsPage.clickbyGenre(userData.sex);
        FormsPage.fillMobileNumber(userData.number);
        FormsPage.fillSubjects(userData.subject);
        FormsPage.clickHobbies(userData.hobbies);
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg');
        FormsPage.fillAddress(userData.currentAddress);
        FormsPage.selectStateAndCity(userData.state, userData.city);
        FormsPage.clickSubmitButton();
        FormsPage.checkSubmitForm();
        FormsPage.checkCloseModal();
    });

    it('Não deve submeter sem os campos obrigatórios preenchidos', () => {
        FormsPage.fillSubjects(userData.subject);
        FormsPage.clickHobbies(userData.hobbies);
        FormsPage.uploadPicture('cypress/fixtures/images.jpeg');
        FormsPage.fillAddress(userData.currentAddress);
        FormsPage.selectStateAndCity(userData.state, userData.city);
        FormsPage.clickSubmitButton();
        FormsPage.checkNotSubmit();
    });
});