type CardProps = {
  titulo: string;
  descricao: string;
  data?: string;
};
const cardStyle: React.CSSProperties = {
  border: '1px solid #ccc',
  borderRadius: '9999px',
  padding: '20px',
  marginBottom: '20px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
};

function Card({ titulo, descricao, data }: CardProps) {
  return (
    <div style={cardStyle}>
      <h2>Este é o título: {titulo}</h2>
      <h3>Esta é a descrição: {descricao}</h3>
      {data && <p>Esta é a data: {data}</p>}
    </div>
  );
}

export default Card;
