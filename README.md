# 🤝 Matrip — Aplicativo do Parceiro

Aplicativo destinado aos parceiros da **Matrip**, uma startup maranhense de tecnologia aplicada ao turismo.

O **app-parceiro** permite que agências de turismo e guias credenciados, incluindo profissionais registrados como MEI, cadastrem, divulguem e comercializem seus produtos e serviços turísticos dentro do ecossistema Matrip.

---

## 📌 Sobre a Matrip

A Matrip é uma plataforma de tecnologia voltada ao turismo no Maranhão.

Seu objetivo é centralizar informações turísticas, conectar turistas, agências e guias credenciados e facilitar a contratação de passeios, experiências gastronômicas, atividades culturais e outros serviços turísticos.

A plataforma busca proporcionar ao turista uma experiência personalizada, baseada em seu perfil e em suas preferências.

---

## 📱 Sobre o app-parceiro

O **app-parceiro** é a ferramenta utilizada por agências de turismo e guias para gerenciar os produtos e serviços disponibilizados na Matrip.

Por meio do aplicativo, os parceiros podem:

* Cadastrar experiências turísticas;
* Definir valores;
* Adicionar serviços extras;
* Acompanhar reservas e vendas;
* Gerenciar cancelamentos;
* Consultar avaliações;
* Acompanhar valores a receber;
* Acessar contratos;
* Publicar materiais de divulgação.

---

## 👥 Público-alvo

O aplicativo é destinado principalmente a:

* Agências de turismo;
* Guias de turismo credenciados;
* Guias registrados como MEI;
* Empresas que oferecem experiências turísticas;
* Parceiros comerciais autorizados pela Matrip.

---

## ✨ Funcionalidades

### 🧳 Cadastro de produtos

O parceiro poderá cadastrar diferentes tipos de produtos e experiências turísticas.

#### Passeios

* Passeios terrestres;
* Passeios náuticos;
* Visitas guiadas;
* Roteiros turísticos;
* Excursões;
* Experiências em pontos turísticos.

#### Gastronomia

* Experiências gastronômicas;
* Restaurantes parceiros;
* Degustações;
* Culinária regional;
* Eventos gastronômicos;
* Visitas a estabelecimentos locais.

#### Cultura

* Eventos culturais;
* Apresentações artísticas;
* Visitas a museus;
* Visitas a centros históricos;
* Oficinas culturais;
* Experiências relacionadas à cultura maranhense.

---

### 💰 Definição de valores

O parceiro poderá definir informações financeiras relacionadas aos produtos cadastrados.

Entre elas:

* Valor do produto;
* Valor por pessoa;
* Valor por grupo;
* Valores promocionais;
* Descontos;
* Taxas adicionais;
* Condições especiais de pagamento.

---

### ➕ Cadastro de serviços adicionais

O aplicativo permitirá que o parceiro adicione serviços extras aos produtos cadastrados.

Exemplos:

* Transporte;
* Alimentação;
* Hospedagem;
* Fotografias;
* Equipamentos;
* Seguro;
* Acompanhamento especializado;
* Serviços personalizados.

Os serviços adicionais poderão possuir valores próprios e condições específicas.

---

### 📊 Contas a receber

O parceiro poderá consultar os valores referentes às vendas realizadas pela Matrip.

O relatório poderá apresentar:

* Valor total vendido;
* Valores pendentes;
* Valores liberados;
* Valores recebidos;
* Taxas aplicadas;
* Data prevista de pagamento;
* Histórico de repasses;
* Identificação das vendas relacionadas.

---

### 📄 Contratos

O aplicativo permitirá o acesso aos documentos contratuais relacionados à utilização da plataforma.

#### Contrato Matrip

Documento que apresenta as regras e condições da parceria entre a Matrip e o parceiro.

#### Contrato do cliente

Documento relacionado à contratação do produto ou serviço pelo turista.

O parceiro poderá consultar as informações e condições associadas a cada venda.

---

### 🛒 Gerenciamento de produtos vendidos

O parceiro poderá acompanhar os produtos e serviços comercializados por meio da plataforma.

#### Reservas

* Consulta de novas reservas;
* Visualização dos dados da reserva;
* Data e horário do serviço;
* Quantidade de participantes;
* Status da reserva;
* Informações necessárias para a prestação do serviço.

#### Cancelamentos

* Consulta de solicitações de cancelamento;
* Visualização do motivo;
* Acompanhamento do status;
* Aplicação das regras de cancelamento;
* Atualização da disponibilidade do produto.

#### Avaliações

* Consulta das avaliações recebidas;
* Visualização das notas dos produtos;
* Visualização dos comentários dos turistas;
* Acompanhamento da reputação do parceiro;
* Análise da satisfação dos clientes.

---

### 📢 Materiais de divulgação

O parceiro poderá publicar materiais para divulgar seus produtos nos aplicativos e na plataforma web da Matrip.

Os materiais poderão incluir:

* Fotografias;
* Imagens promocionais;
* Vídeos;
* Descrições;
* Informações sobre os serviços;
* Datas disponíveis;
* Valores;
* Regras de participação;
* Informações sobre os destinos;
* Conteúdos de divulgação.

Os materiais publicados deverão seguir as regras e os padrões definidos pela Matrip.

---

## 🏗️ Arquitetura do sistema

O aplicativo funciona integrado ao back-end e ao banco de dados da Matrip.

```text
Aplicativo do Parceiro
          ↓
API REST — Spring Boot
          ↓
Banco de Dados — MySQL
```

### Front-end

Responsável pela interface utilizada pelas agências e pelos guias.

### Back-end

Responsável pelas regras de negócio, autenticação, validação dos dados e comunicação com o banco de dados.

### Banco de dados

Responsável pelo armazenamento das informações relacionadas aos parceiros, produtos, serviços, reservas, vendas, contratos, avaliações e pagamentos.

---

## 🛠️ Tecnologias utilizadas

### Front-end

* React Native;
* JavaScript;
* HTML;
* CSS.

### Back-end

* Java;
* Spring Boot;
* Spring Web;
* Spring Data JPA;
* API REST.

### Banco de dados

* MySQL.

### Controle de versão

* Git;
* GitHub.

---

## 📂 Estrutura geral do projeto

```text
app-parceiro/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
└── README.md
```

A estrutura poderá ser alterada de acordo com a organização adotada pela equipe de desenvolvimento.

---

## ✅ Pré-requisitos

Antes de executar o projeto, é necessário instalar:

* Git;
* Node.js;
* NPM;
* Java JDK 17 ou superior;
* Maven;
* MySQL;
* Visual Studio Code ou outra IDE;
* Android Studio, caso seja utilizado um emulador Android.

---

## 🚀 Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd app-parceiro
```

---

### 2. Configurar o banco de dados

Crie o banco de dados no MySQL:

```sql
CREATE DATABASE matrip;
```

Configure o arquivo `application.properties` do back-end:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/matrip
spring.datasource.username=SEU_USUARIO
spring.datasource.password=SUA_SENHA

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Não publique senhas, usuários, chaves ou outras informações sensíveis no GitHub.

---

### 3. Executar o back-end

Acesse a pasta do back-end:

```bash
cd backend
```

Execute o projeto:

```bash
mvn spring-boot:run
```

Por padrão, a API poderá ser acessada em:

```text
http://localhost:8080
```

---

### 4. Instalar as dependências do front-end

Em outro terminal, acesse a pasta do front-end:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

---

### 5. Executar o front-end

Para iniciar o projeto:

```bash
npm start
```

Dependendo da configuração utilizada, também poderão ser usados:

```bash
npm run dev
```

ou:

```bash
npx expo start
```

---

## 🔗 Integração com a API

O aplicativo realiza requisições para a API REST desenvolvida com Spring Boot.

Exemplo de configuração da URL da API:

```javascript
const API_URL = "http://localhost:8080";
```

Exemplos de recursos da API:

```text
/api/parceiros
/api/produtos
/api/servicos-adicionais
/api/reservas
/api/vendas
/api/cancelamentos
/api/avaliacoes
/api/contas-receber
/api/contratos
/api/materiais-divulgacao
```

As rotas poderão ser alteradas conforme a implementação do back-end.

---

## 🔐 Autenticação e segurança

O aplicativo deverá possuir acesso restrito aos parceiros cadastrados e autorizados pela Matrip.

Entre as medidas previstas estão:

* Cadastro e autenticação de parceiros;
* Validação de agências e guias;
* Controle de acesso;
* Proteção das rotas;
* Criptografia de senhas;
* Validação dos dados enviados;
* Controle de permissões;
* Proteção dos dados pessoais e financeiros;
* Registro das operações realizadas;
* Adequação à Lei Geral de Proteção de Dados.

---

## 📋 Regras de negócio previstas

Algumas regras relacionadas ao funcionamento do aplicativo incluem:

* Apenas parceiros aprovados poderão publicar produtos;
* Produtos bloqueados não poderão ser vendidos;
* Parceiros bloqueados não poderão acessar as funções comerciais;
* Valores e disponibilidades deverão ser informados pelo parceiro;
* Cancelamentos deverão seguir as políticas da Matrip;
* Os materiais publicados poderão passar por análise administrativa;
* Os repasses financeiros dependerão da confirmação da venda;
* Avaliações deverão estar relacionadas a compras realizadas;
* Contratos deverão estar disponíveis para consulta;
* Alterações em produtos vendidos poderão possuir limitações.

---

## 🌐 Ecossistema Matrip

O aplicativo faz parte do ecossistema Matrip, composto por:

* `app-cliente`: aplicativo destinado aos turistas;
* `app-parceiro`: aplicativo destinado às agências e aos guias;
* `app-admMatrip`: aplicativo administrativo;
* Plataforma Web;
* API REST do back-end.

Todos os sistemas trabalham de maneira integrada para melhorar a experiência turística e a gestão dos serviços oferecidos.

---

## 🎯 Objetivos do aplicativo

* Facilitar o cadastro de produtos turísticos;
* Ampliar a divulgação dos parceiros;
* Conectar agências e guias aos turistas;
* Centralizar reservas e vendas;
* Melhorar o controle financeiro dos parceiros;
* Facilitar o acesso aos contratos;
* Organizar cancelamentos e avaliações;
* Fortalecer o turismo maranhense;
* Melhorar a logística dos serviços turísticos;
* Gerar novas oportunidades para profissionais e empresas locais.

---

## 📈 Status do projeto

🚧 Projeto em desenvolvimento.

As funcionalidades, telas, regras de negócio, rotas e estruturas poderão ser modificadas durante a evolução do sistema.

---

## 🤝 Contribuição

Para contribuir com o projeto, crie uma nova branch:

```bash
git checkout -b nome-da-funcionalidade
```

Adicione as alterações:

```bash
git add .
```

Realize o commit:

```bash
git commit -m "feat: descrição da funcionalidade"
```

Envie a branch para o GitHub:

```bash
git push origin nome-da-funcionalidade
```

Em seguida, abra um Pull Request para análise da equipe.

---

## 📝 Padrão de commits

Exemplos de mensagens de commit:

```text
feat: adiciona cadastro de produtos
feat: adiciona relatório de contas a receber
fix: corrige atualização de reservas
fix: corrige cancelamento de venda
docs: atualiza documentação
style: ajusta tela de produtos
refactor: reorganiza serviço de parceiros
test: adiciona testes de cadastro
```

---

## 👨‍💻 Equipe

Projeto desenvolvido pela equipe da **Matrip — Tecnologia e Turismo**.

---

## 📄 Licença

Este projeto é de uso interno da Matrip.

A reprodução, distribuição ou utilização do código sem autorização da equipe responsável não é permitida.
