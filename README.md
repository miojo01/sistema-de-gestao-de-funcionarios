# GestãoPRO - Sistema de Controle de Funcionários

O **GestãoPRO** é um sistema completo e moderno para controle e gestão de funcionários, desenvolvido como um projeto acadêmico. Ele apresenta uma Landing Page institucional premium com design responsivo, animações sutis e estética *glassmorphism*, que serve de portal para a área administrativa de gerenciamento de funcionários (CRUD completo).

---

## 🚀 Funcionalidades

- **Landing Page Institucional**: Apresentação da solução com proposta de valor, recursos da plataforma, depoimentos de clientes fictícios e seção de FAQ interativa.
- **Painel Administrativo (`sistema.html`)**:
  - **Listar Funcionários**: Exibição em tabela moderna dos colaboradores registrados.
  - **Adicionar Funcionário**: Formulário integrado para cadastro de novos funcionários (Nome, Cargo e Salário).
  - **Editar Funcionário**: Edição em tempo real de informações diretamente nos campos.
  - **Remover Funcionário**: Exclusão rápida de registros do sistema.
- **Integração Completa (Full-stack)**: Comunicação assíncrona usando a Fetch API do JavaScript com o backend em Node.js.

---

## 🛠️ Tecnologias Utilizadas

### **Frontend**
- **HTML5** & **CSS3**: Estruturação semântica e estilização avançada (gradientes premium, glassmorphism e efeitos de foco).
- **JavaScript (Vanilla)**: Manipulação dinâmica do DOM e consumo da API REST.
- **Google Fonts**: Tipografia moderna (*Inter* e *Outfit*).
- **Hero Image**: Gráfico 3D abstrato premium gerado para a identidade visual do projeto.

### **Backend**
- **Node.js**: Plataforma para execução do JavaScript no servidor.
- **Express**: Framework minimalista para criação das rotas da API REST.
- **MySQL2**: Driver de conexão com o banco de dados MySQL.
- **CORS**: Habilitado para permitir requisições seguras vindas do frontend.
- **Dotenv**: Gerenciamento de variáveis de ambiente para segurança das credenciais de banco de dados.

### **Banco de Dados**
- **MySQL**: Banco de dados relacional para persistência das informações.

---

## 📂 Estrutura do Projeto

```text
Cadastro Funcionario/
├── backend/                  # Código-fonte do servidor Node.js
│   ├── src/
│   │   ├── config/           # Configuração de conexão com o banco de dados
│   │   ├── controllers/      # Lógica de controle (CRUD)
│   │   ├── routes/           # Rotas da API (/api/funcionarios)
│   │   ├── .env              # Variáveis de ambiente (ignorado no Git)
│   │   └── server.js         # Ponto de entrada do servidor
│   ├── package.json          # Dependências do backend
│   └── package-lock.json     # Lockfile do NPM
├── frontend/                 # Interface do usuário (Cliente)
│   ├── public/               # Ativos estáticos (imagens, hero_image.png)
│   ├── index.html            # Landing page institucional do GestãoPRO
│   ├── landing.css           # Estilo exclusivo da landing page
│   ├── sistema.html          # Painel de controle de funcionários
│   ├── style.css             # Estilo exclusivo do painel administrativo
│   └── script.js             # Lógica de consumo da API (CRUD no frontend)
├── .gitignore                # Arquivo para ignorar pastas desnecessárias no Git
├── database.sql              # Script para criação automática do banco de dados
└── README.md                 # Documentação do projeto (este arquivo)
```

---

## 💻 Como Executar o Projeto em Outro Computador (Modo Offline)

Para apresentar ou rodar este projeto em outra máquina, siga os passos abaixo:

### **Pré-requisitos**
Certifique-se de ter instalado no computador:
1. **Node.js** (versão 16 ou superior) -> [Baixar Node.js](https://nodejs.org/)
2. **MySQL Server** (ou ferramenta como XAMPP / WampServer que inclua MySQL) -> [Baixar MySQL](https://dev.mysql.com/downloads/installer/)
3. **Editor de Código**: Recomendamos o **VS Code** com a extensão **Live Server** instalada.

---

### **Passo 1: Configurar o Banco de Dados MySQL**
1. Abra o seu cliente MySQL (MySQL Workbench, phpMyAdmin, Terminal, etc.).
2. Importe ou execute o conteúdo do arquivo `database.sql` localizado na raiz do projeto.
   * *Este script criará automaticamente o banco de dados `empresa_db`, a tabela `funcionarios` e inserirá alguns registros de exemplo.*

---

### **Passo 2: Configurar as Variáveis de Ambiente no Backend**
1. Entre na pasta `backend/src/`.
2. Crie um arquivo chamado `.env` (caso ele não exista após clonar do GitHub).
3. Preencha o arquivo com os dados de conexão do MySQL do computador atual. Exemplo:
   ```env
   DB_HOST=localhost
   DB_USER=seu_usuario_do_mysql
   DB_PASSWORD=sua_senha_do_mysql
   DB_NAME=empresa_db
   PORT=3000
   ```
   *(Substitua `seu_usuario_do_mysql` e `sua_senha_do_mysql` pelas credenciais do MySQL configuradas no computador de teste. Se não houver senha, deixe `DB_PASSWORD=` em branco).*

---

### **Passo 3: Instalar as Dependências e Iniciar o Backend**
1. Abra o terminal na pasta raiz do projeto.
2. Navegue até a pasta `backend`:
   ```bash
   cd backend
   ```
3. Instale as dependências necessárias do Node.js:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   node src/server.js
   ```
   *Se tudo estiver correto, você verá a mensagem: `Servidor rodando na porta 3000` e `Conectado ao banco de dados MySQL.` no terminal.*

---

### **Passo 4: Iniciar o Frontend**
1. Abra a pasta `frontend` no **VS Code**.
2. Clique com o botão direito sobre o arquivo `index.html` e selecione **Open with Live Server** (ou use outro servidor estático de sua preferência).
3. O navegador será aberto automaticamente na Landing Page do **GestãoPRO** (geralmente em `http://127.0.0.1:5500/index.html`).
4. Clique no botão de **Acessar Sistema** para ser redirecionado para o painel de cadastro de funcionários e testar as operações em tempo real!

---

## 🔒 Variáveis de Ambiente e Git

O arquivo `.env` contém credenciais confidenciais (como a senha do banco de dados) e está listado no `.gitignore`. Por esta razão, ao subir o código para o GitHub, ele **não** será enviado. Sempre lembre de criá-lo manualmente na máquina onde o projeto será executado, seguindo as instruções do **Passo 2**.
