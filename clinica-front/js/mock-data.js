const pacientes = [
  { id: 1, nome: 'Maria Silva', cpf: '123.456.789-00', email: 'maria@email.com', telefone: '(11) 99999-0001', senha: '123456', perfil: 'paciente' },
  { id: 2, nome: 'João Souza', cpf: '987.654.321-00', email: 'joao@email.com', telefone: '(11) 99999-0002', senha: '123456', perfil: 'paciente' },
  { id: 3, nome: 'Ana Costa', cpf: '111.222.333-44', email: 'ana@email.com', telefone: '(11) 99999-0003', senha: '123456', perfil: 'paciente' },
];

const medicos = [
  { id: 1, nome: 'Dr. Carlos Lima', especialidade: 'Clínico Geral', crm: 'CRM/SP 12345', email: 'carlos@clinica.com', senha: '123456', perfil: 'medico' },
  { id: 2, nome: 'Dra. Ana Ferreira', especialidade: 'Cardiologia', crm: 'CRM/SP 67890', email: 'anaferreira@clinica.com', senha: '123456', perfil: 'medico' },
];

const funcionarios = [
  { id: 1, nome: 'Pedro Alves', email: 'pedro@clinica.com', senha: '123456', perfil: 'funcionario' },
];

const administradores = [
  { id: 1, nome: 'Admin Sistema', email: 'admin@clinica.com', senha: 'admin123', perfil: 'adm' },
];

const especialidades = ['Clínico Geral', 'Cardiologia', 'Dermatologia', 'Ortopedia', 'Neurologia'];

let consultas = [
  { id: 1, idPaciente: 1, idMedico: 1, dataConsulta: '2026-06-20', horario: '09:00', status: 'agendada', descricao: '', especialidade: 'Clínico Geral' },
  { id: 2, idPaciente: 2, idMedico: 2, dataConsulta: '2026-06-18', horario: '14:30', status: 'realizada', descricao: 'Paciente sem queixas aparentes. Exames normais.', especialidade: 'Cardiologia' },
  { id: 3, idPaciente: 1, idMedico: 1, dataConsulta: '2026-06-15', horario: '10:00', status: 'realizada', descricao: 'Consulta de rotina realizada com sucesso.', especialidade: 'Clínico Geral' },
  { id: 4, idPaciente: 3, idMedico: 2, dataConsulta: '2026-06-22', horario: '11:00', status: 'agendada', descricao: '', especialidade: 'Cardiologia' },
  { id: 5, idPaciente: 2, idMedico: 1, dataConsulta: '2026-06-10', horario: '08:30', status: 'cancelada', descricao: '', especialidade: 'Clínico Geral' },
];

let pagamentos = [
  { id: 1, idConsulta: 1, valor: 150.00, status: 'pendente', dataPagamento: null },
  { id: 2, idConsulta: 2, valor: 200.00, status: 'pago', dataPagamento: '2026-06-18' },
  { id: 3, idConsulta: 3, valor: 150.00, status: 'pago', dataPagamento: '2026-06-15' },
  { id: 4, idConsulta: 4, valor: 200.00, status: 'pendente', dataPagamento: null },
  { id: 5, idConsulta: 5, valor: 150.00, status: 'cancelado', dataPagamento: null },
];

const alertas = [
  { id: 1, mensagem: 'Consulta amanhã às 09:00 com Dr. Carlos Lima', tipo: 'info', idPaciente: 1 },
  { id: 2, mensagem: 'Pagamento pendente referente à consulta de 20/06', tipo: 'aviso', idPaciente: 1 },
];

const horariosDisponiveis = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];

function getPacienteById(id) {
  return pacientes.find(p => p.id === id);
}

function getMedicoById(id) {
  return medicos.find(m => m.id === id);
}

function getConsultaById(id) {
  return consultas.find(c => c.id === id);
}

function getConsultasByPaciente(idPaciente) {
  return consultas.filter(c => c.idPaciente === idPaciente);
}

function getConsultasByMedico(idMedico) {
  return consultas.filter(c => c.idMedico === idMedico);
}

function getHorariosOcupados(idMedico, data) {
  return consultas
    .filter(c => c.idMedico === idMedico && c.dataConsulta === data && c.status !== 'cancelada')
    .map(c => c.horario);
}

function getProximaConsulta(idPaciente) {
  const hoje = new Date().toISOString().split('T')[0];
  return consultas
    .filter(c => c.idPaciente === idPaciente && c.dataConsulta >= hoje && c.status === 'agendada')
    .sort((a, b) => a.dataConsulta.localeCompare(b.dataConsulta))[0];
}

function getMedicosByEspecialidade(especialidade) {
  return medicos.filter(m => m.especialidade === especialidade);
}

function autenticar(email, senha, perfil) {
  let usuarios = [];
  if (perfil === 'paciente') usuarios = pacientes;
  else if (perfil === 'medico') usuarios = medicos;
  else if (perfil === 'funcionario') usuarios = funcionarios;
  else if (perfil === 'adm') usuarios = administradores;

  return usuarios.find(u => u.email === email && u.senha === senha) || null;
}

function cpfExiste(cpf) {
  return pacientes.some(p => p.cpf === cpf);
}

function emailExiste(email) {
  const todos = [...pacientes, ...medicos, ...funcionarios, ...administradores];
  return todos.some(u => u.email === email);
}

function cadastrarPaciente(dados) {
  const novoId = pacientes.length > 0 ? Math.max(...pacientes.map(p => p.id)) + 1 : 1;
  const novoPaciente = { ...dados, id: novoId, perfil: 'paciente' };
  pacientes.push(novoPaciente);
  return novoPaciente;
}

function agendarConsulta(dados) {
  const novoId = consultas.length > 0 ? Math.max(...consultas.map(c => c.id)) + 1 : 1;
  const novaConsulta = { ...dados, id: novoId, status: 'agendada', descricao: '' };
  consultas.push(novaConsulta);

  const novoPagId = pagamentos.length > 0 ? Math.max(...pagamentos.map(p => p.id)) + 1 : 1;
  pagamentos.push({ id: novoPagId, idConsulta: novoId, valor: 150.00, status: 'pendente', dataPagamento: null });

  return novaConsulta;
}

function cancelarConsulta(idConsulta) {
  const consulta = consultas.find(c => c.id === idConsulta);
  if (consulta) consulta.status = 'cancelada';
  const pagamento = pagamentos.find(p => p.idConsulta === idConsulta);
  if (pagamento && pagamento.status === 'pendente') pagamento.status = 'cancelado';
}

function registrarPagamento(idConsulta, valor, dataPagamento) {
  const pagamento = pagamentos.find(p => p.idConsulta === idConsulta);
  if (pagamento) {
    pagamento.status = 'pago';
    pagamento.valor = valor;
    pagamento.dataPagamento = dataPagamento;
    return true;
  }
  return false;
}

function atualizarDescricaoConsulta(idConsulta, descricao) {
  const consulta = consultas.find(c => c.id === idConsulta);
  if (consulta) {
    consulta.descricao = descricao;
    consulta.status = 'realizada';
    return true;
  }
  return false;
}
