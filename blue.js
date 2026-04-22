
document.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('playBtn');

    playButton.addEventListener('click', () => {
        // Efeito sonoro fictício ou transição
        console.log("Iniciando o jogo...");
        
        // Simulação de carregamento
        playButton.style.pointerEvents = 'index.html';
        document.querySelector('.btn-top').innerText = 'CARREGANDO...';
        
        setTimeout(() => {
            alert('Prepare-se! O jogo vai começar.');
            location.reload(index.html); // Reinicia para o exemplo
        }, 1500);
    });
});

