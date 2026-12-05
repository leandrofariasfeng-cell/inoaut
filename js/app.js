const PRODUCTS = {
      inoaut: {
        badge: 'Tração, Conversão & IA',
        title: 'Jornada Inoaut',
        subtitle: 'Estrutura digital completa para atrair, atender e converter clientes no piloto automático.',
        image: 'assets/hero-automation.jpg',
        alt: 'Visual Jornada Inoaut automação e atendimento com IA',
        features: [
          'Site moderno, rápido e focado em conversão',
          'Automações no atendimento com IA para WhatsApp e Chat',
          'Scripts de venda validados para acelerar fechamentos',
          'Estratégia de melhoria de posicionamento de marca',
          'Gestão estratégica de mídia paga orientada a ROI'
        ]
      },
      kaizen: {
        badge: 'Eficiência & Melhoria Contínua',
        title: 'Jornada Kaizen',
        subtitle: 'Consultoria especializada para eliminar desperdícios e evoluir processos continuamente com nossa IA.',
        image: 'assets/jornada-kaizen.jpg',
        alt: 'Visual Jornada Kaizen melhoria contínua com IA',
        features: [
          'Diagnóstico profundo de gargalos operacionais',
          'Aplicação prática da filosofia Kaizen no negócio',
          'Uso da nossa ferramenta proprietária de IA para análise contínua',
          'Plano de ação incremental com métricas claras de ganho',
          'Acompanhamento próximo na implementação das melhorias'
        ]
      },
      plataforma: {
        badge: 'Produto Digital & Escala',
        title: 'Plataforma / App',
        subtitle: 'Transformamos a habilidade resolvedora de problemas da sua empresa em tecnologia escalável.',
        image: 'assets/plataforma-app.jpg',
        alt: 'Visual Plataforma e App Inoaut em camadas',
        features: [
          'Arquitetura sob medida para plataformas web e aplicativos',
          'Digitalização do seu diferencial competitivo em produto',
          'Integrações via API e automações inteligentes de backend',
          'Experiência intuitiva para atender muito mais pessoas e empresas',
          'Base tecnológica preparada para alto volume e crescimento'
        ]
      }
    };

    const DIAGNOSTIC_DATA = {
      vendas: {
        title: 'Jornada Inoaut',
        desc: 'Ideal para acelerar captação e conversão: estruturamos seu site, posicionamento, mídia paga, scripts de venda e atendimento inteligente no WhatsApp e Chat.'
      },
      processos: {
        title: 'Jornada Kaizen',
        desc: 'Perfeita para ganhar eficiência operacional: aplicamos consultoria de melhoria contínua com nossa ferramenta proprietária de IA para otimizar seus fluxos.'
      },
      escala: {
        title: 'Plataforma / App',
        desc: 'O caminho certo para escalar sua entrega: conectamos tecnologia à skill resolvedora de problemas do seu negócio para alcançar muito mais pessoas e empresas.'
      }
    };

    let activeChallenge = 'vendas';

    function showToast(msg) {
      const toast = document.getElementById('toast');
      const text = document.getElementById('toast-message');
      text.textContent = msg;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 3200);
    }

    function renderProduct(key) {
      const item = PRODUCTS[key] || PRODUCTS.inoaut;
      const spotlight = document.getElementById('product-spotlight');
      spotlight.innerHTML = `
        <div class="grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <span class="inline-flex rounded-full bg-violet-600/20 px-3 py-1 text-xs font-semibold text-violet-300">${item.badge}</span>
            <h3 class="mt-3 text-2xl font-bold text-white sm:text-3xl">${item.title}</h3>
            <p class="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">${item.subtitle}</p>
            <ul class="mt-6 space-y-3">
              ${item.features.map(f => `
                <li class="flex items-start gap-2.5 text-sm text-gray-200">
                  <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600/25 text-violet-400">✓</span>
                  <span>${f}</span>
                </li>
              `).join('')}
            </ul>
            <div class="mt-7">
              <button type="button" data-open-for="${item.title}" class="spotlight-cta inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500">
                Conversar sobre ${item.title}
              </button>
            </div>
          </div>
          <div class="lg:col-span-6">
            <img src="${item.image}" alt="${item.alt}" class="h-auto w-full rounded-2xl border border-white/10 object-cover shadow-xl" />
          </div>
        </div>
      `;

      document.querySelectorAll('.product-tab').forEach(btn => {
        const isCurrent = btn.getAttribute('data-product') === key;
        btn.classList.toggle('tab-active', isCurrent);
        btn.classList.toggle('bg-white/5', !isCurrent);
        btn.classList.toggle('text-gray-300', !isCurrent);
      });

      const cta = spotlight.querySelector('.spotlight-cta');
      if (cta) {
        cta.addEventListener('click', () => openModal(item.title));
      }
    }

    function updateDiagnostic() {
      const info = DIAGNOSTIC_DATA[activeChallenge];
      const scale = document.getElementById('team-scale').value;
      document.getElementById('diag-title').textContent = info.title;
      document.getElementById('diag-desc').textContent = info.desc;

      const msg = `Olá! Fiz o diagnóstico rápido no site inoaut.com.br.\nSolução recomendada: ${info.title}\nMomento da operação: ${scale}\nGostaria de agendar um papo!`;
      document.getElementById('diag-whatsapp-link').href = `https://wa.me/5521966591457?text=${encodeURIComponent(msg)}`;
    }

    function openModal(defaultProduct) {
      const modal = document.getElementById('schedule-modal');
      if (defaultProduct) {
        const select = document.getElementById('lead-product');
        for (const opt of select.options) {
          if (opt.value === defaultProduct) {
            select.value = defaultProduct;
            break;
          }
        }
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeModal() {
      const modal = document.getElementById('schedule-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) {
        lucide.createIcons();
      }
      document.getElementById('current-year').textContent = new Date().getFullYear();

      renderProduct('inoaut');
      updateDiagnostic();

      document.querySelectorAll('.product-tab').forEach(btn => {
        btn.addEventListener('click', () => renderProduct(btn.getAttribute('data-product')));
      });

      document.querySelectorAll('.card-select-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const prod = btn.getAttribute('data-select-product');
          renderProduct(prod);
          document.getElementById('solucoes').scrollIntoView({ behavior: 'smooth' });
        });
      });

      document.querySelectorAll('.challenge-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeChallenge = btn.getAttribute('data-challenge');
          document.querySelectorAll('.challenge-btn').forEach(b => {
            const active = b === btn;
            b.classList.toggle('border-violet-500/60', active);
            b.classList.toggle('bg-violet-600/20', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('border-white/10', !active);
            b.classList.toggle('bg-white/5', !active);
            b.classList.toggle('text-gray-300', !active);
          });
          updateDiagnostic();
        });
      });

      document.getElementById('team-scale').addEventListener('change', updateDiagnostic);

      ['open-modal-nav', 'open-modal-hero', 'open-modal-badge', 'open-modal-sobre', 'open-modal-footer'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', () => openModal());
      });

      document.getElementById('close-modal-btn').addEventListener('click', closeModal);
      const privacyModal = document.getElementById('privacy-modal');
      const openPrivacyBtn = document.getElementById('open-privacy-btn');
      const closePrivacyBtn = document.getElementById('close-privacy-btn');
      if (openPrivacyBtn && privacyModal) {
        openPrivacyBtn.addEventListener('click', () => {
          privacyModal.classList.remove('hidden');
          privacyModal.classList.add('flex');
        });
      }
      if (closePrivacyBtn && privacyModal) {
        closePrivacyBtn.addEventListener('click', () => {
          privacyModal.classList.add('hidden');
          privacyModal.classList.remove('flex');
        });
      }
      if (privacyModal) {
        privacyModal.addEventListener('click', (e) => {
          if (e.target.id === 'privacy-modal') {
            privacyModal.classList.add('hidden');
            privacyModal.classList.remove('flex');
          }
        });
      }
      document.getElementById('schedule-modal').addEventListener('click', (e) => {
        if (e.target.id === 'schedule-modal') closeModal();
      });

      document.getElementById('schedule-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('lead-name').value.trim();
        const company = document.getElementById('lead-company').value.trim() || 'Não informada';
        const product = document.getElementById('lead-product').value;
        const note = document.getElementById('lead-note').value.trim() || 'Gostaria de mais detalhes.';
        const text = `Olá, equipe Inoaut! Meu nome é ${name} (${company}).\nTenho interesse em: ${product}.\nDetalhes: ${note}`;
        const url = `https://wa.me/5521966591457?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        closeModal();
        showToast('Redirecionando para o WhatsApp da Inoaut!');
      });

      document.getElementById('copy-phone-btn').addEventListener('click', async () => {
        const phone = '21966591457';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(phone);
          } else {
            throw new Error('fallback');
          }
        } catch (_) {
          const temp = document.createElement('input');
          temp.value = phone;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast('Número (21) 96659-1457 copiado!');
      });

      const mobileBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });
    });
