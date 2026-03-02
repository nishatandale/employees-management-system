document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  if(
    email.value === localStorage.getItem("email") &&
    password.value === localStorage.getItem("password")
  ){
    window.location.href = "profile.html";
  } else {
    alert("Invalid login details");
  }
});
