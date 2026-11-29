// --- Sélecteurs principaux ---
const buttons = document.querySelectorAll(".menu-btn");
const content = document.getElementById("content");

function updateBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;
  const scrollPosition = Math.max(window.scrollY, document.documentElement.scrollTop, content?.scrollTop || 0);
  button.hidden = scrollPosition < 320
    || document.body.classList.contains("menu-open")
    || document.body.classList.contains("modal-open");
}

function initBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  content?.addEventListener("scroll", updateBackToTop, { passive: true });
  button.addEventListener("click", () => {
    content?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  updateBackToTop();
}

// --- Données stockées ---
function safeParse(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function safeParseObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

let pantry = safeParse("dishelp_pantry");
let favorites = safeParse("dishelp_favorites");
let fruitList = safeParse("dishelp_fruitList");
let vegList = safeParse("dishelp_vegList");
let currentRecipeFilter = null;
let recipeTypeFilter = localStorage.getItem("dishelp_recipe_type") || "all";
let currentPantryView = "pantry";

// --- Pages ---
const pages = {
home: `
  <h2 class="home-title">🍽️ Bienvenue sur Dishelp</h2>
  <p id="intro-text" class="home-subtitle">
    Découvrez des recettes adaptées à vos goûts et à votre garde-manger.
  </p>

  <div id="home-daily-menu"></div>
`,


  favorites: `
    <h2>❤️ Mes favoris</h2>
    <div id="fav-list"></div>
  `,

  recipes: `
    <div class="recipe-heading">
      <h2 id="recipe-title">📚 Recettes</h2>
      <div class="recipe-search">
        <input type="search" id="recipe-search-input" placeholder="Rechercher un plat..." aria-label="Rechercher une recette" />
        <span class="search-icon" aria-hidden="true">🔍</span>
      </div>
    </div>
    <p id="recipe-count" class="recipe-count" aria-live="polite"></p>
    <div id="recipe-list" class="home-menus"></div>
    <p id="recipe-empty" class="recipe-empty hidden" aria-live="polite"></p>
  `,

  pantry: `
    <h2>🧺 Mon garde-manger</h2>
    <div class="pantry-view-tabs" role="tablist" aria-label="Contenu du garde-manger">
      <button type="button" class="pantry-view-btn active" id="pantry-tab" role="tab" aria-selected="true" aria-controls="pantry-panel" data-pantry-view="pantry">Garde-manger</button>
      <button type="button" class="pantry-view-btn" id="shopping-tab" role="tab" aria-selected="false" aria-controls="shopping-panel" data-pantry-view="shopping">Courses <span class="shopping-count" id="shopping-count"></span></button>
    </div>
    <section id="pantry-panel" role="tabpanel" aria-labelledby="pantry-tab">
      <div class="pantry-input">
        <input id="ing-input" type="text" list="ingredient-options" placeholder="Ajouter un ingrédient..." />
        <datalist id="ingredient-options"></datalist>
        <button id="add-ing" type="button"></button>
        <button id="clear-pantry" class="clear-btn">VIDER</button>
      </div>
      <ul id="ing-list"></ul>
    </section>
    <section id="shopping-panel" role="tabpanel" aria-labelledby="shopping-tab" hidden>
      <p class="shopping-intro">Les ingrédients déjà présents dans ton garde-manger ne sont pas ajoutés.</p>
      <div id="shopping-list"></div>
    </section>
  `,


  profile: `
    <h2 class="title-profile">Mon Profil</h2>

    <div class="profile-card">

      <div class="profile-photo">
        <div class="photo-circle">👤</div>
      </div>

      <form id="profile-form" class="profile-form">

        <div class="profile-section">
          <label class="section-label">⚠️ Allergènes :</label>
          <select id="allergens" multiple class="profile-select">
            <option value="Arachides">Arachides</option>
            <option value="Fruits à coque">Fruits à coque</option>
            <option value="Œufs">Œufs</option>
            <option value="Lait">Lait</option>
            <option value="Poissons">Poissons</option>
            <option value="Crustacés">Crustacés</option>
            <option value="Mollusques">Mollusques</option>
            <option value="Blé">Blé</option>
            <option value="Gluten">Gluten</option>
            <option value="Soja">Soja</option>
            <option value="Sésame">Sésame</option>
            <option value="Moutarde">Moutarde</option>
            <option value="Sulfites">Sulfites</option>
          </select>
        </div>

        <div class="profile-section">
          <label class="section-label">🍎 Fruits :</label>
          <div class="small-input-row">
            <input type="text" id="fruits" placeholder="Ajouter un fruit" class="profile-input" />
            <button type="button" id="add-fruit" class="add-small"></button>
          </div>
          <ul id="fruit-list" class="list-box"></ul>
        </div>

        <div class="profile-section">
          <label class="section-label">🥕 Légumes :</label>
          <div class="small-input-row">
            <input type="text" id="vegetables" placeholder="Ajouter un légume" class="profile-input" />
            <button type="button" id="add-veg" class="add-small"></button>
          </div>
          <ul id="veg-list" class="list-box"></ul>
        </div>

        <div class="profile-section" aria-labelledby="notification-label">
          <span id="notification-label" class="section-label">Notifications :</span>
          <p id="notification-status" class="notification-status" role="status">Vérification de la disponibilité...</p>
          <div class="notification-controls">
            <button type="button" id="enable-notifications">Activer</button>
            <button type="button" id="disable-notifications">Désactiver</button>
            <button type="button" id="test-notification">Tester</button>
          </div>
        </div>

        <button type="submit" class="profile-btn">💾 Enregistrer</button>
      </form>

      <div id="profile-summary" class="profile-summary"></div>
    </div>
  `
};

// --- Navigation ---
function showPage(target, filter = null) {
  const filterButton = document.getElementById("toggleBtn");
  if (filterButton) document.body.append(filterButton);

  if (target === "shopping") {
    target = "pantry";
    currentPantryView = "shopping";
  } else if (target === "pantry") {
    currentPantryView = "pantry";
  }

  if (target !== "recipes") {
    currentRecipeFilter = null;
  } else {
    currentRecipeFilter = filter;
  }

  content.innerHTML = pages[target] || "<p>Page introuvable.</p>";
  content.scrollTop = 0;
  window.scrollTo(0, 0);

  if (target === "recipes" && filterButton) {
    document.querySelector(".recipe-heading")?.append(filterButton);
  }

  const introText = document.getElementById("intro-text");
  if (introText && (target === "home" || target === "pantry" || target === "favorites")) {
    if (!introText.classList.contains("interacted")) {
      introText.style.display = "block";
    }
  }

  buttons.forEach(btn => btn.classList.remove("active"));
  const navToggle = document.querySelector("[data-nav-toggle]");
  if (navToggle) {
    const isRecipePage = target === "recipes";
    navToggle.dataset.target = isRecipePage ? "home" : "recipes";
    navToggle.textContent = isRecipePage ? "Accueil" : "Recettes";
    navToggle.classList.toggle("active", isRecipePage);
  }
  if (target !== "home" && target !== "recipes") {
    const activeBtn = document.querySelector(`.menu-btn[data-target="${target}"]`);
    if (activeBtn) activeBtn.classList.add("active");
  }

  if (target === "pantry") {
    renderPantry();
    setPantryView(currentPantryView, false);
  }
  if (target === "favorites") renderFavorites();
  if (target === "profile") initProfile();
  if (target === "recipes") {
    renderRecipes(currentRecipeFilter);
  }
  if (target === "home") renderHomeDailyMenu();
  updateBackToTop();

  const toggleBtn = document.getElementById("toggleBtn");
  const sideMenu = document.getElementById("menu");

  if (toggleBtn && sideMenu) {
    toggleBtn.style.display = target === "recipes" ? "flex" : "none";

    sideMenu.classList.remove("open");
    sideMenu.setAttribute("aria-hidden", "true");
    sideMenu.inert = true;
    document.body.classList.remove("menu-open");
    toggleBtn.innerHTML = '<span aria-hidden="true">≡</span><span>Filtrer</span>';
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Ouvrir les filtres de recettes");

    // ✅ Spécifique accueil seulement
    if (target === "home") {
      initHome();
      initHomeMenus();
    }

    renderBurgerMenu();
  }
}

function renderHomeDailyMenu() {
  const container = document.getElementById("home-daily-menu");
  if (!container) return;

  const menu = generateDailyMenu();
  if (menu.error) {
    container.innerHTML = `
      <div class="home-daily-card">
        <div class="home-daily-card-top">
          <span class="home-daily-badge">Recette du jour</span>
        </div>
        <p class="warning-text">${menu.error}</p>
      </div>
    `;
    return;
  }

  const people = getBurgerSettings().people;
  const estimatedCost = getEstimatedRecipeCost(menu.recipe, people);
  container.innerHTML = `
    <div class="home-daily-card">
      <div class="home-daily-card-top">
        <span class="home-daily-badge">Recette du jour</span>
        <span class="home-daily-time">⏱ ${menu.recipe.time} min</span>
        <span class="home-daily-time">${formatDifficulty(menu.recipe)}</span>
        <span class="home-daily-servings">Pour ${people} personnes</span>
        <span class="home-daily-time">Budget estimé : ${estimatedCost.toFixed(2).replace(".", ",")} €</span>
      </div>
      <h3>${menu.recipe.name}</h3>
      ${renderAllergenWarning(menu.recipe)}
      <p class="home-daily-ingredients">${menu.recipe.ingredients.join(", ")}</p>
      <div class="home-daily-actions">
        <button type="button" class="home-daily-view">Voir la recette du jour</button>
      </div>
    </div>
  `;

  container.querySelector(".home-daily-view").addEventListener("click", () => {
    renderRecipeModal(menu.recipe);
  });
}

function renderRecipeModal(recipe) {
  if (!recipe) return;
  closeRecipeModal();

  const initialPeople = getBurgerSettings().people || 2;
  const pantryStatus = getPantryStatus(recipe);

  const modal = document.createElement("div");
  modal.id = "recipe-modal";
  modal.dataset.recipe = recipe.name;
  modal.className = "recipe-modal";
  modal.innerHTML = `
    <div class="recipe-modal-backdrop"></div>
    <div class="recipe-modal-panel" role="dialog" aria-modal="true" aria-label="Détails de la recette">
      <div class="recipe-modal-header">
        <div>
          <span class="recipe-detail-pill">Recette</span>
          <h3>${recipe.name}</h3>
        </div>
        <button type="button" class="recipe-modal-close" aria-label="Fermer la recette">✕</button>
      </div>
      <div class="recipe-detail-meta">
        <span>Préparation : ${recipe.prepTime} min</span>
        <span>Cuisson : ${recipe.cookTime} min</span>
        <span>Total : ${recipe.time} min</span>
        ${formatDifficultyStars(recipe)}
        <span id="modalPeopleMeta">Pour ${initialPeople} personnes</span>
      </div>
      ${renderAllergenWarning(recipe)}
      <div class="recipe-servings-control">
        <label for="modalPeopleRange">Nombre de personnes</label>
        <div class="recipe-servings-input">
          <input id="modalPeopleRange" type="range" min="1" max="10" value="${initialPeople}">
          <span id="modalPeopleValue">${initialPeople}</span>
        </div>
      </div>
      <p class="recipe-cost-estimate" id="recipe-cost-estimate">Budget estimé : ${getEstimatedRecipeCost(recipe, initialPeople).toFixed(2).replace(".", ",")} € au total, soit ${recipe.estimatedCostPerPerson.toFixed(2).replace(".", ",")} € / personne</p>
      <p class="pantry-status pantry-status-${pantryStatus.kind}">${pantryStatus.label}</p>
      <div class="recipe-tags">${(recipe.tags || []).map(tag => `<span class="recipe-tag">${tag}</span>`).join("")}</div>
      <div class="recipe-section">
        <h4>Ingrédients</h4>
        <ul class="recipe-ingredients-list">
          ${formatRecipeIngredients(recipe, initialPeople).map(item => `<li>${item}</li>`).join("")}
        </ul>
        <button type="button" class="add-shopping-list">Ajouter les ingrédients manquants aux courses</button>
      </div>
      <div class="recipe-section">
        <h4>Ustensiles</h4>
        <p>${recipe.utensils.join(", ")}</p>
      </div>
      <div class="recipe-section">
        <h4>Préparation</h4>
        <ol class="recipe-steps-list">${recipe.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.classList.add("modal-open");

  const closeButton = modal.querySelector(".recipe-modal-close");
  const backdrop = modal.querySelector(".recipe-modal-backdrop");
  const peopleRange = modal.querySelector("#modalPeopleRange");
  const peopleValue = modal.querySelector("#modalPeopleValue");
  const peopleMeta = modal.querySelector("#modalPeopleMeta");
  const ingredientsList = modal.querySelector(".recipe-ingredients-list");
  const costEstimate = modal.querySelector("#recipe-cost-estimate");
  let selectedPeople = initialPeople;

  const refreshIngredients = (people) => {
    selectedPeople = people;
    const list = formatRecipeIngredients(recipe, people);
    if (ingredientsList) {
      ingredientsList.innerHTML = list.map(item => `<li>${item}</li>`).join("");
    }
    if (peopleMeta) {
      peopleMeta.textContent = `Pour ${people} personnes`;
    }
    if (costEstimate) {
      costEstimate.textContent = `Budget estimé : ${getEstimatedRecipeCost(recipe, people).toFixed(2).replace(".", ",")} € au total, soit ${recipe.estimatedCostPerPerson.toFixed(2).replace(".", ",")} € / personne`;
    }
  };

  if (peopleRange) {
    peopleRange.addEventListener("input", (e) => {
      const people = +e.target.value;
      if (peopleValue) peopleValue.textContent = people;
      refreshIngredients(people);
    });
  }

  if (closeButton) closeButton.addEventListener("click", closeRecipeModal);
  if (backdrop) backdrop.addEventListener("click", closeRecipeModal);
  modal.querySelector(".add-shopping-list")?.addEventListener("click", event => {
    const added = addRecipeToShoppingList(recipe, selectedPeople);
    updateShoppingCount();
    event.currentTarget.textContent = added
      ? `${added} ingrédient${added > 1 ? "s" : ""} ajouté${added > 1 ? "s" : ""} aux courses`
      : "Tout est déjà dans le garde-manger ou la liste";
  });
}

function closeRecipeModal() {
  const modal = document.getElementById("recipe-modal");
  if (!modal) return;
  modal.remove();
  document.body.classList.remove("modal-open");
}

function formatRecipeIngredients(recipe, people) {
  return recipe.ingredients.map((ingredient, index) => {
    const amount = recipe.ingredientAmounts?.[index];
    return amount ? `${scaleIngredientAmount(amount, people)} ${ingredient}` : ingredient;
  });
}

function scaleIngredientAmount(amountText, people) {
  const match = String(amountText).match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s*(.*)$/);
  if (!match) return amountText;
  const baseAmount = match[1].includes("/")
    ? Number(match[1].split("/")[0]) / Number(match[1].split("/")[1])
    : Number(match[1].replace(",", "."));
  const scaled = baseAmount * people / 2;
  const formatted = Number(scaled.toFixed(2)).toString().replace(".", ",");
  return `${formatted} ${match[2]}`.trim();
}

function addRecipeToShoppingList(recipe, people) {
  const pantry = new Set(safeParse("dishelp_pantry").map(item =>
    canonicalIngredientName(typeof item === "string" ? item : item.name)
  ));
  const shopping = safeParse("dishelp_shopping_list");
  let added = 0;

  recipe.ingredients.forEach((ingredient, index) => {
    const key = canonicalIngredientName(ingredient);
    if (pantry.has(key)) return;
    const amount = scaleIngredientAmount(recipe.ingredientAmounts?.[index] || "", people);
    const existing = shopping.find(item => canonicalIngredientName(item.name) === key);
    if (existing) {
      const currentAmount = String(existing.amount || "").match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
      const nextAmount = amount.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
      if (currentAmount && nextAmount && currentAmount[2] === nextAmount[2]) {
        existing.amount = `${(Number(currentAmount[1].replace(",", ".")) + Number(nextAmount[1].replace(",", "."))).toFixed(2).replace(/\.00$/, "").replace(".", ",")} ${currentAmount[2]}`.trim();
      } else if (amount && !String(existing.amount || "").includes(amount)) {
        existing.amount = [existing.amount, amount].filter(Boolean).join(" + ");
      }
      existing.checked = false;
      existing.recipe = [...new Set([...(Array.isArray(existing.recipe) ? existing.recipe : [existing.recipe]), recipe.name])];
      added += 1;
      return;
    }
    shopping.push({
      name: ingredient,
      amount,
      recipe: recipe.name,
      checked: false
    });
    added += 1;
  });

  localStorage.setItem("dishelp_shopping_list", JSON.stringify(shopping));
  return added;
}

function renderShoppingList() {
  const container = document.getElementById("shopping-list");
  if (!container) return;
  const shopping = safeParse("dishelp_shopping_list");
  updateShoppingCount();
  if (!shopping.length) {
    container.innerHTML = `<p class="shopping-empty">Ta liste est vide. Ajoute les ingrédients manquants depuis une fiche recette.</p>`;
    return;
  }

  container.innerHTML = `
    <div class="shopping-list-toolbar">
      <p>${shopping.filter(item => !item.checked).length} article${shopping.filter(item => !item.checked).length === 1 ? "" : "s"} à acheter</p>
      <button type="button" id="clear-shopping-list">Vider la liste</button>
    </div>
    <ul class="shopping-items">
      ${shopping.map((item, index) => `
        <li class="shopping-item ${item.checked ? "checked" : ""}" data-index="${index}">
          <label><input type="checkbox" class="shopping-check" ${item.checked ? "checked" : ""}><span>${item.name}</span></label>
          <span class="shopping-amount">${item.amount || ""}</span>
          <button type="button" class="shopping-remove" aria-label="Retirer ${item.name}" data-index="${index}">×</button>
        </li>
      `).join("")}
    </ul>
  `;

  container.querySelectorAll(".shopping-check").forEach(checkbox => {
    checkbox.addEventListener("change", event => {
      const index = Number(event.currentTarget.closest(".shopping-item").dataset.index);
      shopping[index].checked = event.currentTarget.checked;
      localStorage.setItem("dishelp_shopping_list", JSON.stringify(shopping));
      renderShoppingList();
    });
  });
  container.querySelectorAll(".shopping-remove").forEach(button => {
    button.addEventListener("click", () => {
      shopping.splice(Number(button.dataset.index), 1);
      localStorage.setItem("dishelp_shopping_list", JSON.stringify(shopping));
      renderShoppingList();
    });
  });
  container.querySelector("#clear-shopping-list")?.addEventListener("click", () => {
    localStorage.removeItem("dishelp_shopping_list");
    renderShoppingList();
  });
}

function formatDifficulty(recipe) {
  const difficulty = getRecipeDifficulty(recipe);
  if (difficulty <= 2) return "Facile";
  if (difficulty === 3) return "Moyen";
  return "Difficile";
}

function formatDifficultyStars(recipe) {
  const difficulty = getRecipeDifficulty(recipe);
  return `<span class="recipe-difficulty-stars" role="img" aria-label="Difficulté : ${difficulty} sur 5">${[1, 2, 3, 4, 5].map(level => `<span class="difficulty-star ${level <= difficulty ? "active" : ""}" aria-hidden="true">★</span>`).join("")}</span>`;
}

function renderAllergenWarning(recipe) {
  const allergens = getRecipeAllergenWarnings(recipe);
  if (!allergens.length) return "";
  return `<p class="allergen-warning" role="note"><span aria-hidden="true">⚠️</span> Contient les allergènes de ton profil : ${allergens.join(", ")}</p>`;
}

function formatRegime(recipe) {
  const regimeTags = ["végétarien", "vegan", "sans gluten", "léger", "salade", "sucré", "poisson", "italienne", "asiatique"];
  const tags = (recipe.tags || []).map(t => t.toLowerCase());
  const found = regimeTags.filter(tag => tags.includes(tag));
  return found.length ? found.join(" · ") : "Tous régimes";
}

function initHomeMenus() {
  document.querySelectorAll(".home-card").forEach(card => {
    if (card.dataset.listenerBound === "true") return;
    card.dataset.listenerBound = "true";

    card.addEventListener("click", () => {
      const action = card.dataset.action;

      if (action === "recettes") showPage("recipes");

      if (action === "adapted-recipes") {
        showPage("recipes", { adapted: true });
      }
    });
  });
}


function renderPantry() {
  const list = document.getElementById("ing-list");
  const input = document.getElementById("ing-input");
  const addBtn = document.getElementById("add-ing");
  const clearBtn = document.getElementById("clear-pantry");
  const suggestions = document.getElementById("ingredient-options");

  // Sécurité si un élément n'existe pas
  if (!list || !input || !addBtn) return;

  document.querySelectorAll(".pantry-view-btn").forEach(button => {
    button.addEventListener("click", () => setPantryView(button.dataset.pantryView));
  });
  updateShoppingCount();

  if (suggestions) {
    const recipeIngredients = (window.DB?.recipes || []).flatMap(recipe => recipe.ingredients || []);
    [...new Set([...(window.DB?.ingredients || []), ...recipeIngredients])]
      .sort((ingredientA, ingredientB) => ingredientA.localeCompare(ingredientB, "fr"))
      .forEach(ingredient => {
        const option = document.createElement("option");
        option.value = ingredient;
        suggestions.appendChild(option);
      });
  }

  // Convertir ancien format string en objet { name, qty }
  pantry = pantry.map(item =>
    typeof item === "string" ? { name: item, qty: 1 } : item
  );

  function renderList() {
    list.innerHTML = "";

    pantry.forEach((item, idx) => {
      const li = document.createElement("li");
      li.classList.add("pantry-item");

      const nameSpan = document.createElement("span");
      nameSpan.textContent = item.name;

      const qtyInput = document.createElement("input");
      qtyInput.type = "number";
      qtyInput.min = 1;
      qtyInput.max = 100;
      qtyInput.value = item.qty;
      qtyInput.classList.add("qty-input");

      qtyInput.addEventListener("change", () => {
        item.qty = parseInt(qtyInput.value) || 1;
        localStorage.setItem("dishelp_pantry", JSON.stringify(pantry));
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "❌";
      delBtn.classList.add("del-ing");

      delBtn.addEventListener("click", () => {
        pantry.splice(idx, 1);
        localStorage.setItem("dishelp_pantry", JSON.stringify(pantry));
        renderList();
      });

      li.appendChild(nameSpan);
      li.appendChild(qtyInput);
      li.appendChild(delBtn);

      list.appendChild(li);
    });
  }

  const addIngredient = () => {
    const val = input.value.trim();
    if (!val) return;

    const existing = pantry.find(item => canonicalIngredientName(item.name) === canonicalIngredientName(val));
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + 1;
    } else {
      pantry.push({ name: val, qty: 1 });
    }
    localStorage.setItem("dishelp_pantry", JSON.stringify(pantry));

    input.value = "";
    renderList();

    const introText = document.getElementById("intro-text");
    if (introText) {
      introText.style.display = "none";
      introText.classList.add("interacted");
    }
  };

  addBtn.addEventListener("click", addIngredient);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  });

  // 🔥 BOUTON VIDER
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (pantry.length === 0) return;

      const confirmClear = confirm(
        "Voulez-vous vraiment vider le garde-manger ?"
      );
      if (!confirmClear) return;

      pantry = [];
      localStorage.setItem("dishelp_pantry", JSON.stringify(pantry));
      renderList();
    });
  }

  renderList();
}

function setPantryView(view, updateHash = true) {
  currentPantryView = view === "shopping" ? "shopping" : "pantry";
  const pantryPanel = document.getElementById("pantry-panel");
  const shoppingPanel = document.getElementById("shopping-panel");
  const pantryTab = document.getElementById("pantry-tab");
  const shoppingTab = document.getElementById("shopping-tab");
  if (!pantryPanel || !shoppingPanel || !pantryTab || !shoppingTab) return;

  const showShopping = currentPantryView === "shopping";
  pantryPanel.hidden = showShopping;
  shoppingPanel.hidden = !showShopping;
  pantryTab.classList.toggle("active", !showShopping);
  shoppingTab.classList.toggle("active", showShopping);
  pantryTab.setAttribute("aria-selected", String(!showShopping));
  shoppingTab.setAttribute("aria-selected", String(showShopping));

  if (showShopping) renderShoppingList();
  else updateShoppingCount();

  if (updateHash) {
    const hash = showShopping ? "#shopping" : "#pantry";
    if (location.hash !== hash) history.replaceState(null, "", `${location.pathname}${location.search}${hash}`);
  }
}

function updateShoppingCount() {
  const count = document.getElementById("shopping-count");
  if (!count) return;
  const items = safeParse("dishelp_shopping_list");
  count.textContent = items.length ? `(${items.length})` : "";
}


function saveFavorites() {
  localStorage.setItem("dishelp_favorites", JSON.stringify(favorites));
}

function renderFavorites() {
  const list = document.getElementById("fav-list");
  if (!list) return;

  if (!favorites || favorites.length === 0) {
    list.innerHTML = "<p>Aucun favori pour le moment.</p>";
    return;
  }

  list.innerHTML = favorites
    .map((fav, i) => {
      const recipe = (window.DB && window.DB.recipes.find(r => r.name === fav.name)) || null;
      return `
        <div class="recipe-card" data-recipe="${recipe ? recipe.name : fav.name}">
          <div class="recipe-card-head">
            <div>
              <h3>${recipe ? recipe.name : fav.name}</h3>
              ${recipe ? `
                <div class="recipe-meta">
                  <span>⏱ ${recipe.time} min</span>
                  <span>${formatDifficulty(recipe)}</span>
                  <span>Pour ${getBurgerSettings().people} pers.</span>
                </div>
              ` : ""}
              ${recipe ? renderAllergenWarning(recipe) : ""}
              <div class="recipe-tags">
                ${(recipe?.tags || [fav.description || "Favori"]).map(tag => `<span class="recipe-tag">${tag}</span>`).join("")}
              </div>
            </div>
          </div>
          <div class="recipe-card-actions">
            ${recipe ? `<button class="recipe-open-btn" type="button">Recette</button>` : ""}
            <button class="fav-remove" data-index="${i}" type="button" aria-label="Retirer ${recipe ? recipe.name : fav.name} des favoris">✕</button>
          </div>
        </div>
      `;
    })
    .join("");

  initRecipeCards();
  initFavoriteCards();
}

function initFavoriteCards() {
  document.querySelectorAll(".fav-remove").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const index = parseInt(btn.dataset.index, 10);
      if (Number.isNaN(index)) return;
      favorites.splice(index, 1);
      saveFavorites();
      renderFavorites();
      updateHeartIcons();
    });
  });
}

function normalizeRecipeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .trim();
}

function canonicalIngredientName(value) {
  const normalized = normalizeRecipeText(value);
  const aliases = {
    "pates seches": "pates",
    "pates fraiches": "pates",
    spaghetti: "pates",
    penne: "pates",
    "oignon jaune": "oignon",
    "oignon rouge": "oignon",
    "poivre noir": "poivre",
    "riz basmati": "basmati",
    "riz jasmin": "jasmin",
    "tomates concassees (boite)": "tomates concassees",
    "filet de poulet": "poulet",
    "cuisses de poulet": "poulet",
    "haricots rouges en boite": "haricots rouges",
    "pois chiches en boite": "pois chiches",
  };
  return aliases[normalized] || normalized;
}

function getPantryMatchCount(recipe) {
  const pantryIngredients = new Set(safeParse("dishelp_pantry").map(item =>
    canonicalIngredientName(typeof item === "string" ? item : item.name)
  ).filter(Boolean));
  return [...new Set((recipe.ingredients || []).map(canonicalIngredientName))]
    .filter(ingredient => pantryIngredients.has(ingredient)).length;
}

function canCookRecipeFromPantry(recipe) {
  const pantryIngredients = new Set(safeParse("dishelp_pantry").map(item =>
    canonicalIngredientName(typeof item === "string" ? item : item.name)
  ).filter(Boolean));
  const recipeIngredients = [...new Set((recipe.ingredients || []).map(canonicalIngredientName).filter(Boolean))];
  return pantryIngredients.size > 0
    && recipeIngredients.length > 0
    && recipeIngredients.every(ingredient => pantryIngredients.has(ingredient));
}

function getPantryStatus(recipe) {
  const pantry = safeParse("dishelp_pantry");
  const total = new Set((recipe.ingredients || []).map(canonicalIngredientName)).size;
  const available = getPantryMatchCount(recipe);
  if (!pantry.length) {
    return { kind: "unknown", available, total, label: "Garde-manger non renseigné" };
  }
  if (available === total) {
    return { kind: "complete", available, total, label: "Tu as tous les ingrédients" };
  }
  const missing = total - available;
  if (available / total >= 0.5) {
    return { kind: "partial", available, total, label: `Il manque ${missing} ingrédient${missing > 1 ? "s" : ""}` };
  }
  return { kind: "low", available, total, label: `Peu adaptée : ${available} / ${total} ingrédients disponibles` };
}

function getEstimatedRecipeCost(recipe, people = 2) {
  if (!Number.isFinite(recipe.estimatedCostPerPerson)) return null;
  return recipe.estimatedCostPerPerson * people;
}

function getRecipeDifficulty(recipe) {
  if (!recipe) return 3;
  if (Number.isFinite(recipe.difficulty)) return Math.max(1, Math.min(5, Math.round(recipe.difficulty)));
  if (recipe.time <= 15) return 1;
  if (recipe.time <= 25) return 2;
  if (recipe.time <= 35) return 3;
  if (recipe.time <= 50) return 4;
  return 5;
}

function getPreferredFoodMatchCount(recipe) {
  const preferredFoods = [...new Set([...fruitList, ...vegList].map(normalizeRecipeText).filter(Boolean))];
  const ingredients = new Set((recipe.ingredients || []).map(canonicalIngredientName));
  return preferredFoods.filter(food => ingredients.has(canonicalIngredientName(food))).length;
}

function getRecipeAllergenWarnings(recipe, selectedAllergens = safeParse("dishelp_allergens")) {
  const normalizedAllergens = selectedAllergens.map(normalizeRecipeText);
  const aliases = {
    ble: ["ble", "gluten"],
    gluten: ["gluten", "ble"]
  };
  const ingredientPatterns = {
    arachides: /arachide|cacahuete/,
    "fruits a coque": /amande|noix|noisette|pistache|cajou|pecan|pignon/,
    oeufs: /oeufs?|blanc doeuf|jaune doeuf/,
    lait: /\bbeurre\b|\bcreme\b|\bparmesan\b|\bfromage\b|\bfeta\b|\bmozzarella\b|\bricotta\b|\byaourt\b|\blait\b/,
    poissons: /saumon|thon|cabillaud|colin|maquereau|sardine|truite|poisson/,
    crustaces: /crevette|langoustine|crustace|homard/,
    ble: /\bble\b|farine de ble|pates|pain|semoule|couscous|boulgour/,
    gluten: /\bble\b|farine de ble|pates|pain|semoule|couscous|boulgour|orge|seigle/,
    soja: /soja|tofu|sauce soja|miso/,
    sesame: /sesame|tahini/,
    moutarde: /moutarde/,
    sulfites: /vin rouge|vin blanc|vinaigre/
  };
  const recipeAllergens = (recipe.allergens || []).map(normalizeRecipeText);
  const recipeIngredients = (recipe.ingredients || []).map(normalizeRecipeText);

  return normalizedAllergens.flatMap((allergen, index) => {
    const allergenNames = aliases[allergen] || [allergen];
    if (allergenNames.some(name => recipeAllergens.includes(name))) return [selectedAllergens[index]];
    const pattern = ingredientPatterns[allergen];
    const isPlantMilk = ingredient => /lait de (amande|soja|coco|riz|avoine)|boisson vegetale/.test(ingredient);
    return pattern && recipeIngredients.some(ingredient => !isPlantMilk(ingredient) && pattern.test(ingredient))
      ? [selectedAllergens[index]]
      : [];
  });
}

function recipeMatchesAllergens(recipe, selectedAllergens) {
  return getRecipeAllergenWarnings(recipe, selectedAllergens).length === 0;
}

function containsAnimalProduct(ingredients, pattern) {
  return ingredients.some(ingredient => {
    if (/lait de (amande|soja|coco|riz|avoine)|boisson vegetale|creme de coco/.test(ingredient)) return false;
    return pattern.test(ingredient);
  });
}

function getSuggestedRecipes() {
  const settings = getBurgerSettings();
  const selectedAllergens = safeParse("dishelp_allergens").map(normalizeRecipeText);
  const pantryItems = safeParse("dishelp_pantry").map(item =>
    normalizeRecipeText(typeof item === "string" ? item : item.name)
  ).filter(Boolean);
  const pantryIngredients = new Set(pantryItems.map(canonicalIngredientName));
  const preferences = new Set((settings.preferences || []).map(normalizeRecipeText));
  const diet = normalizeRecipeText(settings.diet);
  const people = Math.max(1, Number(settings.people) || 2);
  const maxTime = Number(settings.time) || 180;
  const maxPrice = Number(settings.price) || 100;
  const maxDifficulty = Number.isFinite(settings.difficulty) ? Number(settings.difficulty) : 5;
  const recipes = (window.DB && window.DB.recipes) || [];
  const meatOrFish = /poulet|dinde|canard|porc|boeuf|agneau|veau|charcuterie|jambon|bacon|lardons|saumon|thon|cabillaud|colin|maquereau|sardine|truite|crevette|langoustine|moule|poisson/;
  const animalProducts = /oeufs?|lait|beurre|creme|fromage|parmesan|feta|mozzarella|ricotta|yaourt|miel|viande|poulet|dinde|canard|porc|boeuf|agneau|veau|charcuterie|jambon|bacon|lardons|saumon|thon|cabillaud|colin|maquereau|sardine|truite|crevette|langoustine|moule|poisson/;

  return recipes.filter(recipe => {
    const tags = (recipe.tags || []).map(normalizeRecipeText);
    const ingredients = (recipe.ingredients || []).map(normalizeRecipeText);
    const recipeText = `${tags.join(" ")} ${ingredients.join(" ")}`;

    if (!recipeMatchesAllergens(recipe, selectedAllergens)) return false;
    if (settings.usePantry && !canCookRecipeFromPantry(recipe)) return false;
    if (diet === "vegan" && containsAnimalProduct(ingredients, animalProducts)) return false;
    if (diet === "vegetarien" && ingredients.some(ingredient => meatOrFish.test(ingredient))) return false;
    if (Number(recipe.time) > maxTime) return false;
    if (Number.isFinite(settings.difficulty) && getRecipeDifficulty(recipe) > maxDifficulty) return false;

    const estimatedCost = getEstimatedRecipeCost(recipe, people);
    if (estimatedCost === null || estimatedCost > maxPrice) return false;

    if (preferences.has("rapide") && Number(recipe.time) > 20) return false;
    if (preferences.has("healthy") && !/(sante|leger|salade|vegan|vegetarien)/.test(recipeText)) return false;
    if (preferences.has("gourmand") && !/(gourmand|confort|sucre|festif|creme|beurre|fromage|parmesan|chocolat)/.test(recipeText)) return false;
    if (preferences.has("economique") && recipe.estimatedCostPerPerson > 3.5 && !tags.includes("economique")) return false;

    return true;
  }).sort((recipeA, recipeB) =>
    getPreferredFoodMatchCount(recipeB) - getPreferredFoodMatchCount(recipeA)
  );
}

function getAdaptedRecipes() {
  return getSuggestedRecipes();
}

function refreshVisibleSuggestions() {
  if (document.getElementById("recipe-list")) renderRecipes(currentRecipeFilter);
  if (document.getElementById("home-daily-menu")) renderHomeDailyMenu();
}

function renderRecipes(filter = null) {
  const container = document.getElementById("recipe-list");
  const emptyEl = document.getElementById("recipe-empty");
  const searchInput = document.getElementById("recipe-search-input");
  if (!container) return;

  const settings = getBurgerSettings();
  let recipes = (window.DB && window.DB.recipes) || [];
  const title = document.getElementById("recipe-title");
  const count = document.getElementById("recipe-count");
  const adapted = Boolean(filter && filter.adapted);
  if (title) title.textContent = adapted ? "📚 Recettes adaptées" : "📚 Recettes";

  if (adapted) {
    recipes = getSuggestedRecipes();
  }

  const maxTime = Number(settings.time) || 180;
  const maxCost = Number(settings.price) || 100;
  const diet = normalizeRecipeText(settings.diet);
  const preferences = new Set((settings.preferences || []).map(normalizeRecipeText));
  const meatOrFish = /poulet|dinde|canard|porc|boeuf|agneau|veau|charcuterie|jambon|bacon|lardons|saumon|thon|cabillaud|colin|maquereau|sardine|truite|crevette|langoustine|moule|poisson/;
  const animalProducts = /oeufs?|lait|beurre|creme|fromage|parmesan|feta|mozzarella|ricotta|yaourt|miel|viande|poulet|dinde|canard|porc|boeuf|agneau|veau|charcuterie|jambon|bacon|lardons|saumon|thon|cabillaud|colin|maquereau|sardine|truite|crevette|langoustine|moule|poisson/;

  recipes = recipes.filter(recipe => {
    const tags = (recipe.tags || []).map(normalizeRecipeText);
    const ingredients = (recipe.ingredients || []).map(normalizeRecipeText);
    const recipeText = `${tags.join(" ")} ${ingredients.join(" ")}`;
    if (Number(recipe.time) > maxTime) return false;
    if (getEstimatedRecipeCost(recipe, settings.people) > maxCost) return false;
    if (Number.isFinite(settings.difficulty) && getRecipeDifficulty(recipe) > Number(settings.difficulty)) return false;
    if (settings.usePantry && !canCookRecipeFromPantry(recipe)) return false;
    if (diet === "vegan" && containsAnimalProduct(ingredients, animalProducts)) return false;
    if (diet === "vegetarien" && ingredients.some(ingredient => meatOrFish.test(ingredient))) return false;
    if (preferences.has("rapide") && Number(recipe.time) > 20) return false;
    if (preferences.has("healthy") && !/(sante|leger|salade|vegan|vegetarien)/.test(recipeText)) return false;
    if (preferences.has("gourmand") && !/(gourmand|confort|sucre|festif|creme|beurre|fromage|parmesan|chocolat)/.test(recipeText)) return false;
    if (preferences.has("economique") && recipe.estimatedCostPerPerson > 3.5 && !tags.includes("economique")) return false;
    if (recipeTypeFilter !== "all" && getRecipeType(recipe) !== recipeTypeFilter) return false;
    return true;
  });

  // Search filter
  const searchTerm = searchInput?.value?.trim().toLowerCase() || "";
  if (searchTerm) {
    recipes = recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(searchTerm)
    );
  }

  if (count) count.textContent = `${recipes.length} recette${recipes.length === 1 ? "" : "s"}`;

  if (!recipes.length) {
    container.innerHTML = "";
    if (emptyEl) {
      const isSearch = Boolean(searchTerm);
      emptyEl.textContent = isSearch
        ? "😔 Aucun plat ne correspond à ta recherche. Essaie avec un autre nom ou vérifie l'orthographe."
        : settings.usePantry
          ? "Aucune recette ne peut être cuisinée entièrement avec les ingrédients de ton garde-manger."
          : adapted
            ? "Aucune recette ne correspond à ton profil, à tes filtres et à ton garde-manger."
            : "Aucune recette ne correspond à ces filtres.";
      emptyEl.classList.remove("hidden");
    }
    return;
  }

  if (emptyEl) emptyEl.classList.add("hidden");

  container.innerHTML = recipes
    .map(recipe => {
      const recipeType = {
        main: { icon: "🍽️", label: "Plat" },
        starter: { icon: "🥣", label: "Entrée" },
        salad: { icon: "🥗", label: "Salade" },
        soup: { icon: "🥣", label: "Soupe" },
        dessert: { icon: "🍓", label: "Dessert" },
        drink: { icon: "🥤", label: "Boisson" },
        breakfast: { icon: "🍳", label: "Petit déjeuner" },
        side: { icon: "🥔", label: "Accompagnement" }
      }[getRecipeType(recipe)];

      return `
      <div class="recipe-card" data-recipe="${recipe.name}">
        <div class="recipe-summary" role="button" tabindex="0" aria-expanded="false">
          <div class="recipe-card-topline">
            <span class="recipe-type-icon" aria-hidden="true">${recipeType.icon}</span>
            <div class="recipe-card-heading">
              <span class="recipe-type-label">${recipeType.label}</span>
              <h3>${recipe.name}</h3>
            </div>
          </div>
          <div class="recipe-meta">
              <span>⏱ ${recipe.time} min</span>
            <span>${formatDifficulty(recipe)}</span>
            <span>${settings.people} pers.</span>
              <span>Estimé : ${recipe.estimatedCostPerPerson.toFixed(2).replace(".", ",")} € / pers.</span>
          </div>
          ${renderAllergenWarning(recipe)}
          <div class="recipe-tags">${(recipe.tags || []).slice(0, 3).map(tag => `<span class="recipe-tag">${tag}</span>`).join("")}</div>
            ${(() => { const status = getPantryStatus(recipe); return `<p class="pantry-match pantry-status-${status.kind}">${status.label}</p>`; })()}
        </div>
        <div class="recipe-card-actions">
          <button class="recipe-open-btn" type="button">Voir la recette</button>
          <button class="fav-btn" type="button" aria-label="Ajouter aux favoris">♥</button>
        </div>
      </div>
    `;
    })
    .join("");

  initRecipeFavorites();
  initRecipeCards();

  // Search input event listener
  if (searchInput && !searchInput.dataset.listenerBound) {
    searchInput.dataset.listenerBound = "true";
    searchInput.addEventListener("input", () => renderRecipes(currentRecipeFilter));
    searchInput.addEventListener("search", () => renderRecipes(currentRecipeFilter));
  }
}

function getRecipeType(recipe) {
  const tags = (recipe.tags || []).map(normalizeRecipeText);
  if (tags.includes("soupe")) return "soup";
  if (tags.includes("salade")) return "salad";
  if (tags.includes("boisson")) return "drink";
  if (tags.includes("accompagnement")) return "side";
  if (tags.includes("entree")) return "starter";
  if (tags.includes("petit dejeuner")) return "breakfast";
  if (tags.includes("dessert") || tags.includes("sucre")) return "dessert";
  return "main";
}

function initRecipeFilters() {
  const typeSelect = document.getElementById("recipe-type-filter");
  if (!typeSelect) return;
  typeSelect.value = recipeTypeFilter;
  typeSelect.addEventListener("change", () => {
    recipeTypeFilter = typeSelect.value;
    localStorage.setItem("dishelp_recipe_type", recipeTypeFilter);
    renderRecipes(currentRecipeFilter);
  });
}

function initRecipeCards() {
  document.querySelectorAll(".recipe-card").forEach((card) => {
    const openBtn = card.querySelector(".recipe-open-btn");
    const recipeName = card.dataset.recipe;
    if (!openBtn || !recipeName) return;

    openBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const recipe = (window.DB && window.DB.recipes.find(r => r.name === recipeName)) || null;
      if (!recipe) return;

      const existingModal = document.getElementById("recipe-modal");
      if (existingModal && existingModal.dataset.recipe === recipeName) {
        closeRecipeModal();
        return;
      }

      renderRecipeModal(recipe);
    });
  });
}

function initRecipeFavorites() {
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    const recipeCard = btn.closest(".recipe-card");
    if (!recipeCard) return;

    const recipeName = recipeCard.dataset.recipe;
    const recipe = (window.DB && window.DB.recipes.find(r => r.name === recipeName)) || null;
    if (!recipe) return;

    if (favorites.some(fav => fav.name === recipeName)) {
      setToCross(btn);
    } else {
      setToHeart(btn);
    }

    btn.addEventListener("click", () => {
      if (favorites.some(fav => fav.name === recipeName)) {
        favorites = favorites.filter(fav => fav.name !== recipeName);
        setToHeart(btn);
      } else {
        favorites.push({
          name: recipe.name,
          description: recipe.tags ? recipe.tags.join(", ") : "",
          full: `<h3>${recipe.name}</h3><p>${recipe.tags ? recipe.tags.join(", ") : ""}</p>`
        });
        setToCross(btn);
      }

      saveFavorites();
      renderFavorites();
      updateHeartIcons();
    });
  });
}

function initHome() {
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach((btn) => {
    const recipeCard = btn.closest(".recipe-card");
    const recipeName = recipeCard.dataset.recipe;
    const recipeDescription = recipeCard.querySelector("p").textContent;

    const clone = recipeCard.cloneNode(true);
    const favBtnInClone = clone.querySelector(".fav-btn");
    if (favBtnInClone) favBtnInClone.remove();
    const fullContent = clone.innerHTML;

    if (favorites.some(fav => fav.name === recipeName)) {
      setToCross(btn);
    } else {
      setToHeart(btn);
    }

    btn.addEventListener("click", () => {
      btn.classList.add("anim-click");

      const recipe = {
        name: recipeName,
        description: recipeDescription,
        full: fullContent
      };

      if (favorites.some(fav => fav.name === recipeName)) {
        favorites = favorites.filter(f => f.name !== recipeName);
        setToHeart(btn);
      } else {
        favorites.push(recipe);
        setToCross(btn);
      }

      saveFavorites();
      updateHeartIcons();

      setTimeout(() => btn.classList.remove("anim-click"), 300);
    });
  });
}

function setToHeart(btn) {
  btn.textContent = "❤️";
  btn.style.color = "#e63946";
}

function setToCross(btn) {
  btn.textContent = "❌";
  btn.style.color = "#ff6b6b";
}

function updateHeartIcons() {
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach((btn) => {
    const recipeCard = btn.closest(".recipe-card");
    const recipeName = recipeCard.dataset.recipe;

    if (favorites.some(fav => fav.name === recipeName)) {
      setToCross(btn);
    } else {
      setToHeart(btn);
    }
  });
}

// --- PROFIL ---
function initProfile() {
  const fruitInput = document.getElementById("fruits");
  const vegInput = document.getElementById("vegetables");

  const fruitListBox = document.getElementById("fruit-list");
  const vegListBox = document.getElementById("veg-list");

  const addFruitBtn = document.getElementById("add-fruit");
  const addVegBtn = document.getElementById("add-veg");

  function renderFruitList() {
    fruitListBox.innerHTML = fruitList
      .map((f, i) => `<li>${f}<button data-i="${i}" class="list-del" type="button">❌</button></li>`)
      .join("");
  }

  function renderVegList() {
    vegListBox.innerHTML = vegList
      .map((v, i) => `<li>${v}<button data-i="${i}" class="list-del" type="button">❌</button></li>`)
      .join("");
  }

  addFruitBtn.addEventListener("click", () => {
    const val = fruitInput.value.trim();
    if (!val) return;
    fruitList.push(val);
    fruitInput.value = "";
    localStorage.setItem("dishelp_fruitList", JSON.stringify(fruitList));
    renderFruitList();
    refreshVisibleSuggestions();
  });

  addVegBtn.addEventListener("click", () => {
    const val = vegInput.value.trim();
    if (!val) return;
    vegList.push(val);
    vegInput.value = "";
    localStorage.setItem("dishelp_vegList", JSON.stringify(vegList));
    renderVegList();
    refreshVisibleSuggestions();
  });

  fruitListBox.addEventListener("click", (e) => {
    if (e.target.classList.contains("list-del")) {
      const i = parseInt(e.target.dataset.i, 10);
      fruitList.splice(i, 1);
      localStorage.setItem("dishelp_fruitList", JSON.stringify(fruitList));
      renderFruitList();
      refreshVisibleSuggestions();
    }
  });

  vegListBox.addEventListener("click", (e) => {
    if (e.target.classList.contains("list-del")) {
      const i = parseInt(e.target.dataset.i, 10);
      vegList.splice(i, 1);
      localStorage.setItem("dishelp_vegList", JSON.stringify(vegList));
      renderVegList();
      refreshVisibleSuggestions();
    }
  });

  fruitInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addFruitBtn.click();
    }
  });

  vegInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addVegBtn.click();
    }
  });

  renderFruitList();
  renderVegList();

  // --- Allergènes ---
  const savedAllergens = JSON.parse(localStorage.getItem("dishelp_allergens")) || [];
  const allergensSelect = document.getElementById("allergens");

  allergensSelect.setAttribute("multiple", "multiple");

  Array.from(allergensSelect.options).forEach(option => {
    option.addEventListener("mousedown", e => {
      e.preventDefault();
      option.selected = !option.selected;
    });

    if (savedAllergens.includes(option.value)) {
      option.selected = true;
    }
  });

  const form = document.getElementById("profile-form");
  if (form) {
    form.removeEventListener && form.removeEventListener("submit", saveProfile);
    form.addEventListener("submit", saveProfile);
  }
}

// --- Enregistrement du profil ---
function saveProfile(event) {
  event.preventDefault();

  const allergensSelect = document.getElementById("allergens");
  const selectedAllergens = Array.from(allergensSelect.selectedOptions).map(option => option.value);

  localStorage.setItem("dishelp_allergens", JSON.stringify(selectedAllergens));
  refreshVisibleSuggestions();

  const message = document.createElement("div");
  message.classList.add("save-confirm");
  message.textContent = "✔ Profil enregistré avec succès !";

  document.body.appendChild(message);

  setTimeout(() => {
    message.classList.add("hide");
    setTimeout(() => message.remove(), 300);
  }, 1800);
}

// --- Initialisation ---
document.addEventListener("DOMContentLoaded", () => {
  initBackToTop();
  resetRecipeFilters();
  showPage("home");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      showPage(btn.dataset.target);
    });
  });
});

// ================================
//   MENU DU JOUR INTELLIGENT
// ================================

function generateDailyMenu() {
    const allRecipes = (window.DB && window.DB.recipes) || [];

    if (!allRecipes.length) {
      return { error: "Aucune recette disponible dans la base de données." };
    }

    const suitableRecipes = getSuggestedRecipes();
    if (!suitableRecipes.length) {
      return { error: "Aucune recette ne correspond à ton profil, à tes filtres et à ton garde-manger." };
    }

    const bestMatchCount = getPreferredFoodMatchCount(suitableRecipes[0]);
    const preferredMatches = suitableRecipes.filter(recipe => getPreferredFoodMatchCount(recipe) === bestMatchCount);
    const chosen = preferredMatches[Math.floor(Math.random() * preferredMatches.length)];

    return {
      recipe: chosen
    };
}

// ===============================
// MENU HAMBURGER - ACCUEIL
// ===============================
const toggleBtn = document.getElementById("toggleBtn");
const sideMenu = document.getElementById("menu");

if (toggleBtn && sideMenu) {
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const isOpen = sideMenu.classList.toggle("open");

    document.body.classList.toggle("menu-open", isOpen);
    sideMenu.setAttribute("aria-hidden", String(!isOpen));
    sideMenu.inert = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.innerHTML = '<span aria-hidden="true">≡</span><span>Filtrer</span>';
    toggleBtn.setAttribute("aria-label", isOpen ? "Fermer les filtres de recettes" : "Ouvrir les filtres de recettes");

    if (isOpen) {
      renderBurgerMenu();
    }
  });
}

let burgerMenuEventsBound = false;

function getDefaultBurgerSettings() {
  return {
    diet: null,
    preferences: [],
    price: 100,
    time: 180,
    difficulty: null,
    usePantry: false,
    people: 2
  };
}

function resetRecipeFilters() {
  localStorage.setItem("dishelp_settings", JSON.stringify(getDefaultBurgerSettings()));
  localStorage.setItem("dishelp_recipe_type", "all");
  recipeTypeFilter = "all";
  currentRecipeFilter = null;
}

function getBurgerSettings() {
  const defaults = getDefaultBurgerSettings();
  const saved = safeParseObject("dishelp_settings");
  return { ...defaults, ...saved };
}

function renderBurgerMenu() {
  const container = document.getElementById("burger-content");
  if (!container) return;

  if (!burgerMenuEventsBound) {
    container.addEventListener("click", e => e.stopPropagation());
    burgerMenuEventsBound = true;
  }

  const settings = getBurgerSettings();
  const recipeFilterSection = document.getElementById("recipe-list") ? `
    <li class="burger-section recipe-filter-section">
      <label class="recipe-filter-label" for="recipe-type-filter">
        <span class="recipe-filter-icon" aria-hidden="true">🍽️</span>
        <span><strong>Type de plat</strong><small>Choisissez une catégorie</small></span>
      </label>
      <select id="recipe-type-filter" class="burger-filter-select">
        <option value="all">Tous les plats</option>
        <option value="main">Plat</option>
        <option value="starter">Entrée</option>
        <option value="salad">Salade</option>
        <option value="soup">Soupe</option>
        <option value="dessert">Dessert</option>
        <option value="drink">Boisson</option>
        <option value="breakfast">Petit déjeuner</option>
        <option value="side">Accompagnement</option>
      </select>
    </li>
  ` : "";

  container.innerHTML = `

    <li class="burger-title title-FILTRES">FILTRES</li>
    ${recipeFilterSection}

    <!-- RÉGIME -->
    <li class="burger-section">
      <strong>Régime</strong>
      ${["Classique", "Végétarien", "Vegan"].map(r => `
        <button class="burger-btn diet-btn ${settings.diet === r ? "active" : ""}"
                data-diet="${r}">
          ${r}
        </button>
      `).join("")}
    </li>

    <!-- PRÉFÉRENCES -->
    <li class="burger-section">
      <strong>Préférences rapides</strong>
      ${["Rapide", "Healthy", "Gourmand", "Économique"].map(p => `
        <button class="burger-btn pref-btn ${settings.preferences.includes(p) ? "active" : ""}"
                data-pref="${p}">
          ${p}
        </button>
      `).join("")}
    </li>

    <!-- TEMPS -->
    <li class="burger-section">
      <strong>Temps max. ( <span class="time-value">${settings.time}</span> min )</strong>
      <input type="range" min="5" max="180" step="5"
             value="${settings.time}" id="timeRange">
    </li>

    <!-- PRIX -->
    <li class="burger-section">
      <strong>Budget max. ( <span class="price-value">${settings.price}</span> € )</strong>
      <input type="range" min="5" max="100" step="5"
             value="${settings.price}" id="priceRange">
    </li>

    <!-- DIFFICULTÉ -->
    <li class="burger-section">
      <strong>Difficulté</strong>
      <div class="stars">
        ${[1,2,3,4,5].map(i => `
          <span class="star ${Number.isFinite(settings.difficulty) && i <= settings.difficulty ? "active" : ""}"
                data-star="${i}">★</span>
        `).join("")}
      </div>
    </li>

    <!-- NOMBRE DE PERSONNES -->
    <li class="burger-section">
      <strong>Nombre de personnes ( <span class="people-value">${settings.people}</span> )</strong>
      <input type="range" min="1" max="10" step="1"
             value="${settings.people}" id="peopleRange">
    </li>

    <!-- GARDE-MANGER -->
    <li class="burger-section pantry-switch">
  <label class="pantry-label">
    <input type="checkbox" id="usePantry" ${settings.usePantry ? "checked" : ""}>
    <span class="pantry-slider"></span>
    <span class="pantry-text">Garde-manger</span>
  </label>
</li>

    <!-- RESET -->
    <li class="burger-section">
      <button id="resetPreferences" class="reset-btn">
        RÉINITIALISER
      </button>
    </li>
  `;

  /* ===== EVENTS ===== */

  // régime
  container.querySelectorAll(".diet-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      settings.diet = btn.dataset.diet;
      saveBurgerSettings(settings);
      renderBurgerMenu();
    });
  });

  // préférences
  container.querySelectorAll(".pref-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const v = btn.dataset.pref;
      settings.preferences.includes(v)
        ? settings.preferences = settings.preferences.filter(x => x !== v)
        : settings.preferences.push(v);

      saveBurgerSettings(settings);
      btn.classList.toggle("active");
    });
  });

  // slider temps (FLUIDE)
  const timeRange = container.querySelector("#timeRange");
  const timeValue = container.querySelector(".time-value");

  timeRange.addEventListener("input", e => {
    e.stopPropagation();
    settings.time = +e.target.value;
    timeValue.textContent = settings.time;
    saveBurgerSettings(settings);
  });

  // slider prix (FLUIDE)
  const priceRange = container.querySelector("#priceRange");
  const priceValue = container.querySelector(".price-value");

  priceRange.addEventListener("input", e => {
    e.stopPropagation();
    settings.price = +e.target.value;
    priceValue.textContent = settings.price;
    saveBurgerSettings(settings);
  });

  const peopleRange = container.querySelector("#peopleRange");
  const peopleValue = container.querySelector(".people-value");
  if (peopleRange) {
    peopleRange.addEventListener("input", e => {
      e.stopPropagation();
      settings.people = +e.target.value;
      peopleValue.textContent = settings.people;
      saveBurgerSettings(settings);
    });
  }

  container.querySelectorAll(".star").forEach(star => {
    star.addEventListener("click", e => {
      e.stopPropagation();

      const value = +star.dataset.star;

      if (settings.difficulty === value) {
        // 🔒 minimum 1 étoile
        settings.difficulty = Math.max(1, value - 1);
      } else {
        settings.difficulty = value;
      }

      saveBurgerSettings(settings);
      renderBurgerMenu();
    });
  });


  // garde-manger
  container.querySelector("#usePantry").addEventListener("change", e => {
    e.stopPropagation();
    settings.usePantry = e.target.checked;
    saveBurgerSettings(settings);
    refreshVisibleSuggestions();
  });

  // reset
  container.querySelector("#resetPreferences").addEventListener("click", e => {
    e.stopPropagation();
    resetRecipeFilters();
    renderBurgerMenu();
    refreshVisibleSuggestions();
  });

  if (document.getElementById("recipe-list")) initRecipeFilters();
}


// sauvegarde
function saveBurgerSettings(settings) {
  localStorage.setItem("dishelp_settings", JSON.stringify(settings));
  refreshVisibleSuggestions();
}


// ===============================
// FERMETURE MENU AU CLIC EXTERIEUR
// ===============================
document.addEventListener("click", (e) => {
  if (!sideMenu || !toggleBtn) return;
  if (!sideMenu.classList.contains("open")) return;

  if (!sideMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
    sideMenu.classList.remove("open");
    sideMenu.setAttribute("aria-hidden", "true");
    sideMenu.inert = true;
    document.body.classList.remove("menu-open");
    toggleBtn.innerHTML = '<span aria-hidden="true">≡</span><span>Filtrer</span>';
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Ouvrir les filtres de recettes");
  }
});

// ===============================
// SWIPE POUR FERMER LE MENU
// ===============================
let touchStartX = 0;
let touchEndX = 0;

sideMenu.addEventListener("touchstart", (e) => {
  if (!sideMenu.classList.contains("open")) return;
  touchStartX = e.touches[0].clientX;
});

sideMenu.addEventListener("touchmove", (e) => {
  if (!sideMenu.classList.contains("open")) return;
  touchEndX = e.touches[0].clientX;
});

sideMenu.addEventListener("touchend", () => {
  if (!sideMenu.classList.contains("open")) return;

  const swipeDistance = touchEndX - touchStartX;

  // swipe gauche suffisamment large
  if (swipeDistance < -60) {
    sideMenu.classList.remove("open");
    sideMenu.setAttribute("aria-hidden", "true");
    sideMenu.inert = true;
    document.body.classList.remove("menu-open");
    toggleBtn.innerHTML = '<span aria-hidden="true">≡</span><span>Filtrer</span>';
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Ouvrir les filtres de recettes");
  }
});

// Navigation robuste avec les raccourcis PWA et l'historique
function getHashTarget() {
  const target = location.hash.replace(/^#/, "");
  return ["home", "favorites", "shopping", "pantry", "profile", "recipes"].includes(target) ? target : null;
}

window.addEventListener("hashchange", () => {
  const target = getHashTarget();
  if (target) showPage(target);
});

const originalShowPage = showPage;
showPage = function(target, filter = null) {
  originalShowPage(target, filter);
  const hash = target === "home" ? "" : `#${target}`;
  if (location.hash !== hash) history.replaceState(null, "", `${location.pathname}${location.search}${hash}`);
};

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeRecipeModal();
    if (sideMenu?.classList.contains("open")) {
      sideMenu.classList.remove("open");
      sideMenu.setAttribute("aria-hidden", "true");
      sideMenu.inert = true;
      document.body.classList.remove("menu-open");
      toggleBtn.innerHTML = '<span aria-hidden="true">≡</span><span>Filtrer</span>';
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Ouvrir les filtres de recettes");
    }
  }
});

window.addEventListener("load", () => {
  const target = getHashTarget();
  if (target) showPage(target);
});