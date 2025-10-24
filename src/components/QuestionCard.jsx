const defaultQuestions = {
  HTML: [
    {
      id: 1,
      level: "Easy",
      question: "What does HTML stand for?",
      options: [
        "Hyperlinks and Text Markup Language",
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyper Tool Mark Language",
      ],
      correctAnswer: "Hyper Text Markup Language",
      aiHint: "Think about what web pages are built with — it’s not hyperlinks!",
    },
    {
      id: 2,
      level: "Easy",
      question: "Which tag is used to display the largest heading?",
      options: ["<heading>", "<h6>", "<h1>", "<head>"],
      correctAnswer: "<h1>",
      aiHint: "Headings go from h1 (largest) to h6 (smallest).",
    },
    {
      id: 3,
      level: "Medium",
      question: "Which HTML attribute is used to define inline styles?",
      options: ["font", "styles", "class", "style"],
      correctAnswer: "style",
      aiHint: "It’s the same attribute used for CSS inside HTML.",
    },
    {
      id: 4,
      level: "Medium",
      question: "What does the <a> tag define?",
      options: ["Anchor", "Alignment", "Article", "Action"],
      correctAnswer: "Anchor",
      aiHint: "It connects one page to another.",
    },
    {
      id: 5,
      level: "Medium",
      question: "Which attribute specifies an image’s alternate text?",
      options: ["title", "alt", "src", "longdesc"],
      correctAnswer: "alt",
      aiHint: "It helps with accessibility and appears if image fails to load.",
    },
    {
      id: 6,
      level: "Hard",
      question: "Which HTML element is used to specify a footer for a document?",
      options: ["<bottom>", "<footer>", "<section>", "<div>"],
      correctAnswer: "<footer>",
      aiHint: "It’s semantic and used at the bottom of the page.",
    },
    {
      id: 7,
      level: "Hard",
      question: "Which tag defines a table row?",
      options: ["<td>", "<th>", "<tr>", "<table>"],
      correctAnswer: "<tr>",
      aiHint: "It starts with 't' and represents a row.",
    },
    {
      id: 8,
      level: "Easy",
      question: "Which tag creates a line break?",
      options: ["<break>", "<lb>", "<br>", "<line>"],
      correctAnswer: "<br>",
      aiHint: "Short tag often used inside paragraphs.",
    },
    {
      id: 9,
      level: "Medium",
      question: "Which input type creates a slider control?",
      options: ["text", "range", "slider", "scroll"],
      correctAnswer: "range",
      aiHint: "The word also means the distance between two values.",
    },
    {
      id: 10,
      level: "Hard",
      question: "Which HTML tag is used for JavaScript code?",
      options: ["<js>", "<code>", "<script>", "<javascript>"],
      correctAnswer: "<script>",
      aiHint: "It’s the same tag browsers use to link JS files.",
    },
  
  ],

  CSS: [
    {
      id: 1,
      level: "Easy",
      question: "What does CSS stand for?",
      options: [
        "Colorful Style Sheets",
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Computer Style Sheets",
      ],
      correctAnswer: "Cascading Style Sheets",
      aiHint: "It defines how HTML elements are displayed.",
    },
    {
      id: 2,
      level: "Easy",
      question: "Which property changes text color?",
      options: ["font-color", "color", "text-color", "fgcolor"],
      correctAnswer: "color",
      aiHint: "The simplest property name possible.",
    },
    {
      id: 3,
      level: "Medium",
      question: "Which CSS property controls the text size?",
      options: ["font-style", "text-size", "font-size", "size"],
      correctAnswer: "font-size",
      aiHint: "It starts with 'font'.",
    },
  ],

  JavaScript: [
    {
      id: 1,
      level: "Easy",
      question: "Which keyword declares a variable in JavaScript?",
      options: ["var", "let", "const", "All of the above"],
      correctAnswer: "All of the above",
      aiHint: "Each of these works, but has different scope rules.",
    },
    {
      id: 2,
      level: "Easy",
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "<!-- -->", "#", "/* */"],
      correctAnswer: "//",
      aiHint: "Same as in C/C++ for single-line comments.",
    },
    {
      id: 3,
      level: "Medium",
      question: "Which method is used to write to the console?",
      options: [
        "console.print()",
        "console.write()",
        "console.log()",
        "log.console()",
      ],
      correctAnswer: "console.log()",
      aiHint: "The most common debugging tool in JS.",
    },
  
  ],

  React: [
    {
      id: 1,
      level: "Easy",
      question: "What is React?",
      options: [
        "A JavaScript framework",
        "A JavaScript library",
        "A database",
        "A language",
      ],
      correctAnswer: "A JavaScript library",
      aiHint: "It focuses only on the view layer (UI).",
    },
    {
      id: 2,
      level: "Easy",
      question: "What hook is used to manage state?",
      options: ["useData", "useEffect", "useState", "useContext"],
      correctAnswer: "useState",
      aiHint: "It lets your component remember values between renders.",
    },

  ],
};

export const loadQuestions = () => {
  const stored = localStorage.getItem("questions");
  if (stored) return JSON.parse(stored);
  return defaultQuestions;
};

export default defaultQuestions;
