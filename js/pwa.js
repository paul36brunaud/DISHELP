let deferredInstallPrompt;

const installButton = document.getElementById("install-app");

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function showIosInstallGuide() {
  const guide = document.createElement("div");
  guide.className = "ios-install-guide";
  guide.setAttribute("role", "dialog");
  guide.setAttribute("aria-modal", "true");
  guide.innerHTML = `
    <button type="button" class="ios-install-close" aria-label="Fermer">×</button>
    <strong>Installer Dishelp</strong>
    <p>Appuyez sur <b>Partager</b>, puis sur <b>Sur l’écran d’accueil</b>.</p>
  `;
  document.body.appendChild(guide);
  guide.querySelector(".ios-install-close")?.addEventListener("click", () => guide.remove());
}

if (isStandalone() && installButton) {
  installButton.hidden = true;
  document.body.classList.add("standalone-app");
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(console.error);
  });
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const installButton = document.getElementById("install-app");
  if (installButton) installButton.hidden = false;
});

if (installButton) {
  if (!isStandalone()) {
    if (isIos()) installButton.hidden = false;
  }

  installButton.addEventListener("click", async () => {
    if (isIos()) {
      showIosInstallGuide();
      return;
    }

    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  if (installButton) installButton.hidden = true;
});
