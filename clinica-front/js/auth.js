function getUsuarioLogado() {
  const dados = localStorage.getItem('usuario_clinica');
  return dados ? JSON.parse(dados) : null;
}

function salvarUsuario(usuario) {
  localStorage.setItem('usuario_clinica', JSON.stringify(usuario));
}

function logout() {
  localStorage.removeItem('usuario_clinica');
  window.location.href = 'index.html';
}

function protegerRota(perfisPermitidos) {
  const usuario = getUsuarioLogado();
  if (!usuario) {
    window.location.href = 'index.html';
    return null;
  }
  if (perfisPermitidos && !perfisPermitidos.includes(usuario.perfil)) {
    const destino = getDashboardPorPerfil(usuario.perfil);
    window.location.href = destino;
    return null;
  }
  return usuario;
}

function getDashboardPorPerfil(perfil) {
  const rotas = {
    paciente: 'dashboard-paciente.html',
    medico: 'dashboard-medico.html',
    funcionario: 'dashboard-funcionario.html',
    adm: 'dashboard-adm.html',
  };
  return rotas[perfil] || 'index.html';
}

function renderNavbar(containerId) {
  const usuario = getUsuarioLogado();
  if (!usuario) return;

  const container = document.getElementById(containerId);
  if (!container) return;

  const navsPorPerfil = {
    paciente: [
      { href: 'dashboard-paciente.html', label: 'Dashboard' },
      { href: 'consultas-agendar.html', label: 'Agendar Consulta' },
      { href: 'consultas-lista.html', label: 'Minhas Consultas' },
      { href: 'pagamentos-lista.html', label: 'Pagamentos' },
    ],
    medico: [
      { href: 'dashboard-medico.html', label: 'Dashboard' },
      { href: 'consultas-lista.html', label: 'Consultas' },
      { href: 'relatorios.html', label: 'Relatórios' },
    ],
    funcionario: [
      { href: 'dashboard-funcionario.html', label: 'Dashboard' },
      { href: 'cadastro.html', label: 'Cadastrar Paciente' },
      { href: 'consultas-agendar.html', label: 'Agendar Consulta' },
      { href: 'consultas-lista.html', label: 'Consultas' },
    ],
    adm: [
      { href: 'dashboard-adm.html', label: 'Dashboard' },
      { href: 'consultas-lista.html', label: 'Consultas' },
      { href: 'pagamentos-lista.html', label: 'Pagamentos' },
      { href: 'relatorios.html', label: 'Relatórios' },
    ],
  };

  const links = navsPorPerfil[usuario.perfil] || [];
  const currentPage = window.location.pathname.split('/').pop();

  const linksHTML = links.map(link => `
    <a href="${link.href}" class="nav-link ${currentPage === link.href ? 'active' : ''}">${link.label}</a>
  `).join('');

  container.innerHTML = `
    <nav class="navbar">
      <div class="navbar-brand">
        <div class="logo-icon">S</div>
        <span class="brand-name">Saúde &amp; Bem-Estar</span>
      </div>
      <button class="hamburger" id="hamburgerBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links" id="navLinks">
        ${linksHTML}
      </div>
      <div class="nav-user">
        <span class="user-name">${usuario.nome}</span>
        <span class="user-badge badge-${usuario.perfil}">${labelPerfil(usuario.perfil)}</span>
        <button class="btn-logout" onclick="logout()">Sair</button>
      </div>
    </nav>
    <div class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="logo-icon">S</div>
        <span class="brand-name">Saúde &amp; Bem-Estar</span>
        <button class="sidebar-close" id="sidebarClose">✕</button>
      </div>
      <div class="sidebar-user">
        <span class="user-name">${usuario.nome}</span>
        <span class="user-badge badge-${usuario.perfil}">${labelPerfil(usuario.perfil)}</span>
      </div>
      <div class="sidebar-links">
        ${linksHTML}
      </div>
      <button class="btn-logout sidebar-logout" onclick="logout()">Sair</button>
    </div>
    <div class="sidebar-overlay" id="sidebarOverlay"></div>
  `;

  const hamburger = document.getElementById('hamburgerBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const closeBtn = document.getElementById('sidebarClose');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.classList.add('sidebar-open');
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('sidebar-open');
  }

  hamburger.addEventListener('click', openSidebar);
  overlay.addEventListener('click', closeSidebar);
  closeBtn.addEventListener('click', closeSidebar);
}

function labelPerfil(perfil) {
  const labels = { paciente: 'Paciente', medico: 'Médico', funcionario: 'Funcionário', adm: 'ADM' };
  return labels[perfil] || perfil;
}
