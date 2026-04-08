const btn = document.getElementById('theme-toggle');

btn.addEventListener('click', function() {
document.body.classList.toggle('light-theme');
if (document.body.classList.contains('light-theme')) {
        this.textContent = 'Escuro';
        } else {
        this.textContent = 'Claro';
    }
});