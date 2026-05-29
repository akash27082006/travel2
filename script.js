// SHOW SIGNUP PAGE

function showSignup(){

  document
    .getElementById("signupPage")
    .classList.remove("hidden");

  document
    .getElementById("signinPage")
    .classList.add("hidden");

  document
    .getElementById("travelPage")
    .classList.add("hidden");
}

// SHOW SIGNIN PAGE

function showSignin(){

  document
    .getElementById("signinPage")
    .classList.remove("hidden");

  document
    .getElementById("signupPage")
    .classList.add("hidden");

  document
    .getElementById("travelPage")
    .classList.add("hidden");
}

// SHOW TRAVEL PAGE

function showTravelPage(){

  document
    .getElementById("travelPage")
    .classList.remove("hidden");

  document
    .getElementById("signupPage")
    .classList.add("hidden");

  document
    .getElementById("signinPage")
    .classList.add("hidden");
}

// PASSWORD TOGGLE

function togglePassword(id){

  let input =
    document.getElementById(id);

  if(input.type === "password"){
    input.type = "text";
  }
  else{
    input.type = "password";
  }
}

// SIGNUP VALIDATION

document
  .getElementById("signupForm")
  .addEventListener("submit",function(e){

  e.preventDefault();

  let fullName =
    document.getElementById("fullName");

  let email =
    document.getElementById("email");

  let phone =
    document.getElementById("phone");

  let city =
    document.getElementById("city");

  let password =
    document.getElementById("password");

  let confirmPassword =
    document.getElementById("confirmPassword");

  let valid = true;

  // REGEX

  let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let phonePattern =
    /^[0-9]{10}$/;

  let cityPattern =
    /^[A-Za-z\s]+$/;

  let passwordPattern =
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  // FULL NAME

  if(fullName.value.trim() === ""){

    setError(
      fullName,
      "nameError",
      "Full Name is required"
    );

    valid = false;
  }
  else{
    setSuccess(fullName,"nameError");
  }

  // EMAIL

  if(!emailPattern.test(email.value)){

    setError(
      email,
      "emailError",
      "Enter valid email"
    );

    valid = false;
  }
  else{
    setSuccess(email,"emailError");
  }

  // PHONE

  if(!phonePattern.test(phone.value)){

    setError(
      phone,
      "phoneError",
      "Phone must be 10 digits"
    );

    valid = false;
  }
  else{
    setSuccess(phone,"phoneError");
  }

  // CITY

  if(!cityPattern.test(city.value)){

    setError(
      city,
      "cityError",
      "Only alphabets allowed"
    );

    valid = false;
  }
  else{
    setSuccess(city,"cityError");
  }

  // PASSWORD

  if(!passwordPattern.test(password.value)){

    setError(
      password,
      "passwordError",
      "Minimum 8 chars with letters & numbers"
    );

    valid = false;
  }
  else{
    setSuccess(password,"passwordError");
  }

  // CONFIRM PASSWORD

  if(confirmPassword.value !== password.value){

    setError(
      confirmPassword,
      "confirmPasswordError",
      "Passwords do not match"
    );

    valid = false;
  }
  else{
    setSuccess(
      confirmPassword,
      "confirmPasswordError"
    );
  }

  // SAVE USER DATA

  if(valid){

    let userData = {

      fullName: fullName.value,
      email: email.value,
      phone: phone.value,
      city: city.value,
      password: password.value

    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    alert("Signup Successful!");

    showSignin();
  }

});

// SIGNIN VALIDATION

document
  .getElementById("signinForm")
  .addEventListener("submit",function(e){

  e.preventDefault();

  let signinEmail =
    document.getElementById("signinEmail");

  let signinPassword =
    document.getElementById("signinPassword");

  let storedUser =
    JSON.parse(localStorage.getItem("user"));

  let valid = true;

  let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // EMAIL

  if(!emailPattern.test(signinEmail.value)){

    setError(
      signinEmail,
      "signinEmailError",
      "Enter valid email"
    );

    valid = false;
  }
  else{
    setSuccess(
      signinEmail,
      "signinEmailError"
    );
  }

  // PASSWORD

  if(signinPassword.value.trim() === ""){

    setError(
      signinPassword,
      "signinPasswordError",
      "Password required"
    );

    valid = false;
  }
  else{
    setSuccess(
      signinPassword,
      "signinPasswordError"
    );
  }

  // AUTHENTICATION

  if(valid){

    if(
      storedUser &&
      signinEmail.value === storedUser.email &&
      signinPassword.value === storedUser.password
    ){

      alert("Login Successful!");

      showTravelPage();

    }
    else{

      alert("Invalid Email or Password");

    }

  }

});

// ERROR FUNCTION

function setError(input,id,message){

  input.classList.add("failure");

  input.classList.remove("success");

  document
    .getElementById(id)
    .innerText = message;
}

// SUCCESS FUNCTION

function setSuccess(input,id){

  input.classList.add("success");

  input.classList.remove("failure");

  document
    .getElementById(id)
    .innerText = "";
}

// LOGOUT FUNCTION

function logout(){

  showSignin();
}