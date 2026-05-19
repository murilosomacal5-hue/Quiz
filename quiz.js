const questoes = [ 
    { pergunta: "Qual é a capital do Brasil?", 
    opcoes: ["Rio de Janeiro", "Brasilia", "São Paulo", "Salvador"], 
    correta: 1 },

    { pergunta: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt, explicabo. Nemo enim ipsam voluptatem, quia voluptas sit, aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos, qui ratione voluptatem sequi nesciunt, neque porro quisquam est, qui dolorem ipsum, quia dolor sit, amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt, ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit, qui in ea voluptate velit esse, quam nihil molestiae consequatur, vel illum, qui dolorem eum fugiat, quo voluptas nulla pariatur? At vero eos et accusamus et iusto odio dignissimos ducimus, qui blanditiis praesentium voluptatum deleniti atque corrupti, quos dolores et quas molestias excepturi sint, obcaecatiresposta 2cupiditate non provident, similique sunt in culpa, qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio, cumque nihil impedit, quo minus id, quod maxime placeat, facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet, ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat", 
    opcoes: ["1", "2", "3", "4"], 
    correta: 1 },

    { pergunta: "qual linguagem roda no navegador?", 
    opcoes: ["JavaScript", "JavaScript", "JavaScript", "JavaScript"], 
    correta: 2 },

    { pergunta: "Qual a capital dos Países?", 
    opcoes: ["Amsterdã", "Alemanha", "Japão", "Rússia"], 
    correta: 0 }, 

    { pergunta: "Quanto vale um Euro em Reais?", 
    opcoes: ["5,84", "5,85", "5,94", "não sei"], 
    correta: 3 }
 ];

const pergunta = document.getElementById("pergunta");
const botoes = document.querySelectorAll(".opcao");

function mostrarPergunta() {

    // sorteia pergunta
    const indiceAleatorio = Math.floor(Math.random() * questoes.length);

    const questaoAtual = questoes[indiceAleatorio];

    // mostra pergunta
    pergunta.textContent = questaoAtual.pergunta;

    // mostra opções
    botoes.forEach((botao, index) => {

        botao.textContent = questaoAtual.opcoes[index];

        // limpa clique antigo
        botao.onclick = null;

        // novo clique
        botao.onclick = () => {

            if(index === questaoAtual.correta){

                alert("Resposta correta uau");

            } else {

                alert("Resposta errada hahaha");

            }

            // próxima pergunta
            mostrarPergunta();
        };

    });

}

// inicia
mostrarPergunta();