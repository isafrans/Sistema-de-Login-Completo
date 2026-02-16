/*! Script para a página de login */
const form = document.getElementById('loginForm');
const btn = document.getElementById('loginBtn');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Captura os valores dos campos de entrada
    const email = document.querySelector('input[type="email"]').value;
    const senha = document.querySelector('input[type="password"]').value;

    // Valida se algum campo está vazio
    if (email === '' || senha === '') {
        alert('⚠️ Preencha todos os campos!');
        return;
    }

    // Ativa loading
    btn.classList.add('loading');
    btn.disabled = true;

    // Simula um processo de login
    setTimeout(() => {
        const userData = localStorage.getItem('user');

        // Verifica se existe um usuário cadastrado
        if (!userData) {
            alert('❌ Nenhuma conta cadastrada!');
            resetButton();
            return;
        }

        // Converte os dados do usuário de volta para um objeto
        const user = JSON.parse(userData);

        // Validar login
        if (email === user.email && senha === user.senha) {
            localStorage.setItem('isLogged', 'true');
            document.body.classList.add('fade-out');

            // Redireciona para a página de home após a animação
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 400);
        } else {
            alert('❌ E-mail ou senha incorretos!');
            resetButton();
        }
    }, 1200);
});
