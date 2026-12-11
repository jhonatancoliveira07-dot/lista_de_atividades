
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
const lista = document.querySelector("#lista");
const adicionar = document.querySelector("#adicionar");
const item = document.querySelector("#item");
const list_item = document.querySelector("#texto-item")
const label = document.querySelector("#label")
const escrever = document.querySelector("#escrever")
const enviar = document.querySelector("#enviar")
const escrito = document.querySelector("#escrito")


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
        numero.textContent = "Acessso negado";
        
    }



});

adicionar.addEventListener("click", (event) => {

    const tarefa = item.value;

    if (tarefa !== ""){
        const novoItem = document.createElement("li");
        novoItem.textContent = list_item.value;
        novoItem.classList.add("item-novo");
        lista.appendChild(novoItem);

    }
})

enviar.addEventListener("click", (event) => {
    
     escrito.textContent = "nome escrito com sucesso";
     event.preventDefault()
});




