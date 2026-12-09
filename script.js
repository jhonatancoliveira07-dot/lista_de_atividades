
let idade;

const linguagens = ["Java","Python", "Assembly"];

if (
    idade >= 18
) {
    console.log("Maior de idade")
} else  {console.log("Menor de idade")}

for (let i = 1; i <= 10;i++) {
    console.log(i);
};
    
linguagens.forEach((Lingua) => {
    console.log(Lingua)
});

//manipulaçao html

//evento 1

const botao = document.querySelector("#botao");
const h1 = document.querySelector("#h1");
const limbo = document.querySelector("#limbo");
const caixa = document.querySelector(".caixa");

botao.addEventListener("click",(event) =>{
h1.textContent = "obmIL";
event.preventDefault();
});

//evento 2

limbo.addEventListener("click", (event) => {
    event.preventDefault();
caixa.classList.toggle("ativa");});
