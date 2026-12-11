"use strict";

(() => {
  const button = document.querySelector("#aide-ecran");
  const dialog = document.querySelector("#aide-parcours");
  const title = document.querySelector("#titre-aide-parcours");
  const steps = document.querySelector("#aide-etapes");

  const topics = {
    home: ["Prendre votre service", [
      "Commencez le service, puis choisissez un espace dans l’ordre qui vous convient.",
      "Lisez la scène, choisissez une réponse et validez. Après les 12 situations, le bilan donne accès à l’enquête finale.",
      "Votre progression reste dans ce navigateur. Avant de partir hors connexion, ouvrez CFPC en ligne et attendez le message Prêt pour le hors connexion.",
    ]],
    map: ["Choisir une situation", [
      "Ouvrez un espace en touchant un repère de la carte ou son nom dans la liste.",
      "Dans l’espace, choisissez une situation. Vous pouvez quitter une situation et retrouver votre sélection en la rouvrant.",
      "Les compteurs indiquent les situations déjà traitées. Une situation à revoir propose un autre cas sur le même réflexe.",
    ]],
    briefing: ["Lire la mise en situation", [
      "Lisez ce que le personnage vous dit et repérez le lieu. Prendre une décision ouvre la question.",
      "Vous pouvez revenir à la carte pour choisir un autre espace.",
    ]],
    decision: ["Répondre à une situation", [
      "Lisez la question et les réponses proposées. Si l’écran comporte plusieurs pages, utilisez Précédente et Suivante pour toutes les lire.",
      "Sélectionnez une réponse. Valider la réponse enregistre votre décision et ouvre le retour.",
    ]],
    direct: ["Choisir une action", [
      "Regardez les éléments de la scène, puis touchez l’action que vous choisiriez. Ce choix ouvre directement le retour.",
      "Lisez la réaction et le bon réflexe avant de passer à la suite.",
    ]],
    reaction: ["Lire la réaction à votre décision", [
      "Lisez ce que le personnage dit après votre choix.",
      "Touchez Voir la correction pour connaître le bon réflexe et son explication.",
    ]],
    feedback: ["Comprendre votre résultat", [
      "Comparez votre choix au bon réflexe. L’explication précise pourquoi il s’applique à cette situation.",
      "Quand un texte officiel est proposé, son lien s’ouvre dans un autre onglet et nécessite une connexion. Utilisez ensuite le bouton de poursuite pour continuer.",
    ]],
    games: ["Choisir un mini-jeu", [
      "Ouvrez une carte pour commencer. Chaque mini-jeu vous donne une consigne adaptée à ce que vous voyez.",
      "La Relève express propose trois nouvelles situations et tient compte des réflexes à retravailler.",
    ]],
    document: ["Vérifier le bon de paiement", [
      "Lisez le bon. Touchez la ligne qui vous paraît incomplète.",
      "Touchez Vérifier le champ. Quand vous avez trouvé la ligne manquante, choisissez quoi faire avant de clôturer le dossier.",
    ]],
    timeline: ["Remettre les faits dans l’ordre", [
      "Touchez les cartes du premier au dernier événement. Leur numéro indique la place choisie.",
      "Pour retirer une carte, touchez-la à nouveau. Sélectionnez les cartes à replacer dans le bon ordre, puis choisissez Vérifier l’ordre.",
    ]],
    dossier: ["Mener l’enquête finale", [
      "Ouvrez les trois indices. Dans chacun, revenez aux indices après la lecture.",
      "Reconstituez la chronologie, prenez les deux décisions, puis ouvrez le bilan de l’enquête.",
    ]],
    clue: ["Lire un indice", [
      "Relevez le fait rapporté et la personne qui le signale. Vous pourrez rouvrir cet indice plus tard.",
      "Touchez Retour aux indices pour ouvrir les autres pièces.",
    ]],
    investigationResult: ["Lire le bilan de l’enquête", [
      "Consultez votre résultat et les références officielles des deux décisions.",
      "Refaire l’enquête relance les indices et la chronologie. Retour au bilan vous ramène à votre prise de service.",
    ]],
    gameResult: ["Revoir vos décisions à l’accueil", [
      "Le résultat indique combien de demandes vous avez bien traitées. Relisez le réflexe associé à chaque demande.",
      "Touchez Rejouer pour vous entraîner de nouveau sur les trois demandes.",
    ]],
    quickResult: ["Lire le bilan de la relève", [
      "Consultez les réponses correctes et les réflexes à retravailler.",
      "Ouvrez une fiche réflexe pour retrouver la règle ou choisissez Faire une autre relève pour continuer.",
    ]],
    notebook: ["Gagner les tampons du carnet", [
      "Ouvrez une carte du carnet pour trouver une situation propre à cet espace.",
      "Répondez correctement pour obtenir son tampon. Vous pouvez rejouer une situation à revoir ou consulter les tampons déjà obtenus.",
    ]],
    reference: ["Retrouver un réflexe ou un texte", [
      "Choisissez un thème pour retrouver les réflexes à appliquer et les références associées.",
      "Les fiches sont lisibles dans l’application. Les liens officiels s’ouvrent dans un autre onglet et nécessitent une connexion.",
    ]],
    summary: ["Utiliser votre bilan", [
      "Consultez les résultats par thème et ouvrez les réponses à revoir. Les situations d’entraînement vous permettent de réessayer un réflexe dans un autre cas.",
      "Téléchargez le bilan si vous souhaitez en conserver une copie. Vous pouvez aussi ouvrir l’enquête finale depuis le bilan du service.",
    ]],
    topicResult: ["Comprendre les résultats par thème", [
      "Chaque ligne indique combien de situations de ce thème ont été réussies.",
      "Touchez Retour au bilan pour revoir vos erreurs ou choisir un entraînement.",
    ]],
    extra: ["Choisir une mission", [
      "Ouvrez Un écart à la clôture pour suivre les conséquences de vos décisions ou La ronde de surveillance pour vérifier les éléments de la salle.",
      "Vos révisions programmées deviennent disponibles aux dates indiquées après un réflexe à revoir. La progression de ces missions reste dans ce navigateur.",
    ]],
    story: ["Prendre une décision dans la mission", [
      "Consultez les pièces du dossier lorsqu’elles sont proposées. Choisissez une action, puis touchez Valider.",
      "Découvrez la conséquence et ouvrez Pourquoi ? pour l’explication. Continuer ouvre la suite de votre scénario.",
    ]],
    round: ["Faire la ronde de surveillance", [
      "Examinez les quatre repères du plan. Vous pouvez passer en liste sans perdre vos choix.",
      "Cochez les éléments utiles, puis touchez Vérifier mes observations. Après le retour, indiquez dans quel ordre vous feriez les vérifications.",
    ]],
    quick: ["Jouer la Relève express", [
      "Jouez trois situations courtes. Pour chacune, choisissez une réponse, validez, puis lisez la correction.",
      "La Relève express est un entraînement. Elle ne modifie pas le score du premier passage. Vous pouvez la reprendre depuis l’accueil.",
    ]],
    spaced: ["Retravailler un réflexe", [
      "Lisez la nouvelle situation, choisissez une réponse, puis touchez Valider.",
      "Après le retour, Terminer la révision enregistre votre résultat. La date de la prochaine situation s’affiche dans Vos missions.",
    ]],
  };

  let current = topics.home;
  window.CFPC_HELP = {
    set(topic) {
      current = topics[topic];
      button.hidden = !current;
    },
  };
  button.hidden = false;
  button.addEventListener("click", () => {
    if (!current) return;
    title.textContent = current[0];
    steps.replaceChildren(...current[1].map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    dialog.showModal();
  });
  dialog.addEventListener("close", () => button.focus({preventScroll: true}));
})();
