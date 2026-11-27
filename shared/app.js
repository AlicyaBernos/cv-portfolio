// Remplit la page avec le contenu de CV_DATA (data.js). Aucun style ici.
(function () {
  // "profil.nom" -> CV_DATA.profil.nom
  function lireChemin(chemin) {
    return chemin.split(".").reduce(function (objet, cle) {
      return objet == null ? undefined : objet[cle];
    }, CV_DATA);
  }

  function creerElement(balise, texte) {
    var element = document.createElement(balise);
    if (texte) {
      element.textContent = texte;
    }
    return element;
  }

  // Champs simples : <p data-cv="profil.nom"></p>
  function remplirChamps() {
    document.querySelectorAll("[data-cv]").forEach(function (element) {
      var valeur = lireChemin(element.getAttribute("data-cv"));
      if (valeur !== undefined) {
        element.textContent = valeur;
      }
    });

    // Liens : <a data-cv-href="contact.linkedin"></a>
    document.querySelectorAll("[data-cv-href]").forEach(function (element) {
      var valeur = lireChemin(element.getAttribute("data-cv-href"));
      if (valeur) {
        element.setAttribute("href", valeur);
      }
    });
  }

  function rendreCompetence(categorie) {
    var bloc = creerElement("div");
    bloc.appendChild(creerElement("h3", categorie.categorie));
    var liste = creerElement("ul");
    categorie.items.forEach(function (item) {
      liste.appendChild(creerElement("li", item));
    });
    bloc.appendChild(liste);
    return bloc;
  }

  function rendreQualite(qualite) {
    return creerElement("li", qualite);
  }

  function rendreExperience(experience) {
    var bloc = creerElement("article");
    bloc.appendChild(creerElement("h3", experience.poste));
    bloc.appendChild(creerElement("p", experience.entreprise));
    bloc.appendChild(creerElement("p", experience.type));
    bloc.appendChild(creerElement("p", experience.periode));
    if (experience.lieu) {
      bloc.appendChild(creerElement("p", experience.lieu));
    }
    var liste = creerElement("ul");
    experience.missions.forEach(function (mission) {
      liste.appendChild(creerElement("li", mission));
    });
    bloc.appendChild(liste);
    return bloc;
  }

  function rendreFormation(formation) {
    var bloc = creerElement("article");
    bloc.appendChild(creerElement("h3", formation.diplome));
    bloc.appendChild(creerElement("p", formation.etablissement));
    bloc.appendChild(creerElement("p", formation.periode));
    return bloc;
  }

  function rendreProjet(projet) {
    var bloc = creerElement("article");
    bloc.appendChild(creerElement("h3", projet.nom));
    bloc.appendChild(creerElement("p", projet.description));
    if (projet.technologies.length > 0) {
      bloc.appendChild(creerElement("p", projet.technologies.join(", ")));
    }
    if (projet.lien) {
      var lien = creerElement("a", "Voir le projet");
      lien.setAttribute("href", projet.lien);
      bloc.appendChild(lien);
    }
    return bloc;
  }

  // Ajoute un bloc par élément de CV_DATA[nom] dans <div data-cv-section="nom">
  function remplirSection(nom, rendre) {
    var conteneur = document.querySelector('[data-cv-section="' + nom + '"]');
    if (!conteneur) {
      return;
    }
    conteneur.innerHTML = "";
    CV_DATA[nom].forEach(function (element) {
      conteneur.appendChild(rendre(element));
    });
  }

  function remplirSections() {
    remplirSection("competences", rendreCompetence);
    remplirSection("qualites", rendreQualite);
    remplirSection("experiences", rendreExperience);
    remplirSection("formations", rendreFormation);
    remplirSection("projets", rendreProjet);
  }

  document.addEventListener("DOMContentLoaded", function () {
    remplirChamps();
    remplirSections();
  });
})();
