document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("inputMensaje");
    const btn = document.getElementById("btnEnviar");
    const chat = document.getElementById("chat");

    if (!input || !btn || !chat) return;

    btn.addEventListener("click", async () => {

        const mensaje = input.value.trim();
        if (!mensaje) return;

        agregarMensaje("user", mensaje);
        input.value = "";

        try {
            const res = await fetch("https://api.apiyi.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer TU_API_KEY"
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: "Eres un orientador vocacional." },
                        { role: "user", content: mensaje }
                    ]
                })
            });

            const data = await res.json();
            const respuesta = data?.choices?.[0]?.message?.content || "Sin respuesta";

            agregarMensaje("bot", respuesta);

        } catch {
            agregarMensaje("bot", "Error al conectar");
        }

    });

});

function agregarMensaje(tipo, texto) {
    const chat = document.getElementById("chat");
    const div = document.createElement("div");
    div.textContent = (tipo === "user" ? "🧑 " : "🤖 ") + texto;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}
