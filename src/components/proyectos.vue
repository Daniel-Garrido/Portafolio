<script setup>
import { ref, computed } from 'vue'
import proyectosData from '../data/proyectosData.js'

// Nombres legibles para las tecnologías que vienen como icono de Font Awesome (ej. "html5")
const NOMBRES_TECH = {
  html5: 'HTML5',
  css3: 'CSS3',
  js: 'JavaScript',
  vuejs: 'Vue.js',
}

// Etiqueta visible de cada categoría
const CATEGORIAS = {
  diseño: 'Diseño UI/UX',
  programacion: 'Desarrollo web',
  software: 'Software',
}

// Unifica las tecnologías: texto -> icono de Font Awesome, objeto -> imagen
const normalizarTech = (tech) =>
  typeof tech === 'string'
    ? { nombre: NOMBRES_TECH[tech] ?? tech, faIcono: `fa-brands fa-${tech}` }
    : tech

const proyectos = computed(() =>
  proyectosData.map((p) => ({
    ...p,
    tecnologias: (p.tecnologias ?? []).map(normalizarTech),
    // si no hay galería se usa la imagen principal
    imagenes: p.galeria?.length ? p.galeria : [p.imagen],
    categoriaNombre: CATEGORIAS[p.categoria] ?? '',
  }))
)

const proyectoActivo = ref(null)

const abrirModal = (proyecto) => {
  proyectoActivo.value = proyecto
}
</script>

<template>
  <!-- seccion de proyectos -->
  <section id="proyectos" class="seccion-proyectos py-5">
    <div class="container">

      <!-- encabezado de la seccion -->
      <header class="text-center mb-5">
        <h2 data-aos="fade-down" class="seccion-titulos p-2">Proyectos</h2>
        <p data-aos="fade-up" class="text seccion-subtitulo mx-auto mb-0">
          Una selección de trabajos de diseño, desarrollo web y software en los que he participado.
        </p>
      </header>

      <!-- grid de proyectos -->
      <ul class="proyectos-grid">
        <li v-for="(proyecto, i) in proyectos" :key="proyecto.titulo" data-aos="fade-up"
          :data-aos-delay="(i % 3) * 100">

          <article class="proyecto-card">

            <!-- imagen con capa al pasar el cursor -->
            <button type="button" class="proyecto-card__media" data-bs-toggle="modal" data-bs-target="#proyectoModal"
              :aria-label="`Ver detalles de ${proyecto.titulo}`" @click="abrirModal(proyecto)">
              <img :src="proyecto.imagen" :alt="proyecto.titulo" loading="lazy" />

              <span v-if="proyecto.categoriaNombre" class="proyecto-card__categoria">
                {{ proyecto.categoriaNombre }}
              </span>

              <span v-if="proyecto.imagenes.length > 1" class="proyecto-card__contador">
                <i class="fa-regular fa-images" aria-hidden="true"></i>
                {{ proyecto.imagenes.length }}
              </span>

              <span class="proyecto-card__capa" aria-hidden="true">
                <span class="proyecto-card__capa-texto">
                  <i class="fa-solid fa-eye"></i>
                  Ver detalles
                </span>
              </span>
            </button>

            <!-- contenido -->
            <div class="proyecto-card__body">
              <h3 class="proyecto-card__titulo">{{ proyecto.titulo }}</h3>
              <p class="proyecto-card__descripcion">{{ proyecto.descripcion }}</p>

              <!-- tecnologias -->
              <ul v-if="proyecto.tecnologias.length" class="tech-lista" aria-label="Tecnologías">
                <li v-for="tech in proyecto.tecnologias" :key="tech.nombre" class="tech-chip">
                  <i v-if="tech.faIcono" :class="tech.faIcono" aria-hidden="true"></i>
                  <img v-else :src="tech.icono" alt="" />
                  {{ tech.nombre }}
                </li>
              </ul>

              <!-- botones -->
              <div class="proyecto-card__acciones">
                <button type="button" class="btn btn-outline-primary proyecto-btn" data-bs-toggle="modal"
                  data-bs-target="#proyectoModal" @click="abrirModal(proyecto)">
                  <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                  Detalles
                </button>

                <a v-if="proyecto.link" :href="proyecto.link" target="_blank" rel="noopener"
                  class="btn btn-primary proyecto-btn">
                  <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                  Ver proyecto
                </a>
              </div>
            </div>

          </article>
        </li>
      </ul>
    </div>

    <!-- modal de detalles (fuera de los elementos animados para que position: fixed funcione) -->
    <div class="modal fade" id="proyectoModal" tabindex="-1" aria-labelledby="proyectoModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
        <div class="modal-content modal-proyecto">

          <div class="modal-header">
            <div>
              <span v-if="proyectoActivo?.categoriaNombre" class="modal-proyecto__categoria">
                {{ proyectoActivo.categoriaNombre }}
              </span>
              <h3 class="modal-title modal-proyecto__titulo" id="proyectoModalLabel">
                {{ proyectoActivo?.titulo || 'Proyecto' }}
              </h3>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>

          <div v-if="proyectoActivo" class="modal-body">

            <!-- carrusel (el key lo reinicia al cambiar de proyecto) -->
            <div :key="proyectoActivo.titulo" id="carouselProyecto" class="carousel slide modal-proyecto__carrusel"
              data-bs-ride="carousel">

              <div v-if="proyectoActivo.imagenes.length > 1" class="carousel-indicators">
                <button v-for="(img, i) in proyectoActivo.imagenes" :key="img" type="button"
                  data-bs-target="#carouselProyecto" :data-bs-slide-to="i" :class="{ active: i === 0 }"
                  :aria-current="i === 0 ? 'true' : null" :aria-label="`Imagen ${i + 1}`"></button>
              </div>

              <div class="carousel-inner">
                <div v-for="(img, i) in proyectoActivo.imagenes" :key="img" class="carousel-item"
                  :class="{ active: i === 0 }">
                  <img :src="img" class="d-block" :alt="`${proyectoActivo.titulo} ${i + 1}`" />
                </div>
              </div>

              <template v-if="proyectoActivo.imagenes.length > 1">
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselProyecto"
                  data-bs-slide="prev">
                  <span class="carrusel-flecha" aria-hidden="true"><i class="fa-solid fa-chevron-left"></i></span>
                  <span class="visually-hidden">Anterior</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselProyecto"
                  data-bs-slide="next">
                  <span class="carrusel-flecha" aria-hidden="true"><i class="fa-solid fa-chevron-right"></i></span>
                  <span class="visually-hidden">Siguiente</span>
                </button>
              </template>
            </div>

            <!-- descripcion -->
            <h4 class="modal-proyecto__subtitulo">
              <i class="fa-solid fa-align-left" aria-hidden="true"></i>
              Descripción
            </h4>
            <p class="modal-proyecto__texto">{{ proyectoActivo.descripcionDetallada }}</p>

            <!-- tecnologias -->
            <template v-if="proyectoActivo.descripcionDetalladaTecnologias || proyectoActivo.tecnologias.length">
              <h4 class="modal-proyecto__subtitulo">
                <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
                Tecnologías
              </h4>
              <p v-if="proyectoActivo.descripcionDetalladaTecnologias" class="modal-proyecto__texto">
                {{ proyectoActivo.descripcionDetalladaTecnologias }}
              </p>
              <ul v-if="proyectoActivo.tecnologias.length" class="tech-lista">
                <li v-for="tech in proyectoActivo.tecnologias" :key="tech.nombre" class="tech-chip">
                  <i v-if="tech.faIcono" :class="tech.faIcono" aria-hidden="true"></i>
                  <img v-else :src="tech.icono" alt="" />
                  {{ tech.nombre }}
                </li>
              </ul>
            </template>
          </div>

          <div v-if="proyectoActivo?.link" class="modal-footer">
            <a :href="proyectoActivo.link" target="_blank" rel="noopener" class="btn btn-primary proyecto-btn">
              <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              Ver proyecto
            </a>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.seccion-proyectos {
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

/* =========== Grid ================= */
.proyectos-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.proyectos-grid > li {
  min-width: 0;
}

/* =========== Tarjeta ================= */
.proyecto-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-borde);
  border-radius: 20px;
  background-color: var(--color-superficie);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

.proyecto-card:hover {
  border-color: var(--color-secundario);
  box-shadow: var(--sombra-card);
  transform: translateY(-4px);
}

/* imagen */
.proyecto-card__media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  overflow: hidden;
  border: 0;
  background-color: var(--color-superficie-alt);
  cursor: pointer;
}

.proyecto-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.proyecto-card:hover .proyecto-card__media img {
  transform: scale(1.08);
}

/* etiquetas sobre la imagen */
.proyecto-card__categoria,
.proyecto-card__contador {
  position: absolute;
  top: 5%;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  backdrop-filter: blur(6px);
}

.proyecto-card__categoria {
  left: 4%;
  max-width: 65%;
  background-color: rgba(15, 151, 247, 0.9);
  color: #fff;
}

.proyecto-card__contador {
  right: 4%;
  background-color: rgba(0, 0, 0, 0.55);
  color: #fff;
}

/* capa oscura con "Ver detalles" */
.proyecto-card__capa {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.2));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.proyecto-card__capa-texto {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 999px;
  color: #fff;
  font-weight: 600;
  transform: translateY(20%);
  transition: transform 0.3s ease;
}

.proyecto-card__media:hover .proyecto-card__capa,
.proyecto-card__media:focus-visible .proyecto-card__capa {
  opacity: 1;
}

.proyecto-card__media:hover .proyecto-card__capa-texto,
.proyecto-card__media:focus-visible .proyecto-card__capa-texto {
  transform: translateY(0);
}

/* contenido */
.proyecto-card__body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.9rem;
  padding: 7%;
}

.proyecto-card__titulo {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--bs-emphasis-color);
}

/* la descripción se corta a 3 líneas para que todas las tarjetas midan igual */
.proyecto-card__descripcion {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  color: var(--color-texto-secundario);
  font-size: 0.95rem;
  line-height: 1.6;
}

/* =========== Tecnologías ================= */
.tech-lista {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tech-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(15, 151, 247, 0.35);
  background-color: rgba(15, 151, 247, 0.08);
  color: var(--color-secundario);
  font-size: 0.8rem;
  font-weight: 600;
}

.tech-chip img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

/* =========== Botones ================= */
.proyecto-card__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
  padding-top: 0.5rem;
}

.proyecto-btn {
  display: inline-flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 18px !important;
  font-weight: 600;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.proyecto-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(15, 151, 247, 0.3);
}

/* =========== Modal ================= */
.modal-proyecto {
  overflow: hidden;
  border: 1px solid var(--color-borde);
  border-radius: 20px;
}

.modal-proyecto .modal-header,
.modal-proyecto .modal-footer {
  padding: 3% 4%;
  border-color: var(--color-borde);
}

.modal-proyecto .modal-body {
  padding: 4%;
}

.modal-proyecto__categoria {
  display: inline-block;
  margin-bottom: 4px;
  color: var(--color-secundario);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.modal-proyecto__titulo {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--bs-emphasis-color);
}

/* carrusel */
.modal-proyecto__carrusel {
  width: 100%;
  margin-bottom: 1.5rem;
  overflow: hidden;
  border-radius: 14px;
  background-color: var(--color-superficie-alt);
}

.modal-proyecto__carrusel .carousel-item img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.carrusel-flecha {
  display: grid;
  place-items: center;
  width: 60%;
  aspect-ratio: 1 / 1;
  max-width: 44px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.55);
  color: #fff;
  transition: background-color 0.3s ease;
}

.carousel-control-prev:hover .carrusel-flecha,
.carousel-control-next:hover .carrusel-flecha {
  background-color: var(--color-secundario);
}

.carousel-indicators [data-bs-target] {
  width: 8px;
  height: 8px;
  border: 0;
  border-radius: 50%;
}

.carousel-indicators .active {
  background-color: var(--color-secundario);
}

.modal-proyecto__subtitulo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 0.6rem;
  font-family: var(--font-heading);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--bs-emphasis-color);
}

.modal-proyecto__subtitulo i {
  color: var(--color-secundario);
}

.modal-proyecto__texto {
  margin-bottom: 1.25rem;
  color: var(--color-texto-secundario);
  font-size: 0.95rem;
  line-height: 1.75;
}

@media (prefers-reduced-motion: reduce) {

  .proyecto-card:hover,
  .proyecto-card:hover .proyecto-card__media img,
  .proyecto-btn:hover {
    transform: none;
  }
}

/* =========== Responsive ================= */
@media (max-width: 991.98px) {
  .proyectos-grid {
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

  .modal-proyecto__titulo {
    font-size: 1.35rem;
  }
}

@media (max-width: 576px) {
  .seccion-titulos {
    font-size: 1.75rem !important;
  }

  .seccion-subtitulo {
    max-width: 100%;
  }

  .proyectos-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .proyecto-card {
    border-radius: 14px;
  }

  .proyecto-card__body {
    padding: 6%;
  }

  .proyecto-card__titulo {
    font-size: 1.15rem;
  }

  .proyecto-card__descripcion,
  .modal-proyecto__texto {
    font-size: 14px;
  }

  /* botones a ancho completo para que sean fáciles de tocar */
  .proyecto-btn {
    width: 100%;
  }

  .modal-proyecto .modal-header,
  .modal-proyecto .modal-footer,
  .modal-proyecto .modal-body {
    padding: 5%;
  }

  .modal-proyecto .modal-footer .proyecto-btn {
    width: 100%;
  }
}
</style>
