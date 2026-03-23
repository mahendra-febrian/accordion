// --- COPY THIS PART ---
    const q1 = document.getElementById("q1");
    const q2 = document.getElementById("q2");
    const q3 = document.getElementById("q3");
    const q4 = document.getElementById("q4");
    const q5 = document.getElementById("q5");
    const q6 = document.getElementById("q6");

    const a1 = document.getElementById("a1");
    const a2 = document.getElementById("a2");
    const a3 = document.getElementById("a3");
    const a4 = document.getElementById("a4");
    const a5 = document.getElementById("a5");
    const a6 = document.getElementById("a6");

    let lastAnswer;
    let currentAnswer = a1;

    q1.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a1;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });

    q2.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a2;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });

    q3.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a3;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });

    q4.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a4;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });

    q5.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a5;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });

    q6.addEventListener("click", (event) => {
    lastAnswer = currentAnswer;
    currentAnswer = a6;
    lastAnswer.classList.remove("answers-selected");
    currentAnswer.classList.add("answers-selected");
    });
// --- END OF COPY THIS PART ---