document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initializeNavigation();
    initializeScheduleTab();
    initializeModal();
    initializeScrollEffects();
    initializeFormValidation();
    initializeAccessibility();
});

// ===== NAVEGACIÓN =====
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-menu a, .mobile-menu a');

    // Toggle menú móvil
    hamburger.addEventListener('click', function() {
        const isActive = hamburger.classList.contains('active');
        
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        // Actualizar ARIA
        hamburger.setAttribute('aria-expanded', !isActive);
        
        // Bloquear scroll cuando el menú está abierto
        document.body.style.overflow = isActive ? 'auto' : 'hidden';
    });

    // Cerrar menú al hacer click en enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Solo prevenir default para enlaces internos
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    smoothScrollTo(targetSection);
                }
                
                // Cerrar menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Navegación con teclado para menú móvil
    mobileMenu.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
            hamburger.focus();
        }
    });
}

function closeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = 'auto';
}

// ===== PESTAÑA DE HORARIOS =====
function initializeScheduleTab() {
    const scheduleTab = document.getElementById('scheduleTab');
    const tabHandle = scheduleTab.querySelector('.tab-handle');
    let isExpanded = false;

    // Toggle pestaña al hacer click
    tabHandle.addEventListener('click', function() {
        toggleScheduleTab();
    });

    // Soporte para teclado
    tabHandle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleScheduleTab();
        }
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!scheduleTab.contains(e.target) && isExpanded) {
            closeScheduleTab();
        }
    });

    function toggleScheduleTab() {
        isExpanded = !isExpanded;
        scheduleTab.classList.toggle('expanded', isExpanded);
        
        // Actualizar ARIA
        tabHandle.setAttribute('aria-expanded', isExpanded);
        
        // Cambiar texto del handle
        const handleText = tabHandle.querySelector('span');
        handleText.textContent = isExpanded ? 'Cerrar' : 'Horarios';

        // Anunciar cambio para lectores de pantalla
        announceToScreenReader(isExpanded ? 'Horarios expandidos' : 'Horarios colapsados');
    }

    function closeScheduleTab() {
        isExpanded = false;
        scheduleTab.classList.remove('expanded');
        tabHandle.setAttribute('aria-expanded', 'false');
        
        const handleText = tabHandle.querySelector('span');
        handleText.textContent = 'Horarios';
    }

    // Hacer el tab handle focusable
    tabHandle.setAttribute('tabindex', '0');
    tabHandle.setAttribute('role', 'button');
    tabHandle.setAttribute('aria-label', 'Ver horarios de atención');
    tabHandle.setAttribute('aria-expanded', 'false');
}

// ===== MODAL DE LOGIN =====
function initializeModal() {
    const modal = document.getElementById('login');
    const loginLinks = document.querySelectorAll('a[href="#login"]');
    const closeBtn = modal.querySelector('.modal-close');
    const form = modal.querySelector('.login-form');

    // Abrir modal
    loginLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    // Cerrar modal
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Manejar envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });

    function openModal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        
        // Focus en el primer input
        const firstInput = modal.querySelector('input');
        setTimeout(() => firstInput.focus(), 100);
        
        // Trap focus dentro del modal
        trapFocus(modal);
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
        
        // Limpiar formulario
        form.reset();
        removeValidationMessages();
    }

    function handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Validación básica
        if (!validateEmail(email)) {
            showValidationMessage('email', 'Por favor ingresa un email válido');
            return;
        }
        
        if (password.length < 6) {
            showValidationMessage('password', 'La contraseña debe tener al menos 6 caracteres');
            return;
        }
        
        // Simulación de login
        showLoadingState();
        
        setTimeout(() => {
            hideLoadingState();
            showSuccessMessage('¡Login exitoso! Bienvenido a Restaurante S.A.');
            closeModal();
        }, 1500);
    }
}

// ===== EFECTOS DE SCROLL =====
function initializeScrollEffects() {
    // Efecto parallax sutil en hero
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image img');
    
    // Animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.service-card, .team-member, .mission-content, .vision-content');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Efecto parallax en scroll
    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        
        // Parallax en hero image
        if (heroImage && scrollY < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrollY * 0.1}px)`;
        }
        
        // Cambiar estilo del header al hacer scroll
        const header = document.querySelector('.header');
        if (scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    });
}

// ===== VALIDACIÓN DE FORMULARIOS =====
function initializeFormValidation() {
    const inputs = document.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        // Validación en tiempo real
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let message = '';

    // Limpiar mensajes anteriores
    removeValidationMessage(fieldName);

    switch (fieldName) {
        case 'email':
            if (!validateEmail(value)) {
                isValid = false;
                message = 'Por favor ingresa un email válido';
            }
            break;
        case 'password':
            if (value.length < 6) {
                isValid = false;
                message = 'La contraseña debe tener al menos 6 caracteres';
            }
            break;
    }

    if (isValid) {
        field.classList.remove('error');
        field.classList.add('valid');
    } else {
        field.classList.add('error');
        field.classList.remove('valid');
        showValidationMessage(fieldName, message);
    }

    return isValid;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showValidationMessage(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    const formGroup = field.closest('.form-group');
    
    // Remover mensaje anterior
    removeValidationMessage(fieldName);
    
    // Crear nuevo mensaje
    const messageElement = document.createElement('div');
    messageElement.className = 'validation-message';
    messageElement.textContent = message;
    messageElement.setAttribute('role', 'alert');
    messageElement.setAttribute('aria-live', 'polite');
    
    formGroup.appendChild(messageElement);
    
    // Agregar estilos de error
    field.style.borderColor = 'var(--primary-color)';
    field.setAttribute('aria-invalid', 'true');
}

function removeValidationMessage(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    const formGroup = field.closest('.form-group');
    const existingMessage = formGroup.querySelector('.validation-message');
    
    if (existingMessage) {
        existingMessage.remove();
    }
    
    field.style.borderColor = '';
    field.removeAttribute('aria-invalid');
}

function removeValidationMessages() {
    const messages = document.querySelectorAll('.validation-message');
    const fields = document.querySelectorAll('input');
    
    messages.forEach(msg => msg.remove());
    fields.forEach(field => {
        field.classList.remove('error', 'valid');
        field.style.borderColor = '';
        field.removeAttribute('aria-invalid');
    });
}

function showLoadingState() {
    const submitBtn = document.querySelector('.login-form button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
    submitBtn.setAttribute('data-original-text', originalText);
}

function hideLoadingState() {
    const submitBtn = document.querySelector('.login-form button[type="submit"]');
    const originalText = submitBtn.getAttribute('data-original-text');
    
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
    submitBtn.removeAttribute('data-original-text');
}

function showSuccessMessage(message) {
    // Crear elemento de mensaje
    const messageElement = document.createElement('div');
    messageElement.className = 'success-message';
    messageElement.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    messageElement.setAttribute('role', 'alert');
    messageElement.setAttribute('aria-live', 'polite');
    
    // Estilos inline para el mensaje
    messageElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Agregar animación CSS
    if (!document.querySelector('#success-message-styles')) {
        const styles = document.createElement('style');
        styles.id = 'success-message-styles';
        styles.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(messageElement);
    
    // Auto-remover después de 4 segundos
    setTimeout(() => {
        messageElement.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 300);
    }, 4000);
}

// ===== ACCESIBILIDAD =====
function initializeAccessibility() {
    // Navegación por teclado mejorada
    initializeKeyboardNavigation();
    
    // Anuncios para lectores de pantalla
    initializeScreenReaderSupport();
    
    // Skip links (saltar al contenido principal)
    createSkipLinks();
}

function initializeKeyboardNavigation() {
    // Manejar navegación con Tab y flechas en menús
    const navMenus = document.querySelectorAll('.nav-menu, .mobile-menu ul');
    
    navMenus.forEach(menu => {
        const links = menu.querySelectorAll('a');
        
        menu.addEventListener('keydown', function(e) {
            const currentIndex = Array.from(links).indexOf(document.activeElement);
            
            switch(e.key) {
                case 'ArrowDown':
                case 'ArrowRight':
                    e.preventDefault();
                    const nextIndex = (currentIndex + 1) % links.length;
                    links[nextIndex].focus();
                    break;
                    
                case 'ArrowUp':
                case 'ArrowLeft':
                    e.preventDefault();
                    const prevIndex = currentIndex > 0 ? currentIndex - 1 : links.length - 1;
                    links[prevIndex].focus();
                    break;
                    
                case 'Home':
                    e.preventDefault();
                    links[0].focus();
                    break;
                    
                case 'End':
                    e.preventDefault();
                    links[links.length - 1].focus();
                    break;
            }
        });
    });

    // Mejorar navegación en tarjetas de servicios
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
                announceToScreenReader(`Servicio seleccionado: ${card.querySelector('h3').textContent}`);
            }
        });
    });
}

function initializeScreenReaderSupport() {
    // Crear región live para anuncios
    if (!document.getElementById('screen-reader-announcements')) {
        const announcements = document.createElement('div');
        announcements.id = 'screen-reader-announcements';
        announcements.setAttribute('aria-live', 'polite');
        announcements.setAttribute('aria-atomic', 'true');
        announcements.style.cssText = `
            position: absolute;
            left: -10000px;
            width: 1px;
            height: 1px;
            overflow: hidden;
        `;
        document.body.appendChild(announcements);
    }
    
    // Mejorar descripciones de imágenes
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.alt) {
            img.alt = 'Imagen decorativa del restaurante';
        }
    });
    
    // Agregar landmarks ARIA donde sea necesario
    const main = document.querySelector('main');
    if (!main.getAttribute('role')) {
        main.setAttribute('role', 'main');
    }
}

function createSkipLinks() {
    const skipLinks = document.createElement('div');
    skipLinks.className = 'skip-links';
    skipLinks.innerHTML = `
        <a href="#main-content" class="skip-link">Saltar al contenido principal</a>
        <a href="#navigation" class="skip-link">Saltar a la navegación</a>
    `;
    
    // Estilos para skip links
    skipLinks.style.cssText = `
        position: absolute;
        top: -100px;
        left: 0;
        z-index: 4000;
    `;
    
    const skipLinkStyles = document.createElement('style');
    skipLinkStyles.textContent = `
        .skip-link {
            position: absolute;
            top: -100px;
            left: 0;
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            text-decoration: none;
            border-radius: 0 0 4px 0;
            z-index: 4000;
            transition: top 0.2s;
        }
        .skip-link:focus {
            top: 0;
        }
    `;
    
    document.head.appendChild(skipLinkStyles);
    document.body.insertBefore(skipLinks, document.body.firstChild);
    
    // Agregar ID al contenido principal
    const hero = document.querySelector('.hero');
    hero.id = 'main-content';
    
    const nav = document.querySelector('.navbar');
    nav.id = 'navigation';
}

function announceToScreenReader(message) {
    const announcements = document.getElementById('screen-reader-announcements');
    if (announcements) {
        announcements.textContent = message;
        
        // Limpiar después de un tiempo
        setTimeout(() => {
            announcements.textContent = '';
        }, 1000);
    }
}

function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });
}

// ===== UTILIDADES GENERALES =====

// Función para scroll suave
function smoothScrollTo(target) {
    const headerHeight = document.querySelector('.header').offsetHeight;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Función para scroll a sección (usada por los botones)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        smoothScrollTo(section);
    }
}

// Función de debounce para optimizar eventos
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

// Optimizar eventos de scroll
const optimizedScrollHandler = debounce(function() {
    const scrollY = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    const header = document.querySelector('.header');
    
    // Parallax en hero image
    if (heroImage && scrollY < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrollY * 0.1}px)`;
    }
    
    // Cambiar estilo del header
    if (scrollY > 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
}, 16);

// Reemplazar el evento de scroll original
window.removeEventListener('scroll', window.scrollHandler);
window.addEventListener('scroll', optimizedScrollHandler);

// ===== FUNCIONALIDADES ADICIONALES =====

// Lazy loading para imágenes
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
        img.classList.add('lazy');
    });
}

// Preload de imágenes críticas
function preloadCriticalImages() {
    const criticalImages = [
        'img/logo.png',
        'img/hero-restaurant.jpg'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Detección de soporte para funcionalidades modernas
function checkModernFeatures() {
    // Verificar soporte para Intersection Observer
    if (!('IntersectionObserver' in window)) {
        // Fallback para navegadores antiguos
        const animatedElements = document.querySelectorAll('.service-card, .team-member');
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }
    
    // Verificar soporte para CSS Grid
    if (!CSS.supports('display', 'grid')) {
        document.body.classList.add('no-grid');
    }
    
    // Verificar soporte para backdrop-filter
    if (!CSS.supports('backdrop-filter', 'blur(10px)')) {
        const header = document.querySelector('.header');
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    }
}

// Manejo de errores de imágenes
function handleImageErrors() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Imagen placeholder en caso de error
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjhGOUZBIi8+CjxwYXRoIGQ9Ik0xNTAgNzBMMTIwIDEzMEgxODBMMTUwIDcwWiIgZmlsbD0iI0M4MTAyRSIvPgo8Y2lyY2xlIGN4PSIxMjAiIGN5PSI4MCIgcj0iMTAiIGZpbGw9IiNGNEEyNjEiLz4KPHRleHQgeD0iMTUwIiB5PSIxNjAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZDNzU3RCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2VuIG5vIGRpc3BvbmlibGU8L3RleHQ+Cjwvc3ZnPgo=';
            this.alt = 'Imagen no disponible';
        });
    });
}

// Inicializar funcionalidades adicionales al cargar
document.addEventListener('DOMContentLoaded', function() {
    preloadCriticalImages();
    initializeLazyLoading();
    checkModernFeatures();
    handleImageErrors();
});

// Mejorar rendimiento con requestAnimationFrame
let ticking = false;

function updateScrollEffects() {
    // Lógica de efectos de scroll
    optimizedScrollHandler();
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
});

// Exportar funciones globales para uso desde HTML
window.scrollToSection = scrollToSection;

// Manejo de resize para responsive
window.addEventListener('resize', debounce(function() {
    // Cerrar menús abiertos en resize
    closeMobileMenu();
    
    // Recalcular posiciones si es necesario
    const scheduleTab = document.getElementById('scheduleTab');
    if (window.innerWidth > 768 && scheduleTab.classList.contains('expanded')) {
        scheduleTab.classList.remove('expanded');
    }
}, 250));

// Service Worker para PWA básica (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Solo registrar en producción
        if (location.protocol === 'https:' || location.hostname === 'localhost') {
            navigator.serviceWorker.register('/sw.js').then(function(registration) {
                console.log('ServiceWorker registrado exitosamente');
            }).catch(function(error) {
                console.log('Error al registrar ServiceWorker:', error);
            });
        }
    });
}