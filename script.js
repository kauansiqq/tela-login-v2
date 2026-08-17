const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginButton = document.getElementById("loginButton");


/* =========================================================
   MOSTRAR / OCULTAR SENHA
   ========================================================= */

togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Ocultar senha" : "Mostrar senha"
    );
});


/* =========================================================
   LOGIN DEMONSTRATIVO
   ========================================================= */

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    clearMessage();

    if (!email || !password) {
        showMessage("Preencha todos os campos.", "error");
        return;
    }

    if (password.length < 6) {
        showMessage(
            "A senha precisa ter pelo menos 6 caracteres.",
            "error"
        );
        return;
    }

    loginButton.textContent = "Entrando...";
    loginButton.disabled = true;

    setTimeout(() => {
        showMessage(
            "Login realizado com sucesso!",
            "success"
        );

        loginButton.textContent = "Entrar";
        loginButton.disabled = false;
    }, 1200);
});


/* =========================================================
   FUNÇÕES AUXILIARES
   ========================================================= */

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

function clearMessage() {
    message.textContent = "";
    message.className = "message";
}
