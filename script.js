// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicialização de todas as funcionalidades
    initAOS();
    initNavigation();
    initThemeToggle();
    initMobileMenu();
    initSmoothScrolling();
    initTestimonialsSlider();
    initContactForm();
    initInsuranceModals();
    initCounterAnimation();
    initScrollEffects();
    initWhatsAppFloat();
});

// ===== INICIALIZAÇÃO AOS =====
function initAOS() {
    AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        delay: 0
    });
}

// ===== NAVEGAÇÃO =====
function initNavigation() {
    const header = document.getElementById('header');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Efeito de scroll na navbar
    window.addEventListener('scroll', throttle(() => {
        if (window.scrollY > 100) {
            header.style.background = 'var(--glass-bg)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 2px 20px var(--shadow-light)';
        } else {
            header.style.background = 'transparent';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = 'none';
        }
    }, 16));
    
    // Destacar link ativo baseado na seção visível
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', throttle(() => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, 16));
}

// ===== ALTERNÂNCIA DE TEMA =====
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');
    
    // Verificar tema salvo no localStorage
    const savedTheme = localStorage.getItem('liberal-theme');
    if (savedTheme) {
        body.className = savedTheme;
        updateThemeIcon(savedTheme);
    }
    
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.className = 'dark-theme';
            localStorage.setItem('liberal-theme', 'dark-theme');
            updateThemeIcon('dark-theme');
        } else {
            body.className = 'light-theme';
            localStorage.setItem('liberal-theme', 'light-theme');
            updateThemeIcon('light-theme');
        }
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark-theme') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

// ===== MENU MOBILE =====
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ===== SCROLL SUAVE =====
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SLIDER DE DEPOIMENTOS =====
function initTestimonialsSlider() {
    const swiper = new Swiper('.testimonials-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });
}

// ===== FORMULÁRIO DE CONTATO =====
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Máscara para telefone
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            if (value.length < 14) {
                value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Limpar erros anteriores
        clearFormErrors();
        
        // Validar formulário
        if (!validateForm()) {
            return;
        }
        
        // Mostrar loading
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        try {
            // Simular envio (substitua por sua lógica de envio real)
            await simulateFormSubmission();
            
            // Sucesso
            showSuccessMessage();
            form.reset();
            
            // Tracking do evento
            trackEvent('Form', 'Submit', 'Contact Form');
            
        } catch (error) {
            // Erro
            showErrorMessage('Erro ao enviar mensagem. Tente novamente.');
        } finally {
            // Remover loading
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
    
    function validateForm() {
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const insuranceType = document.getElementById('insurance-type');
        const privacy = document.getElementById('privacy');
        
        // Validar nome
        if (!name.value.trim()) {
            showFieldError('name', 'Nome é obrigatório');
            isValid = false;
        } else if (name.value.trim().length < 2) {
            showFieldError('name', 'Nome deve ter pelo menos 2 caracteres');
            isValid = false;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showFieldError('email', 'Email é obrigatório');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showFieldError('email', 'Email inválido');
            isValid = false;
        }
        
        // Validar telefone
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        if (!phone.value.trim()) {
            showFieldError('phone', 'Telefone é obrigatório');
            isValid = false;
        } else if (!phoneRegex.test(phone.value)) {
            showFieldError('phone', 'Telefone inválido');
            isValid = false;
        }
        
        // Validar tipo de seguro
        if (!insuranceType.value) {
            showFieldError('insurance-type', 'Selecione o tipo de seguro');
            isValid = false;
        }
        
        // Validar checkbox de privacidade
        if (!privacy.checked) {
            showFieldError('privacy', 'Você deve aceitar os termos de privacidade');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showFieldError(fieldName, message) {
        const errorElement = document.getElementById(`${fieldName}-error`);
        const inputElement = document.getElementById(fieldName);
        
        if (errorElement) {
            errorElement.textContent = message;
        }
        
        if (inputElement) {
            inputElement.style.borderColor = 'var(--danger-color)';
        }
    }
    
    function clearFormErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        const inputElements = document.querySelectorAll('input, select, textarea');
        
        errorElements.forEach(el => el.textContent = '');
        inputElements.forEach(el => el.style.borderColor = 'var(--border-color)');
    }
    
    async function simulateFormSubmission() {
        // Simular delay de rede
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }
    
    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <div style="
                background: var(--secondary-gradient);
                color: white;
                padding: 1rem 2rem;
                border-radius: 0.5rem;
                margin-bottom: 1rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: fadeInUp 0.5s ease;
            ">
                <i class="fas fa-check-circle"></i>
                Mensagem enviada com sucesso! Entraremos em contato em breve.
            </div>
        `;
        
        form.insertBefore(successDiv, form.firstChild);
        
        // Remover mensagem após 5 segundos
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
    
    function showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message-global';
        errorDiv.innerHTML = `
            <div style="
                background: var(--danger-color);
                color: white;
                padding: 1rem 2rem;
                border-radius: 0.5rem;
                margin-bottom: 1rem;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: fadeInUp 0.5s ease;
            ">
                <i class="fas fa-exclamation-circle"></i>
                ${message}
            </div>
        `;
        
        form.insertBefore(errorDiv, form.firstChild);
        
        // Remover mensagem após 5 segundos
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
}

// ===== MODAIS DOS SEGUROS =====
function initInsuranceModals() {
    const modal = document.getElementById('insurance-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    
    // Dados detalhados dos seguros
    const insuranceData = {
        'auto': {
            title: 'Seguro Auto',
            subtitle: 'Proteção completa para seu veículo',
            description: `
                <div class="modal-insurance-content">
                    <h4>Cobertura Completa</h4>
                    <p>Nosso seguro auto oferece proteção abrangente para seu veículo, garantindo tranquilidade em todas as situações.</p>
                    
                    <h4>Principais Coberturas:</h4>
                    <ul>
                        <li><strong>Roubo e Furto:</strong> Indenização integral do veículo</li>
                        <li><strong>Colisão:</strong> Reparos em caso de acidentes</li>
                        <li><strong>Incêndio:</strong> Proteção contra danos por fogo</li>
                        <li><strong>Fenômenos Naturais:</strong> Granizo, enchente, vendaval</li>
                        <li><strong>Terceiros:</strong> Danos materiais e corporais</li>
                        <li><strong>Vidros:</strong> Quebra de para-brisa e vidros</li>
                    </ul>
                    
                    <h4>Serviços Inclusos:</h4>
                    <ul>
                        <li>Guincho 24 horas (ilimitado)</li>
                        <li>Carro reserva (até 15 dias)</li>
                        <li>Chaveiro 24 horas</li>
                        <li>Assistência elétrica e mecânica</li>
                        <li>Troca de pneus</li>
                        <li>Pane seca (combustível)</li>
                    </ul>
                    
                    <h4>Diferenciais:</h4>
                    <ul>
                        <li>Oficinas credenciadas em todo o Brasil</li>
                        <li>Peças originais garantidas</li>
                        <li>Atendimento 24/7</li>
                        <li>App exclusivo para acionamento</li>
                        <li>Desconto por bom motorista</li>
                    </ul>
                </div>
            `,
            icon: 'fas fa-car',
            color: '#1e40af'
        },
        'moto': {
            title: 'Seguro Moto',
            subtitle: 'Segurança total para motociclistas',
            description: `
                <div class="modal-insurance-content">
                    <h4>Proteção Especializada</h4>
                    <p>Desenvolvido especialmente para motociclistas, oferecendo cobertura completa e serviços exclusivos.</p>
                    
                    <h4>Principais Coberturas:</h4>
                    <ul>
                        <li><strong>Roubo e Furto:</strong> Indenização total da motocicleta</li>
                        <li><strong>Colisão:</strong> Reparos em acidentes</li>
                        <li><strong>Incêndio:</strong> Proteção contra fogo</li>
                        <li><strong>Acessórios:</strong> Capacete, baú, alarme</li>
                        <li><strong>Equipamentos:</strong> Proteção de itens pessoais</li>
                        <li><strong>Terceiros:</strong> Responsabilidade civil</li>
                    </ul>
                    
                    <h4>Serviços Especiais:</h4>
                    <ul>
                        <li>Guincho especializado para motos</li>
                        <li>Moto reserva (quando disponível)</li>
                        <li>Chaveiro 24 horas</li>
                        <li>Assistência técnica especializada</li>
                        <li>Transporte do condutor</li>
                        <li>Hospedagem em viagem</li>
                    </ul>
                    
                    <h4>Benefícios Exclusivos:</h4>
                    <ul>
                        <li>Desconto para motociclistas experientes</li>
                        <li>Cobertura para equipamentos de segurança</li>
                        <li>Assistência em viagens</li>
                        <li>Rede de oficinas especializadas</li>
                        <li>Atendimento por motociclistas</li>
                    </ul>
                </div>
            `,
            icon: 'fas fa-motorcycle',
            color: '#10b981'
        },
        'residencial': {
            title: 'Seguro Residencial',
            subtitle: 'Proteja seu lar e sua família',
            description: `
                <div class="modal-insurance-content">
                    <h4>Proteção Total do Lar</h4>
                    <p>Cobertura completa para sua residência, bens e família, garantindo tranquilidade em casa.</p>
                    
                    <h4>Principais Coberturas:</h4>
                    <ul>
                        <li><strong>Incêndio e Explosão:</strong> Danos à estrutura</li>
                        <li><strong>Roubo de Bens:</strong> Móveis, eletrodomésticos, objetos</li>
                        <li><strong>Danos Elétricos:</strong> Equipamentos eletrônicos</li>
                        <li><strong>Vendaval e Granizo:</strong> Fenômenos naturais</li>
                        <li><strong>Vazamento:</strong> Danos por água</li>
                        <li><strong>Responsabilidade Civil:</strong> Danos a terceiros</li>
                    </ul>
                    
                    <h4>Serviços de Assistência:</h4>
                    <ul>
                        <li>Chaveiro 24 horas</li>
                        <li>Eletricista de emergência</li>
                        <li>Encanador 24 horas</li>
                        <li>Vidraceiro</li>
                        <li>Desentupimento</li>
                        <li>Limpeza pós-sinistro</li>
                    </ul>
                    
                    <h4>Coberturas Adicionais:</h4>
                    <ul>
                        <li>Despesas de hospedagem</li>
                        <li>Bens em trânsito (mudança)</li>
                        <li>Jardinagem e paisagismo</li>
                        <li>Equipamentos portáteis</li>
                        <li>Responsabilidade civil familiar</li>
                        <li>Danos estéticos</li>
                    </ul>
                </div>
            `,
            icon: 'fas fa-home',
            color: '#f59e0b'
        },
        'vida': {
            title: 'Seguro de Vida',
            subtitle: 'Proteção financeira para sua família',
            description: `
                <div class="modal-insurance-content">
                    <h4>Segurança para o Futuro</h4>
                    <p>Garanta a proteção financeira da sua família em momentos difíceis, com coberturas abrangentes e assistências especiais.</p>
                    
                    <h4>Principais Coberturas:</h4>
                    <ul>
                        <li><strong>Morte Natural:</strong> Indenização integral</li>
                        <li><strong>Morte Acidental:</strong> Indenização dobrada</li>
                        <li><strong>Invalidez Permanente:</strong> Por acidente</li>
                        <li><strong>Doenças Graves:</strong> Câncer, infarto, AVC</li>
                        <li><strong>Incapacidade Temporária:</strong> Auxílio financeiro</li>
                        <li><strong>Diária por Internação:</strong> Hospitalar</li>
                    </ul>
                    
                    <h4>Assistências Incluídas:</h4>
                    <ul>
                        <li>Assistência funeral completa</li>
                        <li>Orientação psicológica</li>
                        <li>Assistência jurídica</li>
                        <li>Check-up médico anual</li>
                        <li>Telemedicina 24 horas</li>
                        <li>Desconto em farmácias</li>
                    </ul>
                    
                    <h4>Benefícios Especiais:</h4>
                    <ul>
                        <li>Sem carência para morte acidental</li>
                        <li>Cobertura mundial</li>
                        <li>Resgate parcial (modalidades específicas)</li>
                        <li>Isenção de prêmio por invalidez</li>
                        <li>Antecipação por doença terminal</li>
                        <li>Educação financeira para a família</li>
                    </ul>
                </div>
            `,
            icon: 'fas fa-heart',
            color: '#ef4444'
        }
    };
    
    // Fechar modal
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // Função global para abrir modal
    window.openModal = function(insuranceType) {
        const insurance = insuranceData[insuranceType];
        
        if (insurance) {
            modalBody.innerHTML = `
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="
                        width: 80px;
                        height: 80px;
                        background: ${insurance.color};
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 1rem;
                        color: white;
                        font-size: 2rem;
                    ">
                        <i class="${insurance.icon}"></i>
                    </div>
                    <h2 style="margin-bottom: 0.5rem; color: var(--text-primary);">${insurance.title}</h2>
                    <h3 style="margin-bottom: 2rem; color: var(--text-secondary); font-weight: 400;">${insurance.subtitle}</h3>
                </div>
                
                <div style="color: var(--text-secondary); line-height: 1.7;">
                    ${insurance.description}
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 2rem; justify-content: center; flex-wrap: wrap;">
                    <a href="#contato" class="btn btn-primary" onclick="closeModal()" style="text-decoration: none;">
                        <i class="fas fa-calculator"></i>
                        Solicitar Orçamento
                    </a>
                    <a href="https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre o ${insurance.title}." target="_blank" class="btn btn-secondary" style="text-decoration: none;">
                        <i class="fab fa-whatsapp"></i>
                        WhatsApp
                    </a>
                </div>
            `;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            // Tracking do evento
            trackEvent('Insurance', 'View Details', insurance.title);
        }
    };
    
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ===== ANIMAÇÃO DE CONTADOR =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 segundos
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    if (target >= 1000) {
                        counter.textContent = Math.floor(current).toLocaleString('pt-BR');
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// ===== EFEITOS DE SCROLL =====
function initScrollEffects() {
    // Parallax effect no hero
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-bg-image');
    
    if (hero && heroImage) {
        window.addEventListener('scroll', throttle(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                heroImage.style.transform = `translateY(${rate}px)`;
            }
        }, 16));
    }
    
    // Fade in/out do botão WhatsApp
    const whatsappFloat = document.getElementById('whatsapp-float');
    
    window.addEventListener('scroll', throttle(() => {
        if (window.scrollY > 300) {
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.visibility = 'visible';
        } else {
            whatsappFloat.style.opacity = '0';
            whatsappFloat.style.visibility = 'hidden';
        }
    }, 16));
}

// ===== WHATSAPP FLUTUANTE =====
function initWhatsAppFloat() {
    const whatsappFloat = document.getElementById('whatsapp-float');
    
    // Inicialmente oculto
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.visibility = 'hidden';
    whatsappFloat.style.transition = 'all 0.3s ease';
    
    // Tracking de clique
    whatsappFloat.addEventListener('click', () => {
        trackEvent('WhatsApp', 'Click', 'Floating Button');
    });
}

// ===== UTILITÁRIOS =====

// Throttle function para otimizar performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== TRACKING DE EVENTOS =====
function trackEvent(category, action, label) {
    // Implementar tracking real aqui (Google Analytics, etc.)
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
    
    // Exemplo com Google Analytics (descomente se usar GA)
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', action, {
    //         event_category: category,
    //         event_label: label
    //     });
    // }
}

// ===== PERFORMANCE E SEO =====

// Lazy loading para imagens
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Preload de recursos críticos
function preloadCriticalResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = 'style';
        document.head.appendChild(link);
    });
}

// Service Worker básico
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado:', registration);
            })
            .catch(error => {
                console.log('Erro no SW:', error);
            });
    });
}

// ===== EASTER EGGS E INTERAÇÕES EXTRAS =====

// Efeito de digitação no título hero
function typeWriterEffect() {
    const heroTitle = document.querySelector('.hero-main');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, 100);
}

// Executar efeito após carregamento
setTimeout(typeWriterEffect, 1500);

// Contador de visitantes
function initVisitorCounter() {
    const counter = localStorage.getItem('liberal-visitors') || 0;
    const newCount = parseInt(counter) + 1;
    localStorage.setItem('liberal-visitors', newCount);
    
    // Log para analytics
    console.log(`Visitante #${newCount}`);
}

// Inicializar contador
initVisitorCounter();

// ===== TRACKING DE INTERAÇÕES =====

// Tracking de cliques em botões CTA
document.querySelectorAll('.btn-cta, .btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.textContent.trim();
        trackEvent('CTA', 'Click', text);
    });
});

// Tracking de cliques em cards de seguro
document.querySelectorAll('.insurance-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.card-title').textContent;
        trackEvent('Insurance', 'Card Click', title);
    });
});

// Tracking de tempo na página
let startTime = Date.now();
window.addEventListener('beforeunload', () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    trackEvent('Engagement', 'Time on Page', `${timeSpent} seconds`);
});

// ===== INICIALIZAÇÃO FINAL =====

// Executar funções adicionais após carregamento
window.addEventListener('load', () => {
    initLazyLoading();
    preloadCriticalResources();
});

// Log de inicialização
console.log('🚗 Liberal Seguros - Site carregado com sucesso!');
console.log('📞 Entre em contato: (11) 3456-7890');
console.log('💼 Proteção inteligente para o que mais importa');

// Verificar se todas as bibliotecas foram carregadas
if (typeof AOS === 'undefined') {
    console.warn('AOS library não carregada');
}

if (typeof Swiper === 'undefined') {
    console.warn('Swiper library não carregada');
}