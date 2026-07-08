
let nomeCurso = "HTML e CSS";
let quantidadeAlunos = 1500;
let cursoAtivo = true;


const nomeEmpresa = "RSC Academy";
const anoCriacao = 2024
console.log(nomeEmpresa);     
console.log(quantidadeAlunos);

console.log(`${nomeEmpresa} tem ${quantidadeAlunos} alunos!`);

function mostrarMensagem() {
    
        alert("Bem-vindo à RSC Academy! 🚀");
        }

        
        function saudar(nome) {
            alert(`Olá, ${nome}! Seja bem-vindo(a)!`);
            }

            
            mostrarMensagem();   
            saudar("João");       

            
            const mostrarAlerta = () => {
                alert("RSC Academy!");
                };

const titulo = document.getElementById("titulo-principal");

const botao = document.querySelector(".btn-matricula");
const cards = document.querySelectorAll(".card"); 

titulo.textContent = "Novo título da RSC Academy!";

titulo.style.color = "#00e5ff";
titulo.style.fontSize = "52px";

botao.classList.add("ativo");
botao.classList.remove("inativo");
botao.classList.toggle("visivel");

const btn = document.querySelector("#btn-inscricao");

btn.addEventListener("click", function() {
    alert("Inscrição realizada com sucesso!");
    });

    btn.addEventListener("mouseover", function() {
        btn.style.background = "#00e5ff";
        });

        const campo = document.querySelector("#nome");
        campo.addEventListener("input", function() {
            console.log("Usuário digitou:", campo.value);
            });


const btnMenu = document.querySelector("#btn-menu");
const navMenu = document.querySelector("#nav-menu");


btnMenu.addEventListener("click", function() {
    
        
            navMenu.classList.toggle("aberto");
                
                    
                        if (navMenu.classList.contains("aberto")) {
                                btnMenu.textContent = "✕"; 
                                    } else {
                                            btnMenu.textContent = "☰"; 
                                                }
                                                });