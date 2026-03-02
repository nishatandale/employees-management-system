document.getElementById("username").innerText =
  localStorage.getItem("username");

document.getElementById("email").innerText =
  localStorage.getItem("email");

document.getElementById("company").innerText =
  localStorage.getItem("company");

function logout(){
  window.location.href = "login.html";
}
