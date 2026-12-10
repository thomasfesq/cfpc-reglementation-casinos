"use strict";

(() => {
  const root = document.documentElement;
  if (!/^https?:$/.test(location.protocol)) return;
  const offlineStatus = document.querySelector("#statut-hors-ligne");
  const unavailable = "Mode hors connexion indisponible";
  const preparing = "Préparation du hors connexion…";
  offlineStatus.hidden = false;

  function showOfflineStatus(text, ready = false) {
    if (offlineStatus.textContent !== text) offlineStatus.textContent = text;
    offlineStatus.dataset.ready = String(ready);
  }

  if (!window.isSecureContext || !("serviceWorker" in navigator)) {
    showOfflineStatus(unavailable);
    return;
  }

  const workers = navigator.serviceWorker;
  showOfflineStatus(preparing);
  let generation = 0;
  let initialDeadline;

  function checkOfflineStatus() {
    const current = workers.controller;
    if (!current) {
      if (!navigator.onLine) showOfflineStatus(unavailable);
      return;
    }
    clearTimeout(initialDeadline);
    const check = ++generation;
    const channel = new MessageChannel();

    function finish(ready) {
      clearTimeout(deadline);
      channel.port1.close();
      if (check === generation && workers.controller === current) {
        showOfflineStatus(ready ? "Prêt pour le hors connexion" : unavailable, ready);
      }
    }

    const deadline = setTimeout(() => finish(false), 3500);
    channel.port1.onmessage = ({data}) => finish(data?.ready === true);
    try {
      current.postMessage({type: "cfpc:offline-status"}, [channel.port2]);
    } catch {
      finish(false);
    }
  }

  initialDeadline = setTimeout(() => {
    if (!workers.controller) showOfflineStatus(unavailable);
  }, 30000);
  workers.addEventListener("controllerchange", checkOfflineStatus);
  window.addEventListener("online", checkOfflineStatus);
  window.addEventListener("offline", checkOfflineStatus);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkOfflineStatus();
  });

  function watchInstall(worker) {
    if (!worker) return;
    function observe() {
      if (worker.state === "redundant" && !workers.controller) {
        clearTimeout(initialDeadline);
        showOfflineStatus(unavailable);
      }
    }
    worker.addEventListener("statechange", observe);
    observe();
  }

  checkOfflineStatus();
  workers.register("./service-worker.js").then((registration) => {
    watchInstall(registration.installing);
    registration.addEventListener("updatefound", () => watchInstall(registration.installing));
  }).catch((error) => {
    clearTimeout(initialDeadline);
    if (!workers.controller) showOfflineStatus(unavailable);
    console.warn("La mise en cache du quiz est indisponible.", error);
  });

  const {userAgent, userAgentData, maxTouchPoints} = navigator;
  const mobilePlatform = userAgentData?.mobile || userAgentData?.platform === "Android" ||
    /Android|iPhone|iPad|iPod/i.test(userAgent);
  // iPadOS and some Android tablets announce a desktop user agent.
  const desktopModeTablet = maxTouchPoints > 1 && (/Macintosh/i.test(userAgent) ||
    (/Linux x86_64/i.test(userAgent) && window.matchMedia("(pointer: coarse) and (hover: none)").matches));
  if (!mobilePlatform && !desktopModeTablet) return;

  const help = document.querySelector("#aide-installation");
  const standalone = window.matchMedia("(display-mode: standalone)");
  if (standalone.matches || navigator.standalone === true) return;

  root.classList.add("pwa-install-offered");
  let installPrompt;
  let prompting = false;

  function markInstalled() {
    installPrompt = undefined;
    const nextFocus = help.open || document.activeElement?.id === "installer-accueil"
      ? document.querySelector(".quiz-screen--home .screen-actions .primary")
      : null;
    if (help.open) help.close();
    root.classList.remove("pwa-install-offered");
    nextFocus?.focus();
    window.dispatchEvent(new Event("cfpc:appinstalled"));
  }

  standalone.addEventListener?.("change", (event) => {
    if (event.matches) markInstalled();
  });
  window.addEventListener("appinstalled", markInstalled);
  window.addEventListener("beforeinstallprompt", (event) => {
    if (!root.classList.contains("pwa-install-offered")) return;
    event.preventDefault();
    installPrompt = event;
  });

  document.querySelector("#contenu").addEventListener("click", async (event) => {
    const button = event.target.closest("#installer-accueil");
    if (!button || prompting || help.open || !root.classList.contains("pwa-install-offered")) return;

    const prompt = installPrompt;
    if (prompt) {
      installPrompt = undefined;
      prompting = true;
      try {
        await prompt.prompt();
        return;
      } catch {
        // The manual steps remain available if the browser rejects the prompt.
      } finally {
        prompting = false;
      }
    }

    if (button.isConnected && root.classList.contains("pwa-install-offered")) {
      help.showModal();
      help.scrollTop = 0;
    }
  });
})();
