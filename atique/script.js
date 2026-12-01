/*
Descricao: Situação de Aprendizagem 02 Desenvolver uma tela de login e perfil de usuário contendo uma tabela de alguma coisa com campo de pesquisa.
nome_arquivo: script.js
nome_exercicio: Situação de Aprendizagem 02
nome_aluno: Lucas Samoel Bento de Farias
email_aluno: lucas.farias5@aluno.cps.sp.gov.br
turma: WEBI-ISW028-A
*/
const campoPesquisa = document.getElementById("pesquisa");
const tabela = document.getElementById("tabela-usuarios");
const mensagemVazia = document.getElementById("mensagem-vazia");

if (campoPesquisa && tabela) {

    campoPesquisa.addEventListener("input", function () {

        const texto = campoPesquisa.value.toLowerCase();
        const linhas = tabela.querySelectorAll("tbody tr");

        let encontrados = 0;

        linhas.forEach(function (linha) {

            const conteudo = linha.textContent.toLowerCase();

            if (conteudo.includes(texto)) {

                linha.style.display = "";
                encontrados++;

            } else {

                linha.style.display = "none";

            }

        });

        if (mensagemVazia) {

            mensagemVazia.style.display =
                encontrados === 0 ? "block" : "none";

        }

    });

}
