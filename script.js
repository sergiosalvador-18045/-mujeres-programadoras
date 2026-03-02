// --- TARJETAS: al dar clic agregamos/quitamos la clase \"volteada\" y el CSS hace el efecto ---
document.querySelectorAll('.tarjeta').forEach(function (tarjeta) {
  tarjeta.addEventListener('click', function (e) {
    if (e.target.classList.contains('tarjeta-cerrar')) {
      tarjeta.classList.remove('volteada');
      return;
    }
    tarjeta.classList.toggle('volteada');
  });

  tarjeta.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (e.target.classList.contains('tarjeta-cerrar')) {
        tarjeta.classList.remove('volteada');
        return;
      }
      tarjeta.classList.toggle('volteada');
    }
  });
});

// --- CONTRASEÑA: cada vez que escribes, leemos el valor, le damos puntos (longitud, mayúsculas, números, símbolos) y mostramos débil/media/fuerte ---
var passwordInput = document.getElementById('password-input');
var passwordResult = document.getElementById('password-result');

function checkStrength(value) {
  if (!value.length) {
    passwordResult.textContent = '';
    passwordResult.className = 'resultado-contrasena';
    return;
  }
  var score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^a-zA-Z0-9]/.test(value)) score++;

  if (score <= 1) {
    passwordResult.textContent = '🔴 Débil';
    passwordResult.className = 'resultado-contrasena debil';
  } else if (score <= 3) {
    passwordResult.textContent = '🟡 Media';
    passwordResult.className = 'resultado-contrasena media';
  } else {
    passwordResult.textContent = '🟢 Fuerte';
    passwordResult.className = 'resultado-contrasena fuerte';
  }
}

passwordInput.addEventListener('input', function () {
  checkStrength(this.value);
});

// --- MINI TEST: cada botón tiene un valor (1, 0, -1). Guardamos las respuestas y al tener 3 mostramos el mensaje ---
var quizQuestions = document.querySelectorAll('.pregunta-test');
var quizResult = document.getElementById('quiz-result');
var quizRestart = document.getElementById('quiz-restart');
var quizScores = [];
// posibles mensajes según el resultado
var mensajesPositivos = [
  '¡Sí suenas a perfil para informática! 💜',
  'Tienes todo el flow para meterte a informática.',
  'Tu manera de pensar queda súper bien con la carrera.'
];
var mensajesNeutrales = [
  'Puede que sí. Si te late la idea, échale un ojo a la carrera.',
  'No suena mal para ti, pero igual te conviene probar un curso corto primero.',
  'Tienes parte del perfil, podrías darle una oportunidad.'
];
var mensajesNegativos = [
  'Igual y no es lo tuyo, pero si te llama la tecnología, no pierdes nada con intentar.',
  'Tal vez no te vibra tanto informática, pero siempre puedes explorar otras áreas de tecnología.',
  'A lo mejor tu onda va por otro lado, y está bien, lo importante es encontrar lo que te guste.'
];

quizQuestions.forEach(function (q) {
  var buttons = q.querySelectorAll('.opciones-test button');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = parseInt(btn.dataset.value, 10);
      var idx = parseInt(q.dataset.q, 10);
      quizScores[idx] = value;

      // marcamos visualmente cuál opción elegiste
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');

      var allAnswered = quizQuestions.length === quizScores.filter(function (s) { return s !== undefined; }).length;
      if (allAnswered) {
        showQuizResult();
      } else {
        // si todavía faltan preguntas, mostramos un mensaje guía
        quizResult.hidden = false;
        quizResult.textContent = 'Responde las 3 preguntas para ver tu resultado.';
        quizResult.className = 'resultado-test neutral';
      }
    });
  });
});

function showQuizResult() {
  var total = quizScores.reduce(function (a, b) { return a + b; }, 0);
  quizResult.hidden = false;
  quizRestart.hidden = false;

  if (total >= 2) {
    var msg = mensajesPositivos[Math.floor(Math.random() * mensajesPositivos.length)];
    quizResult.textContent = msg;
    quizResult.className = 'resultado-test positivo';
  } else if (total >= 0) {
    var msgNeutro = mensajesNeutrales[Math.floor(Math.random() * mensajesNeutrales.length)];
    quizResult.textContent = msgNeutro;
    quizResult.className = 'resultado-test neutral';
  } else {
    var msgNeg = mensajesNegativos[Math.floor(Math.random() * mensajesNegativos.length)];
    quizResult.textContent = msgNeg;
    quizResult.className = 'resultado-test negativo';
  }
}

quizRestart.addEventListener('click', function () {
  quizScores = [];
  quizQuestions.forEach(function (q) {
    q.querySelectorAll('.opciones-test button').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
    });
  });
  quizResult.hidden = true;
  quizResult.textContent = '';
  quizRestart.hidden = true;
});

// --- GENERADOR: array de frases, al dar clic elegimos un índice al azar (Math.random) y mostramos esa frase en el párrafo ---
var messages = [
  'El futuro también se programa en femenino.',
  'La tecnología necesita tu talento.',
  'Cada línea de código puede cambiar el mundo.',
  'Tú puedes ser la próxima pionera en tech.',
  'La informática es creatividad y lógica a la vez.',
  'Tu curiosidad es el mejor lenguaje de programación.',
];

var messageBtn = document.getElementById('message-btn');
var messageOutput = document.getElementById('message-output');

messageBtn.addEventListener('click', function () {
  var text = messages[Math.floor(Math.random() * messages.length)];
  messageOutput.textContent = '"' + text + '"';
});
