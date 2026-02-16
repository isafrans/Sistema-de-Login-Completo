/*! Script para a página de registro */
const form = document.getElementById('registerForm');

// Evento de submit do formulário
form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Captura os valores dos campos de entrada
    const inputs = document.querySelectorAll('input');

    const nome = inputs[0].value;
    const email = inputs[1].value;
    const senha = inputs[2].value;
    const confirmar = inputs[3].value;

    // Valida se algum campo está vazio
    if (nome === '' || email === '' || senha === '' || confirmar === '') {
        alert('⚠️ Preencha todos os campos!');
        return;
    }

    // Valida o formato do e-mail
    if (senha.length < 6) {
        alert('⚠️ A senha deve ter pelo menos 6 caracteres');
        return;
    }

    // Valida se as senhas coincidem
    if (senha !== confirmar) {
        alert('⚠️ As senhas não coincidem!');
        return;
    }

    // Criar objeto do usuário
    const user = {
        nome: nome,
        email: email,
        senha: senha
    };

    // Salvar no localStorage
    localStorage.setItem('user', JSON.stringify(user));

    // Exibe mensagem de sucesso e redireciona para a página de login
    alert('✅ Conta criada com sucesso!');
    window.location.href = 'index.html';
});
