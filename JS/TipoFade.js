const relogios = document.querySelectorAll('.relogio-1, .relogio-2, .relogio-3, .relogio-4');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aparecer');
        }
        else {
            entry.target.classList.remove('aparecer');
        }
    });
}, {
    threshold: 0.3
});
relogios.forEach(relogio => observer.observe(relogio));
