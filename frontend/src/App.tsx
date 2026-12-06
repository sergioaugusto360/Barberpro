
import { useEffect, useState, type FormEvent } from 'react';
import './App.css';

// =====================================
// TIPOS DO SISTEMA
// =====================================

type Cliente = {
  id: number;
  nome: string;
  telefone: string;
  email: string;
};

type Barbeiro = {
  id: number;
  nome: string;
  telefone: string;
  especialidade: string;
};

type Agendamento = {
  id: number;
  clienteId: number;
  barbeiroId: number;
  servico: string;
  data: string;
  hora: string;
  status: 'Agendado' | 'Concluído' | 'Cancelado';
};

// =====================================
// FUNÇÃO PARA CARREGAR DADOS
// =====================================

function carregarDados<T>(chave: string): T[] {
  try {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) as T[] : [];
  } catch {
    return [];
  }
}

// =====================================
// COMPONENTE PRINCIPAL
// =====================================

function App() {

  // =====================================
  // ESTADOS DOS CLIENTES
  // =====================================

  const [clientes, setClientes] = useState<Cliente[]>(
    () => carregarDados<Cliente>('clientes')
  );

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [clienteEditando, setClienteEditando] = useState<number | null>(null);

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  // =====================================
  // ESTADOS DOS BARBEIROS
  // =====================================

  const [barbeiros, setBarbeiros] = useState<Barbeiro[]>(
    () => carregarDados<Barbeiro>('barbeiros')
  );

  const [mostrarFormularioBarbeiro, setMostrarFormularioBarbeiro] =
    useState(false);

  const [barbeiroEditando, setBarbeiroEditando] =
    useState<number | null>(null);

  const [nomeBarbeiro, setNomeBarbeiro] = useState('');
  const [telefoneBarbeiro, setTelefoneBarbeiro] = useState('');
  const [especialidade, setEspecialidade] = useState('');

  // =====================================
  // ESTADOS DOS AGENDAMENTOS
  // =====================================

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(
    () => carregarDados<Agendamento>('agendamentos')
  );

  const [mostrarFormularioAgendamento, setMostrarFormularioAgendamento] =
    useState(false);

  const [agendamentoEditando, setAgendamentoEditando] =
    useState<number | null>(null);

  const [clienteSelecionado, setClienteSelecionado] = useState('');
  const [barbeiroSelecionado, setBarbeiroSelecionado] = useState('');
  const [servicoSelecionado, setServicoSelecionado] = useState('');
  const [dataSelecionada, setDataSelecionada] = useState('');
  const [horaSelecionada, setHoraSelecionada] = useState('');

  const servicos = [
    'Corte de cabelo',
    'Barba',
    'Corte + Barba',
    'Degradê',
    'Sobrancelha',
    'Hidratação'
  ];

  // =====================================
  // NAVEGAÇÃO
  // =====================================

  const [paginaAtual, setPaginaAtual] = useState('dashboard');

  function navegar(pagina: string) {
    setPaginaAtual(pagina);
    setMostrarFormulario(false);
    setMostrarFormularioBarbeiro(false);
    setMostrarFormularioAgendamento(false);
  }

  // =====================================
  // SALVAR DADOS NO LOCALSTORAGE
  // =====================================

  useEffect(() => {
    localStorage.setItem('clientes', JSON.stringify(clientes));
  }, [clientes]);

  useEffect(() => {
    localStorage.setItem('barbeiros', JSON.stringify(barbeiros));
  }, [barbeiros]);

  useEffect(() => {
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
  }, [agendamentos]);

  // =====================================
  // FUNÇÕES DOS CLIENTES
  // =====================================

  function limparFormularioCliente() {
    setNome('');
    setTelefone('');
    setEmail('');
    setClienteEditando(null);
    setMostrarFormulario(false);
  }

  function cadastrarCliente(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (clienteEditando !== null) {
      setClientes((lista) =>
        lista.map((cliente) =>
          cliente.id === clienteEditando
            ? { ...cliente, nome, telefone, email }
            : cliente
        )
      );
    } else {
      const novoCliente: Cliente = {
        id: Date.now(),
        nome,
        telefone,
        email
      };

      setClientes((lista) => [...lista, novoCliente]);
    }

    limparFormularioCliente();
  }

  function editarCliente(cliente: Cliente) {
    setNome(cliente.nome);
    setTelefone(cliente.telefone);
    setEmail(cliente.email);
    setClienteEditando(cliente.id);
    setMostrarFormulario(true);
  }

  function excluirCliente(id: number) {
    const possuiAgendamento = agendamentos.some(
      (agendamento) =>
        agendamento.clienteId === id &&
        agendamento.status !== 'Cancelado'
    );

    if (possuiAgendamento) {
      alert('Este cliente possui agendamentos ativos. Cancele-os antes de excluir.');
      return;
    }

    if (window.confirm('Deseja realmente excluir este cliente?')) {
      setClientes((lista) => lista.filter((cliente) => cliente.id !== id));
    }
  }

  // =====================================
  // FUNÇÕES DOS BARBEIROS
  // =====================================

  function limparFormularioBarbeiro() {
    setNomeBarbeiro('');
    setTelefoneBarbeiro('');
    setEspecialidade('');
    setBarbeiroEditando(null);
    setMostrarFormularioBarbeiro(false);
  }

  function cadastrarBarbeiro(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (barbeiroEditando !== null) {
      setBarbeiros((lista) =>
        lista.map((barbeiro) =>
          barbeiro.id === barbeiroEditando
            ? {
                ...barbeiro,
                nome: nomeBarbeiro,
                telefone: telefoneBarbeiro,
                especialidade
              }
            : barbeiro
        )
      );
    } else {
      const novoBarbeiro: Barbeiro = {
        id: Date.now(),
        nome: nomeBarbeiro,
        telefone: telefoneBarbeiro,
        especialidade
      };

      setBarbeiros((lista) => [...lista, novoBarbeiro]);
    }

    limparFormularioBarbeiro();
  }

  function editarBarbeiro(barbeiro: Barbeiro) {
    setNomeBarbeiro(barbeiro.nome);
    setTelefoneBarbeiro(barbeiro.telefone);
    setEspecialidade(barbeiro.especialidade);
    setBarbeiroEditando(barbeiro.id);
    setMostrarFormularioBarbeiro(true);
  }

  function excluirBarbeiro(id: number) {
    const possuiAgendamento = agendamentos.some(
      (agendamento) =>
        agendamento.barbeiroId === id &&
        agendamento.status !== 'Cancelado'
    );

    if (possuiAgendamento) {
      alert('Este barbeiro possui agendamentos ativos. Cancele-os antes de excluir.');
      return;
    }

    if (window.confirm('Deseja realmente excluir este barbeiro?')) {
      setBarbeiros((lista) => lista.filter((barbeiro) => barbeiro.id !== id));
    }
  }

  // =====================================
  // FUNÇÕES DOS AGENDAMENTOS
  // =====================================

  function limparFormularioAgendamento() {
    setClienteSelecionado('');
    setBarbeiroSelecionado('');
    setServicoSelecionado('');
    setDataSelecionada('');
    setHoraSelecionada('');
    setAgendamentoEditando(null);
    setMostrarFormularioAgendamento(false);
  }

  function cadastrarAgendamento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!clienteSelecionado || !barbeiroSelecionado) {
      alert('Selecione um cliente e um barbeiro.');
      return;
    }

    const conflito = agendamentos.some((agendamento) =>
      agendamento.id !== agendamentoEditando &&
      agendamento.data === dataSelecionada &&
      agendamento.hora === horaSelecionada &&
      agendamento.status !== 'Cancelado' &&
      (
        agendamento.barbeiroId === Number(barbeiroSelecionado) ||
        agendamento.clienteId === Number(clienteSelecionado)
      )
    );

    if (conflito) {
      alert('Este horário já está ocupado para o cliente ou barbeiro selecionado.');
      return;
    }

    if (agendamentoEditando !== null) {
      setAgendamentos((lista) =>
        lista.map((agendamento) =>
          agendamento.id === agendamentoEditando
            ? {
                ...agendamento,
                clienteId: Number(clienteSelecionado),
                barbeiroId: Number(barbeiroSelecionado),
                servico: servicoSelecionado,
                data: dataSelecionada,
                hora: horaSelecionada
              }
            : agendamento
        )
      );
    } else {
      const novoAgendamento: Agendamento = {
        id: Date.now(),
        clienteId: Number(clienteSelecionado),
        barbeiroId: Number(barbeiroSelecionado),
        servico: servicoSelecionado,
        data: dataSelecionada,
        hora: horaSelecionada,
        status: 'Agendado'
      };

      setAgendamentos((lista) => [...lista, novoAgendamento]);
    }

    limparFormularioAgendamento();
  }

  function editarAgendamento(agendamento: Agendamento) {
    setClienteSelecionado(String(agendamento.clienteId));
    setBarbeiroSelecionado(String(agendamento.barbeiroId));
    setServicoSelecionado(agendamento.servico);
    setDataSelecionada(agendamento.data);
    setHoraSelecionada(agendamento.hora);
    setAgendamentoEditando(agendamento.id);
    setMostrarFormularioAgendamento(true);
  }

  function cancelarAgendamento(id: number) {
    if (window.confirm('Deseja realmente cancelar este agendamento?')) {
      setAgendamentos((lista) =>
        lista.map((agendamento) =>
          agendamento.id === id
            ? { ...agendamento, status: 'Cancelado' }
            : agendamento
        )
      );
    }
  }

  function concluirAgendamento(id: number) {
    setAgendamentos((lista) =>
      lista.map((agendamento) =>
        agendamento.id === id
          ? { ...agendamento, status: 'Concluído' }
          : agendamento
      )
    );
  }

  function excluirAgendamento(id: number) {
    if (window.confirm('Deseja excluir definitivamente este agendamento?')) {
      setAgendamentos((lista) =>
        lista.filter((agendamento) => agendamento.id !== id)
      );
    }
  }

  // =====================================
  // FUNÇÕES AUXILIARES
  // =====================================

  function nomeDoCliente(id: number) {
    return clientes.find((cliente) => cliente.id === id)?.nome ?? 'Cliente removido';
  }

  function nomeDoBarbeiro(id: number) {
    return barbeiros.find((barbeiro) => barbeiro.id === id)?.nome ?? 'Barbeiro removido';
  }

  function formatarData(data: string) {
    if (!data) return '';
    return new Date(`${data}T00:00:00`).toLocaleDateString('pt-BR');
  }

  // =====================================
  // INTERFACE DO SISTEMA
  // =====================================

  return (
    <div className="app">

      {/* MENU LATERAL */}

      <aside className="menu">

        <h1>barberPro</h1>

        <nav>
          <a href="#dashboard" onClick={() => navegar('dashboard')}>Dashboard</a>
          <a href="#agendamentos" onClick={() => navegar('agendamentos')}>Agendamentos</a>
          <a href="#clientes" onClick={() => navegar('clientes')}>Clientes</a>
          <a href="#barbeiros" onClick={() => navegar('barbeiros')}>Barbeiros</a>
        </nav>

      </aside>

      {/* CONTEÚDO PRINCIPAL */}

      <main className="conteudo">

        {/* DASHBOARD */}

        {paginaAtual === 'dashboard' && (
          <>
            <header>
              <h2>Dashboard</h2>
              <p>Bem-vindo ao BarberPro</p>
            </header>

            <section className="cards">

              <div className="card">
                <h3>Clientes</h3>
                <p>{clientes.length}</p>
              </div>

              <div className="card">
                <h3>Barbeiros</h3>
                <p>{barbeiros.length}</p>
              </div>

              <div className="card">
                <h3>Serviços</h3>
                <p>{servicos.length}</p>
              </div>

              <div className="card">
                <h3>Agendamentos</h3>
                <p>
                  {agendamentos.filter(
                    (item) => item.status === 'Agendado'
                  ).length}
                </p>
              </div>

            </section>
          </>
        )}

        {/* =====================================
            ÁREA DE CLIENTES
        ===================================== */}

        {paginaAtual === 'clientes' && (
          <section className="clientes" id="clientes">

            <div>
              <h2>Clientes cadastrados</h2>

              <button
                type="button"
                onClick={() => {
                  limparFormularioCliente();
                  setMostrarFormulario(true);
                }}
              >
                Novo Cliente +
              </button>
            </div>

            {mostrarFormulario && (
              <form onSubmit={cadastrarCliente}>

                <input
                  type="text"
                  placeholder="Nome do cliente"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder="Telefone"
                  value={telefone}
                  onChange={(event) => setTelefone(event.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />

                <button type="submit">
                  {clienteEditando !== null ? 'Atualizar cliente' : 'Salvar cliente'}
                </button>

                <button type="button" onClick={limparFormularioCliente}>
                  Cancelar
                </button>

              </form>
            )}

            <div className="lista-clientes">

              {clientes.length === 0 ? (
                <p>Nenhum cliente cadastrado.</p>
              ) : (
                clientes.map((cliente) => (
                  <div className="card" key={cliente.id}>

                    <h3>{cliente.nome}</h3>
                    <p>{cliente.telefone}</p>
                    <p>{cliente.email}</p>

                    <div className="acoes-cliente">

                      <button
                        type="button"
                        className="botao-editar"
                        onClick={() => editarCliente(cliente)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="botao-excluir"
                        onClick={() => excluirCliente(cliente.id)}
                      >
                        Excluir
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>

          </section>
        )}

        {/* =====================================
            ÁREA DE BARBEIROS
        ===================================== */}

        {paginaAtual === 'barbeiros' && (
          <section className="clientes" id="barbeiros">

            <div>
              <h2>Barbeiros cadastrados</h2>

              <button
                type="button"
                onClick={() => {
                  limparFormularioBarbeiro();
                  setMostrarFormularioBarbeiro(true);
                }}
              >
                Novo Barbeiro +
              </button>
            </div>

            {mostrarFormularioBarbeiro && (
              <form onSubmit={cadastrarBarbeiro}>

                <input
                  type="text"
                  placeholder="Nome do barbeiro"
                  value={nomeBarbeiro}
                  onChange={(event) => setNomeBarbeiro(event.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder="Telefone"
                  value={telefoneBarbeiro}
                  onChange={(event) => setTelefoneBarbeiro(event.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Especialidade"
                  value={especialidade}
                  onChange={(event) => setEspecialidade(event.target.value)}
                  required
                />

                <button type="submit">
                  {barbeiroEditando !== null ? 'Atualizar barbeiro' : 'Salvar barbeiro'}
                </button>

                <button type="button" onClick={limparFormularioBarbeiro}>
                  Cancelar
                </button>

              </form>
            )}

            <div className="lista-clientes">

              {barbeiros.length === 0 ? (
                <p>Nenhum barbeiro cadastrado.</p>
              ) : (
                barbeiros.map((barbeiro) => (
                  <div className="card" key={barbeiro.id}>

                    <h3>{barbeiro.nome}</h3>
                    <p>{barbeiro.telefone}</p>
                    <p>{barbeiro.especialidade}</p>

                    <div className="acoes-cliente">

                      <button
                        type="button"
                        className="botao-editar"
                        onClick={() => editarBarbeiro(barbeiro)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="botao-excluir"
                        onClick={() => excluirBarbeiro(barbeiro.id)}
                      >
                        Excluir
                      </button>

                    </div>
                  </div>
                ))
              )}

            </div>

          </section>
        )}

        {/* =====================================
            ÁREA DE AGENDAMENTOS
        ===================================== */}

        {paginaAtual === 'agendamentos' && (
          <section className="clientes" id="agendamentos">

            <div>
              <h2>Agendamentos</h2>

              <button
                type="button"
                onClick={() => {
                  limparFormularioAgendamento();
                  setMostrarFormularioAgendamento(true);
                }}
              >
                Novo Agendamento +
              </button>
            </div>

            {mostrarFormularioAgendamento && (
              <form onSubmit={cadastrarAgendamento}>

                <h3>
                  {agendamentoEditando !== null
                    ? 'Editar agendamento'
                    : 'Novo agendamento'}
                </h3>

                <label>Cliente</label>

                <select
                  value={clienteSelecionado}
                  onChange={(event) => setClienteSelecionado(event.target.value)}
                  required
                >
                  <option value="">Selecione um cliente</option>

                  {clientes.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.nome}
                    </option>
                  ))}
                </select>

                <label>Barbeiro</label>

                <select
                  value={barbeiroSelecionado}
                  onChange={(event) => setBarbeiroSelecionado(event.target.value)}
                  required
                >
                  <option value="">Selecione um barbeiro</option>

                  {barbeiros.map((barbeiro) => (
                    <option key={barbeiro.id} value={barbeiro.id}>
                      {barbeiro.nome}
                    </option>
                  ))}
                </select>

                <label>Serviço</label>

                <select
                  value={servicoSelecionado}
                  onChange={(event) => setServicoSelecionado(event.target.value)}
                  required
                >
                  <option value="">Selecione um serviço</option>

                  {servicos.map((servico) => (
                    <option key={servico} value={servico}>
                      {servico}
                    </option>
                  ))}
                </select>

                <label>Data</label>

                <input
                  type="date"
                  value={dataSelecionada}
                  onChange={(event) => setDataSelecionada(event.target.value)}
                  required
                />

                <label>Horário</label>

                <input
                  type="time"
                  value={horaSelecionada}
                  onChange={(event) => setHoraSelecionada(event.target.value)}
                  required
                />

                <button type="submit">
                  {agendamentoEditando !== null
                    ? 'Atualizar agendamento'
                    : 'Salvar agendamento'}
                </button>

                <button
                  type="button"
                  onClick={limparFormularioAgendamento}
                >
                  Cancelar
                </button>

              </form>
            )}

            {/* LISTA DE AGENDAMENTOS */}

            <div className="lista-clientes">

              {agendamentos.length === 0 ? (
                <p>Nenhum agendamento cadastrado.</p>
              ) : (
                agendamentos
                  .slice()
                  .sort((a, b) =>
                    `${a.data} ${a.hora}`.localeCompare(`${b.data} ${b.hora}`)
                  )
                  .map((agendamento) => (
                    <div className="card" key={agendamento.id}>

                      <h3>{nomeDoCliente(agendamento.clienteId)}</h3>

                      <p>
                        Barbeiro: {nomeDoBarbeiro(agendamento.barbeiroId)}
                      </p>

                      <p>Serviço: {agendamento.servico}</p>
                      <p>Data: {formatarData(agendamento.data)}</p>
                      <p>Horário: {agendamento.hora}</p>
                      <p>Status: {agendamento.status}</p>

                      <div className="acoes-cliente">

                        <button
                          type="button"
                          className="botao-editar"
                          disabled={agendamento.status !== 'Agendado'}
                          onClick={() => editarAgendamento(agendamento)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="botao-editar"
                          disabled={agendamento.status !== 'Agendado'}
                          onClick={() => concluirAgendamento(agendamento.id)}
                        >
                          Concluir
                        </button>

                        <button
                          type="button"
                          className="botao-excluir"
                          disabled={agendamento.status !== 'Agendado'}
                          onClick={() => cancelarAgendamento(agendamento.id)}
                        >
                          Cancelar
                        </button>

                        <button
                          type="button"
                          className="botao-excluir"
                          onClick={() => excluirAgendamento(agendamento.id)}
                        >
                          Excluir
                        </button>

                      </div>

                    </div>
                  ))
              )}

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default App;
