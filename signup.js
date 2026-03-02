document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault();

  localStorage.setItem("username", username.value);
  localStorage.setItem("email", email.value);
  localStorage.setItem("company", company.value);
  localStorage.setItem("password", password.value);

  window.location.href = "home.html";
});
