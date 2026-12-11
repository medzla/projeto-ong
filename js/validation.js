/**
 * Validação de Formulário de Voluntários e Estudantes da Saúde & Integração ViaCEP
 * Validações nativas, cálculo de CPF, campos condicionais por perfil e feedback acessível
 */

const FormValidator = {
  // Algoritmo matemático oficial de validação de CPF
  isValidCPF(cpf) {
    const cleanCPF = cpf.replace(/\D/g, '');
    if (cleanCPF.length !== 11) return false;

    // Elimina sequências com todos os dígitos iguais (ex: 111.111.111-11)
    if (/^(\d)\1+$/.test(cleanCPF)) return false;

    // Validação do 1º dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cleanCPF.charAt(i), 10) * (10 - i);
    }
    let remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(9), 10)) return false;

    // Validação do 2º dígito verificador
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cleanCPF.charAt(i), 10) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.charAt(10), 10)) return false;

    return true;
  },

  // Validação de E-mail
  isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  },

  // Validação de Telefone brasileiro (10 ou 11 dígitos)
  isValidPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    return digits.length === 10 || digits.length === 11;
  },

  // Atualiza classes visuais, aria-invalid e mensagem de feedback
  setFieldState(input, isValid, message = '') {
    if (!input) return;
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;

    const feedbackEl = formGroup.querySelector('.feedback-msg');

    if (isValid) {
      formGroup.classList.remove('is-invalid');
      formGroup.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      if (feedbackEl) {
        feedbackEl.className = 'feedback-msg hint';
        feedbackEl.textContent = '✓ Campo preenchido corretamente';
      }
    } else {
      formGroup.classList.remove('is-valid');
      formGroup.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (feedbackEl) {
        feedbackEl.className = 'feedback-msg error';
        feedbackEl.textContent = message || 'Por favor, preencha este campo corretamente.';
      }
    }
  },

  // Limpa estado visual de validação de um campo
  clearFieldState(input) {
    if (!input) return;
    const formGroup = input.closest('.form-group');
    if (formGroup) {
      formGroup.classList.remove('is-valid', 'is-invalid');
    }
    input.removeAttribute('aria-invalid');
  },

  // Consulta à API pública do ViaCEP
  async lookupCEP(cepValue) {
    const cleanCEP = cepValue.replace(/\D/g, '');
    const cepInput = document.getElementById('cep');
    const logradouroInput = document.getElementById('logradouro');
    const bairroInput = document.getElementById('bairro');
    const cidadeInput = document.getElementById('cidade');
    const estadoInput = document.getElementById('estado');
    const numeroInput = document.getElementById('numero');
    const cepFeedback = cepInput?.closest('.form-group')?.querySelector('.feedback-msg');

    if (cleanCEP.length !== 8) {
      this.setFieldState(cepInput, false, 'CEP deve conter 8 dígitos.');
      return;
    }

    if (cepFeedback) {
      cepFeedback.className = 'feedback-msg hint';
      cepFeedback.textContent = 'Buscando endereço via CEP...';
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
      const data = await response.json();

      if (data.erro) {
        this.setFieldState(cepInput, false, 'CEP não encontrado. Verifique e tente novamente.');
        return;
      }

      if (logradouroInput) logradouroInput.value = data.logradouro || '';
      if (bairroInput) bairroInput.value = data.bairro || '';
      if (cidadeInput) cidadeInput.value = data.localidade || '';
      if (estadoInput) estadoInput.value = data.uf || '';

      this.setFieldState(cepInput, true);
      if (logradouroInput && logradouroInput.value) this.setFieldState(logradouroInput, true);
      if (bairroInput && bairroInput.value) this.setFieldState(bairroInput, true);
      if (cidadeInput && cidadeInput.value) this.setFieldState(cidadeInput, true);
      if (estadoInput && estadoInput.value) this.setFieldState(estadoInput, true);

      if (numeroInput) numeroInput.focus();
    } catch (error) {
      console.warn('Erro ao consultar ViaCEP:', error);
      if (cepFeedback) {
        cepFeedback.className = 'feedback-msg hint';
        cepFeedback.textContent = 'Não foi possível preencher automaticamente. Insira o endereço manualmente.';
      }
    }
  }
};

// Eventos de inicialização
document.addEventListener('DOMContentLoaded', () => {
  const volunteerForm = document.getElementById('volunteerForm');
  if (!volunteerForm) return;

  const cpfInput = document.getElementById('cpf');
  const emailInput = document.getElementById('email');
  const cepInput = document.getElementById('cep');
  const phoneInput = document.getElementById('telefone');
  const nomeInput = document.getElementById('nome');
  const perfilSelect = document.getElementById('perfilAtuacao');
  const blocoRegistro = document.getElementById('blocoRegistro');
  const registroInput = document.getElementById('registroProfissional');
  const blocoEstudante = document.getElementById('blocoEstudante');
  const instituicaoInput = document.getElementById('instituicaoEnsino');
  const periodoInput = document.getElementById('periodoCurso');
  const solicitaCertificadoCheck = document.getElementById('solicitaCertificado');
  const termosCheck = document.getElementById('termos');
  const lgpdCheck = document.getElementById('lgpd');
  const termsBox = document.getElementById('termsBox');
  const termsError = document.getElementById('termsError');
  const horasOutput = document.getElementById('horasOutput');
  const fileInput = document.getElementById('curriculo');
  const fileNameDisplay = document.getElementById('fileUploadName');

  // Exibição e obrigatoriedade dinâmica dos campos por perfil (Enfermagem / Estudante da Saúde)
  const updateProfileFields = () => {
    const perfil = perfilSelect ? perfilSelect.value : '';
    const isEnfermagem = perfil === 'enfermagem';
    const isEstudante = perfil === 'estudante_saude';

    if (blocoRegistro) {
      blocoRegistro.hidden = !isEnfermagem;
    }
    if (registroInput) {
      registroInput.required = isEnfermagem;
      registroInput.setAttribute('aria-required', isEnfermagem ? 'true' : 'false');
      if (!isEnfermagem) FormValidator.clearFieldState(registroInput);
    }

    if (blocoEstudante) {
      blocoEstudante.hidden = !isEstudante;
    }
    if (instituicaoInput) {
      instituicaoInput.required = isEstudante;
      instituicaoInput.setAttribute('aria-required', isEstudante ? 'true' : 'false');
      if (!isEstudante) FormValidator.clearFieldState(instituicaoInput);
    }
    if (periodoInput) {
      periodoInput.required = isEstudante;
      periodoInput.setAttribute('aria-required', isEstudante ? 'true' : 'false');
      if (!isEstudante) FormValidator.clearFieldState(periodoInput);
    }

    // Marca automaticamente a opção de certificado quando o perfil é estudante da saúde
    if (solicitaCertificadoCheck && isEstudante && !solicitaCertificadoCheck.dataset.userTouched) {
      solicitaCertificadoCheck.checked = true;
    }
  };

  if (solicitaCertificadoCheck) {
    solicitaCertificadoCheck.addEventListener('change', () => {
      solicitaCertificadoCheck.dataset.userTouched = 'true';
    });
  }

  if (perfilSelect) {
    perfilSelect.addEventListener('change', () => {
      updateProfileFields();
      FormValidator.setFieldState(perfilSelect, Boolean(perfilSelect.value), 'Selecione seu perfil de participação.');
    });
    updateProfileFields();
  }

  // Validação do CPF ao sair do campo
  if (cpfInput) {
    cpfInput.addEventListener('blur', () => {
      if (cpfInput.value) {
        const valid = FormValidator.isValidCPF(cpfInput.value);
        FormValidator.setFieldState(cpfInput, valid, valid ? '' : 'CPF inválido. Verifique os dígitos informados.');
      }
    });
  }

  // Validação do E-mail ao sair do campo
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      if (emailInput.value) {
        const valid = FormValidator.isValidEmail(emailInput.value);
        FormValidator.setFieldState(emailInput, valid, valid ? '' : 'Insira um formato de e-mail válido (ex: seu@email.com).');
      }
    });
  }

  // Validação do Telefone ao sair do campo
  if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
      if (phoneInput.value) {
        const valid = FormValidator.isValidPhone(phoneInput.value);
        FormValidator.setFieldState(phoneInput, valid, valid ? '' : 'Informe um telefone com DDD e 8 ou 9 dígitos.');
      }
    });
  }

  // Consulta automática de CEP
  if (cepInput) {
    let lastLookedUpCEP = '';
    const triggerLookup = () => {
      const clean = cepInput.value.replace(/\D/g, '');
      if (clean.length === 8 && clean !== lastLookedUpCEP) {
        lastLookedUpCEP = clean;
        FormValidator.lookupCEP(cepInput.value);
      }
    };

    cepInput.addEventListener('blur', () => {
      if (cepInput.value) {
        const clean = cepInput.value.replace(/\D/g, '');
        if (clean.length !== 8) {
          FormValidator.setFieldState(cepInput, false, 'CEP deve conter 8 dígitos.');
        } else {
          triggerLookup();
        }
      }
    });

    cepInput.addEventListener('input', () => {
      if (cepInput.value.replace(/\D/g, '').length === 8) {
        triggerLookup();
      }
    });
  }

  // Limpa erro de interesses ao marcar qualquer checkbox
  volunteerForm.querySelectorAll('input[name="area_interesse"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const interestError = document.getElementById('interestError');
      if (interestError && volunteerForm.querySelectorAll('input[name="area_interesse"]:checked').length > 0) {
        interestError.style.display = 'none';
      }
    });
  });

  // Limpa erro de termos ao marcar ambos
  [termosCheck, lgpdCheck].forEach(cb => {
    if (!cb) return;
    cb.addEventListener('change', () => {
      if (termosCheck?.checked && lgpdCheck?.checked) {
        if (termsError) {
          termsError.style.display = 'none';
          termsError.textContent = '';
        }
        if (termsBox) termsBox.classList.remove('is-invalid');
      }
    });
  });

  // Validação e exibição do arquivo selecionado (HTML5 File Input com limite de 5MB)
  if (fileInput && fileNameDisplay) {
    fileInput.addEventListener('change', () => {
      const fileHint = document.getElementById('hint-curriculo');
      if (fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const maxSizeBytes = 5 * 1024 * 1024;
        if (file.size > maxSizeBytes) {
          fileInput.value = '';
          fileNameDisplay.textContent = 'Arquivo excede o limite de 5MB. Selecione outro arquivo.';
          fileNameDisplay.style.color = 'var(--error)';
          if (fileHint) {
            fileHint.className = 'feedback-msg error';
            fileHint.textContent = 'O arquivo deve ter no máximo 5MB nos formatos PDF, DOC ou DOCX.';
          }
          return;
        }
        fileNameDisplay.textContent = `✓ Arquivo anexado: ${file.name}`;
        fileNameDisplay.style.color = 'var(--primary)';
        if (fileHint) {
          fileHint.className = 'feedback-msg hint';
          fileHint.textContent = 'Arquivo pronto para envio junto à inscrição.';
        }
      } else {
        fileNameDisplay.textContent = 'Clique para selecionar seu arquivo ou arraste até aqui';
        fileNameDisplay.style.color = '';
      }
    });
  }

  // Envio do formulário
  volunteerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;

    // Checar campos obrigatórios visíveis (excluindo checkboxes tratados separadamente)
    const requiredInputs = volunteerForm.querySelectorAll(
      'input[required]:not([type="checkbox"]), select[required], textarea[required]'
    );
    requiredInputs.forEach(input => {
      if (input.closest('[hidden]')) return;
      if (!input.value.trim()) {
        FormValidator.setFieldState(input, false, 'Este campo é de preenchimento obrigatório.');
        isFormValid = false;
      } else {
        FormValidator.setFieldState(input, true);
      }
    });

    // Validar nome mínimo
    if (nomeInput && nomeInput.value.trim().length < 4) {
      FormValidator.setFieldState(nomeInput, false, 'Informe seu nome completo (mínimo de 4 caracteres).');
      isFormValid = false;
    }

    // Validar CPF
    if (cpfInput && !FormValidator.isValidCPF(cpfInput.value)) {
      FormValidator.setFieldState(cpfInput, false, 'CPF inválido. Verifique os dígitos informados.');
      isFormValid = false;
    }

    // Validar E-mail
    if (emailInput && !FormValidator.isValidEmail(emailInput.value)) {
      FormValidator.setFieldState(emailInput, false, 'E-mail inválido. Use o formato nome@dominio.com.');
      isFormValid = false;
    }

    // Validar Telefone
    if (phoneInput && !FormValidator.isValidPhone(phoneInput.value)) {
      FormValidator.setFieldState(phoneInput, false, 'Informe um telefone com DDD e 8 ou 9 dígitos.');
      isFormValid = false;
    }

    // Validar seleção de pelo menos uma frente de atuação
    const checkedInterests = volunteerForm.querySelectorAll('input[name="area_interesse"]:checked');
    const interestError = document.getElementById('interestError');
    if (checkedInterests.length === 0) {
      if (interestError) interestError.style.display = 'block';
      isFormValid = false;
    } else if (interestError) {
      interestError.style.display = 'none';
    }

    // Validar ambos os termos obrigatórios (Lei do Voluntariado e LGPD)
    const termosOk = !termosCheck || termosCheck.checked;
    const lgpdOk = !lgpdCheck || lgpdCheck.checked;
    if (!termosOk || !lgpdOk) {
      isFormValid = false;
      if (termsBox) termsBox.classList.add('is-invalid');
      if (termsError) {
        termsError.style.display = 'block';
        termsError.textContent = 'Para concluir, aceite o termo de voluntariado (Lei nº 9.608/1998) e o consentimento da LGPD (Lei nº 13.709/2018).';
      }
    } else {
      if (termsBox) termsBox.classList.remove('is-invalid');
      if (termsError) {
        termsError.style.display = 'none';
        termsError.textContent = '';
      }
    }

    if (!isFormValid) {
      showToast('Verifique o Formulário', 'Revise os campos destacados antes de concluir sua inscrição.', 'error');
      const firstInvalid = volunteerForm.querySelector(
        '.is-invalid input, .is-invalid select, .is-invalid textarea'
      );
      if (firstInvalid) {
        firstInvalid.focus();
      } else if (checkedInterests.length === 0) {
        const firstInterest = volunteerForm.querySelector('input[name="area_interesse"]');
        if (firstInterest) firstInterest.focus();
      } else if (termosCheck && !termosCheck.checked) {
        termosCheck.focus();
      } else if (lgpdCheck && !lgpdCheck.checked) {
        lgpdCheck.focus();
      }
      return;
    }

    // Feedback de carregamento no botão
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Registrando inscrição...';

    const primeiroNome = nomeInput ? nomeInput.value.trim().split(' ')[0] : 'Voluntário(a)';
    const perfilEscolhido = perfilSelect ? perfilSelect.value : '';
    const pediuCertificado = perfilEscolhido === 'estudante_saude' && solicitaCertificadoCheck?.checked;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      const mensagemSucesso = pediuCertificado
        ? `Obrigado, ${primeiroNome}! Sua inscrição como estudante da saúde (com solicitação de certificado de horas complementares) foi registrada para análise da coordenação.`
        : `Obrigado, ${primeiroNome}! Sua inscrição foi registrada com sucesso. A coordenação do sítio entrará em contato para alinhamento.`;

      showToast('Inscrição Recebida!', mensagemSucesso, 'success');

      volunteerForm.reset();
      if (solicitaCertificadoCheck) delete solicitaCertificadoCheck.dataset.userTouched;
      updateProfileFields();
      if (horasOutput) horasOutput.textContent = '4 horas / semana';

      volunteerForm.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
        el.classList.remove('is-valid', 'is-invalid');
      });
      volunteerForm.querySelectorAll('[aria-invalid]').forEach(el => {
        el.removeAttribute('aria-invalid');
      });

      if (fileNameDisplay) {
        fileNameDisplay.textContent = 'Clique para selecionar seu arquivo ou arraste até aqui';
        fileNameDisplay.style.color = '';
      }
    }, 1200);
  });

  // Listener do evento reset (botão Limpar Dados)
  volunteerForm.addEventListener('reset', () => {
    setTimeout(() => {
      if (solicitaCertificadoCheck) delete solicitaCertificadoCheck.dataset.userTouched;
      updateProfileFields();
      if (horasOutput) horasOutput.textContent = '4 horas / semana';

      volunteerForm.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
        el.classList.remove('is-valid', 'is-invalid');
      });
      volunteerForm.querySelectorAll('[aria-invalid]').forEach(el => {
        el.removeAttribute('aria-invalid');
      });
      volunteerForm.querySelectorAll('.feedback-msg.error').forEach(msg => {
        msg.textContent = '';
        msg.className = 'feedback-msg hint';
      });
      const interestError = document.getElementById('interestError');
      if (interestError) interestError.style.display = 'none';
      if (termsError) {
        termsError.style.display = 'none';
        termsError.textContent = '';
      }
      if (fileNameDisplay) {
        fileNameDisplay.textContent = 'Clique para selecionar seu arquivo ou arraste até aqui';
        fileNameDisplay.style.color = '';
      }
      showToast('Formulário Limpo', 'Todos os campos foram restaurados ao padrão.', 'info');
    }, 0);
  });

  // Demonstração visual de validação para testes (?state=validation)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('state') === 'validation') {
    const nome = document.getElementById('nome');
    const cpf = document.getElementById('cpf');
    const email = document.getElementById('email');
    const tel = document.getElementById('telefone');
    const cep = document.getElementById('cep');

    if (nome) {
      nome.value = 'Ana Paula Ferreira';
      FormValidator.setFieldState(nome, true);
    }
    if (cpf) {
      cpf.value = '123.456.789-00';
      FormValidator.setFieldState(cpf, false, 'CPF inválido: os dígitos verificadores calculados não conferem.');
    }
    if (email) {
      email.value = 'voluntaria@exemplo.com';
      FormValidator.setFieldState(email, true);
    }
    if (tel) {
      tel.value = '(11) 90000-0000';
      FormValidator.setFieldState(tel, true);
    }
    if (cep) {
      cep.value = '00000-000';
      FormValidator.setFieldState(cep, false, 'CEP não encontrado. Verifique e tente novamente.');
    }
  }
});
