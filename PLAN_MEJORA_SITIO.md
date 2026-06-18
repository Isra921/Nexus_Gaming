# Plan de mejora — Sitio web Nexus Gaming

> Documento de planeación para la expo profesográfica (ESCOM – IPN). Define hallazgos, decisiones y alcance por sección. **Pendiente de visto bueno antes de implementar.**

---

## Decisiones acordadas

- **Arquitectura:** se mantiene el sitio **multipágina** (Inicio, Talentos, Servicios, Campañas, Contacto). Se añaden las secciones faltantes distribuidas entre las páginas existentes.
- **Audiencia:** enfoque **equilibrado B2C + B2B**. Desde el inicio habrá dos rutas claras: una para streamers (pre-registro) y otra para marcas (campañas).
- **Formulario de pre-registro:** se construye **solo en frontend** (validación + confirmación visual). No se manejan datos reales ni se configuran integraciones. Después se presentarán opciones de conexión (correo, hoja de cálculo, backend) para tu decisión.

---

## Hallazgos del sitio actual

**Fortalezas**
- Estética gaming oscura, moderna y profesional, no infantil. Paleta violeta/azul/cian/magenta coherente.
- Estructura técnica limpia: CSS modular (base, layout, components) y JS modular (data, components, main).
- Responsive con menú móvil, carrusel, filtros de roster, modal de perfil y planificador de campañas funcionales.
- Datos de talentos ficticios bien organizados y reutilizables.

**Debilidades y faltantes**
- El mensaje está sesgado a marcas (B2B); falta equilibrio con la ruta de streamers (B2C).
- No existe sección **Quiénes somos** (misión, visión, valores).
- No existe sección **Por qué Nexus** con el diferenciador tecnológico (dashboards, métricas en tiempo real, transparencia de ROI, blindaje legal).
- No existe **roadmap / planes a futuro** (las 3 fases del plan de trabajo).
- No existe el **formulario de pre-registro de streamers** con los campos pedidos. Solo hay un formulario de contacto demo genérico.
- El **footer no incluye al equipo fundador** ni contacto formal completo.
- Inconsistencia de marca: el footer usa `contacto@nexusgaming.mx` (el dominio/correo debe definirse).

---

## Estructura propuesta por página

### Inicio (`index.html`)
1. **Hero** con nombre, tagline y **doble CTA**: "Únete como streamer" (pre-registro) y "Soy una marca" (campañas).
2. **Quiénes somos** — misión, visión y los 4 valores (Autenticidad Gamer, Transparencia Tecnológica, Integridad Legal, Innovación Continua).
3. **Qué ofrecemos** — las dos líneas de servicio: Representación de Talento (B2C) y Gestión de Campañas Gaming (B2B).
4. **Por qué Nexus** — diferenciador tecnológico (dashboards propios, métricas en tiempo real, transparencia de ROI, blindaje legal).
5. **Roadmap / planes a futuro** — las 3 fases (Formalización, Atracción de talento, Expansión comercial).
6. **Bloque de pre-registro** que enlaza/ancla al formulario.
7. **Footer** con contacto e integrantes del equipo.

### Talentos (`pages/talentos.html`)
- Sin cambios estructurales mayores. Ajuste de copy para reforzar que es un roster de ejemplo y que nuevos creadores pueden unirse vía pre-registro.

### Servicios (`pages/servicios.html`)
- Reorganizar en dos bloques explícitos: **Representación de Talento (B2C)** y **Gestión de Campañas (B2B)**. Mantener paquetes y FAQ.

### Campañas (`pages/campanas.html`)
- Mantener planificador y casos. Ruta principal para marcas.

### Pre-registro / Contacto (`pages/contacto.html`)
- Convertir en **formulario de pre-registro de streamers** con campos:
  - Nombre
  - Correo
  - Plataforma principal (Twitch / YouTube / TikTok / Kick)
  - Usuario o canal
  - Rango aproximado de seguidores
  - Campo libre: "¿Qué te interesa de Nexus?"
- **Validación** de todos los campos y **mensaje de confirmación** al enviar.
- Mantener una ruta secundaria de contacto para marcas (brief).

---

## Especificación del formulario de pre-registro

- Validación en cliente: campos obligatorios, formato de correo, plataforma seleccionada, rango de seguidores.
- Confirmación visual al enviar (sin recargar). Sin envío de datos a servidor.
- **Aviso de privacidad:** no se almacenan ni transmiten datos reales en esta versión.
- Opciones de integración futura a presentar (no se configuran sin tu confirmación): servicio de correo (ej. Formspree), Google Sheets, o backend propio.

---

## Diseño

- Conservar y extender el sistema de diseño actual (paleta, tipografía, componentes).
- Componentes nuevos: tarjetas de misión/visión/valores, bloque de diferenciadores con íconos, timeline del roadmap, formulario de pre-registro.
- Verificación responsive en escritorio y móvil (la expo usará pantallas y celulares).

---

## Riesgos y mejoras sugeridas

- **Definir correo/dominio oficial** para evitar inconsistencias de marca frente a evaluadores.
- **Aclarar que talentos y métricas son ejemplos ficticios** para no inducir a error (ya hay una FAQ; conviene reforzarlo donde corresponda).
- **Accesibilidad:** verificar contraste, foco visible y etiquetas de formulario.
- Para la expo, tener el sitio corriendo en local o desplegado (ej. GitHub Pages) con respaldo offline por si falla la red.

---

## Plan de ejecución (por fases, con validación intermedia)

1. **Fase A — Inicio:** hero con doble CTA + Quiénes somos + Por qué Nexus + Roadmap. → Validar contigo.
2. **Fase B — Pre-registro:** nuevo formulario de streamers con validación y confirmación. → Validar contigo.
3. **Fase C — Servicios/Talentos/Campañas:** ajustes de copy y bloques B2C/B2B. → Validar contigo.
4. **Fase D — Pulido:** footer con equipo, accesibilidad, responsive y revisión final.

*Proyecto académico — Nexus Gaming S.A. de C.V. — ESCOM (IPN).*
