// LOGIN FIXO
function entrar() {
  const login = document.getElementById("login").value;
  const senha = document.getElementById("senha").value;

  if (login === "anajulia" && senha === "123") {
    localStorage.setItem("logado", "sim");
    window.location.href = "admin.html";
  } else {
    alert("Login ou senha incorretos");
  }
}

// BLOQUEAR ACESSO DIRETO
if (
  (location.pathname.includes("admin.html") ||
   location.pathname.includes("galeria.html")) &&
  localStorage.getItem("logado") !== "sim"
) {
  window.location.href = "login.html";
}
