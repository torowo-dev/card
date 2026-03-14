// 카드 호버 시 부드러운 3D 기울기 효과
document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    const cardInner = document.querySelector('.card-inner');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        const tiltX = (y - 0.5) * 8;
        const tiltY = (x - 0.5) * -8;
        
        card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    });
});
