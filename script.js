// script.js

const btnContinuar = document.getElementById('botao-continuar');
const slide = document.getElementById('slide-explicativo');
const quizArea = document.getElementById('quiz-area');

const perguntaContainer = document.getElementById('pergunta-container');
const questionEl = document.getElementById('question');
const respostasEl = document.getElementById('respostas');
const proximaBtn = document.getElementById('proxima');
const recomeçarBtn = document.getElementById('recomecar');
const mensagemDiv = document.getElementById('mensagem');

const perguntas = [
  {
    texto: "Qual dessas ações ajuda a economizar água?",
    respostas: [
      { texto: "Deixar a torneira aberta enquanto escova os dentes", correto: false, explicacao: "Desperdício de água." },
      { texto: "Fechar a torneira ao escovar os dentes", correto: true, explicacao: "Economiza água." },
      { texto: "Lavar o carro com mangueira ligada", correto: false, explicacao: "Desperdício de água." },
      { texto: "Deixar a torneira pingando", correto: false, explicacao: "Desperdício." },
    ],
  },
  {
    texto: "Qual dessas práticas ajuda a evitar o desperdício?",
    respostas: [
      { texto: "Consertar vazamentos rapidamente", correto: true, explicacao: "Vazamentos corrigidos evitam desperdício." },
      { texto: "Lavar roupas com pouca carga na máquina", correto: false, explicacao: "Desperdício de energia." },
      { texto: "Deixar a torneira aberta ao lavar as mãos", correto: false, explicacao: "Desperdício." },
      { texto: "Usar água da chuva para regar plantas", correto: true, explicacao: "Reaproveitar água ajuda a economizar." },
    ],
  },
  {
    texto: "O que podemos fazer para ajudar a economizar água em casa?",
    respostas: [
      { texto: "Tomar banhos mais curtos", correto: true, explicacao: "Banhos curtos usam menos água." },
      { texto: "Lavar roupas com pouca carga na máquina", correto: false, explicacao: "Desperdício de energia." },
      { texto: "Deixar a torneira pingando", correto: false, explicacao: "Desperdício." },
      { texto: "Ignorar vazamentos", correto: false, explicacao: "Aumenta o desperdício." },
    ],
  },
];

let indicePergunta = 0;

function mostrarSlide() {
  slide.style.display = 'block';
  quizArea.style.display = 'none';
}

btnContinuar.onclick = () => {
  slide.style.display = 'none';
  quizArea.style.display = 'block';
  iniciarQuiz();
};

function iniciarQuiz() {
  indicePergunta = 0;
  mostrarPergunta();
  proximaBtn.style.display = 'none';
  recomeçarBtn.style.display = 'none';
  mensagemDiv.innerHTML = '';
}

function mostrarPergunta() {
  respostasEl.innerHTML = '';
  mensagemDiv.innerHTML = '';
  const perguntaAtual = perguntas[indicePergunta];
  questionEl.innerText = perguntaAtual.texto;

  perguntaAtual.respostas.forEach((resp) => {
    const btn = document.createElement('button');
    btn.innerText = resp.texto;
    btn.className = 'answer-btn';
    btn.dataset.correta = resp.correto;
    btn.onclick = () => selecionarResposta(btn, resp.explicacao);
    respostasEl.appendChild(btn);
  });
}

function selecionarResposta(botao, explicacao) {
  Array.from(respostasEl.children).forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correta === 'true') {
      btn.className = 'answer-btn correct';
    } else {
      btn.className = 'answer-btn incorrect';
    }
  });

  if (botao.dataset.correta === 'true') {
    botao.className = 'answer-btn correct';
    mensagemDiv.innerHTML = "<p style='color: #0f0; font-weight: bold; font-size: 1.4em;'>Boa, cara!</p>";
  } else {
    botao.className = 'answer-btn incorrect';
    mensagemDiv.innerHTML = "<p style='color: #f00; font-weight: bold; font-size: 1.4em;'>Errou, o cara!</p>";
  }

  alert('Explicação: ' + explicacao);
  proximaBtn.style.display = 'inline-block';
}

proximaBtn.onclick = () => {
  indicePergunta++;
  if (indicePergunta < perguntas.length) {
    mostrarPergunta();
    proximaBtn.style.display = 'none';
  } else {
    questionEl.innerText = 'boaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa!tipo você conseguiu';
    respostasEl.innerHTML = '';
    mensagemDiv.innerHTML = '';
    proximaBtn.style.display = 'none';
    recomeçarBtn.style.display = 'inline-block';
  }
};

recomeçarBtn.onclick = () => {
  iniciarQuiz();
};