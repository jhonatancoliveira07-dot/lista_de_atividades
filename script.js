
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


const botao = document.querySelector("#botao")
const h1 = document.querySelector("#h1") 
addEventListener("click",(event) =>{
   h1.textContent = "obmIL"
  event.preventDefault();
});

const limbo = document.querySelector("#limbo");
const caixa = document.querySelector("#caixa")
const ativa = document.querySelector("#ativa")

addEventListener("click", (event) =>
{
    caixa.classList.toggle("ativa")
    event.preventDefault();
});


  
