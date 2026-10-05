<script setup>

// Convierte **texto** en resaltado con el color principal (igual que en experiencia.vue)
const highlight = (text) =>
  text.replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>')

const parrafos = [
  'Soy egresado de la carrera de **Ingeniería en Sistemas Computacionales** por el Instituto Tecnológico de Mérida, con enfoque en desarrollo web y soluciones digitales. A lo largo de mi formación y experiencia profesional he fortalecido habilidades en tecnologías de **frontend** y **backend**, así como en diseño de interfaces y experiencia de usuario (**UI/UX**), aplicando buenas prácticas de desarrollo, optimización y mantenimiento de plataformas web.',
  'Me especializo en la creación de sitios y aplicaciones web **funcionales, responsivas y optimizadas**, cuidando tanto la parte visual como el rendimiento y la estructura del sistema. Tengo experiencia trabajando con **WordPress**, **Elementor** y estrategias de **SEO on-page**, así como en la generación de contenido digital y soporte técnico continuo.',
  'Me caracteriza el aprendizaje constante, la capacidad de adaptación a nuevas tecnologías y la búsqueda de soluciones eficientes que aporten valor real a los proyectos. Siempre estoy en busca de nuevos retos que impulsen mi crecimiento profesional.',
]

// Datos rápidos que se muestran en las tarjetas
const datos = [
  { icono: 'fa-solid fa-graduation-cap', titulo: 'Formación', valor: 'Ing. en Sistemas Computacionales', detalle: 'Instituto Tecnológico de Mérida' },
  { icono: 'fa-solid fa-code', titulo: 'Enfoque', valor: 'Desarrollo web Full Stack', detalle: 'Frontend, backend y UI/UX' },
  { icono: 'fa-solid fa-location-dot', titulo: 'Ubicación', valor: 'Mérida, Yucatán', detalle: 'Disponible para trabajo remoto' },
  { icono: 'fa-solid fa-language', titulo: 'Idiomas', valor: 'Español nativo', detalle: 'Inglés técnico (B1)' },
]

// Lo que caracteriza mi forma de trabajar
const valores = [
  { icono: 'fa-solid fa-mobile-screen', texto: 'Diseño responsivo' },
  { icono: 'fa-solid fa-gauge-high', texto: 'Rendimiento' },
  { icono: 'fa-solid fa-magnifying-glass-chart', texto: 'SEO on-page' },
  { icono: 'fa-solid fa-seedling', texto: 'Aprendizaje constante' },
]
</script>

<template>
  <!-- seccion sobre mi -->
  <section id="sobre-mi" class="seccion-sobre-mi py-5">
    <div class="container">

      <!-- encabezado de la seccion -->
      <header class="text-center mb-5">
        <h2 data-aos="fade-down" class="seccion-titulos p-2">Sobre mí</h2>
        <p data-aos="fade-up" class="text seccion-subtitulo mx-auto mb-0">
          Un poco de quién soy, cómo trabajo y qué puedo aportar a tu proyecto.
        </p>
      </header>

      <div class="row g-4 g-lg-5 align-items-stretch">

        <!-- columna de texto -->
        <div class="col-lg-7">
          <article class="sobre-mi-card h-100" data-aos="fade-up">

            <span class="sobre-mi-etiqueta">
              <i class="fa-solid fa-user" aria-hidden="true"></i>
              Daniel Garrido
            </span>

            <h3 class="sobre-mi-card__titulo">
              Construyo experiencias web <span class="span-content">claras, rápidas y funcionales</span>
            </h3>

            <p v-for="(parrafo, i) in parrafos" :key="i" class="sobre-mi-card__texto" v-html="highlight(parrafo)"></p>

            <!-- valores / forma de trabajar -->
            <ul class="sobre-mi-valores" aria-label="Forma de trabajar">
              <li v-for="valor in valores" :key="valor.texto" class="sobre-mi-valor">
                <i :class="valor.icono" aria-hidden="true"></i>
                {{ valor.texto }}
              </li>
            </ul>

            <!-- botones de accion -->
            <div class="sobre-mi-acciones">
              <a href="CVDANIEL.pdf" class="btn btn-primary sobre-mi-btn" download="CVDANIEL.pdf">
                <i class="fa-solid fa-download" aria-hidden="true"></i>
                Descargar CV
              </a>
              <a href="#contacto" class="btn btn-outline-primary sobre-mi-btn">
                <i class="fa-regular fa-paper-plane" aria-hidden="true"></i>
                Contáctame
              </a>
            </div>

          </article>
        </div>

        <!-- columna de datos rápidos -->
        <div class="col-lg-5">
          <ul class="sobre-mi-datos" aria-label="Datos rápidos">
            <li v-for="(dato, i) in datos" :key="dato.titulo" class="dato-card" data-aos="fade-up"
              :data-aos-delay="i * 100">
              <span class="dato-card__icono">
                <i :class="dato.icono" aria-hidden="true"></i>
              </span>
              <div class="dato-card__info">
                <p class="dato-card__titulo">{{ dato.titulo }}</p>
                <p class="dato-card__valor">{{ dato.valor }}</p>
                <p class="dato-card__detalle">{{ dato.detalle }}</p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </section>
</template>

<!-- estilos globales que también usan otras secciones (.text, .hr, scroll-margin) -->
<style>
section {
  scroll-margin-top: 80px;
}

.hr {
  width: 100px;
  background-color: #0F97f7;
  padding: 1px;
}

.text {
  color: var(--color-texto-secundario);
  font-size: 18px;
  line-height: 30px;
  font-family: 'Open Sans', sans-serif;
}

@media (max-width: 500px) {
  .text {
    font-size: 14px;
    line-height: 25px;
  }
}
</style>

<style scoped>
/* overflow-x: clip evita que cualquier elemento animado genere scroll horizontal */
.seccion-sobre-mi {
  width: 100%;
  overflow-x: clip;
}

.seccion-titulos {
  font-size: 2.5rem !important;
  font-weight: 800 !important;
  font-family: var(--font-heading) !important;
}

.seccion-subtitulo {
  max-width: 70%;
}

/* =========== Tarjeta principal ================= */
.sobre-mi-card {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 6%;
  border: 1px solid var(--color-borde);
  border-radius: 20px;
  background-color: var(--color-superficie);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

/* brillo decorativo en la esquina */
.sobre-mi-card::before {
  content: '';
  position: absolute;
  top: -25%;
  right: -25%;
  width: 55%;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(15, 151, 247, 0.18), transparent 70%);
  pointer-events: none;
}

.sobre-mi-card:hover {
  border-color: var(--color-secundario);
  box-shadow: var(--sombra-card);
}

.sobre-mi-etiqueta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  margin-bottom: 1rem;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(15, 151, 247, 0.35);
  background-color: rgba(15, 151, 247, 0.08);
  color: var(--color-secundario);
  font-size: 0.85rem;
  font-weight: 600;
}

.sobre-mi-card__titulo {
  margin-bottom: 1.25rem;
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.3;
  color: var(--bs-emphasis-color);
}

.sobre-mi-card__texto {
  margin-bottom: 1rem;
  color: var(--color-texto-secundario);
  font-size: 1rem;
  line-height: 1.8;
  overflow-wrap: break-word;
}

/* resaltado de **texto** (v-html necesita :deep en estilos scoped) */
.sobre-mi-card__texto :deep(.hl) {
  font-weight: 700;
  color: var(--bs-emphasis-color);
}

/* =========== Valores ================= */
.sobre-mi-valores {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
  margin: 1.5rem 0;
  padding: 0;
  list-style: none;
}

.sobre-mi-valor {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 6%;
  border-radius: 12px;
  background-color: var(--color-superficie-alt);
  color: var(--bs-emphasis-color);
  font-size: 0.95rem;
  font-weight: 500;
}

.sobre-mi-valor i {
  color: var(--color-secundario);
  width: 10%;
  text-align: center;
}

/* =========== Botones ================= */
.sobre-mi-acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
}

.sobre-mi-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 22px !important;
  font-weight: 600;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.sobre-mi-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(15, 151, 247, 0.3);
}

/* =========== Datos rápidos ================= */
.sobre-mi-datos {
  display: grid;
  gap: 1rem;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dato-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  min-width: 0;
  padding: 5% 6%;
  border: 1px solid var(--color-borde);
  border-radius: 16px;
  background-color: var(--color-superficie);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

.dato-card:hover {
  border-color: var(--color-secundario);
  box-shadow: var(--sombra-card);
  transform: translateY(-3px);
}

.dato-card__icono {
  flex: 0 0 15%;
  display: grid;
  place-items: center;
  max-width: 52px;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--color-secundario), #0066cc);
  color: #fff;
  font-size: 1.3rem;
}

.dato-card__info {
  flex: 1 1 auto;
  min-width: 0;
}

.dato-card p {
  margin: 0;
  overflow-wrap: break-word;
}

.dato-card__titulo {
  color: var(--color-secundario);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.dato-card__valor {
  font-family: var(--font-heading);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--bs-emphasis-color);
}

.dato-card__detalle {
  color: var(--color-texto-secundario);
  font-size: 0.9rem;
}

@media (prefers-reduced-motion: reduce) {

  .dato-card:hover,
  .sobre-mi-btn:hover {
    transform: none;
  }
}

/* =========== Responsive ================= */

/* en tablet los datos pasan a 2 columnas debajo del texto */
@media (max-width: 991.98px) {
  .sobre-mi-datos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .seccion-titulos {
    font-size: 2rem !important;
  }

  .seccion-subtitulo {
    max-width: 90%;
  }

  .sobre-mi-card__titulo {
    font-size: 1.45rem;
  }

  .sobre-mi-card__texto {
    font-size: 15px;
    line-height: 1.7;
  }
}

@media (max-width: 576px) {
  .seccion-titulos {
    font-size: 1.75rem !important;
  }

  .seccion-subtitulo {
    max-width: 100%;
  }

  .sobre-mi-card {
    padding: 7% 6%;
    border-radius: 14px;
  }

  .sobre-mi-card__titulo {
    font-size: 1.25rem;
  }

  .sobre-mi-card__texto {
    font-size: 14px;
  }

  .sobre-mi-valores,
  .sobre-mi-datos {
    grid-template-columns: 1fr;
  }

  /* botones a ancho completo para que sean fáciles de tocar */
  .sobre-mi-btn {
    width: 100%;
  }

  .dato-card {
    padding: 5%;
  }

  .dato-card__icono {
    flex-basis: 14%;
    max-width: 44px;
    font-size: 1.1rem;
  }
}
</style>
