const catalogo = [
    { id: 1, nome: "batata", tipo: "legumes", preco: 4.99 },
    { id: 2, nome: "cenora", tipo: "legumes", preco: 4.98 },
    { id: 3, nome: "cebola", tipo: "legumes", preco: 3.99 },
    { id: 4, nome: "cheiro verde", tipo: "verduras", preco: 1.99 },
    { id: 5, nome: "alface", tipo: "verduras", preco: 2.98 },
    { id: 6, nome: "repolho", tipo: "verduras", preco: 3.99 },
    { id: 7, nome: "banana", tipo: "frutas", preco: 2.99 },
    { id: 8, nome: "morango", tipo: "frutas", preco: 6.99 },
    { id: 9, nome: "maça", tipo: "frutas", preco: 5.99 }
]

let vitrine = document.getElementById("vitrine")
vitrine.innerHTML = ""

function filtrar(tipo) {
    catalogo.forEach(function (catalogo) {
        vitrine.innerHTML += `
    <div>
        <h1>Produto Nome:${catalogo.nome}</h1>
        <h1>Preço: ${catalogo.preco}</h1>
    </div>
    `
    });

}