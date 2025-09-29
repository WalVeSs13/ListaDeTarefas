type Produto = {
    id: number
    nome: string
    preco: number
}

function ListaDeProdutos(){
    const produtos : Produto[] = [
        {id: 1, nome: "Notebooks", preco:3500},
        {id: 2, nome: "Mouse Gamer", preco:500},
        {id: 3, nome: "Teclado", preco:650},
        {id: 4, nome: "Roteador", preco:50},

    ]

    return(
        <ul>
            {produtos.filter(p => p.preco > 500 ).map((p) => (
                <li key={p.id}>
                    {p.nome} - R$ {p.preco}
                </li>
            ))}
        </ul>
    )
}


export default ListaDeProdutos