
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
const digitar = document.querySelector("#digitar");
const texto = document.querySelector("#texto");
const mostrar = document.querySelector("#mostrar");
const numeral = document.querySelector("#numeral");
const verificar = document.querySelector("#verificar");
const numero = document.querySelector("#numero");


botao.addEventListener("click",(event) =>{
h1.textContent = "obmIL";
event.preventDefault();
});



limbo.addEventListener("click", (event) => {
    event.preventDefault();
caixa.classList.toggle("ativa");});

mostrar.addEventListener("click", (event) => {
    texto.textContent = digitar.value;
    event.preventDefault();
});


verificar.addEventListener("click", function(){
    const idade = Number(numeral.value);

    if (idade >= 18) {
        numero.textContent = "Acesso Liberado";
    }
    else {
        numero.textContent = "Acessi Negado";
    }



})
