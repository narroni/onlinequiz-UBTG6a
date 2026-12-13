function showError(id, message) {
  const errorElement = document.getElementById("error-" + id);
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function clearErrors() {
  const errors = document.querySelectorAll(".error");
  for (let i = 0; i < errors.length; i++) {
    errors[i].textContent = "";
  }
}

function isValidEmail(email) {
  const atIndex = email.indexOf("@");
  const dotIndex = email.lastIndexOf(".");
  return email.indexOf(" ") === -1 && atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < email.length - 1;
}

function getUsers() {
  const saved = localStorage.getItem("users");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

const toggleButtons = document.querySelectorAll(".toggle-password");

for (let i = 0; i < toggleButtons.length; i++) {
  toggleButtons[i].addEventListener("click", function () {
    const fieldId = this.getAttribute("data-field");
    const input = document.getElementById(fieldId);
    const icon = this.querySelector(".material-symbols-outlined");

    if (input.type === "password") {
      input.type = "text";
      icon.textContent = "visibility_off";
      this.setAttribute("aria-label", "Fsheh fjalekalimin");
    } else {
      input.type = "password";
      icon.textContent = "visibility";
      this.setAttribute("aria-label", "Shfaq fjalekalimin");
    }
  });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const major = document.getElementById("major").value;
    const selectedYear = document.querySelector('input[name="year"]:checked');
    const terms = document.getElementById("terms").checked;

    const users = getUsers();
    let valid = true;

    if (firstName === "") {
      showError("firstName", "Shkruaj emrin.");
      valid = false;
    }

    if (lastName === "") {
      showError("lastName", "Shkruaj mbiemrin.");
      valid = false;
    }

    if (email === "") {
      showError("email", "Shkruaj email-in.");
      valid = false;
    } else if (!isValidEmail(email)) {
      showError("email", "Shkruaj nje email te vlefshem.");
      valid = false;
    } else {
      for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
          showError("email", "Ky email ekziston. Kycu te Login.");
          valid = false;
        }
      }
    }

    if (password === "") {
      showError("password", "Shkruaj fjalekalimin.");
      valid = false;
    } else if (password.length < 8) {
      showError("password", "Fjalekalimi duhet te kete te pakten 8 karaktere.");
      valid = false;
    }

    if (confirmPassword === "") {
      showError("confirmPassword", "Konfirmo fjalekalimin.");
      valid = false;
    } else if (confirmPassword !== password) {
      showError("confirmPassword", "Fjalekalimet nuk perputhen.");
      valid = false;
    }

    if (major === "") {
      showError("major", "Zgjidh drejtimin.");
      valid = false;
    }

    if (!selectedYear) {
      showError("year", "Zgjidh vitin e studimeve.");
      valid = false;
    }

    if (!terms) {
      showError("terms", "Duhet te pranosh kushtet e perdorimit.");
      valid = false;
    }

    if (!valid) {
      return;
    }

    users.push({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
      major: major,
      year: selectedYear.value
    });

    localStorage.setItem("users", JSON.stringify(users));
    window.location.href = "login.html?registered=1";
  });
}

function showMessage(text, type) {
  const messageBox = document.getElementById("message");
  if (!messageBox) {
    return;
  }
  messageBox.textContent = text;
  messageBox.className = "message message-" + type;
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  const params = new URLSearchParams(window.location.search);
  if (params.get("registered") === "1") {
    showMessage("Llogaria u krijua. Tani kycu.", "success");
  } else if (params.get("redirect") === "1") {
    showMessage("Kycu qe te fillosh kuizin.", "info");
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("rememberMe").checked;

    let valid = true;

    if (email === "") {
      showError("email", "Shkruaj email-in.");
      valid = false;
    } else if (!isValidEmail(email)) {
      showError("email", "Shkruaj nje email te vlefshem.");
      valid = false;
    }

    if (password === "") {
      showError("password", "Shkruaj fjalekalimin.");
      valid = false;
    }

    if (!valid) {
      return;
    }

    const users = getUsers();
    let foundUser = null;

    for (let i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        foundUser = users[i];
      }
    }

    if (foundUser === null) {
      showError("email", "Ky email nuk eshte i regjistruar. Krijo llogari te Register.");
      return;
    }

    if (foundUser.password !== password) {
      showError("password", "Fjalekalimi eshte gabim.");
      return;
    }

    const activeUser = {
      name: foundUser.firstName + " " + foundUser.lastName,
      email: foundUser.email
    };

    if (rememberMe) {
      localStorage.setItem("activeUser", JSON.stringify(activeUser));
      sessionStorage.removeItem("activeUser");
    } else {
      sessionStorage.setItem("activeUser", JSON.stringify(activeUser));
      localStorage.removeItem("activeUser");
    }

    window.location.href = "kuizet.html";
  });
}
