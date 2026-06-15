let vitrine = document.getElementById("vitrine")
vitrine.innerHTML = ""

function filtrar(tipo) {
    cardapio.forEach(function (cardapio) {
        vitrine.innerHTML += `
    <div>
        <h1>Produto Nome:${cardapio.nome}</h1>
        <h1>Preço: ${cardapio.preco}</h1>
    </div>
    `
    });

}