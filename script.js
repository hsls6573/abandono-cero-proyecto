// Opcional: Para evitar que el formulario de mensajes se envíe (solo simulación)
document.getElementById('mensaje-apoyo-form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('¡Mensaje de apoyo enviado simbólicamente! Gracias por tu empatía.');
    this.reset();
});


// ===============================================
// Lógica del Mini-Quiz de Conocimiento
// ===============================================

const quizQuestions = [
    {
        question: "¿Cuál de estas es una señal clave de abandono emocional?",
        options: [
            "El niño usa ropa de marca.",
            "Tristeza constante o aislamiento social.", // Correcta
            "Faltas ocasionales a la escuela."
        ],
        answer: "Tristeza constante o aislamiento social.",
        feedback: "La apatía o el aislamiento son signos de que el niño no está recibiendo el apoyo emocional necesario.",
    },
    {
        question: "¿Cuál es la línea gratuita y confidencial del ICBF en Colombia para reportar abandono?",
        options: [
            "Línea 911.",
            "Línea 141.", // Correcta
            "Línea 195."
        ],
        answer: "Línea 141.",
        feedback: "La Línea 141 es la línea de protección del ICBF, disponible 24 horas para denuncias y orientación.",
    },
    {
        question: "Si un niño te cuenta un problema delicado, la mejor forma de demostrar apoyo sin juzgar es:",
        options: [
            "Decirle que debe ser más fuerte y no llorar.",
            "Dejar que hable sin interrumpir y validar sus sentimientos.", // Correcta
            "Interrumpirlo para contarle una experiencia similar."
        ],
        answer: "Dejar que hable sin interrumpir y validar sus sentimientos.",
        feedback: "La escucha activa y la validación ('Es normal que te sientas así') son pilares del apoyo emocional.",
    }
];

let currentQuizIndex = 0;
let correctQuizCount = 0;

// Elementos del DOM del Quiz
const quizQuestionEl = document.getElementById('quiz-question');
const quizOptionsEl = document.getElementById('quiz-options');
const quizFeedbackEl = document.getElementById('quiz-feedback');
const quizNextBtn = document.getElementById('quiz-next-btn');
const quizResultsEl = document.getElementById('quiz-results');
const quizScoreTextEl = document.getElementById('quiz-score-text');
const quizRestartBtn = document.getElementById('quiz-restart-btn');
const quizContentEl = document.getElementById('quiz-content');

/**
 * Inicia o reinicia el quiz.
 */
function startQuiz() {
    currentQuizIndex = 0;
    correctQuizCount = 0;
    quizResultsEl.style.display = 'none';
    quizNextBtn.style.display = 'none';
    quizContentEl.style.display = 'block';
    loadQuizQuestion();
}

/**
 * Carga la pregunta actual y actualiza la interfaz.
 */
function loadQuizQuestion() {
    quizFeedbackEl.textContent = '';
    quizOptionsEl.innerHTML = '';
    quizNextBtn.style.display = 'none';

    if (currentQuizIndex < quizQuestions.length) {
        const currentQ = quizQuestions[currentQuizIndex];
        quizQuestionEl.textContent = `Pregunta ${currentQuizIndex + 1}/${quizQuestions.length}: ${currentQ.question}`;

        currentQ.options.forEach(optionText => {
            const button = document.createElement('button');
            button.textContent = optionText;
            button.classList.add('option-btn-quiz');
            button.onclick = () => handleQuizAnswer(button, optionText, currentQ.answer, currentQ.feedback);
            quizOptionsEl.appendChild(button);
        });
    } else {
        showQuizResults();
    }
}

/**
 * Maneja la respuesta del usuario.
 */
function handleQuizAnswer(selectedButton, selectedText, correctAnswer, feedback) {
    // Deshabilitar todos los botones de la pregunta
    Array.from(quizOptionsEl.children).forEach(btn => btn.disabled = true);

    if (selectedText === correctAnswer) {
        correctQuizCount++;
        selectedButton.classList.add('correct-quiz');
        quizFeedbackEl.textContent = `¡Correcto! ${feedback}`;
    } else {
        selectedButton.classList.add('incorrect-quiz');
        // Resaltar la respuesta correcta para el aprendizaje
        Array.from(quizOptionsEl.children).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct-quiz');
            }
        });
        quizFeedbackEl.textContent = `Incorrecto. ${feedback}`;
    }
    
    // Mostrar botón para pasar a la siguiente
    quizNextBtn.style.display = 'inline-block';
}

/**
 * Muestra los resultados finales.
 */
function showQuizResults() {
    quizContentEl.style.display = 'none';
    quizResultsEl.style.display = 'block';

    const score = correctQuizCount;
    const total = quizQuestions.length;

    if (score === total) {
        quizScoreTextEl.innerHTML = `¡Felicidades! Lograste **${score} de ${total}** respuestas correctas. <br> **Tu conocimiento es valioso para la protección infantil. ¡Gracias por cuidar!** 💙`;
        quizScoreTextEl.style.color = 'var(--color-verde-exito)';
    } else if (score >= total / 2) {
        quizScoreTextEl.innerHTML = `Buen intento. Lograste **${score} de ${total}** respuestas correctas. <br> Ya tienes las bases.`;
        quizScoreTextEl.style.color = 'var(--color-dorado-acento)';
    } else {
        quizScoreTextEl.innerHTML = `Puedes aprender más. Lograste **${score} de ${total}** respuestas correctas. <br> Repasa la información clave.`;
        quizScoreTextEl.style.color = 'var(--color-rojo-alerta)';
    }
}

// Event Listeners
quizNextBtn.addEventListener('click', () => {
    currentQuizIndex++;
    loadQuizQuestion();
});
quizRestartBtn.addEventListener('click', startQuiz);

// Iniciar el quiz al cargar la página
document.addEventListener('DOMContentLoaded', startQuiz);