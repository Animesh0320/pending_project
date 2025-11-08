let textArea = document.getElementById("textArea");
let countDisplay = document.getElementById("count");

textArea.addEventListener("input", function () {
  countDisplay.textContent = textArea.value.length;
});
