/*! Script para a página de redefinição de senha */
const form = document.getElementById('resetForm');

// Evento de submit do formulário
form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Captura os valores dos campos de entrada
    const inputs = document.querySelectorAll('input');
    const senha = inputs[0].value;
    const confirmar = inputs[1].value;

    // Valida se algum campo está vazio
    if (senha === '' || confirmar === '') {
        alert('⚠️ Preencha todos os campos');
        return;
    }

    // Valida a quantidade mínima de caracteres da senha
    if (senha.length < 6) {
        alert('⚠️ A senha deve ter pelo menos 6 caracteres');
        return;
    }

    // Valida se as senhas coincidem
    if (senha !== confirmar) {
        alert('⚠️ As senhas não coincidem');
        return;
    }

    // Busca o usuário salvo no localStorage
    const userData = localStorage.getItem('user');

    // Verifica se existe um usuário cadastrado
    if (!userData) {
        alert('❌ Nenhum usuário encontrado');
        return;
    }

    // Converte os dados do usuário de volta para um objeto
    const user = JSON.parse(userData);

    // Atualiza a senha do usuário
    user.senha = senha;

    // Salva a nova senha no localStorage
    localStorage.setItem('user', JSON.stringify(user));

    // Exibe mensagem de sucesso e redireciona para a página de login
    alert('✅ Senha redefinida com sucesso!');
    window.location.href = 'index.html';
});
