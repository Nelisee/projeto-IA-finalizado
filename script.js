const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Por que a inteligência artificial pode ser considerada uma tecnologia invisível no cotidiano?",
        alternativas: [
            {
                texto: "Ela está presente em aplicativos e sistemas que usamos diariamente, muitas vezes sem perceber. ",
                afirmacao: "Ela está presente sem que notemos, isso mostra que sua integração na rotina é silenciosa, mas essencial."
            },
            {
                texto: "Sua atuação é silenciosa, pois funciona nos bastidores, otimizando tarefas automaticamente.",
                afirmacao: "Se atua nos bastidores, é porque já faz parte dos sistemas que usamos sem nos darmos conta."
            }
        ]
    },
    {
        enunciado: "De que forma a inteligência artificial impacta o setor da educação?",
        alternativas: [
            {
                texto: "Ela permite adaptar o conteúdo ao desempenho individual dos alunos.",
                afirmacao: "Se o conteúdo é adaptado os alunos podem aprender no próprio ritmo, com mais eficiência."
            },
            {
                texto: "Ela personaliza o aprendizado, tornando-o mais eficaz e acessível.",
                afirmacao: "Se o aprendizado é mais eficaz, isso contribui diretamente para o avanço da educação."
            }
        ]
    },
    {
        enunciado: "Por que o avanço da IA levanta preocupações éticas?",
        alternativas: [
            {
                texto: "Porque seu uso envolve dados pessoais que precisam ser protegidos.",
                afirmacao: "Se os dados não forem protegidos, pode haver violação de privacidade."
            },
            {
                texto: "Porque pode haver desigualdade no acesso e uso dessa tecnologia.",
                afirmacao: "Se nem todos tiverem acesso, a IA pode aumentar as desigualdades sociais."
            }
        ]
    },
    {
        enunciado: "Como a IA está ligada à segurança pública?",
        alternativas: [
            {
                texto: "Ela permite que câmeras com reconhecimento facial identifiquem suspeitos.",
                afirmacao: "Se suspeitos são identificados com agilidade, a prevenção de crimes se torna mais eficiente."
            },
            {
                texto: "Ela analisa grandes volumes de dados para prever ameaças.",
                afirmacao: "Se ameaças são previstas, as autoridades podem agir com mais rapidez e estratégia."
            }
        ]
    },
    {
        enunciado: "Qual papel da sociedade diante do avanço da inteligência artificial?",
        alternativas: [
            {
                texto: "Cabe a sociedade decidir como a IA será utilizada de forma responsável.",
                afirmacao: "Se a sociedade assume esse papel, pode garantir que a tecnologia seja usada para o bem comum."
            },
            {
                texto: "A tecnologia é neutra, e são os valores humanos que definem seu uso.",
                afirmacao: "Se os valores humanos guiam a tecnologia, é essencial discutir seus impactos com a consciência."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Sendo assim...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();