// On attend que la page soit totalement chargée
window.addEventListener('DOMContentLoaded', function() {
    
    const bouton = document.getElementById('monBouton');
    const message = document.getElementById('message');

    // On vérifie si le bouton a été trouvé
    if (bouton) {
        console.log("Succès : Le bouton a été trouvé dans la page !");
        
        bouton.addEventListener('click', function() {
            console.log("Le bouton a été cliqué !");
            message.textContent = "quelque chose qui vous motive. 🚀";
            bouton.style.backgroundColor = "gold";
        });
        
    } else {
        console.error("Erreur : Le bouton est toujours introuvable. Vérifiez l'ID dans le HTML.");
    }
});