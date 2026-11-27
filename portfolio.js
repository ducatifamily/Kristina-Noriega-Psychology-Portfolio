const printButton = document.querySelector("#print-resume");
printButton.hidden = false;
printButton.addEventListener("click", () => window.print());

const answers = document.querySelector(".answers");
const feedback = document.querySelector("#feedback");
answers.hidden = false;
for (const answer of answers.querySelectorAll("button")) {
  answer.setAttribute("aria-pressed", "false");
  answer.addEventListener("click", () => {
    for (const option of answers.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === answer));
    }
    feedback.textContent = answer.dataset.feedback;
  });
}

let closedRoles = [];
window.addEventListener("beforeprint", () => {
  closedRoles = [...document.querySelectorAll(".roles details:not([open])")];
  for (const role of closedRoles) role.open = true;
});
window.addEventListener("afterprint", () => {
  for (const role of closedRoles) role.open = false;
});
