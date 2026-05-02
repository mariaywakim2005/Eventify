// const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// // protect pages except login
// if (!currentUser && !window.location.href.includes("login.html")) {
//   window.location.href = "login.html";
// }

// // navbar
// const userNav = document.getElementById("userNav");

// if (currentUser && userNav) {
//   userNav.innerHTML = `
//     Welcome, ${currentUser.username}
//     <a href="#" id="logout">Logout</a>
//   `;
// }

// // logout
// document.addEventListener("click", (e) => {
//   if (e.target.id === "logout") {
//     localStorage.removeItem("currentUser");
//     window.location.href = "login.html";
//   }
// });