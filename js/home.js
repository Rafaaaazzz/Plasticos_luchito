// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeContactForm();
    initializeSmoothScroll();
});

// ========== NAVEGACIÓN ==========
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');

    // Toggle menú hamburguesa
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animación del hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Resetear hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Cambiar estilo del header al hacer scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(26, 74, 92, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(26, 74, 92, 0.95)';
            header.style.boxShadow = 'none';
        }

        // Ocultar/mostrar header en scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    });

    // Resaltar enlace activo según sección visible
    updateActiveNavLink();
}

// ========== SCROLL SUAVE ==========
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const heroButtons = document.querySelectorAll('.btn[href^="#"]');
    
    [...navLinks, ...heroButtons].forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = 80; // Altura fija del header
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== EFECTOS DE SCROLL ==========
function initializeScrollEffects() {
    // Intersection Observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animar elementos hijos con delay
                const children = entry.target.querySelectorAll('.product-card, .service-item, .stat-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }, observerOptions);

    // Observar secciones
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Preparar elementos para animación
    const animatedElements = document.querySelectorAll('.product-card, .service-item, .stat-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
    });
}

// ========== ANIMACIONES ==========
function initializeAnimations() {
    // Animación de números en estadísticas
    const statNumbers = document.querySelectorAll('.stat-number');
    const aboutSection = document.querySelector('#nosotros');
    
    let statsAnimated = false;
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, { threshold: 0.5 });
    
    if (aboutSection) {
        statsObserver.observe(aboutSection);
    }
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const finalValue = stat.textContent;
            const numericValue = parseInt(finalValue.replace(/[^0-9]/g, ''));
            const suffix = finalValue.replace(/[0-9]/g, '');
            
            let currentValue = 0;
            const increment = numericValue / 50;
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    stat.textContent = finalValue;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(currentValue) + suffix;
                }
            }, 50);
        });
    }

    // Parallax efecto en hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ========== NAVEGACIÓN ACTIVA ==========
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        const scrollPos = window.scrollY + 120; // Offset para compensar el header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ========== FORMULARIO DE CONTACTO ==========
function initializeContactForm() {
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    // Efectos de focus en inputs
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Validación en tiempo real
        input.addEventListener('input', function() {
            validateField(this);
        });
    });
}

// Validación de campos
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remover mensaje de error anterior
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Validaciones específicas
    switch (field.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Ingresa un email válido';
            }
            break;
        case 'tel':
            const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
            if (value && !phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Ingresa un teléfono válido';
            }
            break;
        case 'text':
            if (field.id === 'nombre' && value && value.length < 2) {
                isValid = false;
                errorMessage = 'El nombre debe tener al menos 2 caracteres';
            }
            break;
    }
    
    // Mostrar error si existe
    if (!isValid) {
        field.style.borderColor = '#e74c3c';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.5rem';
        errorDiv.textContent = errorMessage;
        field.parentElement.appendChild(errorDiv);
    } else {
        field.style.borderColor = value ? '#27ae60' : '#e0e0e0';
    }
    
    return isValid;
}

// ========== ENVÍO DE CONSULTA ==========
function enviarConsulta() {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const producto = document.getElementById('producto');
    const mensaje = document.getElementById('mensaje');
    const button = event.target;
    
    // Validar campos requeridos
    let isFormValid = true;
    const requiredFields = [nombre, email];
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isFormValid = false;
            
            // Mostrar mensaje de error
            const existingError = field.parentElement.querySelector('.error-message');
            if (!existingError) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'error-message';
                errorDiv.style.color = '#e74c3c';
                errorDiv.style.fontSize = '0.8rem';
                errorDiv.style.marginTop = '0.5rem';
                errorDiv.textContent = 'Este campo es requerido';
                field.parentElement.appendChild(errorDiv);
            }
        } else {
            if (!validateField(field)) {
                isFormValid = false;
            }
        }
    });
    
    if (!isFormValid) {
        showNotification('Por favor, completa todos los campos requeridos correctamente.', 'error');
        return;
    }
    
    // Mostrar loading
    const originalText = button.textContent;
    button.innerHTML = '<span class="loading"></span> Enviando...';
    button.disabled = true;
    
    // Simular envío (aquí conectarías con tu backend)
    setTimeout(() => {
        // Datos del formulario
        const formData = {
            nombre: nombre.value,
            email: email.value,
            telefono: telefono.value,
            producto: producto.value,
            mensaje: mensaje.value,
            fecha: new Date().toISOString()
        };
        
        // Aquí harías la petición real a tu servidor
        console.log('Datos del formulario:', formData);
        
        // Resetear formulario
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(field => {
            field.value = '';
            field.style.borderColor = '#e0e0e0';
            const errorMessage = field.parentElement.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        });
        
        // Restaurar botón
        button.textContent = originalText;
        button.disabled = false;
        
        // Mostrar mensaje de éxito
        showNotification('¡Consulta enviada exitosamente! Nos pondremos en contacto contigo pronto.', 'success');
        
        // Opcional: Generar enlace de WhatsApp
        generateWhatsAppLink(formData);
        
    }, 2000);
}

// ========== NOTIFICACIONES ==========
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Estilos
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '600',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease-out',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
    });
    
    // Colores según tipo
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };
    notification.style.background = colors[type] || colors.info;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.parentElement.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// ========== WHATSAPP INTEGRATION ==========
function generateWhatsAppLink(formData) {
    const phoneNumber = '51944637636'; // Reemplazar con tu número
    let message = `¡Hola! Me interesa obtener más información sobre sus productos.\n\n`;
    message += `*Datos de contacto:*\n`;
    message += `• Nombre: ${formData.nombre}\n`;
    message += `• Email: ${formData.email}\n`;
    if (formData.telefono) message += `• Teléfono: ${formData.telefono}\n`;
    if (formData.producto) message += `• Producto de interés: ${formData.producto}\n`;
    if (formData.mensaje) message += `\n*Mensaje adicional:*\n${formData.mensaje}`;
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Mostrar opción de WhatsApp
    setTimeout(() => {
        const whatsappNotification = document.createElement('div');
        whatsappNotification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span>¿Prefieres contactarnos por WhatsApp?</span>
                <a href="${whatsappURL}" target="_blank" style="background: #25d366; color: white; padding: 0.5rem 1rem; border-radius: 20px; text-decoration: none; font-weight: 600;">
                    📱 Abrir WhatsApp
                </a>
            </div>
        `;
        
        Object.assign(whatsappNotification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '1rem',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            zIndex: '10000',
            transform: 'translateY(100%)',
            transition: 'transform 0.3s ease-out',
            maxWidth: '400px'
        });
        
        document.body.appendChild(whatsappNotification);
        
        setTimeout(() => {
            whatsappNotification.style.transform = 'translateY(0)';
        }, 100);
        
        // Remover después de 10 segundos
        setTimeout(() => {
            whatsappNotification.style.transform = 'translateY(100%)';
            setTimeout(() => {
                if (whatsappNotification.parentElement) {
                    whatsappNotification.parentElement.removeChild(whatsappNotification);
                }
            }, 300);
        }, 10000);
    }, 2000);
}

// ========== UTILIDADES ==========

// Debounce function para optimizar eventos de scroll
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

// Lazy loading para imágenes
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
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

// Inicializar lazy loading si hay imágenes con data-src
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelectorAll('img[data-src]').length > 0) {
        initializeLazyLoading();
    }
});

// ========== PERFORMANCE OPTIMIZATIONS ==========

// Optimizar scroll events con debounce
const optimizedScrollHandler = debounce(function() {
    updateActiveNavLink();
}, 10);

// Preload critical resources
function preloadResources() {
    const criticalImages = [
        'fotos/hero-agricultura.jpg',
        'fotos/bolsas-macetas.jpg',
        'fotos/film-mulch.jpg',
        'fotos/manga-agrofilm.jpg'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Ejecutar optimizaciones
document.addEventListener('DOMContentLoaded', preloadResources);