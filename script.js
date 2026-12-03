
function verificar(resposta) {

    const resultado = document.getElementById("resultado");

    if (resposta === 56) {
        resultado.innerHTML = "🚀 Acertou! Você é um gênio interdimensional!";
        resultado.style.color = "#97ce4c";
    } else {
        resultado.innerHTML = "🛸 Ops! Tente novamente. Você consegue!";
        resultado.style.color = "#ff7373";
    }

}
