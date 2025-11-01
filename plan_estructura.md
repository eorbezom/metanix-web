# Plan de Estructura y Diseño Web para Metanix SAC

## 1. Estructura de Archivos
*   `/metanix_sac`
    *   `index.html` (Página de Inicio)
    *   `nosotros.html` (Página Sobre Nosotros)
    *   `contacto.html` (Página de Contacto)
    *   `/css`
        *   `style.css` (Estilos generales y de diseño)
        *   `responsive.css` (Media queries para responsividad)
    *   `/js`
        *   `main.js` (Lógica de JavaScript, animaciones, menú responsive)
    *   `/img` (Imágenes, iconos y recursos visuales)

## 2. Diseño y Estilo (CSS)
*   **Diseño:** Moderno, limpio y elegante. Uso de una paleta de colores que evoque naturaleza, sostenibilidad y tecnología (ej. tonos de verde, azul y blanco/gris claro).
*   **Tipografía:** Fuente sans-serif legible y moderna (ej. Google Fonts: Poppins, Roboto).
*   **Responsividad:** Totalmente responsive usando Flexbox y Grid. Uso extensivo de `media queries` para adaptar el layout a móviles, tablets y escritorio.
*   **Animaciones:** Animaciones suaves y ligeras (transiciones CSS) para el scroll, hover y la aparición de elementos (on-scroll reveal).

## 3. Contenido por Página

### A. index.html (Página de Inicio)
1.  **Header/Navegación:** Logo, enlaces a Inicio, Nosotros, Contacto. Botón de "Llamada a la Acción" (CTA).
2.  **Sección Hero:**
    *   Título impactante: "Energía Sostenible para el Campo Peruano."
    *   Subtítulo: "Implementamos biodigestores de geomembrana que transforman residuos en gas metano limpio."
    *   Imagen ilustrativa del biodigestor en un entorno rural.
    *   Botón CTA: "¡Cotiza tu Biodigestor Hoy!"
3.  **Sección "Qué es y Cómo Funciona":**
    *   Título: "¿Qué es un Biodigestor de Geomembrana?"
    *   Explicación concisa y clara.
    *   Diagrama o ilustración de las partes y el proceso (entrada de residuos, digestión, salida de gas y biol).
4.  **Sección "Solución para Familias Rurales":**
    *   Título: "La Solución Energética y Económica para Familias sin Gas."
    *   Texto sobre la problemática del gas tradicional y cómo el biodigestor ofrece una alternativa.
5.  **Sección "Beneficios":**
    *   Tres columnas o tarjetas: **Ambientales**, **Económicos**, **Sociales**.
    *   Iconos y texto descriptivo para cada beneficio.
6.  **Sección "Costos y Adquisición":**
    *   Tabla o tarjetas de precios con diferentes tamaños (ej. Pequeño, Mediano, Grande).
    *   Detalle de precio y capacidad de gas/familias atendidas.
    *   Opciones de Pago: Tarjeta, Financiamiento en Cuotas.
    *   Botones de compra/solicitud de financiamiento.
7.  **Sección "Convenios y Proyectos":**
    *   Logos o mención de convenios con: Estado, Comunidades, Proyectos de Inversión.
    *   Breve descripción de proyectos ya realizados.
8.  **Sección "Testimonios" (Opcional):**
    *   Citas de familias beneficiadas.
9.  **Footer Global:** (Ver Sección 4)

### B. nosotros.html (Página Sobre Nosotros)
1.  **Header/Navegación.**
2.  **Sección Historia:**
    *   Título: "Nuestra Historia: Metanix SAC."
    *   Texto sobre la fundación, trayectoria y logros.
3.  **Sección Misión, Visión, Valores:**
    *   Definiciones claras y concisas.
4.  **Sección Equipo:**
    *   Fotos y nombres de los miembros clave.
5.  **Botón de Regreso:** Enlace al `index.html`.
6.  **Footer Global.**

### C. contacto.html (Página de Contacto)
1.  **Header/Navegación.**
2.  **Sección Contacto:**
    *   Título: "Contáctanos."
    *   **Formulario HTML:** Campos para Nombre, Correo, Teléfono, Mensaje. Botón de Enviar (sin funcionalidad de backend, solo validación básica de JS).
    *   **Información de Contacto:** Teléfono, WhatsApp, Correo, Dirección (Ubicación).
    *   **Redes Sociales:** Iconos de Facebook, Instagram, LinkedIn, etc.
3.  **Botón de Regreso:** Enlace al `index.html`.
4.  **Footer Global.**

## 4. Footer Global
*   Derechos de Autor: `© [Año Actual] Metanix SAC. Todos los derechos reservados.`
*   Enlaces de Navegación: Inicio, Contacto, Sobre Nosotros.
*   Redes Sociales: Iconos.

## 5. Requisitos Técnicos
*   **SEO:** Metatags en cada página (`title`, `description`, `keywords`). Uso de etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
*   **Tecnología:** Solo HTML5, CSS3, JavaScript (ES6+). No frameworks, no librerías externas (a excepción de iconos si es necesario, ej. Font Awesome CDN, aunque se priorizará SVG o CSS puro).
*   **Accesibilidad:** Consideraciones básicas de accesibilidad (ej. atributos `alt` en imágenes, estructura de encabezados).
