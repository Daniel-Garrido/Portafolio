<script setup>
import { ref, computed } from 'vue'

// Logos de Simple Icons guardados en /public/iconos/stack (se pintan con el color de la marca vía CSS mask)
const icono = (archivo) => `url('/iconos/stack/${archivo}.svg')`

// color: color de la marca | colorOscuro: alternativa para modo oscuro cuando la marca es muy oscura
const categorias = [
  {
    id: 'frontend',
    nombre: 'Frontend',
    fa: 'fa-solid fa-display',
    tecnologias: [
      { nombre: 'HTML5', tipo: 'Lenguaje de marcado', icono: icono('html5'), color: '#E34F26' },
      { nombre: 'CSS3', tipo: 'Hojas de estilo', icono: icono('css3'), color: '#1572B6', colorOscuro: '#3B9BE8' },
      { nombre: 'JavaScript', tipo: 'Lenguaje', icono: icono('javascript'), color: '#E8C400', colorOscuro: '#F7DF1E' },
      { nombre: 'TypeScript', tipo: 'Lenguaje', icono: icono('typescript'), color: '#3178C6', colorOscuro: '#4C94E0' },
      { nombre: 'Bootstrap', tipo: 'Framework CSS', icono: icono('bootstrap'), color: '#7952B3', colorOscuro: '#9A75D6' },
      { nombre: 'Vue.js', tipo: 'Framework', icono: icono('vuedotjs'), color: '#4FC08D' },
      { nombre: 'React', tipo: 'Librería', icono: icono('react'), color: '#08A4CF', colorOscuro: '#61DAFB' },
      { nombre: 'Next.js', tipo: 'Framework React', icono: icono('nextdotjs'), color: '#000000', colorOscuro: '#FFFFFF' },
    ],
  },
  {
    id: 'backend',
    nombre: 'Backend y bases de datos',
    fa: 'fa-solid fa-server',
    tecnologias: [
      { nombre: 'PHP', tipo: 'Lenguaje', icono: icono('php'), color: '#777BB4', colorOscuro: '#9599D6' },
      { nombre: 'Laravel', tipo: 'Framework PHP', icono: icono('laravel'), color: '#FF2D20' },
      { nombre: 'Java', tipo: 'Lenguaje', icono: icono('openjdk'), color: '#ED8B00' },
      { nombre: 'Spring Boot', tipo: 'Framework Java', icono: icono('springboot'), color: '#6DB33F' },
      { nombre: 'SQL', tipo: 'Lenguaje de consultas', fa: 'fa-solid fa-database', color: '#336791', colorOscuro: '#6A9BD1' },
      { nombre: 'MySQL', tipo: 'Base de datos', icono: icono('mysql'), color: '#4479A1', colorOscuro: '#6A9DCB' },
      { nombre: 'Supabase', tipo: 'Backend como servicio', icono: icono('supabase'), color: '#3ECF8E' },
    ],
  },
  {
    id: 'cms',
    nombre: 'CMS',
    fa: 'fa-solid fa-table-columns',
    tecnologias: [
      { nombre: 'WordPress', tipo: 'Gestor de contenidos', icono: icono('wordpress'), color: '#21759B', colorOscuro: '#3D9BCB' },
      { nombre: 'Elementor', tipo: 'Constructor visual', icono: icono('elementor'), color: '#92003B', colorOscuro: '#E2457A' },
    ],
  },
  {
    id: 'ia',
    nombre: 'IA y automatización',
    fa: 'fa-solid fa-wand-magic-sparkles',
    tecnologias: [
      { nombre: 'ChatGPT', tipo: 'Asistente de IA', icono: icono('openai'), color: '#10A37F' },
      { nombre: 'Claude Code', tipo: 'Programación con IA', icono: icono('claude'), color: '#D97757' },
      { nombre: 'Claude Design', tipo: 'Diseño con IA', icono: icono('claude'), color: '#D97757' },
      { nombre: 'n8n', tipo: 'Automatización de flujos', icono: icono('n8n'), color: '#EA4B71' },
      { nombre: 'Lovable', tipo: 'Desarrollo con IA', fa: 'fa-solid fa-heart', color: '#FF5C8A' },
    ],
  },
  {
    id: 'diseno',
    nombre: 'Diseño',
    fa: 'fa-solid fa-pen-ruler',
    tecnologias: [
      { nombre: 'Figma', tipo: 'Diseño UI/UX', icono: icono('figma'), color: '#F24E1E' },
      { nombre: 'Canva', tipo: 'Diseño gráfico', icono: icono('canva'), color: '#00C4CC' },
    ],
  },
  {
    id: 'herramientas',
    nombre: 'Herramientas',
    fa: 'fa-solid fa-screwdriver-wrench',
    tecnologias: [
      { nombre: 'Visual Studio Code', tipo: 'Editor de código', icono: icono('visualstudiocode'), color: '#007ACC', colorOscuro: '#3DA5F0' },
      { nombre: 'Antigravity', tipo: 'Editor con IA', fa: 'fa-solid fa-rocket', color: '#4285F4' },
      { nombre: 'Windows Terminal', tipo: 'Terminal', icono: icono('windowsterminal'), color: '#4D4D4D', colorOscuro: '#D4D4D4' },
      { nombre: 'Postman', tipo: 'Pruebas de APIs', icono: icono('postman'), color: '#FF6C37' },
      { nombre: 'Git', tipo: 'Control de versiones', icono: icono('git'), color: '#F05032' },
      { nombre: 'GitHub', tipo: 'Repositorios', icono: icono('github'), color: '#181717', colorOscuro: '#FFFFFF' },
    ],
  },
]

const totalTecnologias = categorias.reduce((total, c) => total + c.tecnologias.length, 0)

const tabs = [
  { id: 'all', nombre: 'Todos', total: totalTecnologias },
  ...categorias.map((c) => ({ id: c.id, nombre: c.nombre, total: c.tecnologias.length })),
]

const activeTab = ref('all')

const categoriasVisibles = computed(() =>
  activeTab.value === 'all' ? categorias : categorias.filter((c) => c.id === activeTab.value)
)

// variables CSS de cada tarjeta (color de marca e icono)
const estiloTech = (t) => ({
  '--marca': t.color,
  '--marca-oscuro': t.colorOscuro ?? t.color,
  ...(t.icono ? { '--icono': t.icono } : {}),
})
</script>

<template>
  <!-- seccion stack tecnologico -->
  <section id="habilidades" class="seccion-stack py-5">
    <div class="container">

      <!-- encabezado de la seccion -->
      <header class="text-center mb-4">
        <h2 data-aos="fade-down" class="seccion-titulos p-2">Stack Tecnológico</h2>
        <p data-aos="fade-up" class="text seccion-subtitulo mx-auto mb-0">
          Tecnologías y herramientas que he dominado, explorado o integrado en soluciones del mundo real.
        </p>
      </header>

      <!-- filtros por categoria -->
      <div class="stack-filtros" data-aos="fade-up">
        <div class="stack-filtros__lista" role="group" aria-label="Filtrar tecnologías por categoría">
          <button v-for="tab in tabs" :key="tab.id" type="button" class="stack-filtro"
            :class="{ 'stack-filtro--activo': activeTab === tab.id }" :aria-pressed="activeTab === tab.id"
            @click="activeTab = tab.id">
            {{ tab.nombre }}
            <span class="stack-filtro__total">{{ tab.total }}</span>
          </button>
        </div>
      </div>

      <!-- grupos de tecnologias -->
      <Transition name="stack" mode="out-in">
        <div :key="activeTab" class="stack-grupos">
          <section v-for="categoria in categoriasVisibles" :key="categoria.id" class="stack-grupo"
            :aria-labelledby="`stack-${categoria.id}`">

            <h3 :id="`stack-${categoria.id}`" class="stack-grupo__titulo">
              <span class="stack-grupo__icono"><i :class="categoria.fa" aria-hidden="true"></i></span>
              {{ categoria.nombre }}
              <span class="stack-grupo__linea" aria-hidden="true"></span>
            </h3>

            <ul class="stack-grid">
              <li v-for="tech in categoria.tecnologias" :key="tech.nombre" class="tech-card" :style="estiloTech(tech)">
                <span class="tech-card__icono">
                  <i v-if="tech.fa" :class="tech.fa" aria-hidden="true"></i>
                  <span v-else class="tech-card__logo" aria-hidden="true"></span>
                </span>
                <span class="tech-card__info">
                  <span class="tech-card__nombre">{{ tech.nombre }}</span>
                  <span class="tech-card__tipo">{{ tech.tipo }}</span>
                </span>
              </li>
            </ul>

          </section>
        </div>
      </Transition>

    </div>
  </section>
</template>

<style scoped>
.seccion-stack {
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

/* =========== Filtros ================= */
.stack-filtros {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 2.5rem;
}

/* en pantallas pequeñas los filtros se desplazan dentro de su propia barra */
.stack-filtros__lista {
  display: flex;
  gap: 8px;
  max-width: 100%;
  padding: 6px;
  overflow-x: auto;
  border: 1px solid var(--color-borde);
  border-radius: 999px;
  background-color: var(--color-superficie);
  scrollbar-width: none;
}

.stack-filtros__lista::-webkit-scrollbar {
  display: none;
}

.stack-filtro {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--color-texto-secundario);
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.stack-filtro:hover {
  color: var(--bs-emphasis-color);
  background-color: var(--color-superficie-alt);
}

.stack-filtro:focus-visible {
  outline: 2px solid var(--color-secundario);
  outline-offset: 2px;
}

.stack-filtro--activo,
.stack-filtro--activo:hover {
  background-color: var(--color-secundario);
  color: #fff;
}

.stack-filtro__total {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: var(--color-superficie-alt);
  color: var(--color-texto-secundario);
  font-size: 0.75rem;
}

.stack-filtro--activo .stack-filtro__total {
  background-color: rgba(255, 255, 255, 0.25);
  color: #fff;
}

/* =========== Grupos ================= */
.stack-grupos {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
  width: 100%;
}

.stack-grupo__titulo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 1rem;
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--bs-emphasis-color);
}

.stack-grupo__icono {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 36px;
  aspect-ratio: 1 / 1;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--color-secundario), #0066cc);
  color: #fff;
  font-size: 0.9rem;
}

.stack-grupo__linea {
  flex: 1 1 auto;
  height: 1px;
  background: linear-gradient(to right, var(--color-borde), transparent);
}

/* =========== Tarjetas ================= */
.stack-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tech-card {
  --color-actual: var(--marca);

  display: flex;
  align-items: center;
  gap: 0.9rem;
  min-width: 0;
  padding: 5% 6%;
  border: 1px solid var(--color-borde);
  border-radius: 16px;
  background-color: var(--color-superficie);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

[data-bs-theme="dark"] .tech-card {
  --color-actual: var(--marca-oscuro);
}

.tech-card:hover {
  border-color: var(--color-actual);
  box-shadow: var(--sombra-card);
  transform: translateY(-4px);
}

/* cuadro del icono con fondo tenue del color de la marca */
.tech-card__icono {
  position: relative;
  display: grid;
  flex: 0 0 26%;
  place-items: center;
  max-width: 52px;
  aspect-ratio: 1 / 1;
  border-radius: 14px;
  color: var(--color-actual);
  font-size: 1.4rem;
  isolation: isolate;
}

.tech-card__icono::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background-color: var(--color-actual);
  opacity: 0.12;
  transition: opacity 0.3s ease;
}

.tech-card:hover .tech-card__icono::before {
  opacity: 0.2;
}

/* el logo SVG se usa como máscara para pintarlo con el color de la marca */
.tech-card__logo {
  display: block;
  width: 55%;
  aspect-ratio: 1 / 1;
  background-color: var(--color-actual);
  -webkit-mask: var(--icono) center / contain no-repeat;
  mask: var(--icono) center / contain no-repeat;
}

.tech-card__info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* los nombres largos (ej. "Visual Studio Code") bajan de línea en lugar de cortarse */
.tech-card__nombre {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--bs-emphasis-color);
  overflow-wrap: anywhere;
}

.tech-card__tipo {
  color: var(--color-texto-secundario);
  font-size: 0.8rem;
  line-height: 1.3;
}

/* =========== Transición al cambiar de filtro ================= */
.stack-enter-active,
.stack-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.stack-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.stack-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@media (prefers-reduced-motion: reduce) {

  .tech-card:hover,
  .stack-enter-from,
  .stack-leave-to {
    transform: none;
  }
}

/* =========== Responsive ================= */
@media (max-width: 991.98px) {
  .stack-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /* los filtros se alinean al inicio para poder desplazarlos */
  .stack-filtros {
    justify-content: flex-start;
  }
}

@media (max-width: 768px) {
  .seccion-titulos {
    font-size: 2rem !important;
  }

  .seccion-subtitulo {
    max-width: 90%;
  }

  .stack-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 576px) {
  .seccion-titulos {
    font-size: 1.75rem !important;
  }

  .seccion-subtitulo {
    max-width: 100%;
  }

  .stack-filtro {
    padding: 6px 14px;
    font-size: 0.85rem;
  }

  .stack-grid {
    gap: 0.75rem;
  }

  .tech-card {
    gap: 0.6rem;
    padding: 6%;
    border-radius: 12px;
  }

  .tech-card__icono {
    max-width: 40px;
    border-radius: 10px;
    font-size: 1.1rem;
  }

  .tech-card__nombre {
    font-size: 0.9rem;
  }

  .tech-card__tipo {
    font-size: 0.72rem;
  }
}
</style>
