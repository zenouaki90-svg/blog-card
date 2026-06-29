// Permet d'afficher dynamiquement le formulaire d'avis lorsqu'on clique sur le bouton
document.getElementById('add-review-btn').addEventListener('click', function() {
    const form = document.getElementById('review-form');
    // Retire la classe 'hidden' pour afficher le formulaire
    form.classList.toggle('hidden');
});

// Gère la soumission du formulaire d'avis client
document.getElementById('review-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche la page de se recharger

    const name = document.getElementById('client-name').value;
    const comment = document.getElementById('client-comment').value;

     // Création de la carte d'avis en HTML
    const testimonialsContainer = document.querySelector('.testimonials-container');
    const newCard = document.createElement('div');
    newCard.classList.add('testimonial-card');
    newCard.innerHTML = `
        <p>"${comment}"</p>
        <h4>— ${name}</h4>
    `;
    // Ajout du nouvel avis dans la liste
    testimonialsContainer.appendChild(newCard);

    // Réinitialisation et masquage du formulaire après publication
    document.getElementById('client-name').value = '';
    document.getElementById('client-comment').value = '';
    document.getElementById('review-form').classList.add('hidden');
    
    // Message de confirmation (optionnel)
    alert("Merci pour votre avis !");
});