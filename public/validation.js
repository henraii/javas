function validateUsername(value) {
  if (!value) return "You must provide a username.";
  if (!/^[a-zA-Z0-9]+$/.test(value)) return "Username must be alphanumeric.";
  return "";
}

function validateEmail(value) {
  if (!value) return "You must provide an email.";
  if (!/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(value))
    return "Email must be valid.";
  return "";
}

function validatePassword(value) {
  if (!value) return "You must provide a password.";
  if (!/(?=.*[a-z])(?=.*[^\da-zA-Z]).{8,}/.test(value))
    return "Password must be at least 8 characters long, with lowercase and symbol.";
  return "";
}

function updateValidation(fieldName) {
  const input = document.getElementById(`${fieldName}-register`);
  const value = input.value;
  let error = "";

  if (fieldName === "username") error = validateUsername(value);
  if (fieldName === "email") error = validateEmail(value);
  if (fieldName === "password") error = validatePassword(value);

  if (error) {
    input.classList.add("is-invalid");
    input.placeholder = error; // error appears as placeholder
  } else {
    input.classList.remove("is-invalid");
    // reset placeholder to default
    if (fieldName === "username") input.placeholder = "Pick a username";
    if (fieldName === "email") input.placeholder = "you@example.com";
    if (fieldName === "password") input.placeholder = "Create a password";
  }
}


function getAllErrors() {
  return [
    validateUsername(document.getElementById("username-register").value),
    validateEmail(document.getElementById("email-register").value),
    validatePassword(document.getElementById("password-register").value),
  ].filter(Boolean);
}

document.getElementById("registration-form").addEventListener("submit", async function(e){
  e.preventDefault();

  const errors = getAllErrors();

  if (errors.length) {
    alertBar.innerHTML = "<ul><li>Please fix username, email, or password.</li></ul>";
    alertBar.style.display = "block";
    return;
  }

  const formData = {
    username: document.getElementById("username-register").value,
    email: document.getElementById("email-register").value,
    password: document.getElementById("password-register").value
  };

  try {
    const res = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    // ✅ Since server sends HTML/text, not JSON:
    const result = await res.text();

    if (result.includes("Sign up successful")) {
      // Replace current page with server’s success message
      document.open();
      document.write(result);
      document.close();
    } else {
      alertBar.innerHTML = "<ul><li>Unexpected server response</li></ul>";
      alertBar.style.display = "block";
    }
  } catch(err) {
    alert("An error occurred during registration.");
  }
});



// live validation
["username", "email", "password"].forEach((field) => {
  document
    .getElementById(`${field}-register`)
    .addEventListener("input", () => updateValidation(field));
});


