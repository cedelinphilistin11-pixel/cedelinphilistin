(() => {
  const formulaire = document.getElementById('contactForm');

  if (!formulaire) return;

  const champs = {
    nom: formulaire.querySelector('#name'),
    email: formulaire.querySelector('#email'),
    message: formulaire.querySelector('#message')
  };

  const messageContainer = formulaire.querySelector('#formFeedback');
  const lienRetour = document.getElementById('retourAccueil');

  function validerEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validerFormulaire() {
    const erreurs = {};
    const nom = champs.nom.value.trim();
    const email = champs.email.value.trim();
    const message = champs.message.value.trim();

    if (!nom) {
      erreurs.name = 'Le nom est requis.';
    } else if (nom.length < 2) {
      erreurs.name = 'Le nom doit contenir au moins 2 caractères.';
    }

    if (!email) {
      erreurs.email = 'L’adresse e-mail est requise.';
    } else if (!validerEmail(email)) {
      erreurs.email = 'Veuillez saisir une adresse e-mail valide.';
    }

    if (!message) {
      erreurs.message = 'Le message est requis.';
    } else if (message.length < 10) {
      erreurs.message = 'Le message doit contenir au moins 10 caractères.';
    }

    return erreurs;
  }

  function effacerErreurs() {
    formulaire.querySelectorAll('.field-error').forEach((element) => {
      element.textContent = '';
    });

    formulaire.querySelectorAll('.input-error').forEach((element) => {
      element.classList.remove('input-error');
    });

    if (messageContainer) {
      messageContainer.textContent = '';
      messageContainer.className = 'form-feedback';
    }

    if (lienRetour) {
      lienRetour.style.display = 'none';
    }
  }

  function afficherErreurs(erreurs) {
    effacerErreurs();

    Object.keys(erreurs).forEach((champ) => {
      const champSaisie = formulaire.querySelector(`#${champ}`);
      if (!champSaisie) return;

      const elementErreur = champSaisie.closest('.form-group').querySelector('.field-error');
      champSaisie.classList.add('input-error');

      if (elementErreur) {
        elementErreur.textContent = erreurs[champ];
      }
    });
  }

  function afficherMessage(message, type) {
    if (!messageContainer) return;
    messageContainer.textContent = message;
    messageContainer.className = `form-feedback ${type}`;
  }

  function gererSoumission(evenement) {
    evenement.preventDefault();
    const erreurs = validerFormulaire();

    if (Object.keys(erreurs).length > 0) {
      afficherErreurs(erreurs);
      afficherMessage('Merci de corriger les champs en erreur.', 'error');
      return;
    }

    effacerErreurs();
    afficherMessage('Votre message a bien été envoyé. Je vous répondrai bientôt.', 'success');
    if (lienRetour) {
      lienRetour.style.display = 'inline-flex';
    }
    formulaire.reset();
  }

  formulaire.addEventListener('submit', gererSoumission);
})();
