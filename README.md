# 🔐 Sistema de Login Completo

Projeto desenvolvido com foco em **prática de Front-End e lógica de autenticação**, simulando um fluxo completo de login, cadastro, recuperação de senha e área logada, utilizando apenas **HTML, CSS e JavaScript puro**.

Este projeto foi criado para reforçar conceitos fundamentais do desenvolvimento web e organização de código, seguindo boas práticas de estruturação e UX.

## 🚀 Como Executar o Projeto

1. Clone o repositório:
```bash
git clone https://github.com/isafrans/Sistema-de-Login-Completo
```

2. Abra o arquivo `index.html` diretamente no navegador
ou utilize a extensão **Live Server** no VS Code para uma melhor experiência de desenvolvimento.

---
## ⚠️ Observação
Este projeto possui fins **educacionais** e **não utiliza backend**, portanto não deve ser utilizado em produção.

---

## 🎯 Funcionalidades

- ✅ Tela de Login com validações
- ✅ Cadastro de novas contas
- ✅ Armazenamento dos dados via LocalStorage
- ✅ Recuperação de senha (simulada)
- ✅ Sistema de autenticação
- ✅ Redirecionamento para página principal após login
- ✅ Proteção de rotas (bloqueio de acesso sem login)
- ✅ Animações de loading no botão
- ✅ Transições suaves entre páginas
- ✅ Layout moderno e responsivo

---

## 🛠 Tecnologias Utilizadas

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)

---

## 📂 Estrutura do Projeto

```bash
📁 projeto-login/
 ├── 📁 assets/
 │    ├── 📁 css/
 │    │    └──  styles.css
 │    ├── 📁 js/
 │    │    ├── script.js
 │    │    ├── register.js
 │    │    ├── forgot.js
 │    │    ├── reset.js
 │    │    └── home.js
 │    └── 📁 img/
 │         └── img.jpg
 │
 ├── index.html
 ├── reset.html
 ├── register.html
 ├── forgot.html
 └── home.html
```

## 🔐 Fluxo de Funcionamento

1. O usuário cria uma conta na tela de **Cadastro**
2. Os dados são armazenados no **LocalStorage**
3. O login valida os dados inseridos
4. Se corretos, o usuário é redirecionado para a **Home**
5. As rotas são protegidas para impedir acesso sem autenticação

---

## 📸 Preview do Projeto

### Tela de Login
![index](assets/img/loginPage.png)

### Tela de Cadastro
![register](assets/img/cadastroPage.png)

### Tela Esqueci Senha
![forgot](assets/img/esqueciSenhaPage.png)

### Tela Redefinir Senha
![reset](assets/img/novaSenhaPage.png)

### Tela Home
![home](assets/img/homePage.png)

---

## 📚 Aprendizados

Durante o desenvolvimento deste projeto, foram praticados:

- Organização profissional de arquivos
- Manipulação do DOM
- Validação de formulários
- Uso de LocalStorage
- Simulação de autenticação
- Boas práticas de UX/UI
- Estruturação escalável de código

---

## 👩‍💻 Desenvolvido por

**Isabelle Caroline de Camargo Francisco**  
Estudante de Ciência da Computação — FIAP  
Apaixonada por tecnologia e desenvolvimento Front-End 💙
