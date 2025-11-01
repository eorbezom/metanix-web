/* ========================================
   METANIX SAC - JAVASCRIPT PRINCIPAL
   ======================================== */

// ========================================
// MENÚ RESPONSIVE
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navList.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navList.classList.remove('active');
            });
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav')) {
                navList.classList.remove('active');
            }
        });
    }
});

// ========================================
// ANIMACIONES ON SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ========================================
// MODAL Y FORMULARIO DE PAGO
// ========================================

const modal = document.getElementById('modalPago');
const formPago = document.getElementById('formPago');
const camposTarjeta = document.getElementById('camposTarjeta');
const camposFinanciamiento = document.getElementById('camposFinanciamiento');

function abrirFormularioPago(tipo) {
    if (!modal) return;
    
    modal.classList.add('active');
    document.getElementById('tipoPago').value = tipo;
    
    if (tipo === 'tarjeta') {
        document.getElementById('modalTitulo').textContent = 'Pago con Tarjeta';
        camposTarjeta.style.display = 'block';
        camposFinanciamiento.style.display = 'none';
    } else if (tipo === 'financiamiento') {
        document.getElementById('modalTitulo').textContent = 'Solicitar Financiamiento';
        camposTarjeta.style.display = 'none';
        camposFinanciamiento.style.display = 'block';
    }
}

function cerrarModal() {
    if (modal) {
        modal.classList.remove('active');
        if (formPago) formPago.reset();
    }
}

function seleccionarPlan(plan) {
    document.getElementById('planSeleccionado').value = plan;
    abrirFormularioPago('tarjeta');
}

function procesarPago(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const plan = document.getElementById('planSeleccionado').value;
    const tipoPago = document.getElementById('tipoPago').value;
    
    // Validaciones básicas
    if (!nombre || !email || !telefono) {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }
    
    // Simular procesamiento
    console.log('Procesando pago:', {
        nombre,
        email,
        telefono,
        plan,
        tipoPago
    });
    
    // Mostrar mensaje de éxito
    alert(`¡Solicitud enviada correctamente!\n\nPlan: ${plan}\nNombre: ${nombre}\nEmail: ${email}\n\nNos pondremos en contacto pronto.`);
    
    cerrarModal();
}

// Cerrar modal al hacer clic fuera
if (modal) {
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            cerrarModal();
        }
    });
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================

const formularioContacto = document.getElementById('formularioContacto');
const mensajeExito = document.getElementById('mensajeExito');

if (formularioContacto) {
    formularioContacto.addEventListener('submit', function(event) {
        enviarFormulario(event);
    });
}

function enviarFormulario(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const asunto = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;
    const ubicacion = document.getElementById('ubicacion').value;
    
    // Validaciones
    if (!nombre || !email || !telefono || !asunto || !mensaje) {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor ingresa un correo electrónico válido.');
        return;
    }
    
    // Simular envío del formulario
    console.log('Formulario de contacto:', {
        nombre,
        email,
        telefono,
        asunto,
        mensaje,
        ubicacion
    });
    
    // Mostrar mensaje de éxito
    if (mensajeExito) {
        mensajeExito.style.display = 'block';
        formularioContacto.style.display = 'none';
        
        // Resetear después de 3 segundos
        setTimeout(() => {
            formularioContacto.reset();
            formularioContacto.style.display = 'block';
            mensajeExito.style.display = 'none';
        }, 3000);
    }
}

// ========================================
// FAQ - ACORDEÓN
// ========================================

function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Cerrar todos los items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Abrir el item actual si no estaba activo
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ========================================
// VALIDACIÓN DE FORMULARIOS
// ========================================

function validarEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validarTelefono(telefono) {
    const telefonoRegex = /^[0-9\s\-\+\(\)]{7,}$/;
    return telefonoRegex.test(telefono);
}

// ========================================
// SCROLL SUAVE
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// CONTADOR ANIMADO
// ========================================

function animarContadores() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const valor = parseInt(stat.textContent);
        if (!isNaN(valor)) {
            let contador = 0;
            const incremento = Math.ceil(valor / 50);
            
            const intervalo = setInterval(() => {
                contador += incremento;
                if (contador >= valor) {
                    stat.textContent = valor + '+';
                    clearInterval(intervalo);
                } else {
                    stat.textContent = contador + '+';
                }
            }, 30);
        }
    });
}

// Ejecutar animación de contadores cuando se vea la sección
const statsSection = document.querySelector('.impacto');
if (statsSection) {
    const observerStats = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animarContadores();
            observerStats.unobserve(statsSection);
        }
    }, { threshold: 0.5 });
    
    observerStats.observe(statsSection);
}

// ========================================
// EFECTOS DE HOVER EN TARJETAS
// ========================================

document.querySelectorAll('.precio-card, .beneficio-card, .equipo-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ========================================
// COPIAR AL PORTAPAPELES
// ========================================

function copiarAlPortapapeles(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        alert('¡Copiado al portapapeles!');
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
}

// ========================================
// VALIDACIÓN DE TARJETA DE CRÉDITO
// ========================================

const numeroTarjeta = document.getElementById('numeroTarjeta');
if (numeroTarjeta) {
    numeroTarjeta.addEventListener('input', function(e) {
        let valor = e.target.value.replace(/\s/g, '');
        let valorFormateado = valor.replace(/(\d{4})/g, '$1 ').trim();
        e.target.value = valorFormateado;
    });
}

const fechaVencimiento = document.getElementById('fechaVencimiento');
if (fechaVencimiento) {
    fechaVencimiento.addEventListener('input', function(e) {
        let valor = e.target.value.replace(/\D/g, '');
        if (valor.length >= 2) {
            valor = valor.slice(0, 2) + '/' + valor.slice(2, 4);
        }
        e.target.value = valor;
    });
}

const cvv = document.getElementById('cvv');
if (cvv) {
    cvv.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
    });
}

// ========================================
// DETECCIÓN DE DISPOSITIVO
// ========================================

function esMovil() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function esTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// ========================================
// LAZY LOADING DE IMÁGENES
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// UTILIDADES
// ========================================

// Obtener parámetro de URL
function obtenerParametroURL(nombre) {
    const url = new URLSearchParams(window.location.search);
    return url.get(nombre);
}

// Formatear moneda
function formatearMoneda(valor, moneda = 'PEN') {
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: moneda
    }).format(valor);
}

// Formatear fecha
function formatearFecha(fecha) {
    return new Intl.DateTimeFormat('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(fecha);
}

// ========================================
// INICIALIZACIÓN
// ========================================

console.log('Metanix SAC - Sitio web cargado correctamente');
