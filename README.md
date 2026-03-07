# Demoqa-Project
🧪 DemoQA Automation Project
📋 Sobre o Projeto
Este projeto automatiza a validação do formulário de prática (automation-practice-form) no site DemoQA. A solução foca em testes de ponta a ponta (E2E) garantindo que o envio de dados e as validações de campos obrigatórios estejam funcionando corretamente.

🎥 Demonstração (Vídeo do Teste)
Abaixo, você pode conferir a execução dos testes automatizados:


https://github.com/user-attachments/assets/885585bc-0f24-4f50-93f7-ee6bcb3180e3



Clique na imagem abaixo para assistir ao vídeo do teste em execução:

🏗️ Padrões de Desenvolvimento
Para este projeto, foram aplicadas as melhores práticas de engenharia de software para testes:

Page Object Model (POM): Toda a interação com os elementos da página está centralizada na classe FormsPage.js. Isso evita a repetição de seletores CSS e facilita a manutenção do código.

Data Driven Testing com Faker: Em vez de usar dados estáticos, utilizamos a biblioteca @faker-js/faker para gerar nomes, e-mails e endereços aleatórios a cada execução, aumentando a cobertura de cenários.

Encapsulamento de Comandos: A lógica de seleção de estados e cidades, bem como a manipulação de componentes complexos do React-Select, foi abstraída em métodos específicos dentro do Page Object.

🛠️ Tecnologias e Dependências
Cypress (^15.11.0): Framework principal de automação.

Faker.js (^10.3.0): Geração de massa de dados dinâmica.

Node.js: Ambiente de execução.

🔧 Como Instalar e Rodar
Clone o repositório:

Bash
git clone https://github.com/macieljs/demoqa-project.git
Instale as dependências:

Bash

npm install

Executar testes via Interface (Cypress Open):

Bash

npx cypress open

Executar testes via Terminal (Modo Headless):
Bash

npx cypress run

Nota: O projeto está configurado para gerar vídeos das execuções automaticamente.

🧪 Cenários Automatizados nesta Branch
[x] Sucesso no Envio: Preenchimento completo e validação da mensagem "Thanks for submitting the form".

[x] Persistência de Modal: Validação do fechamento do modal após submissão.

[x] Campos Obrigatórios: Garantir que o formulário não seja enviado sem as informações mandatórias.
