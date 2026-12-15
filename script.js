/* =========================================================
   Gomes e Moura Guincho — script.js
   ========================================================= */
(() => {
  const root = document.documentElement;
  const WHATSAPP_NUMBER = '5551996429254'; // (51) 99642-9254
  const PHONE_LABEL = '(51) 99642-9254';


  /* ---------- Header ao rolar ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('#menu');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    // com o menu aberto, o teclado e o leitor de tela ficam só no menu
    document.querySelectorAll('main, .site-footer, .wa-float, .action-bar').forEach((el) => { el.inert = open; });
  };

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* ---------- Fotos de serviço: mostra o ícone enquanto a foto não existir ---------- */
  document.querySelectorAll('.media img').forEach((img) => {
    const markEmpty = () => img.closest('.media').classList.add('is-empty');
    if (img.complete && img.naturalWidth === 0) markEmpty();
    img.addEventListener('error', markEmpty);
  });

  /* ---------- Momento tipográfico: sublinhado desenha ao entrar na tela ---------- */
  const how = document.querySelector('.how');
  if (how && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          how.classList.add('is-visible');
          io.disconnect();
        }
      });
    }, { threshold: 0.35 });
    io.observe(how);
  } else if (how) {
    how.classList.add('is-visible');
  }

  /* ---------- Card de serviço preenche o formulário ---------- */
  const serviceSelect = document.querySelector('#service-type');
  document.querySelectorAll('.service-card[data-service]').forEach((card) => {
    card.addEventListener('click', () => {
      const value = card.dataset.service;
      const option = [...serviceSelect.options].find((o) => o.text === value);
      if (option) serviceSelect.value = option.value || option.text;
      clearError(serviceSelect);
    });
  });

  /* ---------- Formulário → WhatsApp ---------- */
  const callForm = document.querySelector('#call-form');
  const returnPhone = document.querySelector('#caller-phone');
  const formNote = document.querySelector('#form-note');

  const messages = {
    'caller-name': 'Escreva seu nome para sabermos com quem falar.',
    'caller-phone': 'Digite o telefone com DDD, por exemplo (51) 99999-9999.',
    'service-type': 'Escolha um tipo de atendimento na lista. Se não souber, marque "Outro atendimento".',
    origin: 'Escreva a rua e o bairro, ou a rodovia e o km, onde o veículo está.',
  };

  function showError(field, text) {
    const wrap = field.closest('.form-field');
    const out = document.getElementById(`${field.id}-error`);
    wrap.classList.add('has-error');
    field.setAttribute('aria-invalid', 'true');
    if (out) {
      out.textContent = text;
      field.setAttribute('aria-describedby', out.id);
    }
  }

  function clearError(field) {
    const wrap = field.closest('.form-field');
    const out = document.getElementById(`${field.id}-error`);
    wrap.classList.remove('has-error');
    field.removeAttribute('aria-invalid');
    if (out) out.textContent = '';
  }

  // Máscara simples: (51) 99999-9999
  returnPhone.addEventListener('input', () => {
    const d = returnPhone.value.replace(/\D/g, '').slice(0, 11);
    let out = d;
    if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    returnPhone.value = out;
  });

  callForm.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => clearError(field));
    field.addEventListener('change', () => clearError(field));
  });

  callForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    callForm.querySelectorAll('[required]').forEach((field) => {
      let valid = field.value.trim() !== '';
      if (field === returnPhone) {
        const digits = field.value.replace(/\D/g, '');
        valid = digits.length >= 10 && digits.length <= 13;
      }
      if (!valid) {
        showError(field, messages[field.id] || 'Preencha este campo.');
        firstInvalid ??= field;
      } else {
        clearError(field);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const fields = new FormData(callForm);
    const message = [
      '*NOVO CHAMADO — GOMES E MOURA GUINCHO*',
      '',
      `*Nome:* ${fields.get('name').trim()}`,
      `*Telefone para retorno:* ${fields.get('contactPhone').trim()}`,
      `*Tipo de atendimento:* ${fields.get('service')}`,
      `*Onde está o veículo:* ${fields.get('origin').trim()}`,
      `*Destino:* ${fields.get('destination').trim() || 'Não informado'}`,
      `*Detalhes:* ${fields.get('details').trim() || 'Não informado'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const submit = callForm.querySelector('.request-submit');
    submit.setAttribute('aria-busy', 'true');
    formNote.textContent = 'Abrindo o WhatsApp…';
    formNote.classList.remove('form-note--error');

    const whatsappWindow = window.open(whatsappUrl, '_blank');
    submit.removeAttribute('aria-busy');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      formNote.textContent = 'WhatsApp aberto. Revise a mensagem e toque em enviar.';
    } else {
      formNote.innerHTML = `O navegador bloqueou a nova aba. <a href="${whatsappUrl}" target="_blank" rel="noopener">Abra o WhatsApp por aqui</a> ou ligue para ${PHONE_LABEL}.`;
      formNote.classList.add('form-note--error');
    }
  });

  /* ---------- Ano no rodapé ---------- */
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
