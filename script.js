/**
 * Proposta Comercial Interativa - Efeitos Especiais
 */

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.proposal-card');

    cards.forEach(card => {
        // Rastrear movimento do mouse para Glow e Tilt 3D
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Posição do mouse relativa ao card (para o Glow radial)
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Efeito Tilt 3D Interativo
            const width = rect.width;
            const height = rect.height;
            const centerX = rect.left + width / 2;
            const centerY = rect.top + height / 2;
            
            // Distância do mouse a partir do centro do card (normalizado entre -1 e 1)
            const deltaX = (e.clientX - centerX) / (width / 2);
            const deltaY = (e.clientY - centerY) / (height / 2);
            
            // Ângulos de rotação (máximo de 6 graus para sutileza e elegância)
            const rotateX = (-6 * deltaY).toFixed(2);
            const rotateY = (6 * deltaX).toFixed(2);
            
            // Aplicar transformação com perspectiva
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        // Resetar o card ao retirar o mouse
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
});
