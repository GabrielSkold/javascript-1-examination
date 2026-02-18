const themeBtn = document.querySelector("#themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("darkmode");
  themeBtn.textContent = document.body.classList.contains("darkmode")
    ? "Light Mode"
    : "Dark Mode";
});

const questions = [
  // Sant/Falskt
  {
    id: 1,
    type: "truefalse",
    question: "En tiebreak i tennis spelas vanligtvis först till 7 poäng (med minst två poängs marginal).",
    correctAnswer: true
  },
  {
    id: 2,
    type: "truefalse",
    question: "I tennis får man två chanser på sig att serva.",
    correctAnswer: true
  },
  {
    id: 3,
    type: "truefalse",
    question: "En boll som nuddar linjen räknas som ute.",
    correctAnswer: false
  },
  {
    id: 4,
    type: "truefalse",
    question: "Serve måste alltid slås underifrån i tennis.",
    correctAnswer: false
  },

  // Multiple choice (en rätt)
  {
    id: 5,
    type: "single",
    question: "Hur många poäng behöver man normalt vinna för att ta ett game (utan tiebreak/regelförenklingar)?",
    options: ["2 poäng", "3 poäng", "4 poäng", "5 poäng"],
    correctAnswer: 2
  },
  {
    id: 6,
    type: "single",
    question: "Vad kallas slaget som slås innan bollen hinner studsa?",
    options: ["Slice", "Volley", "Lob", "Smash"],
    correctAnswer: 1
  },
  {
    id: 7,
    type: "single",
    question: "Vad betyder det att göra ett 'break' i tennis?",
    options: [
      "Att vinna ett game i motståndarens serve",
      "Att förlora ett game i egen serve",
      "Att vinna ett set utan gameförlust",
      "Att ta en paus mellan gamen"
    ],
    correctAnswer: 0
  },
  {
    id: 8,
    type: "single",
    question: "Vad står det i poäng när man säger 'deuce'?",
    options: ["30-30", "40-40", "40-30", "30-40"],
    correctAnswer: 1
  },

  // Checkbox-frågor (flera rätt)
  {
    id: 9,
    type: "multi",
    question: "Vilka av följande är vanliga underlag i proffstennis?",
    options: ["Grus", "Is", "Hardcourt", "Gräs"],
    correctAnswers: [0, 2, 3]
  },
  {
    id: 10,
    type: "multi",
    question: "Vilka av följande turneringar är Grand Slam-turneringar?",
    options: ["Wimbledon", "Australian Open", "Miami Open", "US Open"],
    correctAnswers: [0, 1, 3]
  },
  {
    id: 11,
    type: "multi",
    question: "Vilka av dessa är officiella matchtyper i tennis?",
    options: ["Singel", "Dubbel", "Trippel", "Mixed dubbel"],
    correctAnswers: [0, 1, 3]
  },
  {
    id: 12,
    type: "truefalse",
    question: "En boll som träffar nätet på serve men går in i rätt serveruta spelas om.",
    correctAnswer: true
  }
];

const quizContainer = document.querySelector("#quiz-container");

questions.forEach(question => {
  const quizCard = document.createElement("div");
  quizCard.classList.add("question");
  quizCard.dataset.questionId = question.id;

  const questionP = document.createElement("p");
  questionP.innerText = question.question;
  quizCard.append(questionP);

  const optionsContainer = document.createElement("div");
  quizCard.append(optionsContainer);

  if (question.type === "truefalse") {
    ["true", "false"].forEach(val => {
      const label = document.createElement("label");
      label.classList.add("option-label");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "q" + question.id;
      radio.value = val;

      label.append(radio, val === "true" ? " Sant" : " Falskt");
      optionsContainer.append(label);
    });
  }

  if (question.type === "single") {
    question.options.forEach((optionText, index) => {
      const label = document.createElement("label");
      label.classList.add("option-label");

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "q" + question.id;
      radio.value = index;

      label.append(radio, " " + optionText);
      optionsContainer.append(label);
    });
  }

  if (question.type === "multi") {
    question.options.forEach((optionText, index) => {
      const label = document.createElement("label");
      label.classList.add("option-label");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "q" + question.id;
      checkbox.value = index;

      label.append(checkbox, " " + optionText);
      optionsContainer.append(label);
    });
  }

  quizContainer.append(quizCard);
});

const resultBtn = document.querySelector("#result-btn");
const resultSection = document.querySelector("#result");

resultBtn.addEventListener("click", () => {
  let totalScore = 0;

  questions.forEach(question => {
    let isCorrect = false;
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    const selected = document.querySelector(`input[name="q${question.id}"]:checked`);

    if (question.type === "truefalse") {
      if (selected) {
        const userAnswer = selected.value === "true";
        if (userAnswer === question.correctAnswer) {
          totalScore++;
          isCorrect = true;
        }
      }
    }

    if (question.type === "single") {
      if (selected) {
        const userIndex = Number(selected.value);
        if (userIndex === question.correctAnswer) {
          totalScore++;
          isCorrect = true;
        }
      }
    }

    if (question.type === "multi") {
      const selectedBoxes = document.querySelectorAll(`input[name="q${question.id}"]:checked`);
      const userIndexes = Array.from(selectedBoxes).map(box => Number(box.value));

      userIndexes.forEach(index => {
        if (question.correctAnswers.includes(index)) totalScore++;
      });

      const correct = question.correctAnswers.slice().sort();
      const user = userIndexes.slice().sort();
      const allMatch =
        correct.length === user.length &&
        correct.every((value, idx) => value === user[idx]);

      if (allMatch) isCorrect = true;
    }

    card.classList.toggle("correct", isCorrect);
    card.classList.toggle("incorrect", !isCorrect);
  });

  const maxScore = questions.reduce((sum, q) => {
    return sum + (q.type === "multi" ? q.correctAnswers.length : 1);
  }, 0);

  const percentage = Math.round((totalScore / maxScore) * 100);
  let message, colorClass;

  if (percentage < 50) {
    message = "Underkänt 😬";
    colorClass = "fail";
  } else if (percentage <= 75) {
    message = "Bra jobbat! 👍";
    colorClass = "ok";
  } else {
    message = "Riktigt bra jobbat! 🎾";
    colorClass = "good";
  }

  resultSection.innerHTML = `
    <h2>${message}</h2>
    <p>Du fick ${totalScore} poäng av ${maxScore} möjliga (${percentage}%).</p>
  `;
  resultSection.className = colorClass;

  resultSection.scrollIntoView({ behavior: "smooth", block: "center" });
});