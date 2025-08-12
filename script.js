// Espera o conteúdo carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // Adiciona o efeito de aumento nos cards de heróis ao focar
    const heroCards = document.querySelectorAll(".hero-card");
    
    heroCards.forEach(card => {
        // Aumenta o tamanho do card ao focar
        card.addEventListener("focus", () => {
            card.style.transform = "scale(1.05)";
            card.style.transition = "transform 0.3s ease"; // Efeito suave
        });

        // Restaura o tamanho do card quando perde o foco
        card.addEventListener("blur", () => {
            card.style.transform = "scale(1)";
        });
        
        // Efeito de clique no card
        card.addEventListener("click", () => {
            // Exibe uma mensagem de boas-vindas para o herói escolhido
            alert(`Você clicou no card do ${card.querySelector("h2").innerText}!`);
        });
    });

    // Adiciona animação de fade-in para o conteúdo ao rolar para a seção "origins"
    const originsSection = document.getElementById("origins");
    let isScrolled = false;

    window.addEventListener("scroll", () => {
        const sectionPosition = originsSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        // Verifica se a seção "origins" está visível na tela
        if (sectionPosition < screenHeight && !isScrolled) {
            originsSection.style.opacity = 1;
            originsSection.style.transition = "opacity 1s ease-in";
            isScrolled = true;
        }
    });
});