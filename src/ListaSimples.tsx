function ListaSimples(){
    const frutas: string[] = ["Maça", "Uva", "Pera"];
    return(
        <ul>
            {frutas.map((fruta, index) => (
                <li key={index}>{fruta}</li>
            ))}
        </ul>
    )
}

export default ListaSimples