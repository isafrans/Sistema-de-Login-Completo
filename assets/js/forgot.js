/*! Script para a página de esqueci minha senha */
const form = document.getElementById('forgotForm');

// Evento de submit do formulário
form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Captura o valor do campo de e-mail
    const email = document.querySelector('input[type="email"]').value;

    // Valida se o campo de e-mail está vazio
    if (email === '') {
        alert('⚠️ Digite seu e-mail');
        return;
    }

    // Busca o usuário salvo no localStorage
    const userData = localStorage.getItem('user');

    // Verifica se existe um usuário cadastrado
    if (!userData) {
        alert('❌ Nenhuma conta cadastrada');
        return;
    }

    // Converte os dados do usuário de volta para um objeto
    const user = JSON.parse(userData);

    // Verifica se o e-mail digitado corresponde ao e-mail do usuário cadastrado
    if (email === user.email) {
        alert('✅ Email confirmado! Agora você pode redefinir sua senha.');
        window.location.href = 'reset.html';
    } else {
        alert('❌ E-mail não encontrado');
    }
});
