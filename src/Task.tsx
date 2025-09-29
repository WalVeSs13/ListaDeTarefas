import React, { useState } from 'react';
import './Task.css';

type Tarefa = {
  id: number;
  titulo: string;
  concluida: boolean;
};

const Task: React.FC = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState<string>('');

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === '') return;

    const nova: Tarefa = {
      id: Date.now(), // ID único baseado no timestamp
      titulo: novaTarefa.trim(),
      concluida: false,
    };

    setTarefas([...tarefas, nova]);
    setNovaTarefa('');
  };

  const alternarStatus = (id: number) => {
    const tarefasAtualizadas = tarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    );
    setTarefas(tarefasAtualizadas);
  };

  return (
    <div className="task-container">
      <h1>Lista de Tarefas</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && adicionarTarefa()}
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {tarefas.length === 0 ? (
        <p className="no-task">Nenhuma tarefa cadastrada</p>
      ) : (
        <ul className="task-list">
          {tarefas.map((tarefa) => (
            <li
              key={tarefa.id}
              className={`task-item ${tarefa.concluida ? 'concluida' : 'pendente'}`}
              onClick={() => alternarStatus(tarefa.id)}
              title="Clique para marcar como concluída ou pendente"
            >
              {tarefa.titulo}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Task;
