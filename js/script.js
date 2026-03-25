/* 
   ARQUIVO JAVASCRIPT PRINCIPAL
   Contém a lógica de validação do formulário e a alternância de tema (Claro/Escuro).
*/

document.addEventListener("DOMContentLoaded", function() {
    
    // --- LÓGICA DO FORMULÁRIO DE CONTATO ---
    const form = document.getElementById("formContato");
    const feedback = document.getElementById("feedback");

    if (form) {
        form.addEventListener("submit", function(event) {
            // Impede o recarregamento da página ao enviar
            event.preventDefault();

            const nome = document.getElementById("nome").value;
            const email = document.getElementById("email").value;
            const mensagem = document.getElementById("mensagem").value;

            // Validação obrigatória de campos vazios
            if (nome === "" || email === "" || mensagem === "") {
                feedback.innerText = "⚠️ Preencha todos os campos!";
                feedback.style.color = "red";
            } else {
                // Simulação de envio com feedback visual e alerta
                feedback.innerText = "✅ Mensagem enviada com sucesso!";
                feedback.style.color = "green";
                alert("Mensagem enviada com sucesso!"); 
                form.reset(); // Limpa o formulário após o sucesso
            }

                // --- LÓGICA DO MENU RESPONSIVO (MOSTRAR/ESCONDER) ---
    const btnMobile = document.getElementById("menu-mobile-btn");
    const navLinks = document.getElementById("nav-links");

    if (btnMobile) {
        btnMobile.addEventListener("click", function() {
            // Alterna a classe 'active' para mostrar ou esconder o menu
            navLinks.classList.toggle("active");
            
            // Comentário: Troca o ícone do botão conforme o estado
            if (navLinks.classList.contains("active")) {
                btnMobile.innerText = "✕ Fechar";
            } else {
                btnMobile.innerText = "☰ Menu";
            }
        });
    }

             
        });
    }

    // --- LÓGICA DE ALTERNÂNCIA DE TEMA (MODO ESCURO) ---
    const btnTema = document.getElementById("btn-tema");

    if (btnTema) {
        btnTema.addEventListener("click", function() {
            // Adiciona ou remove a classe 'dark-mode' do elemento body
            document.body.classList.toggle("dark-mode");

            // Atualiza o texto do botão conforme o estado do tema
            if (document.body.classList.contains("dark-mode")) {
                btnTema.innerText = "Modo Claro ☀️";
            } else {
                btnTema.innerText = "Modo Escuro 🌙";
            }
        });
    }
});
