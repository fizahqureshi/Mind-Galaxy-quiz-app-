export const defaultQuestions = {
  HTML: [
    { id: 1, question: "Which tag is used to create a hyperlink in HTML?", options: ["<a>", "<link>", "<href>", "<url>"], correctAnswer: "<a>", hint: "It stands for 'anchor'." },
    { id: 2, question: "Which tag defines a paragraph?", options: ["<para>", "<p>", "<pg>", "<text>"], correctAnswer: "<p>", hint: "Used to wrap text paragraphs." },
    { id: 3, question: "Which HTML tag displays an image?", options: ["<img>", "<image>", "<src>", "<pic>"], correctAnswer: "<img>", hint: "It uses the src attribute." },
    { id: 4, question: "What does the <title> tag define?", options: ["Browser tab title", "Main heading", "Meta info", "Body title"], correctAnswer: "Browser tab title", hint: "It appears in the browser tab." },
    { id: 5, question: "Which tag defines a table row?", options: ["<tr>", "<td>", "<th>", "<table>"], correctAnswer: "<tr>", hint: "Short for 'table row'." },
    { id: 6, question: "What is the largest heading tag?", options: ["<h1>", "<h6>", "<header>", "<head>"], correctAnswer: "<h1>", hint: "Heading levels go from 1 to 6." },
    { id: 7, question: "Which tag creates a line break?", options: ["<br>", "<break>", "<lb>", "<newline>"], correctAnswer: "<br>", hint: "Self-closing tag." },
    { id: 8, question: "Which tag defines an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], correctAnswer: "<ul>", hint: "It uses <li> inside it." },
    { id: 9, question: "Which attribute defines alternative text for an image?", options: ["alt", "src", "title", "desc"], correctAnswer: "alt", hint: "Used for accessibility." },
    { id: 10, question: "Which tag emphasizes text?", options: ["<em>", "<strong>", "<i>", "<mark>"], correctAnswer: "<em>", hint: "Adds emphasis semantically." },
    { id: 11, question: "Which tag creates a numbered list?", options: ["<ol>", "<ul>", "<list>", "<num>"], correctAnswer: "<ol>", hint: "Ordered means numbered." },
    { id: 12, question: "What does the DOCTYPE declaration do?", options: ["Defines HTML version", "Adds meta info", "Links styles", "None"], correctAnswer: "Defines HTML version", hint: "It’s on the first line of HTML." },
    { id: 13, question: "Which element contains metadata?", options: ["<head>", "<meta>", "<body>", "<script>"], correctAnswer: "<head>", hint: "It’s not visible to users." },
    { id: 14, question: "Which attribute opens a link in a new tab?", options: ['target="_blank"', 'newtab="true"', 'ref="new"', 'open="tab"'], correctAnswer: 'target="_blank"', hint: "Begins with the word 'target'." },
    { id: 15, question: "Which tag defines a section or container?", options: ["<div>", "<span>", "<section>", "<container>"], correctAnswer: "<div>", hint: "Commonly used for layout." }
  ],

  CSS: [
    { id: 1, question: "Which property changes text color?", options: ["color", "font-color", "text-color", "font-style"], correctAnswer: "color", hint: "Used to set font color." },
    { id: 2, question: "Which property changes font size?", options: ["font-size", "text-size", "size", "font-style"], correctAnswer: "font-size", hint: "Measured in px, em, or rem." },
    { id: 3, question: "Which property sets the background color?", options: ["background-color", "bgcolor", "color", "background"], correctAnswer: "background-color", hint: "Has a hyphen." },
    { id: 4, question: "Which property makes text bold?", options: ["font-weight", "font-bold", "bold", "text-style"], correctAnswer: "font-weight", hint: "Use 'bold' as a value." },
    { id: 5, question: "Which property changes font type?", options: ["font-family", "font-type", "font", "text-font"], correctAnswer: "font-family", hint: "Defines list of fonts." },
    { id: 6, question: "Which property adds space inside the border?", options: ["padding", "margin", "gap", "space"], correctAnswer: "padding", hint: "Inside the box." },
    { id: 7, question: "Which property adds space outside the border?", options: ["margin", "padding", "gap", "offset"], correctAnswer: "margin", hint: "Outside spacing." },
    { id: 8, question: "Which selector targets by ID?", options: ["#id", ".id", "id()", "id:"], correctAnswer: "#id", hint: "Begins with a hash." },
    { id: 9, question: "Which property aligns text horizontally?", options: ["text-align", "align-text", "justify", "align"], correctAnswer: "text-align", hint: "Values: left, center, right." },
    { id: 10, question: "Which property makes text italic?", options: ["font-style", "font-italic", "text-style", "italic"], correctAnswer: "font-style", hint: "Use 'italic' as value." },
    { id: 11, question: "Which property sets element width?", options: ["width", "max-width", "element-width", "size"], correctAnswer: "width", hint: "Defines horizontal size." },
    { id: 12, question: "Which property hides an element completely?", options: ["display: none", "visibility: hidden", "hidden: true", "opacity: 0"], correctAnswer: "display: none", hint: "Removes it from layout." },
    { id: 13, question: "Which property sets border color?", options: ["border-color", "color", "border", "outline-color"], correctAnswer: "border-color", hint: "Defines border hue." },
    { id: 14, question: "Which property makes corners rounded?", options: ["border-radius", "corner-radius", "radius", "border-curve"], correctAnswer: "border-radius", hint: "Used for circles and curves." },
    { id: 15, question: "Which CSS unit is relative to the root font size?", options: ["rem", "em", "px", "%"], correctAnswer: "rem", hint: "Based on root element." }
  ],

  JavaScript: [
    { id: 1, question: "Which keyword declares a variable in ES6?", options: ["var", "let", "define", "new"], correctAnswer: "let", hint: "Block-scoped." },
    { id: 2, question: "Which symbol is used for comments?", options: ["//", "/*", "#", "<!--"], correctAnswer: "//", hint: "Single-line comment." },
    { id: 3, question: "Which function converts JSON to object?", options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "parse.JSON()"], correctAnswer: "JSON.parse()", hint: "Opposite of stringify." },
    { id: 4, question: "What does === check?", options: ["Value only", "Type only", "Value and type", "None"], correctAnswer: "Value and type", hint: "Strict equality." },
    { id: 5, question: "Which function logs data to console?", options: ["console.log()", "alert()", "print()", "debug()"], correctAnswer: "console.log()", hint: "Used for debugging." },
    { id: 6, question: "Which keyword declares a constant?", options: ["static", "let", "const", "final"], correctAnswer: "const", hint: "Immutable variable." },
    { id: 7, question: "Which method adds to end of array?", options: ["push()", "pop()", "shift()", "unshift()"], correctAnswer: "push()", hint: "Appends element." },
    { id: 8, question: "Which operator concatenates strings?", options: ["+", "&", ".", ","], correctAnswer: "+", hint: "Adds strings." },
    { id: 9, question: "What type is typeof []?", options: ["array", "object", "list", "undefined"], correctAnswer: "object", hint: "Arrays are objects." },
    { id: 10, question: "Which method lowers case of string?", options: ["toLowerCase()", "lower()", "string.lower()", "toLow()"], correctAnswer: "toLowerCase()", hint: "Begins with 'to'." },
    { id: 11, question: "Which loop runs at least once?", options: ["do...while", "for", "while", "foreach"], correctAnswer: "do...while", hint: "Condition checked last." },
    { id: 12, question: "Which function delays execution?", options: ["setTimeout()", "delay()", "sleep()", "pause()"], correctAnswer: "setTimeout()", hint: "Takes ms delay." },
    { id: 13, question: "Which removes last array item?", options: ["pop()", "shift()", "slice()", "remove()"], correctAnswer: "pop()", hint: "Opposite of push." },
    { id: 14, question: "Which keyword refers to current object?", options: ["this", "self", "object", "me"], correctAnswer: "this", hint: "Context-aware keyword." },
    { id: 15, question: "Which joins array elements?", options: ["join()", "concat()", "merge()", "combine()"], correctAnswer: "join()", hint: "Takes a separator." }
  ],

  React: [
    { id: 1, question: "Which hook manages state?", options: ["useState", "useEffect", "useRef", "useMemo"], correctAnswer: "useState", hint: "Returns value and setter." },
    { id: 2, question: "Which hook runs after every render?", options: ["useEffect", "useState", "useMemo", "useCallback"], correctAnswer: "useEffect", hint: "Used for side effects." },
    { id: 3, question: "How do you create a new React app?", options: ["npx create-react-app", "npm create-react-app", "react-create", "init-react"], correctAnswer: "npx create-react-app", hint: "Use NPX command." },
    { id: 4, question: "Which method renders elements in React 18?", options: ["createRoot()", "ReactDOM.render()", "render()", "renderDOM()"], correctAnswer: "createRoot()", hint: "New in React 18." },
    { id: 5, question: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JS Extension", "JSON XML"], correctAnswer: "JavaScript XML", hint: "Allows HTML-like syntax." },
    { id: 6, question: "Which hook handles side effects?", options: ["useEffect", "useMemo", "useRef", "useState"], correctAnswer: "useEffect", hint: "Perfect for fetching data." },
    { id: 7, question: "Which prop passes data to child component?", options: ["props", "data", "input", "state"], correctAnswer: "props", hint: "Passed like attributes." },
    { id: 8, question: "React components return what?", options: ["JSX", "HTML", "CSS", "DOM"], correctAnswer: "JSX", hint: "Combination of JS and HTML." },
    { id: 9, question: "Which hook stores a reference?", options: ["useRef", "useMemo", "useCallback", "useEffect"], correctAnswer: "useRef", hint: "Accesses DOM directly." },
    { id: 10, question: "Which hook caches computed values?", options: ["useMemo", "useCallback", "useEffect", "useReducer"], correctAnswer: "useMemo", hint: "For performance optimization." },
    { id: 11, question: "Which function updates UI state?", options: ["setState", "updateState", "renderState", "modifyState"], correctAnswer: "setState", hint: "Returned from useState." },
    { id: 12, question: "Which syntax handles conditional rendering?", options: ["Ternary operator", "If/else", "Switch", "Loop"], correctAnswer: "Ternary operator", hint: "condition ? yes : no" },
    { id: 13, question: "Which tool debugs React apps?", options: ["React Developer Tools", "Redux DevTools", "Console", "Chrome Inspector"], correctAnswer: "React Developer Tools", hint: "Available in Chrome/Firefox." },
    { id: 14, question: "Which wrapper ensures safe React usage?", options: ["<React.StrictMode>", "<App>", "<Root>", "<div>"], correctAnswer: "<React.StrictMode>", hint: "Parent of all components." },
    { id: 15, question: "Which hook handles complex state?", options: ["useReducer", "useState", "useEffect", "useMemo"], correctAnswer: "useReducer", hint: "Similar to Redux logic." }
  ]
};

export const loadQuestions = () => {
  const stored = localStorage.getItem("questions");
  return stored ? JSON.parse(stored) : defaultQuestions;
};

export const saveQuestions = (updatedQuestions) => {
  localStorage.setItem("questions", JSON.stringify(updatedQuestions));
};
