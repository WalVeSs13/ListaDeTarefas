import React, { useState } from 'react';

interface Tarefa {
  id: number;
  texto: string;
  concluida: boolean;
}

const ListaDeTarefas: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState<string>('');

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === '') return;

    const nova: Tarefa = {
      id: Date.now(),
      texto: novaTarefa.trim(),
      concluida: false,
    };

    setTarefas([...tarefas, nova]);
    setNovaTarefa('');
  };

  const alternarConclusao = (id: number) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  };

  const removerTarefa = (id: number) => {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Lista de Tarefas</h2>
      <div style={{ display: 'flex', marginBottom: 10 }}>
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma nova tarefa"
          style={{ flex: 1, marginRight: 10, borderRadius: 40 }}
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 8,
              textDecoration: tarefa.concluida ? 'line-through' : 'none',
            }}
          >
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => alternarConclusao(tarefa.id)}
              style={{ marginRight: 8 }}
            />
            <span style={{ flex: 1 }}>{tarefa.texto}</span>
            <button onClick={() => removerTarefa(tarefa.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaDeTarefas;
