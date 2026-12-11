"use strict";

const scope = self.registration.scope;
const cachePrefix = "cfpc-quiz:" + scope + ":";
const cacheName = cachePrefix + "df94b05cd0a5b4c6";

// Each install verifies the exact bytes of the whole version before activation.
const assets = {
  "assets/carte-salle.webp": "sha256-zsanPv96DW5p3RmsxiiJxAIzo5PCXIRzJQIYrEU6ARo=",
  "assets/cfpc-192.png": "sha256-1EuJdvvVodefsLW68ECZibN8G2Zssqhw0c7C3XwhBAg=",
  "assets/cfpc-512.png": "sha256-72J9mnPo7UEomQD4iZwjplgjJV464ULf0z8mU4BEEUo=",
  "assets/cfpc-maskable-512.png": "sha256-3XzOAgxlLJk2ZNWTo1z6dC9zEELGIHzsqiZmUtPu1f0=",
  "assets/hero-learning.webp": "sha256-t4Js9txrm3ZqidvXcbD4fGxaprunuQpvGvXY+UtbhnM=",
  "assets/roulette-formation.webp": "sha256-fwCf023pK/2GwJDPjL2OUu6RPXtisowOOA9cd5DP6nA=",
  "assets/scenes-a.webp": "sha256-Q3TwzEblMWff1sTkc+8J8SGRfKaL7CkD6wIOvJbp9sc=",
  "assets/scenes-b.webp": "sha256-KbZhQZi/AKUPkVYlK318R9IQ7nm6xHXtZ61ofACrJ3E=",
  "assets/themes.png": "sha256-JnrgiiMZwmdp++qtxiTTOK81v/qNacMPws68/ALp9n0=",
  "assets/work-sans-bold.ttf": "sha256-6DmLIiJaH5cd+bsS+o+53Ux26Aqk1n1FveYOu8bFrYE=",
  "assets/work-sans-regular.ttf": "sha256-oTHnAis07xlQqda92hb11FCcwf4a9ZkaRVL+vSpAJ+U=",
  "atelier-cas.js?v=673f8f1ea473": "sha256-Zz+PHqRzhEhFEYYUFTek5eG3Ts5qhrKt5DTun1M3mWI=",
  "atelier.css?v=3d701f1d4dab": "sha256-PXAfHU2ruq/atng1QipfQ0PjrCz5XMh5P/T+89idXSY=",
  "carnet-cas.js?v=7d90af204936": "sha256-fZCvIEk2vzvYpBMCAjgqBfT+JgZYe+GoPoFD4ApbIvQ=",
  "carnet.css?v=c74860e0a6de": "sha256-x0hg4KbedOJhAnFhR6fIC/1EVppAucBtbIR9nnYq+L0=",
  "experience.css?v=ebf142ebf452": "sha256-6/FC6/RS2hd4vhyTKK9x+vZ3FKaRvhFUpiov9zbz0rE=",
  "experience.js?v=c9d0be609b79": "sha256-ydC+YJt507Fb3WKFZoV1OnlJ1Xwd8GiJycnYPpp5jWU=",
  "histoires.js?v=a52646a95c1b": "sha256-pSZGqVwbkOLxh6Y1UEDBTQtBgJ9xgt3CMoPBQ0qa0cA=",
  "index.html": "sha256-CLRoCHad2FrkEV1uxaKwFjciUh/ASMTbV0XQbrvBCe0=",
  "installation.js?v=ce0505be49cc": "sha256-zgUFvknMSg+6AuCvwGV2oxW2/D5GNKMNhwX63J1+wbc=",
  "jeu.css?v=1aaaba0b2c5d": "sha256-Gqq6Cyxd4m9qCalBGlABtmz/o85nKacqnXab4k94feM=",
  "manifest.webmanifest": "sha256-9vdtJ0uShf4J5tHizu8495bxrFer/ryNT9X/tGxmzbk=",
  "missions.js?v=1985e5ce2592": "sha256-GYXlziWS3wtbT0x5n0n1E2wZRwbUB5xbAFYqrcmFG4g=",
  "parcours.css?v=d037b6d45264": "sha256-0De21FJkn2ykhi5KfDM4KLZ3F9/JXGtwrC29ko2HA68=",
  "pictos.js?v=cb01fc64d5a5": "sha256-ywH8ZNWlYIRHomodRdeLX0mWaGvC3OpnZreMxAB0mFo=",
  "questions.js?v=0781c554cb30": "sha256-B4HFVMswi2Mn1DP9WZunu1t4A5+2LaLgKOXD1lXRCMo=",
  "quiz-jeu.js?v=988bfde46231": "sha256-mIv95GIxFmT9/WNX+a/WkCce2OIVSVpZmiJf6sG7Edw=",
  "styles.css?v=95cb76a0b49e": "sha256-lct2oLSevG6fhivJ+f7dkHD8XV4xBYiNd4Q8p/NFQcs=",
  "terrain.js?v=f3f33cabd76c": "sha256-8/M8q9dsLELyyTLALWyg802LBnbKzHj1vIeiOA71lrM=",
  "mobile.css?v=01a36fe7c768": "sha256-AaNv58doK61mjZVWpmDgIZ32PWdq81yRCkcbB6YOyIk=",
  "pilote.css?v=e461cf8bc1ee": "sha256-5GHPi8Huib0XgmJAgd1Oxde2DwPI9Wz385mbr3x5Wtc=",
  "pilote-cas.js?v=982c9bda7389": "sha256-mCyb2nOJkSoPPnSC/LaG1jXPaGhJ3+CRRr78mZrkgV8=",
  "pilote.js?v=dcd48002fdb1": "sha256-3NSAAv2xst2n3XAs9wUXn+yAp7joTgQYOip1j/cKzas=",
  "aide.js?v=874c2bffab3b": "sha256-h0wr/6s7408PMPX0udZaohS21saNxYSFoR77W4vyHhY="
};
const urls = new Map(Object.entries(assets).map(([path, integrity]) =>
  [new URL(path, scope).href, integrity]));
const entry = new URL("index.html", scope).href;

async function previousCaches() {
  const keys = await caches.keys();
  return keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName &&
    /^[a-f0-9]{16}$/.test(key.slice(cachePrefix.length)));
}

async function fetchVerified(url, integrity) {
  const response = await fetch(url, { integrity, cache: "no-store", mode: "same-origin" });
  if (!response.ok) throw new Error("Ressource CFPC indisponible : " + url);
  const digest = await crypto.subtle.digest("SHA-256", await response.clone().arrayBuffer());
  const actual = "sha256-" + btoa(String.fromCharCode(...new Uint8Array(digest)));
  if (actual !== integrity) throw new Error("Empreinte CFPC différente : " + url);
  return response;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const entries = await Promise.all(Array.from(urls, async ([url, integrity]) =>
      [url, await fetchVerified(url, integrity)]));
    try {
      const cache = await caches.open(cacheName);
      for (const [url, response] of entries) await cache.put(url, response);
    } catch (error) {
      await caches.delete(cacheName).catch(() => {});
      throw error;
    }
    // The next launch can use the verified version even if the network is already gone.
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Keep the active predecessor and any version that was already waiting in an older client.
    const keys = await previousCaches();
    await Promise.allSettled(keys.slice(0, -2).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const reply = event.ports[0];
  if (!reply || event.data?.type !== "cfpc:offline-status") return;
  event.waitUntil((async () => {
    let ready = false;
    try {
      if (await caches.has(cacheName)) {
        const cache = await caches.open(cacheName);
        const stored = new Set((await cache.keys()).map(({url}) => url));
        ready = Array.from(urls.keys()).every((url) => stored.has(url));
      }
    } finally {
      reply.postMessage({ready});
    }
  })().catch(() => {}));
});

async function previousAsset(url) {
  for (const name of (await previousCaches()).reverse()) {
    const response = await caches.match(url, {cacheName: name});
    if (response) return response;
  }
  return Response.error();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  const isEntry = request.mode === "navigate" && (path === scope || path === entry);
  const key = isEntry ? entry : url.href;
  const integrity = urls.get(key);
  if (!integrity) {
    // A tab opened under the previous worker may still ask for an exact versioned asset.
    if (url.href.startsWith(scope) && /\.(?:css|js)$/.test(url.pathname) &&
        /^\?v=[a-f0-9]{12}$/.test(url.search)) {
      event.respondWith(previousAsset(url.href));
    }
    return;
  }

  event.respondWith((async () => {
    let stored;
    try {
      const cache = await caches.open(cacheName);
      stored = await cache.match(key);
    } catch {
      // The same integrity check also applies when Cache Storage is unavailable.
    }
    return stored ?? fetchVerified(key, integrity);
  })());
});
