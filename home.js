const isLoggedIn = sessionStorage.getItem("isLogIn");
if (!isLoggedIn) {
  window.location.replace("index.html");
} 