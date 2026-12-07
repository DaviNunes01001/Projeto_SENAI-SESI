// A sessão só é considerada válida quando token e dados do usuário existem.
export function isAuthenticated() {
  const token = localStorage.getItem("token");

  return !!token && !!getUsuarioLogado();
}

export function getUsuarioLogado() {
  const usuario = localStorage.getItem("usuario");

  if (!usuario) {
    return null;
  }

  // Dados locais corrompidos não devem impedir a aplicação de abrir.
  try {
    return JSON.parse(usuario);
  } catch {
    return null;
  }
}

export function isProfessor() {
  return getUsuarioLogado()?.perfil === "professor";
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}
