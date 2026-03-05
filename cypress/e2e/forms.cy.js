import FormsPage from "../support/pages/FormsPage";
import { fa, faker } from '@faker-js/faker';

describe('Preenchendo formulário em demoqa', () => {

    it('O formulário deve ser submetido com sucesso', () => {
        // Gerando a massa de dados antes dos testes
        const sex = faker.person.sexType()
        const firstName = faker.person.firstName(sex)
        const lastName = faker.person.lastName()
        const email = faker.internet.email({ firstName, lastName })
        const number = faker.string.numeric(10);
        const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc et convallis dolor, ut pretium magna. Curabitur id nisl porta, lobortis elit eget, tristique lorem. Morbi molestie iaculis metus. Vestibulum nec vehicula elit. Nulla volutpat pretium nulla id dictum. Donec tristique dictum porta. Proin molestie diam turpis, ut aliquet ligula accumsan feugiat. Duis ex sem, finibus quis fringilla non, facilisis in elit. Vivamus varius luctus risus, id dictum purus pharetra quis."
        const hobbies = (['Sports', 'Reading', 'Music'])
        const currentAddress = faker.location.streetAddress();


        FormsPage.visit()
        FormsPage.fillFirstName(firstName)
        FormsPage.fillLastName(lastName)
        FormsPage.fillEmail(email)
        FormsPage.clickbyGenre(sex)
        FormsPage.fillMobileNumber(number)
        FormsPage.fillSubjects(text)
        FormsPage.clickHobbies(hobbies)

    })
})

