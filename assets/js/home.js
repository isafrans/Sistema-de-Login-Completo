/*! Script para a página de home */
const isLogged = localStorage.getItem('isLogged');
const userData = localStorage.getItem('user');

// Redireciona para a página de login se o usuário não estiver logado ou se não houver dados do usuário
if (!isLogged || !userData) {
    window.location.href = 'index.html';
}

// Exibe o nome do usuário na página
const user = JSON.parse(userData);
document.getElementById('welcome').innerText = `Bem-vinda, ${user.nome}!`;

// Evento de logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('isLogged');
    window.location.href = 'index.html';
});
