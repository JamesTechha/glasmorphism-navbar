const navItems = document.querySelectorAll('.glass-nav .nav-item');
const navIndicator = document.getElementById('navIndicator');

navItems.forEach((item, index) => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Gestion de la classe active
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Calcul du déplacement de l'indicateur fluide
        // On multiplie l'index par la largeur d'un élément + l'espace entre eux
        const itemWidth = item.offsetWidth;
        const containerPadding = 10; // padding de la nav
        
        // Calcul précis basé sur la position de l'élément dans le conteneur
        const leftPos = item.offsetLeft - containerPadding;
        
        navIndicator.style.transform = `translateX(${leftPos}px)`;
    });
});