document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const result = document.getElementById("result");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message ) {
      result.textContent = "Iltimos, barcha maydonlarni to'ldiring!";
      result.className = "text-center font-semibold text-red-600";
      return;
    }

    result.textContent = "Xabaringiz yuborildi!";
    result.className = "text-center font-semibold text-green-600";

    form.reset();
  });

});