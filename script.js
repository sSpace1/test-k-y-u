const form = document.getElementById("infoForm");
const statusText = document.getElementById("status");

// 🔴 THAY BẰNG LINK WEB APP CỦA BẠN
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwHinOo0lUt4UP6c2GEVlCOnKMeJYEqtGFxb7uO6ujbMaVUTV6te9_A6SJd0Ld2UbrSHA/exec";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const year = document.getElementById("year").value;

  const data = {
    name: name,
    phone: phone,
    year: year
  };

  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  statusText.innerText = "Đã gửi thông tin, cảm ơn bạn!";
  form.reset();
});
