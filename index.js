let modeBtn = document.querySelector("#themeToggle");

modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("darkmode");
    modeBtn.textContent = document.body.classList.contains("darkmode")
    ? "Light Mode"
    : "Dark Mode"
})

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
    options: [
      "2 poäng",
      "3 poäng",
      "4 poäng",
      "5 poäng"
    ],
    correctAnswer: 2
  },
  {
    id: 6,
    type: "single",
    question: "Vad kallas slaget som slås innan bollen hinner studsa?",
    options: [
      "Slice",
      "Volley",
      "Lob",
      "Smash"
    ],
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
    options: [
      "30-30",
      "40-40",
      "40-30",
      "30-40"
    ],
    correctAnswer: 1
  },

  // Checkbox-frågor (flera rätt)
  {
    id: 9,
    type: "multi",
    question: "Vilka av följande är vanliga underlag i proffstennis?",
    options: [
      "Grus",
      "Is",
      "Hardcourt",
      "Gräs"
    ],
    correctAnswers: [0, 2, 3]
  },
  {
    id: 10,
    type: "multi",
    question: "Vilka av följande turneringar är Grand Slam-turneringar?",
    options: [
      "Wimbledon",
      "Australian Open",
      "Miami Open",
      "US Open"
    ],
    correctAnswers: [0, 1, 3]
  },
  {
    id: 11,
    type: "multi",
    question: "Vilka av dessa är officiella matchtyper i tennis?",
    options: [
      "Singel",
      "Dubbel",
      "Trippel",
      "Mixed dubbel"
    ],
    correctAnswers: [0, 1, 3]
  },
  {
    id: 12,
    type: "truefalse",
    question: "En boll som träffar nätet på serve men går in i rätt serveruta spelas om.",
    correctAnswer: true
  }
];

