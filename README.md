
# FinControl 💰

Sistema web de controle financeiro pessoal desenvolvido como projeto acadêmico, com o objetivo de registrar e organizar receitas e despesas.

> Seu controle financeiro em um só lugar.

## 📌 Sobre o projeto

O FinControl permite que o usuário registre suas movimentações financeiras, acompanhe receitas, despesas e saldo, além de consultar, editar e excluir registros.

O projeto foi desenvolvido utilizando arquitetura com frontend, backend e banco de dados relacional.

## 🚀 Funcionalidades

- Cadastro de receitas.
- Cadastro de despesas.
- Listagem de movimentações.
- Edição de movimentações.
- Exclusão de movimentações.
- Cálculo do saldo financeiro.
- Validação de dados.
- Persistência das informações no banco de dados MySQL.

## 🛠️ Tecnologias utilizadas

### Frontend
- React
- JavaScript
- Vite
- CSS

### Backend
- Node.js
- Express
- MySQL2
- CORS
- Dotenv

### Banco de dados
- MySQL

### Testes e qualidade
- Jest
- Supertest
- ESLint
- GitHub Actions

## 🏗️ Arquitetura

O projeto é organizado em três partes principais:

```text
FinControl/
│
├── frontend/               # Interface do usuário
│
├── backend/
│   ├── controllers/        # Regras e tratamento das requisições
│   ├── models/             # Operações com o banco de dados
│   ├── routes/             # Rotas da API
│   ├── tests/              # Testes automatizados
│   ├── db.js               # Conexão com MySQL
│   └── server.js            # Inicialização do servidor
│
├── .github/
│   └── workflows/
│       └── ci.yml           # Automação CI
│
├── .gitignore
├── package.json
└── README.md
```

### Fluxo da aplicação

```mermaid
flowchart TD
    A[Usuário] --> B[Frontend React]
    B --> C[API REST - Express]
    C --> D[Routes]
    D --> E[Controllers]
    E --> F[Models]
    F --> G[(Banco MySQL)]
```

## 💻 Como executar o projeto localmente

### Pré-requisitos

- Node.js
- npm
- MySQL
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/Henriquesvz9/FinControl.git
cd FinControl
```

### 2. Configurar o banco de dados

Abra o MySQL Workbench e execute:

```sql
CREATE DATABASE IF NOT EXISTS fincontrol;

USE fincontrol;

CREATE TABLE IF NOT EXISTS movimentacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('receita', 'despesa') NOT NULL,
    descricao VARCHAR(150),
    valor DECIMAL(10,2) NOT NULL,
    data_movimentacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configurar o backend

Entre na pasta:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na pasta `backend`, com as configurações do seu banco de dados:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=fincontrol
DB_PORT=3306
PORT=3000
```

**Não compartilhe seu arquivo `.env`, pois ele contém informações privadas.**

Inicie o servidor:

```bash
node server.js
```

O backend será iniciado na porta 3000.

### 4. Configurar o frontend

Abra um novo terminal e entre na pasta `frontend`:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O Vite exibirá o endereço local para acessar o frontend, normalmente:

```text
http://localhost:5173
```

## 🔌 Endpoints da API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/movimentacoes` | Lista movimentações |
| POST | `/api/movimentacoes` | Cadastra movimentação |
| PUT | `/api/movimentacoes/:id` | Edita movimentação |
| DELETE | `/api/movimentacoes/:id` | Exclui movimentação |

### Exemplo de cadastro

```json
{
  "tipo": "receita",
  "descricao": "Salário",
  "valor": 2000
}
```

Os tipos de movimentação aceitos são `receita` e `despesa`.

## 🧪 Testes automatizados

Os testes do backend foram desenvolvidos utilizando Jest e Supertest.

Para executar:

```bash
cd backend
npm test
```

Os testes verificam:

- Listagem de movimentações.
- Cadastro de receita válida.
- Validação de valores inválidos.
- Edição de movimentação.
- Validação de identificadores.
- Exclusão de movimentação.
- Resposta para registros inexistentes.

## 🔄 Integração contínua (CI)

O projeto utiliza GitHub Actions para executar verificações automaticamente quando alterações são enviadas para as branches `main` e `develop`, ou quando Pull Requests são criados.

O pipeline realiza:

1. Instalação das dependências do backend.
2. Execução dos testes automatizados.
3. Instalação das dependências do frontend.
4. Verificação do código com ESLint.

## 🌿 Git e fluxo de trabalho

O projeto utiliza Git para controle de versão.

- `main`: versão principal do projeto.
- `develop`: branch de desenvolvimento.

As alterações são desenvolvidas na branch `develop` e integradas à `main` por meio de Pull Requests, com verificações automatizadas.

Os commits seguem convenções semânticas, como:

- `chore`: configuração e manutenção.
- `feat`: novas funcionalidades.
- `fix`: correções.
- `refactor`: melhorias na estrutura do código.
- `test`: testes.
- `ci`: automação.

## 🤖 Utilização de inteligência artificial

A inteligência artificial foi utilizada como ferramenta de apoio durante o desenvolvimento, principalmente para:

- Orientação sobre configuração do ambiente.
- Explicação de conceitos de React, Node.js, Express e MySQL.
- Apoio na organização da arquitetura backend.
- Auxílio na criação e compreensão de testes automatizados.
- Configuração do Git, GitHub e GitHub Actions.
- Revisão, documentação e resolução de erros.

O código foi implementado, executado e testado no ambiente de desenvolvimento, com acompanhamento e compreensão das etapas realizadas.

## 👨‍💻 Autor

**Louis Henrique**

Projeto acadêmico desenvolvido para fins educacionais.

## 📄 Licença

Projeto desenvolvido para fins acadêmicos.
