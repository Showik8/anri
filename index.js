const questions = [
  {
    id: 1,
    kitxva: "ვინ არის შოთა აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
  {
    id: 2,
    kitxva: "ვინ აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
  {
    id: 3,
    kitxva: "ვინ  შოთა აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
  {
    id: 4,
    kitxva: "ვინ არის შოთა აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
  {
    id: 5,
    kitxva: "ვინ არის შოთა აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
  {
    id: 6,
    kitxva: "ვინ არის შოთა აბაშიძე",
    savaraudo: ["პასუხი1", "პასუხი2", "პასუხი3", "პასუხი4"],
    swori: "პასუხი2",
  },
];

const card = document.getElementById("card");

let questionIndex = 0;
let qula = 0;

function renderQuestion() {
  const question = questions[questionIndex];

  if (questions.length == questionIndex) {
    card.innerHTML = `<h1>kitxvebi ukve agaraa sheni qulebia ${qula}</h1>`;
  } else {
    const h1 = document.createElement("h1");
    h1.innerText = question.kitxva;
    const h2 = document.createElement("h2");
    h2.innerText = qula;
    card.appendChild(h2);
    card.appendChild(h1);

    question.savaraudo.map((savaraudo, index) => {
      const button = document.createElement("button");
      button.id = `button_${index}`;
      button.innerText = savaraudo;
      button.addEventListener("click", () =>
        checkAnswer(index, question, savaraudo),
      );
      card.appendChild(button);
    });
  }
}

function checkAnswer(index, kitxva, pasuxi) {
  const button = document.getElementById(`button_${index}`);
  if (kitxva.swori === pasuxi) {
    button.classList.add("sworia");

    qula++;
  } else {
    button.classList.add("mcdaria");
  }

  setTimeout(() => {
    card.innerHTML = "";
    questionIndex++;
    renderQuestion();
  }, 500);
}

renderQuestion();
