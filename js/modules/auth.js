// Função básica de login
function login(usuario, senha) {
 if (usuario && senha) {
 console.log('Usuário autenticado com sucesso.');
 return true;
 }
 return false;
}