let deferredInstallPrompt;

const installButton = document.getElementById("install-app");

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone === true;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function showInstallGuide() {
  document.querySelector(".ios-install-guide")?.remove();
  const guide = document.createElement("div");
  guide.className = "ios-install-guide";
  guide.setAttribute("role", "dialog");
  guide.setAttribute("aria-modal", "true");
  const instructions = isIos()
    ? "Dans Safari, appuyez sur <b>Partager</b>, puis sur <b>Sur l’écran d’accueil</b>."
    : /android/i.test(navigator.userAgent)
      ? "Ouvrez le menu de votre navigateur, puis choisissez <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>."
      : "Utilisez le menu de votre navigateur et choisissez <b>Installer Dishelp</b> ou <b>Créer un raccourci</b>.";
  guide.innerHTML = `
    <button type="button" class="ios-install-close" aria-label="Fermer">×</button>
    <strong>Installer Dishelp</strong>
    <p>${instructions}</p>
  `;
  document.body.appendChild(guide);
  guide.querySelector(".ios-install-close")?.addEventListener("click", () => guide.remove());
}

if (isStandalone() && installButton) {
  installButton.hidden = true;
  document.body.classList.add("standalone-app");
} else if (installButton) {
  installButton.hidden = false;
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(console.error);
  });
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton) installButton.hidden = false;
});

if (installButton) {
  installButton.addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (!isStandalone()) installButton.hidden = false;
      return;
    }
    showInstallGuide();
  });
}

window.addEventListener("appinstalled", () => {
  if (installButton) installButton.hidden = true;
});

function refreshNotificationControls() {
  const status = document.getElementById("notification-status");
  const enableButton = document.getElementById("enable-notifications");
  const disableButton = document.getElementById("disable-notifications");
  const testButton = document.getElementById("test-notification");
  if (!status || !enableButton || !disableButton || !testButton) return;

  const supported = "Notification" in window && "serviceWorker" in navigator;
  const enabled = localStorage.getItem("dishelp_notifications_enabled") === "true";
  if (!supported) {
    status.textContent = "Les notifications ne sont pas prises en charge par ce navigateur.";
  } else if (Notification.permission === "denied") {
    status.textContent = "Notifications bloquées dans les réglages du navigateur.";
  } else if (enabled && Notification.permission === "granted") {
    status.textContent = "Notifications activées.";
  } else {
    status.textContent = "Notifications désactivées.";
  }

  enableButton.disabled = !supported || (enabled && Notification.permission === "granted");
  disableButton.disabled = !enabled;
  testButton.disabled = !supported || !enabled || Notification.permission !== "granted";
}

document.addEventListener("click", async event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (target.closest("#enable-notifications")) {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) return;
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      localStorage.setItem("dishelp_notifications_enabled", "true");
    }
    refreshNotificationControls();
  }

  if (target.closest("#disable-notifications")) {
    localStorage.setItem("dishelp_notifications_enabled", "false");
    refreshNotificationControls();
  }

  if (target.closest("#test-notification")) {
    if (localStorage.getItem("dishelp_notifications_enabled") !== "true" || Notification.permission !== "granted") return;
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification("Dishelp", {
      body: "Les notifications sont prêtes.",
      icon: "./assets/icons/icon-192.png",
      badge: "./assets/icons/icon-192.png",
      data: { url: new URL("./", document.baseURI).href }
    });
  }
});

document.addEventListener("DOMContentLoaded", refreshNotificationControls);
document.addEventListener("click", event => {
  if (event.target instanceof Element && event.target.closest('[data-target="profile"]')) {
    refreshNotificationControls();
  }
});
