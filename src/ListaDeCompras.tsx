import React, { useState, ChangeEvent, FormEvent } from "react";

interface Produto {
  nome: string;
  quantidade: number;
}

const ListaDeCompras: React.FC = () => {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState(1);

  const handleNomeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNome(e.target.value);
  };

  const handleQuantidadeChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuantidade(Number(e.target.value));
  };

  const adicionarProduto = (e: FormEvent) => {
    e.preventDefault();

    if (nome.trim() === "" || quantidade <= 0) return;

    setProdutos([...produtos, { nome, quantidade }]);
    setNome("");
    setQuantidade(1);
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>Lista de Compras</h2>

      <form onSubmit={adicionarProduto} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nome do produto"
          value={nome}
          onChange={handleNomeChange}
          style={{
            padding: 8,
            width: "60%",
            marginRight: 8,
            borderRadius: 4,
            border: "1px solid #ccc",
            fontSize: 16,
          }}
        />
        <input
          type="number"
          min={1}
          value={quantidade}
          onChange={handleQuantidadeChange}
          style={{
            padding: 8,
            width: "20%",
            marginRight: 8,
            borderRadius: 4,
            border: "1px solid #ccc",
            fontSize: 16,
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 16px",
            borderRadius: 4,
            border: "none",
            backgroundColor: "#27ae60",
            color: "white",
            marginTop:10,
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Adicionar
        </button>
      </form>

      {produtos.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {produtos.map((produto, index) => (
            <li
              key={index}
              style={{
                padding: 12,
                marginBottom: 8,
                borderRadius: 6,
                backgroundColor: index % 2 === 0 ? "#ecf0f1" : "#bdc3c7",
                color: "#2c3e50",
                fontWeight: "600",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{produto.nome}</span>
              <span>Qtd: {produto.quantidade}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: "center", color: "#7f8c8d", fontStyle: "italic" }}>
          Lista Vazia
        </p>
      )}
    </div>
  );
};

export default ListaDeCompras;
