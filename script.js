// Home Page Button
function sayHello() {
  alert("Hello 👋 Thanks for visiting my portfolio!");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let message = document.getElementById("message").value.trim();

      successMessage.textContent = "";
      successMessage.style.color = "";

      if (name === "" || email === "" || message === "") {
        successMessage.textContent = "All fields are required!";
        successMessage.style.color = "red";
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        successMessage.textContent = "Enter a valid email!";
        successMessage.style.color = "red";
      } else {
        successMessage.textContent = "Message sent successfully ✅";
        successMessage.style.color = "green";
        form.reset();
      }
    });
  }
});
