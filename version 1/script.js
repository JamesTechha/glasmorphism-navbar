// Gestion basique des clics sur les onglets pour changer l'état actif
const navItems = document.querySelectorAll('.glass-nav .nav-item:not(.center-btn)');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    });
});