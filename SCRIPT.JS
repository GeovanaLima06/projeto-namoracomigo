const btnsim = document.getElementById("btnsim");
const btnnao = document.getElementById("btnnao");

btnsim.addEventListener("click", aceitar);
btnnao.addEventListener("mouseover", desviar);
btnnao.addEventListener("click", desviar);

function aceitar () {
alert("você aceitou namorar comigo! ebaaaaa :)");
location.href = "https://youtu.be/725WlG1idPc?si=ckMd4RPHOKJnrw03"

}

function desviar ()  {
    btnnao.style.position = "absolute";
    btnnao.style.bottom = geraPosicao (10, 90);
    btnnao.style.left = geraPosicao (10, 90); 

    console.log ("opa, desviei...")

}

function geraPosicao (min,max){
    return (Math.random() * (max-min) + min) + "%";
}