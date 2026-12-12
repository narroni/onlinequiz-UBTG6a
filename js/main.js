function getActiveUser() {
  let saved = localStorage.getItem("activeUser");
  if (saved === null) {
    saved = sessionStorage.getItem("activeUser");
  }
  if (saved === null) {
    return null;
  }
  return JSON.parse(saved);
}

function logout() {
  localStorage.removeItem("activeUser");
  sessionStorage.removeItem("activeUser");
  window.location.href = "index.html";
}

function setupHamburger() {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const icon = hamburger.querySelector(".material-symbols-outlined");

  hamburger.addEventListener("click", function () {
    nav.classList.toggle("open");
    if (nav.classList.contains("open")) {
      icon.textContent = "close";
    } else {
      icon.textContent = "menu";
    }
  });
}

function showAccount(user) {
  const account = document.getElementById("account");
  account.textContent = "";

  const icon = document.createElement("span");
  icon.className = "material-symbols-outlined";
  icon.textContent = "person";

  const name = document.createElement("span");
  name.className = "username";
  name.textContent = user.name;

  const logoutButton = document.createElement("button");
  logoutButton.className = "btn-logout";
  logoutButton.textContent = "Dil";
  logoutButton.addEventListener("click", logout);

  account.appendChild(icon);
  account.appendChild(name);
  account.appendChild(logoutButton);

  const nameOnPage = document.getElementById("nameOnPage");
  if (nameOnPage) {
    nameOnPage.textContent = user.name;
  }
}

const activeUser = getActiveUser();

if (document.body.dataset.protected === "yes" && activeUser === null) {
  window.location.href = "login.html?redirect=1";
}

setupHamburger();

if (activeUser !== null) {
  showAccount(activeUser);
}
