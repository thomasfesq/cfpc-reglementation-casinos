"use strict";

(() => {
  const data = window.CFPC_PILOT_DATA;
  if (!data) return;
  const day = 86400000;
  const reviewDays = [1, 3, 7];
  const storageKey = "cfpc-pilote:v1:" + location.pathname.replace(/(?:index\.html)?$/, "");

  function node(tag, className = "", text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function button(label, style, action) {
    const control = node("button", "button " + style, label);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  }

  function defaultState() {
    return {story: [], revealed: false, draft: null, best: 0, review: null,
      reviewDraft: null, observation: [], observationChecked: false, observed: false,
      observationDraft: null, observationFeedback: null};
  }

  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(storageKey));
      if (!record || !Array.isArray(record.story) || record.story.length > 3 ||
          !record.story.every((index) => index === 0 || index === 1) ||
          !Array.isArray(record.observation) ||
          !record.observation.every((index) => Number.isInteger(index) && index >= 0 && index < 4) ||
          ![record.draft, record.reviewDraft, record.observationDraft, record.observationFeedback]
            .every((index) => index === null || index === 0 || index === 1) ||
          (record.review && (![0, 1, 2, 3].includes(record.review.index) ||
            ![null, 0, 1].includes(record.review.feedback) ||
            (record.review.index < reviewDays.length && !Number.isFinite(record.review.due))))) {
        return defaultState();
      }
      return {...defaultState(), ...record};
    } catch {
      return defaultState();
    }
  }

  const stateGroups = [
    ["story", "revealed", "draft", "best"],
    ["review", "reviewDraft"],
    ["observation", "observationChecked", "observed", "observationDraft", "observationFeedback"],
  ];
  const equal = (first, second) => JSON.stringify(first) === JSON.stringify(second);
  let state = read();
  let intended = structuredClone(state);
  let generation = 0;
  let persistenceFailed = false;
  let view = "home";
  let listMode = false;
  let content;
  let actions;
  let storageStatus;

  function storageMessage(text = "") {
    if (!storageStatus) return;
    storageStatus.textContent = text;
    storageStatus.hidden = !text;
  }

  function write(afterSave = () => {}) {
    if (persistenceFailed) return afterSave();
    const before = intended;
    const next = structuredClone(state);
    const changed = stateGroups.filter((group) => group.some((key) => !equal(before[key], next[key])));
    intended = next;
    if (changed.length === 0) return afterSave();
    storageMessage("Enregistrement de la progression…");
    const writing = generation;
    function commit() {
      if (writing !== generation || persistenceFailed) return;
      const latest = read();
      const touched = changed.flat();
      const conflict = touched.some((key) =>
        !equal(latest[key], before[key]) && !equal(latest[key], next[key]));
      if (conflict) {
        generation += 1;
        state = latest;
        intended = structuredClone(state);
        if (content.isConnected) {
          storageMessage("Cette activité a avancé dans un autre onglet. La progression enregistrée a été récupérée.");
          render(false);
        }
        return;
      }
      for (const key of touched) latest[key] = next[key];
      try {
        localStorage.setItem(storageKey, JSON.stringify(latest));
      } catch {
        persistenceFailed = true;
        storageMessage("La progression ne peut pas être enregistrée sur cet appareil.");
        afterSave();
        return;
      }
      if (intended === next) {
        for (const key of Object.keys(latest)) {
          if (!touched.includes(key)) state[key] = latest[key];
        }
        intended = structuredClone(state);
        storageMessage();
        afterSave();
      }
    }
    const locks = navigator.locks;
    if (!locks) {
      commit();
      return;
    }
    let started = false;
    locks.request(storageKey, () => {
      started = true;
      commit();
    }).catch((error) => {
      if (!started) commit();
      else console.error(error);
    });
  }

  function saveScreen(next = view) {
    for (const control of actions.querySelectorAll("button")) control.disabled = true;
    const origin = view;
    write(() => {
      if (content.isConnected && view === origin) go(next);
    });
  }

  function currentScene() {
    let id = "start";
    const path = [];
    for (const index of state.story) {
      const scene = data.scenes[id];
      const choice = scene?.choices[index];
      if (!choice) break;
      path.push({scene, choice});
      id = choice.next;
    }
    return {scene: data.scenes[id], last: path.at(-1), path};
  }

  function queueReview() {
    if (!state.review || state.review.index >= reviewDays.length) {
      state.review = {index: 0, due: Date.now() + day, hits: 0, feedback: null};
    }
  }

  function heading(title, copy) {
    const titleNode = node("h1", "pilot-title", title);
    titleNode.tabIndex = -1;
    content.append(titleNode);
    if (copy) content.append(node("p", "pilot-lead", copy));
  }

  function details(label, text) {
    const disclosure = node("details", "pilot-details");
    disclosure.append(node("summary", "", label), node("p", "", text));
    return disclosure;
  }

  function choices(question, options, selected, select, submit) {
    const field = node("fieldset", "pilot-choices");
    field.append(node("legend", "", question));
    const validate = button("Valider", "primary", submit);
    validate.disabled = selected === null;
    for (const [index, option] of options.entries()) {
      const label = node("label", "pilot-choice");
      const input = node("input");
      input.type = "radio";
      input.name = "pilot-choice";
      input.checked = selected === index;
      input.addEventListener("change", () => {
        select(index);
        validate.disabled = true;
        write(() => { validate.disabled = false; });
      });
      label.append(input, node("span", "", option.label));
      field.append(label);
    }
    content.append(field);
    actions.append(validate);
  }

  function card(title, description, label, action) {
    const section = node("section", "pilot-card");
    section.append(node("h2", "", title), node("p", "", description));
    if (action) section.append(button(label, "secondary", action));
    content.append(section);
  }

  function go(next) {
    view = next;
    render();
  }

  function home() {
    heading("Vos missions", "Choisissez une mission, puis retrouvez ici les réflexes à revoir.");
    const current = currentScene();
    const inProgress = state.story.length > 0 && (current.scene || state.revealed);
    const draft = state.draft !== null || inProgress;
    const step = Math.min(state.story.length + (state.revealed ? 0 : 1), 3);
    const remaining = 4 - step;
    const estimate = "environ " + remaining + (remaining === 1 ? " min restante" : " min restantes");
    const status = draft ? "Décision " + step + "/3 · " + estimate
      : state.best ? "Mission terminée · Explorez l’autre branche." : "3 décisions · environ 3 min";
    card("Un écart à la clôture", status, draft ? "Reprendre la mission" : "Jouer la mission", () => {
      if (!draft) {
        state.story = [];
        state.revealed = false;
        state.draft = null;
        write();
      }
      go("story");
    });
    card("La ronde de surveillance", state.observed ? "Terminée · À rejouer à tout moment." : "Observer la salle et organiser les vérifications · 2 min",
      state.observed ? "Rejouer la ronde" : "Ouvrir la ronde", () => {
        if (state.observed && state.observationFeedback !== null) {
          state.observation = [];
          state.observationChecked = false;
          state.observationDraft = null;
          state.observationFeedback = null;
          write();
        }
        go("observation");
      });
    const review = state.review;
    if (!review) {
      card("Révisions programmées", "Une situation différente sera proposée après une décision à revoir.");
    } else if (review.index >= reviewDays.length) {
      card("Révisions programmées", review.hits + " / " + reviewDays.length + " révisions réussies.");
    } else if (review.feedback !== null || review.due <= Date.now()) {
      card("Révisions programmées", "Votre révision est disponible · environ 2 min", "Ouvrir la révision", () => go("review"));
    } else {
      const next = new Intl.DateTimeFormat("fr-FR", {dateStyle: "long", timeStyle: "short"}).format(review.due);
      card("Révisions programmées", "Prochaine situation : " + next + ".");
    }
    const switchProfile = node("a", "pilot-standard-link", "Ouvrir le parcours principal");
    switchProfile.href = location.pathname;
    content.append(switchProfile);
  }

  function story() {
    const {scene, last, path} = currentScene();
    if (state.revealed && last) {
      const {choice} = last;
      heading(choice.correct ? "Le bon réflexe" : "À revoir");
      const reflex = last.scene.choices.find((option) => option.correct);
      content.append(node("p", "pilot-callout", (choice.correct ? "" : "Le bon réflexe : ") + reflex.label),
        node("p", "pilot-lead", choice.consequence));
      const explanation = details("Pourquoi ?", choice.why);
      const link = node("a", "", "Pour aller plus loin · Comptabilité des jeux de table (art. 69)");
      link.href = "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000027149535";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      explanation.append(link);
      content.append(explanation);
      actions.append(button("Continuer", "primary", () => {
        state.revealed = false;
        saveScreen();
      }));
      return;
    }
    if (!scene) {
      heading("Fin de service", "Vous avez suivi les conséquences de vos trois décisions.");
      content.append(node("p", "pilot-callout",
        "Le réflexe à retenir : transmettre les faits vérifiés, signaler les éléments à confirmer et conserver ce qui permet de reprendre le dossier."));
      const decisions = node("details", "pilot-details");
      decisions.append(node("summary", "", "Vos décisions et leurs conséquences"));
      for (const {scene: step, choice} of path) {
        decisions.append(node("h2", "", step.title), node("p", "", choice.label + " · " + choice.consequence));
      }
      content.append(decisions);
      if (state.review && state.review.index < reviewDays.length) {
        content.append(node("p", "pilot-lead", "Votre prochaine révision apparaît dans Vos missions."));
      }
      actions.append(button("Rejouer la mission", "primary", () => {
        state.story = [];
        state.draft = null;
        saveScreen();
      }));
      return;
    }
    heading(scene.title, scene.context);
    if (state.story.length === 0) {
      const documents = node("details", "pilot-details");
      documents.append(node("summary", "", "Consulter les pièces du dossier"));
      for (const item of data.documents) {
        documents.append(node("h2", "", item.title), node("p", "", item.text));
      }
      content.append(node("p", "pilot-callout", data.intro), documents);
    }
    choices(scene.question, scene.choices, state.draft, (index) => { state.draft = index; }, () => {
      const choice = scene.choices[state.draft];
      state.story.push(state.draft);
      state.best = Math.max(state.best, state.story.length === 3 ? 1 : 0);
      state.draft = null;
      state.revealed = true;
      if (!choice.correct) queueReview();
      saveScreen();
    });
  }

  function observation() {
    const round = data.observation;
    if (state.observationFeedback !== null) {
      const choice = round.choices[state.observationFeedback];
      heading(choice.correct ? "Vérifications bien ordonnées" : "Vérifications à réordonner", choice.why);
      actions.append(button("Retour aux missions", "primary", () => go("home")));
      return;
    }
    if (state.observationChecked) {
      heading("Dans quel ordre vérifier ?");
      const feedback = node("ul", "pilot-observation-feedback");
      for (const [index, target] of round.elements.entries()) {
        const selected = state.observation.includes(index);
        const status = target.expected ? (selected ? "Bien repéré" : "À repérer") :
          (selected ? "À écarter" : "Correctement écarté");
        feedback.append(node("li", "", status + " · " + target.label + ". " + target.feedback));
      }
      const disclosure = node("details", "pilot-details");
      disclosure.append(node("summary", "", "Voir le retour sur vos observations"), feedback);
      disclosure.open = true;
      content.append(disclosure);
      choices(round.question, round.choices, state.observationDraft, (index) => { state.observationDraft = index; }, () => {
        const missed = round.elements.some((target, index) => target.expected !== state.observation.includes(index));
        if (missed || !round.choices[state.observationDraft].correct) queueReview();
        state.observationFeedback = state.observationDraft;
        state.observed = true;
        saveScreen();
      });
      return;
    }
    heading("La ronde de surveillance", round.intro);
    const mode = button(listMode ? "Voir le plan" : "Afficher en liste", "secondary pilot-mode", () => {
      listMode = !listMode;
      render();
      content.querySelector(".pilot-mode").focus();
    });
    const plan = node("div", listMode ? "pilot-zones is-list" : "pilot-zones");
    plan.setAttribute("role", "group");
    plan.setAttribute("aria-label", listMode ? "Points à examiner" : "Plan simplifié de la salle");
    const continueButton = button("Vérifier mes observations", "primary", () => {
      state.observationChecked = true;
      saveScreen();
    });
    continueButton.disabled = state.observation.length === 0;
    const symbols = ["Admission en salle", "Roulette française", "Surveillance et contrôle", "arrow-right"];
    for (const [index, target] of round.elements.entries()) {
      const label = node("label", "pilot-zone");
      const input = node("input");
      input.type = "checkbox";
      input.checked = state.observation.includes(index);
      input.addEventListener("change", () => {
        state.observation = input.checked ? [...state.observation, index] : state.observation.filter((value) => value !== index);
        continueButton.disabled = true;
        write(() => { continueButton.disabled = state.observation.length === 0; });
      });
      const description = node("span", "pilot-zone-text");
      const title = node("strong", "pilot-zone-title", target.label);
      const symbol = window.CFPC_PICTOS?.create(symbols[index]);
      if (symbol) title.prepend(symbol);
      description.append(title, node("span", "", target.description));
      label.append(input, description);
      plan.append(label);
    }
    content.append(mode, plan);
    actions.append(continueButton);
  }

  function review() {
    const current = state.review;
    if (!current || current.index >= reviewDays.length || (current.feedback === null && current.due > Date.now())) {
      go("home");
      return;
    }
    const question = data.reviews[current.index];
    if (current.feedback !== null) {
      const choice = question.choices[current.feedback];
      heading(choice.correct ? "Réflexe retrouvé" : "Réflexe à retravailler", choice.why);
      actions.append(button("Terminer la révision", "primary", () => {
        const delay = reviewDays[current.index + 1] - reviewDays[current.index];
        current.hits += Number(choice.correct);
        current.index += 1;
        current.feedback = null;
        current.due = Number.isFinite(delay) ? Date.now() + delay * day : null;
        state.reviewDraft = null;
        saveScreen("home");
      }));
      return;
    }
    heading("Révision programmée", "Révision " + (current.index + 1) + " sur " + reviewDays.length);
    choices(question.question, question.choices, state.reviewDraft, (index) => { state.reviewDraft = index; }, () => {
      current.feedback = state.reviewDraft;
      saveScreen();
    });
  }

  function render(focus = true) {
    const topic = {
      home: "extra",
      story: state.revealed ? "missionFeedback" : currentScene().scene ? "story" : "missionResult",
      observation: state.observationFeedback !== null ? "roundResult" : state.observationChecked ? "roundOrder" : "round",
      review: state.review?.feedback != null ? "reviewFeedback" : "spaced",
    }[view];
    window.CFPC_HELP?.set(topic);
    content.replaceChildren();
    actions.replaceChildren();
    ({home, story, observation, review})[view]();
    content.scrollTop = 0;
    if (focus) content.querySelector("h1")?.focus({preventScroll: true});
  }

  window.CFPC_PILOT = {
    mount(container, goBack, focus) {
      if (!persistenceFailed) state = read();
      intended = structuredClone(state);
      view = "home";
      const shell = node("section", "pilot-shell");
      const nav = node("div", "pilot-nav");
      const back = button("← Accueil de la formation", "text", goBack);
      const menu = button("Vos missions", "text", () => go("home"));
      nav.append(back, menu);
      content = node("div", "pilot-content");
      actions = node("div", "pilot-actions");
      storageStatus = node("p", "pilot-storage", "La progression ne peut pas être enregistrée sur cet appareil.");
      storageStatus.hidden = !persistenceFailed;
      storageStatus.setAttribute("role", "status");
      shell.append(nav, content, storageStatus, actions);
      container.replaceChildren(shell);
      render(focus);
    },
  };
})();
