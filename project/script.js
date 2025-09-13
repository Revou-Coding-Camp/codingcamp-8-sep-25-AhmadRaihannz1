document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("result").textContent = "Halo " + name + ", pesanmu sudah terkirim!";
});
