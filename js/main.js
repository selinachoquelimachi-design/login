let intentos = 3;

// Mostrar pantallas
function mostrar(id) {
    document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
    document.getElementById(id).classList.add('activa');
}

// Registrar usuario
function registrar() {
    let nombre = document.getElementById("reg-nombre").value;
    let email = document.getElementById("reg-email").value;
    let pass = document.getElementById("reg-pass").value;

    if (pass.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres");
        return;
    }

    if (!/[A-Z]/.test(pass)) {
        alert("Debe tener al menos una letra mayúscula");
        return;
    }

    if (!/[0-9]/.test(pass)) {
        alert("Debe tener al menos un número");
        return;
    }

    let usuario = { nombre, email, pass };
    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Usuario registrado");
    mostrar("login");
}


// Login
function login() {
    let email = document.getElementById("login-email").value;
    let pass = document.getElementById("login-pass").value;
    let user = JSON.parse(localStorage.getItem("usuario"));

    if (user && user.email === email && user.pass === pass) {
        alert("Bienvenido " + user.nombre);
        intentos = 3;
    } else {
        intentos--;
        document.getElementById("intentos").textContent = intentos;
        alert("Datos incorrectos");

        if (intentos === 0) {
            alert("Cuenta bloqueada");
        }
    }
}

// Recuperar contraseña
function recuperar() {
    let email = document.getElementById("rec-email").value;
    let nueva = document.getElementById("rec-pass").value;
    if (nueva.length < 6 || !/[A-Z]/.test(nueva) || !/[0-9]/.test(nueva)) {
    alert("La contraseña no cumple los requisitos");
    return;
}

    let user = JSON.parse(localStorage.getItem("usuario"));

    if (user && user.email === email) {
        user.pass = nueva;
        localStorage.setItem("usuario", JSON.stringify(user));
        alert("Contraseña actualizada");
        mostrar("login");
    } else {
        alert("Correo no encontrado");
    }
}
function verPass(id, icono) {
    let input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icono.textContent = "🔒";
    } else {
        input.type = "password";
        icono.textContent = "👁";
    }
}
