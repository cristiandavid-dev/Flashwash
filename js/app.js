let lastTime = 0;

document.addEventListener("mousemove", (e) => {

    const now = Date.now();
    if (now - lastTime < 40) return;
    lastTime = now;

    const bubble = document.createElement("span");

    bubble.style.left = e.clientX + "px";
    bubble.style.top = e.clientY + "px";

    const size = Math.random() * 20 + 10;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    bubble.style.position = "fixed";
    bubble.style.borderRadius = "50%";
    bubble.style.pointerEvents = "none";

    bubble.style.background = "radial-gradient(circle at 30% 30%, #ffffffee, rgba(0,150,255,0.5))";
    bubble.style.boxShadow = "0 0 12px rgba(0,150,255,0.5)";
    bubble.style.mixBlendMode = "screen";
    bubble.style.filter = "blur(0.5px)";

    bubble.style.animation = "rise 4s ease-out forwards";

    document.body.appendChild(bubble);

    setTimeout(() => bubble.remove(), 4000);
});

const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const correo = document.getElementById("correo").value;
    const password = document.getElementById("password").value;

    if(correo === "admin@mail.com" && password === "0000"){

        localStorage.setItem("usuario", "Administrador");

        window.location.href = "dashboard.html";

    }else{

        document.getElementById("mensaje").innerText =
            "Correo o contraseña incorrectos";

    }

});

