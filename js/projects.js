/**
 * Módulo de Frentes de Atuação, Filtros, Modais Interativos & Simulador de Apoio
 * ONG de Acolhimento e Convivência de Idosos em Sítio
 */

// Catálogo de detalhes das frentes de atuação e rotinas do sítio
const ProjectData = {
  'moradia': {
    title: 'Quartos Individuais e Rotina Acolhedora',
    category: 'Convivência e Moradia',
    image: 'assets/images/project-educacao.jpg',
    imageAlt: 'Imagem ilustrativa temporária (substituir por foto real dos quartos individuais do sítio)',
    description: 'Cada residente conta com quarto individual, garantindo privacidade, descanso tranquilo e preservação dos objetos e da história pessoal, com acompanhamento contínuo da equipe de cuidado.',
    mode: 'Moradia Individual',
    participants: 'Residentes e equipe',
    location: 'Quartos individuais',
    impact: 'A organização em quartos individuais fortalece a autonomia e o bem-estar emocional, enquanto mantém proximidade segura com a equipe responsável.',
    actionText: 'Inscrever-se como Voluntário',
    actionHref: 'cadastro.html'
  },
  'areas-compartilhadas': {
    title: 'Áreas Compartilhadas: Banheiros, Lazer e Cozinha',
    category: 'Convivência e Moradia',
    image: 'assets/images/hero.jpg',
    imageAlt: 'Imagem ilustrativa temporária (substituir por foto real da área de lazer e cozinha compartilhada)',
    description: 'Os banheiros, a cozinha e a área de lazer são compartilhados para incentivar encontros diários, refeições em conjunto, rodas de conversa e o senso de pertencimento comunitário no sítio.',
    mode: 'Uso Comunitário',
    participants: 'Residentes e cuidadores',
    location: 'Áreas comuns do sítio',
    impact: 'A convivência cotidiana em ambientes coletivos reduz o isolamento social e estimula vínculos saudáveis entre residentes, equipe e familiares visitantes.',
    actionText: 'Apoiar a Convivência',
    actionHref: 'cadastro.html'
  },
  'horta-pomar': {
    title: 'Horta e Pomar: Participação Leve e Opcional',
    category: 'Horta, Pomar e Animais',
    image: 'assets/images/project-meio-ambiente.jpg',
    imageAlt: 'Imagem ilustrativa temporária de cultivo (substituir por foto real da horta e pomar do sítio)',
    description: 'Residentes sem dificuldades de locomoção podem colaborar voluntariamente no cuidado com a horta e o pomar do sítio, realizando tarefas leves como regar plantas, acompanhar o crescimento das mudas e colher alimentos.',
    mode: 'Opcional e Leve',
    participants: 'Idosos sem restrição motora',
    location: 'Horta e pomar do sítio',
    impact: 'A participação é sempre voluntária, segura e acompanhada, respeitando integralmente o ritmo, a disposição física e o bem-estar de cada pessoa idosa.',
    actionText: 'Voluntariar nesta Frente',
    actionHref: 'cadastro.html'
  },
  'cuidado-animais': {
    title: 'Atividades ao Ar Livre e Alimentação dos Animais',
    category: 'Horta, Pomar e Animais',
    image: 'assets/images/hero.jpg',
    imageAlt: 'Imagem ilustrativa temporária de espaço externo (substituir por foto real da alimentação dos animais no sítio)',
    description: 'O contato cotidiano com a natureza inclui pequenas atividades ao ar livre e a alimentação dos animais do sítio, oferecidas de forma leve e opcional aos residentes sem limitações de locomoção.',
    mode: 'Opcional ao Ar Livre',
    participants: 'Residentes e voluntários',
    location: 'Área externa do sítio',
    impact: 'O cuidado com os animais e o convívio ao ar livre estimulam a memória afetiva, o movimento suave e a sensação de utilidade, sem qualquer obrigatoriedade.',
    actionText: 'Voluntariar nesta Frente',
    actionHref: 'cadastro.html'
  },
  'saude-voluntariado': {
    title: 'Enfermagem, Cuidadores Sociais e Horas Complementares',
    category: 'Saúde e Cuidado',
    image: 'assets/images/project-tecnologia.jpg',
    imageAlt: 'Imagem ilustrativa temporária (substituir por foto real da equipe de enfermagem e estudantes da saúde)',
    description: 'A ONG recebe enfermeiros(as) e cuidadores(as) sociais voluntários para somar ao cuidado diário. Estudantes da área da saúde que precisem cumprir estágio ou atividades práticas podem contar com certificado de horas complementares, conforme normas e acompanhamento da instituição.',
    mode: 'Voluntariado & Estágio',
    participants: 'Saúde e cuidadores sociais',
    location: 'Núcleo de cuidado no sítio',
    impact: 'A integração entre profissionais voluntários e estudantes supervisionados amplia a qualidade da atenção aos residentes e fortalece a formação prática humanizada.',
    actionText: 'Preencher Inscrição',
    actionHref: 'cadastro.html'
  },
  'sustentacao-transparencia': {
    title: 'Doações de Familiares e Repasses Públicos',
    category: 'Apoio e Transparência',
    image: 'assets/images/project-meio-ambiente.jpg',
    imageAlt: 'Imagem ilustrativa temporária (substituir por foto real do espaço administrativo ou convivência com familiares)',
    description: 'A sustentação financeira da organização combina doações financeiras feitas por familiares dos idosos acolhidos com repasses recebidos da Prefeitura e do Estado, assegurando a continuidade das atividades do sítio.',
    mode: 'Sustentação Contínua',
    participants: 'Familiares, Prefeitura e Estado',
    location: 'Gestão institucional',
    impact: 'Os dados oficiais de conta/PIX, termos de parceria e relatórios de prestação de contas devem ser publicados e atualizados pela administração da ONG.',
    actionText: 'Ver Como Apoiar',
    actionHref: 'index.html#doar'
  }
};

// Mapeamento de fallback por categoria (caso algum card não defina data-project)
const CategoryFallbackProject = {
  'convivencia': 'moradia',
  'horta-animais': 'horta-pomar',
  'saude': 'saude-voluntariado',
  'apoio': 'sustentacao-transparencia'
};

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Filtro de Frentes por Categoria (com suporte a ?cat= na URL e ARIA)
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filterStatus = document.getElementById('filterStatusMessage');

  const applyFilter = (filterValue) => {
    let visibleCount = 0;

    filterButtons.forEach(b => {
      const isMatch = b.getAttribute('data-filter') === filterValue;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || category === filterValue) {
        visibleCount += 1;
        card.style.display = 'flex';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => {
          if (!card.matches('[style*="opacity: 1"]')) {
            card.style.display = 'none';
          }
        }, 250);
      }
    });

    if (filterStatus) {
      filterStatus.textContent = visibleCount === 1
        ? 'Exibindo 1 frente de atuação.'
        : `Exibindo ${visibleCount} frentes de atuação.`;
    }
  };

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute('data-filter') || 'all';
        applyFilter(filterValue);
      });
    });

    // Ativar filtro vindo da URL (ex.: projetos.html?cat=saude)
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('cat');
    if (initialCat) {
      const hasMatchingBtn = Array.from(filterButtons).some(
        b => b.getAttribute('data-filter') === initialCat
      );
      if (hasMatchingBtn) {
        applyFilter(initialCat);
      }
    }
  }

  // ------------------------------------------------------------------------
  // 2. Interatividade do Modal de Detalhes da Frente / Rotina
  // ------------------------------------------------------------------------
  const detailButtons = document.querySelectorAll('.btn-details');
  const modalDetail = document.getElementById('projectDetailModal');

  if (detailButtons.length > 0 && modalDetail) {
    detailButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.project-card');
        const projectKey = card ? card.getAttribute('data-project') : null;
        const cat = card ? card.getAttribute('data-category') : 'convivencia';
        const resolvedKey = projectKey || CategoryFallbackProject[cat] || 'moradia';
        const data = ProjectData[resolvedKey] || ProjectData['moradia'];

        const modalTitle = document.getElementById('modalProjectTitle');
        const modalImg = document.getElementById('modalProjectImg');
        const modalDesc = document.getElementById('modalProjectDesc');
        const modalGoal = document.getElementById('modalProjectGoal');
        const modalVolunteers = document.getElementById('modalProjectVolunteers');
        const modalLocation = document.getElementById('modalProjectLocation');
        const modalImpact = document.getElementById('modalProjectImpact');
        const modalAction = document.getElementById('modalProjectAction');

        if (modalTitle) modalTitle.textContent = data.title;
        if (modalImg) {
          modalImg.src = data.image;
          modalImg.alt = data.imageAlt || data.title;
        }
        if (modalDesc) modalDesc.textContent = data.description;
        if (modalGoal) modalGoal.textContent = data.mode;
        if (modalVolunteers) modalVolunteers.textContent = data.participants;
        if (modalLocation) modalLocation.textContent = data.location;
        if (modalImpact) modalImpact.textContent = data.impact;
        if (modalAction) {
          modalAction.textContent = data.actionText || 'Inscrever-se como Voluntário';
          modalAction.setAttribute('href', data.actionHref || 'cadastro.html');
        }

        openModal('projectDetailModal');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Simulador de Apoio por Frente (Sem Valores Oficiais Inventados)
  // ------------------------------------------------------------------------
  const frontButtons = document.querySelectorAll('.amount-btn');
  const customInput = document.getElementById('customDonationInput');
  const selectedDisplay = document.getElementById('selectedDonationAmount');
  const impactDisplay = document.getElementById('donationImpactText');
  const openPixModalBtn = document.getElementById('openPixModalBtn');

  const frontDescriptions = {
    'alimentacao': 'Apoia o abastecimento e a rotina da cozinha compartilhada, somando-se às doações de familiares e aos repasses da Prefeitura e do Estado.',
    'cuidados': 'Contribui para materiais de cuidado diário e conforto dos residentes, complementando os repasses públicos municipais e estaduais.',
    'horta': 'Ajuda na manutenção da horta, do pomar e da alimentação dos animais utilizados nas atividades leves ao ar livre dos residentes.',
    'manutencao': 'Colabora com a conservação dos quartos individuais, banheiros e área de lazer compartilhados do sítio.'
  };

  let currentFrontKey = 'alimentacao';
  let currentFrontLabel = 'Cozinha & Alimentação';

  const updateSupportSummary = () => {
    const rawDigits = customInput ? customInput.value.replace(/\D/g, '') : '';
    const baseText = frontDescriptions[currentFrontKey] || frontDescriptions['alimentacao'];

    if (rawDigits) {
      const formattedVal = Number(rawDigits).toLocaleString('pt-BR');
      if (selectedDisplay) selectedDisplay.textContent = `${currentFrontLabel} • R$ ${formattedVal},00`;
      if (impactDisplay) {
        impactDisplay.textContent = `Simulação livre de R$ ${formattedVal},00 destinada à frente de ${currentFrontLabel}. ${baseText}`;
      }
    } else {
      if (selectedDisplay) selectedDisplay.textContent = currentFrontLabel;
      if (impactDisplay) impactDisplay.textContent = baseText;
    }
  };

  if (frontButtons.length > 0) {
    frontButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        frontButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        currentFrontKey = btn.getAttribute('data-front') || 'alimentacao';
        currentFrontLabel = btn.getAttribute('data-label') || 'Apoio Geral';
        updateSupportSummary();
      });
    });
  }

  if (customInput) {
    customInput.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 7);
      e.target.value = digits;
      updateSupportSummary();
    });
  }

  // Abrir Modal de Orientações PIX
  if (openPixModalBtn) {
    openPixModalBtn.addEventListener('click', () => {
      const summary = selectedDisplay ? selectedDisplay.textContent : currentFrontLabel;
      const pixModalAmount = document.getElementById('pixModalAmount');
      if (pixModalAmount) pixModalAmount.textContent = summary;
      openModal('pixModal');
    });
  }

  // Botão de Cópia da Chave PIX (com aviso transparente enquanto placeholder)
  const copyPixBtns = document.querySelectorAll('.copy-pix-btn, #copyPixBtn');
  copyPixBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const keyEl = document.getElementById('officialPixKeyDisplay');
      const pixKey = keyEl ? keyEl.textContent.trim() : '[A definir pela administração da ONG]';
      const isPlaceholder = pixKey.startsWith('[');

      if (isPlaceholder) {
        showToast(
          'Chave PIX pendente de cadastro',
          'A chave PIX oficial ainda será informada pela administração da ONG antes da publicação.',
          'info'
        );
        return;
      }

      navigator.clipboard.writeText(pixKey).then(() => {
        showToast('Chave PIX Copiada!', 'Chave oficial copiada. Cole no aplicativo do seu banco.', 'success');
        const orig = btn.innerHTML;
        btn.innerHTML = '✓ Chave Copiada!';
        setTimeout(() => {
          btn.innerHTML = orig;
        }, 3000);
      }).catch(() => {
        showToast('Informação', `Chave PIX: ${pixKey}`, 'info');
      });
    });
  });
});
