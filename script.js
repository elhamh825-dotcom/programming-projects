const studentsView = document.getElementById("studentsView");
const detailsView = document.getElementById("detailsView");
const backBtn = document.getElementById("backBtn");

const studentNameBox = document.getElementById("studentNameBox");
const mainQuestionBox = document.getElementById("mainQuestionBox");
const mainProjectBox = document.getElementById("mainProjectBox");
const chosenQuestionBox = document.getElementById("chosenQuestionBox");
const chosenProjectBox = document.getElementById("chosenProjectBox");

const studentCards = document.querySelectorAll(".student-card");

studentCards.forEach((card) => {
  card.addEventListener("click", () => {
    const template = card.querySelector(".student-data");
    if (!template) return;

    const data = template.content;

    studentNameBox.innerHTML = data.querySelector(".s-name").innerHTML.trim();
    mainQuestionBox.innerHTML = data.querySelector(".s-main-q").innerHTML.trim();
    mainProjectBox.innerHTML = data.querySelector(".s-main-p").innerHTML.trim();
    chosenQuestionBox.innerHTML = data.querySelector(".s-chosen-q").innerHTML.trim();
    chosenProjectBox.innerHTML = data.querySelector(".s-chosen-p").innerHTML.trim();

    studentsView.classList.add("hidden");
    detailsView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

backBtn.addEventListener("click", () => {
  detailsView.classList.add("hidden");
  studentsView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});