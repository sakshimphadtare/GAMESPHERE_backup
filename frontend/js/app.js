console.log("Connected To JavaScript");

if (document.getElementById("registrationForm")) {
  // Registration Form Code
  const formData = document.getElementById("registrationForm");
  const confirmationMessage = document.getElementById("confirmationMessage");

  formData.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent default form submission

    const data = new FormData(registrationForm);

    const formDataObject = Object.fromEntries(data);

    const jsonData = JSON.stringify(formDataObject);

    function handleRedirect() {
      window.location.href = "/index.html";
      formData.reset();
    }

    console.log("FormData:", jsonData);
    fetch("http://localhost/gamesphere/add/register", {
      method: "POST",
      body: jsonData,
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Something went wrong");
        }
      })
      .then((data) => {
        console.log(data);
        if (data.status === 200) {
          confirmationMessage.textContent = "Account Created Successfully";
          confirmationMessage.style.display = "block";
          confirmationMessage.style.color = "green";
          confirmationMessage.style.textAlign = "center";
          setTimeout(handleRedirect, 2000);
          console.log("User Registered Successfully");
        }
      })
      .catch((error) => {
        // Handle errors
        console.error(error);
        confirmationMessage.textContent =
          "Faced Errror while creating your Account";
        confirmationMessage.style.display = "block";
        confirmationMessage.style.color = "red";
        confirmationMessage.style.textAlign = "center";
      });
  });
}

if (document.getElementById("loginForm")) {
  // Login Form Code
  const loginFormData = document.getElementById("loginForm");
  const errorMessage = document.getElementById("errorMessage");

  loginFormData.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(loginFormData);

    const loginFormObject = Object.fromEntries(data);

    const jsonData = JSON.stringify(loginFormObject);
    console.log("FormData:", jsonData);
    fetch("http://localhost/gamesphere/user/login", {
      method: "POST",
      body: jsonData,
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Something went wrong");
        }
      })
      .then((data) => {
        console.log(data);
        if (data.status === 200) {
          window.location.href = "/frontend/pages/games-menu/Menu.html";
          loginFormData.reset();
          console.log("Logged in Successfully");
        }
      })
      .catch((error) => {
        // Handle any errors
        console.log(error);
        errorMessage.textContent = "Incorrect Credentials";
        errorMessage.style.display = "block";
        errorMessage.style.textAlign = "center";
      });
  });
}

//Create a New Account Button
if (document.getElementById("createAccountBtn")) {
  const createNewAccount = document.getElementById("createAccountBtn");

  createNewAccount.addEventListener("click", function () {
    window.location.href = "/frontend/pages/register/Register.html";
  });
}

//Logout Button
if (document.getElementById("logoutbtn")) {
  const logoutbtn = document.getElementById("logoutbtn");

  logoutbtn.addEventListener("click", function () {
    window.location.href = "/frontend/index.html";
  });
}
//Exit
if (document.getElementById("exitBtn")) {
  const logoutbtn = document.getElementById("exitBtn");

  logoutbtn.addEventListener("click", function () {
    window.location.href = "/frontend/pages/games-menu/Menu.html";
  });
}

